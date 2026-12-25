(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const kl="188",Gd=0,Nc=1,Hd=2,ir=1,Vd=2,tr=3,qi=0,hn=1,He=2,bs=0,sr=1,mi=2,Uc=3,Fc=4,Wd=5,Ss=100,Xd=101,qd=102,Yd=103,Zd=104,$d=200,Jd=201,Kd=202,Qd=203,fh=204,ph=205,jd=206,tf=207,ef=208,nf=209,sf=210,rf=211,of=212,af=213,lf=214,Ha=0,Va=1,Wa=2,ur=3,Xa=4,qa=5,Ya=6,Za=7,mh=0,cf=1,uf=2,vi=0,gh=1,vh=2,xh=3,Gl=4,_h=5,Mh=6,Sh=7,yh=300,Li=301,Yi=302,mo=303,go=304,Ts=1e3,wn=1001,$a=1002,Ue=1003,ia=1004,Oc=1005,sn=1006,hf=1007,As=1008,mn=1009,bh=1010,wh=1011,hr=1012,Hl=1013,Zn=1014,bn=1015,$n=1016,Vl=1017,Wl=1018,Rs=1020,Eh=35902,Th=35899,Ah=1021,Rh=1022,Un=1023,_i=1026,di=1027,Xl=1028,ql=1029,Zi=1030,Yl=1031,Zl=1033,vo=33776,xo=33777,_o=33778,Mo=33779,Ja=35840,Ka=35841,Qa=35842,ja=35843,tl=36196,el=37492,nl=37496,il=37488,sl=37489,Eo=37490,rl=37491,ol=37808,al=37809,ll=37810,cl=37811,ul=37812,hl=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,vl=37819,xl=37820,_l=37821,Ml=36492,Sl=36494,yl=36495,bl=36283,wl=36284,To=36285,El=36286,df=3200,Tl=0,ff=1,fi="",cn="srgb",Ao="srgb-linear",Ro="linear",xe="srgb",sa=7680,pf=519,mf=512,gf=513,vf=514,Ch=515,xf=516,_f=517,Ph=518,Lh=519,Dh=35044,Bc="300 es",Fn=2e3,dr=2001;function Mf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){const i=Co("canvas");return i.style.display="block",i}const zc={};function Po(...i){const t="THREE."+i.shift();console.log(t,...i)}function Ih(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Ih(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=Ih(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gi(...i){const t=i.join(" ");t in zc||(zc[t]=!0,Zt(...i))}function yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const bf={[Ha]:Ha,[Wa]:Ya,[Xa]:Xa,[ur]:qa,[Va]:Va,[Ya]:Wa,[Za]:Za,[qa]:ur};class Qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ra=Math.PI/180,Lo=180/Math.PI;function Ii(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function wf(i,t){return(i%t+t)%t}function oa(i,t,e){return(1-e)*i+e*t}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Yo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Uh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Yo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const _c=class _c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_c.prototype.isVector2=!0;let ot=_c;class Us{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],M=r[o+3];if(d!==M||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*M;m<0&&(h=-h,f=-f,p=-p,M=-M,m=-m);let v=1-a;if(m<.9995){const S=Math.acos(m),b=Math.sin(S);v=Math.sin(v*S)/b,a=Math.sin(a*S)/b,l=l*v+h*a,c=c*v+f*a,u=u*v+p*a,d=d*v+M*a}else{l=l*v+h*a,c=c*v+f*a,u=u*v+p*a,d=d*v+M*a;const S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-a*f,t[e+2]=c*p+u*f+a*h-l*d,t[e+3]=u*p-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Mc=class Mc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mc.prototype.isVector3=!0;let O=Mc;const aa=new O,kc=new Us,Sc=class Sc{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],M=s[0],m=s[3],v=s[6],S=s[1],b=s[4],x=s[7],T=s[2],y=s[5],g=s[8];return r[0]=o*M+a*S+l*T,r[3]=o*m+a*b+l*y,r[6]=o*v+a*x+l*g,r[1]=c*M+u*S+d*T,r[4]=c*m+u*b+d*y,r[7]=c*v+u*x+d*g,r[2]=h*M+f*S+p*T,r[5]=h*m+f*b+p*y,r[8]=h*v+f*x+p*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=e*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/p;return t[0]=d*M,t[1]=(s*c-u*n)*M,t[2]=(a*n-s*o)*M,t[3]=h*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(la.makeScale(t,e)),this}rotate(t){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(la.makeRotation(-t)),this}translate(t,e){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sc.prototype.isMatrix3=!0;let Jt=Sc;const la=new Jt,Gc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){const i={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ao]:{primaries:t,whitePoint:n,transfer:Ro,toXYZ:Gc,fromXYZ:Hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Gc,fromXYZ:Hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}const ce=Ef();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let es;class Tf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=Co("canvas")),es.width=t.width,es.height=t.height;const s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Co("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Af=0;class $l{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ca(s[o].image)):r.push(ca(s[o]))}else r=ca(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let Rf=0;const ua=new O;class rn extends Qi{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=wn,s=wn,r=sn,o=As,a=Un,l=mn,c=rn.DEFAULT_ANISOTROPY,u=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Ii(),this.name="",this.source=new $l(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=yh;rn.DEFAULT_ANISOTROPY=1;const yc=class yc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ie(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],M=l[2],m=l[6],v=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,x=(f+1)/2,T=(v+1)/2,y=(u+h)/4,g=(d+M)/4,_=(p+m)/4;return b>x&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=y/n,r=g/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=y/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=_/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-p)*(m-p)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(d-M)/S,this.z=(h-u)/S,this.w=Math.acos((c+f+v-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yc.prototype.isVector4=!0;let Re=yc;class Cf extends Qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new $l(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Cf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fh extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pf extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const qo=class qo{constructor(t,e,n,s,r,o,a,l,c,u,d,h,f,p,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,d,h,f,p,M,m)}set(t,e,n,s,r,o,a,l,c,u,d,h,f,p,M,m){const v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=d,v[14]=h,v[3]=f,v[7]=p,v[11]=M,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const h=o*u,f=o*d,p=a*u,M=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-M*c,e[9]=-a*l,e[2]=M-h*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,f=l*d,p=c*u,M=c*d;e[0]=h+M*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=M+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,f=l*d,p=c*u,M=c*d;e[0]=h-M*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=M-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,f=o*d,p=a*u,M=a*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+M,e[1]=l*d,e[5]=M*c+h,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,f=o*c,p=a*l,M=a*c;e[0]=l*u,e[4]=M-h*d,e[8]=p*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-M*d}else if(t.order==="XZY"){const h=o*l,f=o*c,p=a*l,M=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+M,e[5]=o*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*u,e[10]=M*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lf,t,Df)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Si.crossVectors(n,vn),Si.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Si.crossVectors(n,vn)),Si.normalize(),Tr.crossVectors(vn,Si),s[0]=Si.x,s[4]=Tr.x,s[8]=vn.x,s[1]=Si.y,s[5]=Tr.y,s[9]=vn.y,s[2]=Si.z,s[6]=Tr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],M=n[6],m=n[10],v=n[14],S=n[3],b=n[7],x=n[11],T=n[15],y=s[0],g=s[4],_=s[8],R=s[12],A=s[1],I=s[5],C=s[9],L=s[13],D=s[2],N=s[6],z=s[10],U=s[14],H=s[3],G=s[7],Z=s[11],st=s[15];return r[0]=o*y+a*A+l*D+c*H,r[4]=o*g+a*I+l*N+c*G,r[8]=o*_+a*C+l*z+c*Z,r[12]=o*R+a*L+l*U+c*st,r[1]=u*y+d*A+h*D+f*H,r[5]=u*g+d*I+h*N+f*G,r[9]=u*_+d*C+h*z+f*Z,r[13]=u*R+d*L+h*U+f*st,r[2]=p*y+M*A+m*D+v*H,r[6]=p*g+M*I+m*N+v*G,r[10]=p*_+M*C+m*z+v*Z,r[14]=p*R+M*L+m*U+v*st,r[3]=S*y+b*A+x*D+T*H,r[7]=S*g+b*I+x*N+T*G,r[11]=S*_+b*C+x*z+T*Z,r[15]=S*R+b*L+x*U+T*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],M=t[7],m=t[11],v=t[15],S=l*f-c*h,b=a*f-c*d,x=a*h-l*d,T=o*f-c*u,y=o*h-l*u,g=o*d-a*u;return e*(M*S-m*b+v*x)-n*(p*S-m*T+v*y)+s*(p*b-M*T+v*g)-r*(p*x-M*y+m*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],M=t[13],m=t[14],v=t[15],S=e*a-n*o,b=e*l-s*o,x=e*c-r*o,T=n*l-s*a,y=n*c-r*a,g=s*c-r*l,_=u*M-d*p,R=u*m-h*p,A=u*v-f*p,I=d*m-h*M,C=d*v-f*M,L=h*v-f*m,D=S*L-b*C+x*I+T*A-y*R+g*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/D;return t[0]=(a*L-l*C+c*I)*N,t[1]=(s*C-n*L-r*I)*N,t[2]=(M*g-m*y+v*T)*N,t[3]=(h*y-d*g-f*T)*N,t[4]=(l*A-o*L-c*R)*N,t[5]=(e*L-s*A+r*R)*N,t[6]=(m*x-p*g-v*b)*N,t[7]=(u*g-h*x+f*b)*N,t[8]=(o*C-a*A+c*_)*N,t[9]=(n*A-e*C-r*_)*N,t[10]=(p*y-M*x+v*S)*N,t[11]=(d*x-u*y-f*S)*N,t[12]=(a*R-o*I-l*_)*N,t[13]=(e*I-n*R+s*_)*N,t[14]=(M*b-p*T-m*S)*N,t[15]=(u*T-d*b+h*S)*N,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,M=o*u,m=o*d,v=a*d,S=l*c,b=l*u,x=l*d,T=n.x,y=n.y,g=n.z;return s[0]=(1-(M+v))*T,s[1]=(f+x)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(f-x)*y,s[5]=(1-(h+v))*y,s[6]=(m+S)*y,s[7]=0,s[8]=(p+b)*g,s[9]=(m-S)*g,s[10]=(1-(h+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ns.set(s[0],s[1],s[2]).length();const a=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ln.copy(this);const c=1/o,u=1/a,d=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=d,Ln.elements[9]*=d,Ln.elements[10]*=d,e.setFromRotationMatrix(Ln),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Fn,l=!1){const c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let p,M;if(l)p=r/(o-r),M=o*r/(o-r);else if(a===Fn)p=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===dr)p=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fn,l=!1){const c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,M;if(l)p=1/(o-r),M=o/(o-r);else if(a===Fn)p=-2/(o-r),M=-(o+r)/(o-r);else if(a===dr)p=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qo.prototype.isMatrix4=!0;let ve=qo;const ns=new O,Ln=new ve,Lf=new O(0,0,0),Df=new O(1,1,1),Si=new O,Tr=new O,vn=new O,Vc=new ve,Wc=new Us;class Di{constructor(t=0,e=0,n=0,s=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class Oh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let If=0;const Xc=new O,is=new Us,jn=new ve,Ar=new O,zs=new O,Nf=new O,Uf=new Us,qc=new O(1,0,0),Yc=new O(0,1,0),Zc=new O(0,0,1),$c={type:"added"},Ff={type:"removed"},ss={type:"childadded",child:null},ha={type:"childremoved",child:null};let da=!0,fa=!0;class Oe extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new O,e=new Di,n=new Us,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Jt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=da,this.matrixWorldAutoUpdate=fa,this.matrixWorldNeedsUpdate=!1,this.layers=new Oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Yc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return Xc.copy(t).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Yc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ar.copy(t):Ar.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(zs,Ar,this.up):jn.lookAt(Ar,zs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(jn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),ss.child=t,this.dispatchEvent(ss),ss.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),da}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),da=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fa=t}}Oe.DEFAULT_UP=new O(0,1,0);class _e extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Of={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const M of t.hand.values()){const m=e.getJointPose(M,n),v=this._getHandJoint(c,M);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function ma(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class At{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=wf(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ma(o,r,t+1/3),this.g=ma(o,r,t),this.b=ma(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const n=Bh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ce.workingToColorSpace(tn.copy(this),t),Math.round(ie(tn.r*255,0,255))*65536+Math.round(ie(tn.g*255,0,255))*256+Math.round(ie(tn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(tn.copy(this),e);const n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=cn){ce.workingToColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,s=tn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Bi),Dn.s===0&&(Dn.h=Bi.h),Bi.s===0&&(Bi.h=Dn.h);const n=oa(Dn.h,Bi.h,e),s=oa(Dn.s,Bi.s,e),r=oa(Dn.l,Bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new At;At.NAMES=Bh;class Jl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new Jl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bf extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const In=new O,ti=new O,ga=new O,ei=new O,rs=new O,os=new O,Jc=new O,va=new O,xa=new O,_a=new O,Ma=new Re,Sa=new Re,ya=new Re;class pi{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ti.subVectors(n,e),ga.subVectors(t,e);const o=In.dot(In),a=In.dot(ti),l=In.dot(ga),c=ti.dot(ti),u=ti.dot(ga),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ma.setScalar(0),Sa.setScalar(0),ya.setScalar(0),Ma.fromBufferAttribute(t,e),Sa.fromBufferAttribute(t,n),ya.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ma,r.x),o.addScaledVector(Sa,r.y),o.addScaledVector(ya,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ti.subVectors(t,e),In.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),In.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return pi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;rs.subVectors(s,n),os.subVectors(r,n),va.subVectors(t,n);const l=rs.dot(va),c=os.dot(va);if(l<=0&&c<=0)return e.copy(n);xa.subVectors(t,s);const u=rs.dot(xa),d=os.dot(xa);if(u>=0&&d<=u)return e.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(rs,o);_a.subVectors(t,r);const f=rs.dot(_a),p=os.dot(_a);if(p>=0&&f<=p)return e.copy(r);const M=f*c-l*p;if(M<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(os,a);const m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Jc.subVectors(r,s),a=(d-u)/(d-u+(f-p)),e.copy(s).addScaledVector(Jc,a);const v=1/(m+M+h);return o=M*v,a=h*v,e.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ji{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Cr.subVectors(this.max,ks),as.subVectors(t.a,ks),ls.subVectors(t.b,ks),cs.subVectors(t.c,ks),!ba(zf,as,ls,cs,Cr)))return!1;yi.subVectors(ls,as),bi.subVectors(cs,ls),zi.subVectors(as,cs);let e=[0,-yi.z,yi.y,0,-bi.z,bi.y,0,-zi.z,zi.y,yi.z,0,-yi.x,bi.z,0,-bi.x,zi.z,0,-zi.x,-yi.y,yi.x,0,-bi.y,bi.x,0,-zi.y,zi.x,0];return ba(e,as,ls,cs,Cr)?(Pr.crossVectors(yi,bi),e=[Pr.x,Pr.y,Pr.z],ba(e,as,ls,cs,Cr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ni=[new O,new O,new O,new O,new O,new O,new O,new O],Nn=new O,Rr=new ji,as=new O,ls=new O,cs=new O,yi=new O,bi=new O,zi=new O,ks=new O,Cr=new O,Pr=new O,ki=new O,zf=[1,0,0,0,1,0,0,0,1];function ba(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ki.fromArray(i,r);const a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),u=n.dot(ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Ge=new O,Lr=new ot;let kf=0;class $e extends Qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?Yo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uh(t,this.array)}}class zh extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class kh extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class jt extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Gf=new ji,Gs=new O,wa=new O;class ts{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Gf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);const e=Gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(wa)),this.expandByPoint(Gs.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Hf=0;const Tn=new ve,Ea=new Oe,us=new O,xn=new ji,Hs=new ji,zn=new O,Dr=new O,Ir=new O;class Me extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mf(t)?kh:zh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,xn.min),Ir.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Dr),this.boundingBox.expandByPoint(Ir)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Dr.addVectors(xn.min,Hs.min),Ir.addVectors(xn.max,Hs.max),xn.expandByPoint(Dr),xn.expandByPoint(Ir)):(xn.expandByPoint(Hs.min),xn.expandByPoint(Hs.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)zn.fromBufferAttribute(a,c),l&&(us.fromBufferAttribute(t,c),zn.add(us)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new O,l[R]=new O;const u=new O,d=new O,h=new O,f=new ot,p=new ot,M=new ot,m=new O,v=new O;function S(R,A,I){c[R]=c[A]=c[I]=1,u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),h.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),M.fromBufferAttribute(r,I),d.sub(u),h.sub(u),p.sub(f),M.sub(f);const C=1/(p.x*M.y-M.x*p.y);isFinite(C)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(h,-p.y).multiplyScalar(C),v.copy(h).multiplyScalar(p.x).addScaledVector(d,-M.x).multiplyScalar(C),a[R].add(m),a[A].add(m),a[I].add(m),l[R].add(v),l[A].add(v),l[I].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,A=b.length;R<A;++R){const I=b[R],C=I.start,L=I.count;for(let D=C,N=Math.min(t.count,C+L);D<N;D+=3)S(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const x=new O,T=new O,y=new O,g=new O;function _(R){y.fromBufferAttribute(s,R),g.copy(y);const A=a[R];x.copy(A),x.sub(y.multiplyScalar(y.dot(A))).normalize(),x.lengthSq()===0&&(Math.abs(g.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(g,x).normalize()),T.crossVectors(g,A);const C=T.dot(l[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,C)}for(let R=0,A=n.count;R<A;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,d=new O;if(t)for(let h=0,f=t.count;h<f;h+=3){const p=t.getX(h+0),M=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zn.fromBufferAttribute(t,e),zn.normalize(),t.setXYZ(e,zn.x,zn.y,zn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let f=0,p=0;for(let M=0,m=l.length;M<m;M++){a.isInterleavedBufferAttribute?f=l[M]*a.data.stride+a.offset:f=l[M]*u;for(let v=0;v<u;v++)h[p++]=c[f++]}return new $e(h,u,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dh,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Kc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Kc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Kc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const an=new O;class Do{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Yo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Do(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uh(t,this.data.array)}}const Ta=new O,Wf=new O,Xf=new Jt;class Ci{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ta.subVectors(n,e).cross(Wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Ta),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xf.getNormalMatrix(t),s=this.coplanarPoint(Ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let qf=0;class Ni extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=sr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Sr extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hs;const Vs=new O,ds=new O,fs=new O,ps=new ot,Ws=new ot,Gh=new ve,Nr=new O,Xs=new O,Ur=new O,Qc=new ot,Aa=new ot,jc=new ot;class Zo extends Oe{constructor(t=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vf(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new Do(n,3,0,!1)),hs.setAttribute("uv",new Do(n,2,3,!1))}this.geometry=hs,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&he('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),Gh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Fr(Nr.set(-.5,-.5,0),fs,o,ds,s,r),Fr(Xs.set(.5,-.5,0),fs,o,ds,s,r),Fr(Ur.set(.5,.5,0),fs,o,ds,s,r),Qc.set(0,0),Aa.set(1,0),jc.set(1,1);let a=t.ray.intersectTriangle(Nr,Xs,Ur,!1,Vs);if(a===null&&(Fr(Xs.set(-.5,.5,0),fs,o,ds,s,r),Aa.set(0,1),a=t.ray.intersectTriangle(Nr,Ur,Xs,!1,Vs),a===null))return;const l=t.ray.origin.distanceTo(Vs);l<t.near||l>t.far||e.push({distance:l,point:Vs.clone(),uv:pi.getInterpolation(Vs,Nr,Xs,Ur,Qc,Aa,jc,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function Fr(i,t,e,n,s,r){ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ws.x=r*ps.x-s*ps.y,Ws.y=s*ps.x+r*ps.y):Ws.copy(ps),i.copy(t),i.x+=Ws.x,i.y+=Ws.y,i.applyMatrix4(Gh)}const ii=new O,Ra=new O,Or=new O,Br=new O;class Kl{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ra.copy(t).add(e).multiplyScalar(.5),Or.copy(e).sub(t).normalize(),Br.copy(this.origin).sub(Ra);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Or),a=Br.dot(this.direction),l=-Br.dot(Or),c=Br.lengthSq(),u=Math.abs(1-o*o);let d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){const M=1/u;d*=M,h*=M,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ra).addScaledVector(Or,h),f}intersectSphere(t,e){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,p=e.x-o.x,M=e.y-o.y,m=e.z-o.z,v=n.x-o.x,S=n.y-o.y,b=n.z-o.z,x=Math.abs(l),T=Math.abs(c),y=Math.abs(u);let g,_,R,A,I,C,L,D,N,z,U,H;if(x>=T&&x>=y?(R=l,C=d,N=p,H=v,l>=0?(g=c,_=u,A=h,I=f,L=M,D=m,z=S,U=b):(g=u,_=c,A=f,I=h,L=m,D=M,z=b,U=S)):T>=y?(R=c,C=h,N=M,H=S,c>=0?(g=u,_=l,A=f,I=d,L=m,D=p,z=b,U=v):(g=l,_=u,A=d,I=f,L=p,D=m,z=v,U=b)):(R=u,C=f,N=m,H=b,u>=0?(g=l,_=c,A=d,I=h,L=p,D=M,z=v,U=S):(g=c,_=l,A=h,I=d,L=M,D=p,z=S,U=v)),R===0)return null;const G=g/R,Z=_/R,st=1/R,ht=A-G*C,Ht=I-Z*C,Q=L-G*N,gt=D-Z*N,mt=z-G*H,Rt=U-Z*H,ft=mt*gt-Rt*Q,Nt=ht*Rt-Ht*mt,kt=Q*Ht-gt*ht;if(s){if(ft<0||Nt<0||kt<0)return null}else if((ft<0||Nt<0||kt<0)&&(ft>0||Nt>0||kt>0))return null;const V=ft+Nt+kt;if(V===0)return null;const $=st*(ft*C+Nt*N+kt*H);return(V>0?$<0:$>0)?null:this.at($/V,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hh extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tu=new ve,Gi=new Kl,zr=new ts,eu=new O,kr=new O,Gr=new O,Hr=new O,nu=new O,iu=new O,su=new O,Vr=new ot,Wr=new ot,Xr=new ot,Ca=new Re,qr=new Re,ru=new O,Yr=new O;class Dt extends Oe{constructor(t=new Me,e=new Hh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(o&&l){qr.setScalar(0);for(let c=0,u=o.length;c<u;c++){const d=l[c];d!==0&&(Ca.fromBufferAttribute(o[c],e),a?qr.addScaledVector(Ca,d):qr.addScaledVector(Ca.sub(n),d))}n.add(qr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(zr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(zr,eu)===null||Gi.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,M=h.length;p<M;p++){const m=h[p],v=o[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,T=b;x<T;x+=3){const y=a.getX(x),g=a.getX(x+1),_=a.getX(x+2);s=Zr(this,v,t,n,c,u,d,y,g,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let m=p,v=M;m<v;m+=3){const S=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);s=Zr(this,o,t,n,c,u,d,S,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,M=h.length;p<M;p++){const m=h[p],v=o[m.materialIndex],S=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,T=b;x<T;x+=3){const y=x,g=x+1,_=x+2;s=Zr(this,v,t,n,c,u,d,y,g,_),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=p,v=M;m<v;m+=3){const S=m,b=m+1,x=m+2;s=Zr(this,o,t,n,c,u,d,S,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Yf(i,t,e,n,s,r,o,a){let l;if(t.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qi,a),l===null)return null;Yr.copy(a),Yr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Yr);return c<e.near||c>e.far?null:{distance:c,point:Yr.clone(),object:i}}function Zr(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,kr),i.getVertexAttribute("position",l,Gr),i.getVertexAttribute("position",c,Hr);const u=Yf(i,t,e,n,kr,Gr,Hr,ru);if(u){const d=new O;pi.getBarycoord(ru,kr,Gr,Hr,d),s&&(i.getVertexAttribute("uv",a,Vr),i.getVertexAttribute("uv",l,Wr),i.getVertexAttribute("uv",c,Xr),u.uv=new ot().addScaledVector(Vr,d.x).addScaledVector(Wr,d.y).addScaledVector(Xr,d.z)),r&&(i.getVertexAttribute("uv1",a,Vr),i.getVertexAttribute("uv1",l,Wr),i.getVertexAttribute("uv1",c,Xr),u.uv1=new ot().addScaledVector(Vr,d.x).addScaledVector(Wr,d.y).addScaledVector(Xr,d.z)),o&&(i.getVertexAttribute("normal",a,nu),i.getVertexAttribute("normal",l,iu),i.getVertexAttribute("normal",c,su),u.normal=new O().addScaledVector(nu,d.x).addScaledVector(iu,d.y).addScaledVector(su,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new O,materialIndex:0};pi.getNormal(kr,Gr,Hr,h.normal),u.face=h,u.barycoord=d}return u}class Ql extends rn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ue,u=Ue,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ou extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ms=new ve,au=new ve,$r=[],lu=new ji,Zf=new ve,qs=new Dt,Ys=new ts;class Vh extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ou(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),lu.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(lu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Ys.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),au.multiplyMatrices(n,ms),qs.matrixWorld=au,qs.raycast(t,$r);for(let o=0,a=$r.length;o<a;o++){const l=$r[o];l.instanceId=r,l.object=this,e.push(l)}$r.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ou(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ql(new Float32Array(s*this.count),s,this.count,Xl,bn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Hi=new ts,$f=new ot(.5,.5),Jr=new O;class fr{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],M=r[9],m=r[10],v=r[11],S=r[12],b=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,v-p,T-S).normalize(),s[1].setComponents(c+o,f+u,v+p,T+S).normalize(),s[2].setComponents(c+a,f+d,v+M,T+b).normalize(),s[3].setComponents(c-a,f-d,v-M,T-b).normalize(),n)s[4].setComponents(l,h,m,x).normalize(),s[5].setComponents(c-l,f-h,v-m,T-x).normalize();else if(s[4].setComponents(c-l,f-h,v-m,T-x).normalize(),e===Fn)s[5].setComponents(c+l,f+h,v+m,T+x).normalize();else if(e===dr)s[5].setComponents(l,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);const e=$f.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const cu=new ve;class jl{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fr),n[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new jl().copy(this)}}class Wh extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Io=new O,No=new O,uu=new ve,Zs=new Kl,Kr=new ts,Pa=new O,hu=new O;class Jf extends Oe{constructor(t=new Me,e=new Wh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Io.fromBufferAttribute(e,s-1),No.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Io.distanceTo(No);t.setAttribute("lineDistance",new jt(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(s),Kr.radius+=r,t.ray.intersectsSphere(Kr)===!1)return;uu.copy(s).invert(),Zs.copy(t.ray).applyMatrix4(uu);const a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let M=f,m=p-1;M<m;M+=c){const v=u.getX(M),S=u.getX(M+1),b=Qr(this,t,Zs,l,v,S,M);b&&e.push(b)}if(this.isLineLoop){const M=u.getX(p-1),m=u.getX(f),v=Qr(this,t,Zs,l,M,m,p-1);v&&e.push(v)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let M=f,m=p-1;M<m;M+=c){const v=Qr(this,t,Zs,l,M,M+1,M);v&&e.push(v)}if(this.isLineLoop){const M=Qr(this,t,Zs,l,p-1,f,p-1);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qr(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Io.fromBufferAttribute(a,s),No.fromBufferAttribute(a,r),e.distanceSqToSegment(Io,No,Pa,hu)>n)return;Pa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Pa);if(!(c<t.near||c>t.far))return{distance:c,point:hu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const du=new O,fu=new O;class Kf extends Jf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)du.fromBufferAttribute(e,s),fu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+du.distanceTo(fu);t.setAttribute("lineDistance",new jt(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xh extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pu=new ve,Rl=new Kl,jr=new ts,to=new O;class Qf extends Oe{constructor(t=new Me,e=new Xh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;pu.copy(s).invert(),Rl.copy(t.ray).applyMatrix4(pu);const a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,M=f;p<M;p++){const m=c.getX(p);to.fromBufferAttribute(d,m),mu(to,m,l,s,t,e,this)}}else{const h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,M=f;p<M;p++)to.fromBufferAttribute(d,p),mu(to,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mu(i,t,e,n,s,r,o){const a=Rl.distanceSqToPoint(i);if(a<e){const l=new O;Rl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class qh extends rn{constructor(t=[],e=Li,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class tc extends rn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cs extends rn{constructor(t,e,n=Zn,s,r,o,a=Ue,l=Ue,c,u=_i,d=1){if(u!==_i&&u!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $l(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Yh extends Cs{constructor(t,e=Zn,n=Li,s,r,o=Ue,a=Ue,l,c=_i){const u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Zh extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Fe extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function p(M,m,v,S,b,x,T,y,g,_,R){const A=x/g,I=T/_,C=x/2,L=T/2,D=y/2,N=g+1,z=_+1;let U=0,H=0;const G=new O;for(let Z=0;Z<z;Z++){const st=Z*I-L;for(let ht=0;ht<N;ht++){const Ht=ht*A-C;G[M]=Ht*S,G[m]=st*b,G[v]=D,c.push(G.x,G.y,G.z),G[M]=0,G[m]=0,G[v]=y>0?1:-1,u.push(G.x,G.y,G.z),d.push(ht/g),d.push(1-Z/_),U+=1}}for(let Z=0;Z<_;Z++)for(let st=0;st<g;st++){const ht=h+st+N*Z,Ht=h+st+N*(Z+1),Q=h+(st+1)+N*(Z+1),gt=h+(st+1)+N*Z;l.push(ht,Ht,gt),l.push(Ht,Q,gt),H+=6}a.addGroup(f,H,R),f+=H,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class $o extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new O,u=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){const f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qt extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],h=[],f=[];let p=0;const M=[],m=n/2;let v=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function S(){const x=new O,T=new O;let y=0;const g=(e-t)/n;for(let _=0;_<=r;_++){const R=[],A=_/r,I=A*(e-t)+t;for(let C=0;C<=s;C++){const L=C/s,D=L*l+a,N=Math.sin(D),z=Math.cos(D);T.x=I*N,T.y=-A*n+m,T.z=I*z,d.push(T.x,T.y,T.z),x.set(N,g,z).normalize(),h.push(x.x,x.y,x.z),f.push(L,1-A),R.push(p++)}M.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){const A=M[R][_],I=M[R+1][_],C=M[R+1][_+1],L=M[R][_+1];(t>0||R!==0)&&(u.push(A,I,L),y+=3),(e>0||R!==r-1)&&(u.push(I,C,L),y+=3)}c.addGroup(v,y,0),v+=y}function b(x){const T=p,y=new ot,g=new O;let _=0;const R=x===!0?t:e,A=x===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,m*A,0),h.push(0,A,0),f.push(.5,.5),p++;const I=p;for(let C=0;C<=s;C++){const D=C/s*l+a,N=Math.cos(D),z=Math.sin(D);g.x=R*z,g.y=m*A,g.z=R*N,d.push(g.x,g.y,g.z),h.push(0,A,0),y.x=N*.5+.5,y.y=z*.5*A+.5,f.push(y.x,y.y),p++}for(let C=0;C<s;C++){const L=T+C,D=I+C;x===!0?u.push(D,D+1,L):u.push(D+1,D,L),_+=3}c.addGroup(v,_,x===!0?1:2),v+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jn extends qt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Jn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ec extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const b=new O,x=new O,T=new O;for(let y=0;y<e.length;y+=3)f(e[y+0],b),f(e[y+1],x),f(e[y+2],T),l(b,x,T,S)}function l(S,b,x,T){const y=T+1,g=[];for(let _=0;_<=y;_++){g[_]=[];const R=S.clone().lerp(x,_/y),A=b.clone().lerp(x,_/y),I=y-_;for(let C=0;C<=I;C++)C===0&&_===y?g[_][C]=R:g[_][C]=R.clone().lerp(A,C/I)}for(let _=0;_<y;_++)for(let R=0;R<2*(y-_)-1;R++){const A=Math.floor(R/2);R%2===0?(h(g[_][A+1]),h(g[_+1][A]),h(g[_][A])):(h(g[_][A+1]),h(g[_+1][A+1]),h(g[_+1][A]))}}function c(S){const b=new O;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(S),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function u(){const S=new O;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];const x=m(S)/2/Math.PI+.5,T=v(S)/Math.PI+.5;o.push(x,1-T)}p(),d()}function d(){for(let S=0;S<o.length;S+=6){const b=o[S+0],x=o[S+2],T=o[S+4],y=Math.max(b,x,T),g=Math.min(b,x,T);y>.9&&g<.1&&(b<.2&&(o[S+0]+=1),x<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function f(S,b){const x=S*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function p(){const S=new O,b=new O,x=new O,T=new O,y=new ot,g=new ot,_=new ot;for(let R=0,A=0;R<r.length;R+=9,A+=6){S.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),x.set(r[R+6],r[R+7],r[R+8]),y.set(o[A+0],o[A+1]),g.set(o[A+2],o[A+3]),_.set(o[A+4],o[A+5]),T.copy(S).add(b).add(x).divideScalar(3);const I=m(T);M(y,A+0,S,I),M(g,A+2,b,I),M(_,A+4,x,I)}}function M(S,b,x,T){T<0&&S.x===1&&(o[b]=S.x-1),x.x===0&&x.z===0&&(o[b]=T/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function v(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.vertices,t.indices,t.radius,t.detail)}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],h=n[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ot:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new O,s=[],r=[],o=[],a=new O,l=new ve;for(let f=0;f<=t;f++){const p=f/t;s[f]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class nc extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jf extends nc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ic(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const gu=new O,vu=new O,La=new ic,Da=new ic,Ia=new ic;class sc extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(vu.subVectors(s[0],s[1]).add(s[0]),c=vu);const d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(gu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gu),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);M<1e-4&&(M=1),p<1e-4&&(p=M),m<1e-4&&(m=M),La.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,M,m),Da.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,M,m),Ia.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,M,m)}else this.curveType==="catmullrom"&&(La.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Da.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Ia.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(La.calc(l),Da.calc(l),Ia.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function xu(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function tp(i,t){const e=1-i;return e*e*t}function ep(i,t){return 2*(1-i)*i*t}function np(i,t){return i*i*t}function rr(i,t,e,n){return tp(i,t)+ep(i,e)+np(i,n)}function ip(i,t){const e=1-i;return e*e*e*t}function sp(i,t){const e=1-i;return 3*e*e*i*t}function rp(i,t){return 3*(1-i)*i*i*t}function op(i,t){return i*i*i*t}function or(i,t,e,n,s){return ip(i,t)+sp(i,e)+rp(i,n)+op(i,s)}class $h extends Qn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ap extends Qn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y),or(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jh extends Qn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lp extends Qn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kh extends Qn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qh extends Qn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y),rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jh extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(xu(a,l.x,c.x,u.x,d.x),xu(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var Uo=Object.freeze({__proto__:null,ArcCurve:jf,CatmullRomCurve3:sc,CubicBezierCurve:$h,CubicBezierCurve3:ap,EllipseCurve:nc,LineCurve:Jh,LineCurve3:lp,QuadraticBezierCurve:Kh,QuadraticBezierCurve3:Qh,SplineCurve:jh});class cp extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Uo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Fo extends cp{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Jh(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Kh(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new $h(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new jh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new nc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ar extends Fo{constructor(t){super(t),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Fo().fromJSON(s))}return this}}function up(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=td(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=mp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,d=l;for(let h=e;h<s;h+=e){const f=i[h],p=i[h+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return pr(r,o,e,a,l,c,0),o}function td(i,t,e,n,s){let r;if(s===Tp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=_u(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=_u(o/n|0,i[o],i[o+1],r);return r&&Ps(r,r.next)&&(gr(r),r=r.next),r}function $i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ps(e,e.next)||De(e.prev,e,e.next)===0)){if(gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Mp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?dp(i,n,s,r):hp(i)){t.push(l.i,i.i,c.i),gr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fp($i(i),t),pr(i,t,e,n,s,r,2)):o===2&&pp(i,t,e,n,s,r):pr($i(i),t,e,n,s,r,1);break}}}function hp(i){const t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),d=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=f&&er(s,a,r,l,o,c,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,h=o.y,f=Math.min(a,l,c),p=Math.min(u,d,h),M=Math.max(a,l,c),m=Math.max(u,d,h),v=Cl(f,p,t,e,n),S=Cl(M,m,t,e,n);let b=i.prevZ,x=i.nextZ;for(;b&&b.z>=v&&x&&x.z<=S;){if(b.x>=f&&b.x<=M&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&er(a,u,l,d,c,h,b.x,b.y)&&De(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=M&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&er(a,u,l,d,c,h,x.x,x.y)&&De(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=v;){if(b.x>=f&&b.x<=M&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&er(a,u,l,d,c,h,b.x,b.y)&&De(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=M&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&er(a,u,l,d,c,h,x.x,x.y)&&De(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function fp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ps(n,s)&&nd(n,e,e.next,s)&&mr(n,s)&&mr(s,n)&&(t.push(n.i,e.i,s.i),gr(e),gr(e.next),e=i=s),e=e.next}while(e!==i);return $i(e)}function pp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bp(o,a)){let l=id(o,a);o=$i(o,o.next),l=$i(l,l.next),pr(o,t,e,n,s,r,0),pr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function mp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=td(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yp(c))}s.sort(gp);for(let r=0;r<s.length;r++)e=vp(s[r],e);return e}function gp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function vp(i,t){const e=xp(i,t);if(!e)return t;const n=id(e,i);return $i(n,n.next),$i(e,e.next)}function xp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Ps(i,e))return e;do{if(Ps(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ed(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);mr(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&_p(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function _p(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function Mp(i,t,e,n){let s=i;do s.z===0&&(s.z=Cl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sp(s)}function Sp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Cl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function yp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ed(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function er(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ed(i,t,e,n,s,r,o,a)}function bp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!wp(i,t)&&(mr(i,t)&&mr(t,i)&&Ep(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Ps(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ps(i,t){return i.x===t.x&&i.y===t.y}function nd(i,t,e,n){const s=no(De(i,t,e)),r=no(De(i,t,n)),o=no(De(e,n,i)),a=no(De(e,n,t));return!!(s!==r&&o!==a||s===0&&eo(i,e,t)||r===0&&eo(i,n,t)||o===0&&eo(e,i,n)||a===0&&eo(e,t,n))}function eo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function no(i){return i>0?1:i<0?-1:0}function wp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&nd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function mr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function Ep(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function id(i,t){const e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _u(i,t,e,n){const s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Ap{static triangulate(t,e,n=2){return up(t,e,n)}}class ys{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ys.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Mu(t),Su(n,t);let o=t.length;e.forEach(Mu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Su(n,e[l]);const a=Ap.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Mu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Su(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Es extends Me{constructor(t=new ar([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const v=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Rp;let b,x=!1,T,y,g,_;if(v){b=v.getSpacedPoints(u),x=!0,h=!1;const q=v.isCatmullRomCurve3?v.closed:!1;T=v.computeFrenetFrames(u,q),y=new O,g=new O,_=new O}h||(m=0,f=0,p=0,M=0);const R=a.extractPoints(c);let A=R.shape;const I=R.holes;!ys.isClockWise(A)&&(A=A.reverse());for(let q=0,nt=I.length;q<nt;q++){const rt=I[q];ys.isClockWise(rt)&&(I[q]=rt.reverse())}function L(q){const rt=10000000000000001e-36;let Et=q[0];for(let bt=1;bt<=q.length;bt++){const Kt=bt%q.length,Gt=q[Kt],se=Gt.x-Et.x,ae=Gt.y-Et.y,de=se*se+ae*ae,k=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Et.x),Math.abs(Et.y)),ze=rt*k*k;if(de<=ze){q.splice(Kt,1),bt--;continue}Et=Gt}}L(A),I.forEach(L);const D=I.length,N=A;for(let q=0;q<D;q++){const nt=I[q];A=A.concat(nt)}function z(q,nt,rt){return nt||he("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(nt,rt)}const U=A.length;function H(q,nt,rt){let Et,bt,Kt;const Gt=q.x-nt.x,se=q.y-nt.y,ae=rt.x-q.x,de=rt.y-q.y,k=Gt*Gt+se*se,ze=Gt*de-se*ae;if(Math.abs(ze)>Number.EPSILON){const re=Math.sqrt(k),Se=Math.sqrt(ae*ae+de*de),vt=nt.x-se/re,Ie=nt.y+Gt/re,Wt=rt.x-de/Se,$t=rt.y+ae/Se,P=((Wt-vt)*de-($t-Ie)*ae)/(Gt*de-se*ae);Et=vt+Gt*P-q.x,bt=Ie+se*P-q.y;const w=Et*Et+bt*bt;if(w<=2)return new ot(Et,bt);Kt=Math.sqrt(w/2)}else{let re=!1;Gt>Number.EPSILON?ae>Number.EPSILON&&(re=!0):Gt<-Number.EPSILON?ae<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(de)&&(re=!0),re?(Et=-se,bt=Gt,Kt=Math.sqrt(k)):(Et=Gt,bt=se,Kt=Math.sqrt(k/2))}return new ot(Et/Kt,bt/Kt)}const G=[];for(let q=0,nt=N.length,rt=nt-1,Et=q+1;q<nt;q++,rt++,Et++)rt===nt&&(rt=0),Et===nt&&(Et=0),G[q]=H(N[q],N[rt],N[Et]);const Z=[];let st,ht=G.concat();for(let q=0,nt=D;q<nt;q++){const rt=I[q];st=[];for(let Et=0,bt=rt.length,Kt=bt-1,Gt=Et+1;Et<bt;Et++,Kt++,Gt++)Kt===bt&&(Kt=0),Gt===bt&&(Gt=0),st[Et]=H(rt[Et],rt[Kt],rt[Gt]);Z.push(st),ht=ht.concat(st)}let Ht;if(m===0)Ht=ys.triangulateShape(N,I);else{const q=[],nt=[];for(let rt=0;rt<m;rt++){const Et=rt/m,bt=f*Math.cos(Et*Math.PI/2),Kt=p*Math.sin(Et*Math.PI/2)+M;for(let Gt=0,se=N.length;Gt<se;Gt++){const ae=z(N[Gt],G[Gt],Kt);Nt(ae.x,ae.y,-bt),Et===0&&q.push(ae)}for(let Gt=0,se=D;Gt<se;Gt++){const ae=I[Gt];st=Z[Gt];const de=[];for(let k=0,ze=ae.length;k<ze;k++){const re=z(ae[k],st[k],Kt);Nt(re.x,re.y,-bt),Et===0&&de.push(re)}Et===0&&nt.push(de)}}Ht=ys.triangulateShape(q,nt)}const Q=Ht.length,gt=p+M;for(let q=0;q<U;q++){const nt=h?z(A[q],ht[q],gt):A[q];x?(g.copy(T.normals[0]).multiplyScalar(nt.x),y.copy(T.binormals[0]).multiplyScalar(nt.y),_.copy(b[0]).add(g).add(y),Nt(_.x,_.y,_.z)):Nt(nt.x,nt.y,0)}for(let q=1;q<=u;q++)for(let nt=0;nt<U;nt++){const rt=h?z(A[nt],ht[nt],gt):A[nt];x?(g.copy(T.normals[q]).multiplyScalar(rt.x),y.copy(T.binormals[q]).multiplyScalar(rt.y),_.copy(b[q]).add(g).add(y),Nt(_.x,_.y,_.z)):Nt(rt.x,rt.y,d/u*q)}for(let q=m-1;q>=0;q--){const nt=q/m,rt=f*Math.cos(nt*Math.PI/2),Et=p*Math.sin(nt*Math.PI/2)+M;for(let bt=0,Kt=N.length;bt<Kt;bt++){const Gt=z(N[bt],G[bt],Et);Nt(Gt.x,Gt.y,d+rt)}for(let bt=0,Kt=I.length;bt<Kt;bt++){const Gt=I[bt];st=Z[bt];for(let se=0,ae=Gt.length;se<ae;se++){const de=z(Gt[se],st[se],Et);x?Nt(de.x,de.y+b[u-1].y,b[u-1].x+rt):Nt(de.x,de.y,d+rt)}}}mt(),Rt();function mt(){const q=s.length/3;if(h){let nt=0,rt=U*nt;for(let Et=0;Et<Q;Et++){const bt=Ht[Et];kt(bt[2]+rt,bt[1]+rt,bt[0]+rt)}nt=u+m*2,rt=U*nt;for(let Et=0;Et<Q;Et++){const bt=Ht[Et];kt(bt[0]+rt,bt[1]+rt,bt[2]+rt)}}else{for(let nt=0;nt<Q;nt++){const rt=Ht[nt];kt(rt[2],rt[1],rt[0])}for(let nt=0;nt<Q;nt++){const rt=Ht[nt];kt(rt[0]+U*u,rt[1]+U*u,rt[2]+U*u)}}n.addGroup(q,s.length/3-q,0)}function Rt(){const q=s.length/3;let nt=0;ft(N,nt),nt+=N.length;for(let rt=0,Et=I.length;rt<Et;rt++){const bt=I[rt];ft(bt,nt),nt+=bt.length}n.addGroup(q,s.length/3-q,1)}function ft(q,nt){let rt=q.length;for(;--rt>=0;){const Et=rt;let bt=rt-1;bt<0&&(bt=q.length-1);for(let Kt=0,Gt=u+m*2;Kt<Gt;Kt++){const se=U*Kt,ae=U*(Kt+1),de=nt+Et+se,k=nt+bt+se,ze=nt+bt+ae,re=nt+Et+ae;V(de,k,ze,re)}}}function Nt(q,nt,rt){l.push(q),l.push(nt),l.push(rt)}function kt(q,nt,rt){$(q),$(nt),$(rt);const Et=s.length/3,bt=S.generateTopUV(n,s,Et-3,Et-2,Et-1);ut(bt[0]),ut(bt[1]),ut(bt[2])}function V(q,nt,rt,Et){$(q),$(nt),$(Et),$(nt),$(rt),$(Et);const bt=s.length/3,Kt=S.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);ut(Kt[0]),ut(Kt[1]),ut(Kt[3]),ut(Kt[1]),ut(Kt[2]),ut(Kt[3])}function $(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function ut(q){r.push(q.x),r.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Uo[s.type]().fromJSON(s)),new Es(n,t.options)}}const Rp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ot(r,o),new ot(a,l),new ot(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[s*3],f=t[s*3+1],p=t[s*3+2],M=t[r*3],m=t[r*3+1],v=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-d),new ot(h,1-p),new ot(M,1-v)]:[new ot(a,1-l),new ot(u,1-d),new ot(f,1-p),new ot(m,1-v)]}};function Cp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ls extends ec{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ls(t.radius,t.detail)}}class rc extends Me{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,d=new O,h=new ot,f=new O,p=new O,M=new O;let m=0,v=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,v=t[S+1].y-t[S].y,f.x=v*1,f.y=-m,f.z=v*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=t[S+1].x-t[S].x,v=t[S+1].y-t[S].y,f.x=v*1,f.y=-m,f.z=v*0,p.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(p)}for(let S=0;S<=e;S++){const b=n+S*u*s,x=Math.sin(b),T=Math.cos(b);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*x,d.y=t[y].y,d.z=t[y].x*T,o.push(d.x,d.y,d.z),h.x=S/e,h.y=y/(t.length-1),a.push(h.x,h.y);const g=l[3*y+0]*x,_=l[3*y+1],R=l[3*y+0]*T;c.push(g,_,R)}}for(let S=0;S<e;S++)for(let b=0;b<t.length-1;b++){const x=b+S*t.length,T=x,y=x+t.length,g=x+t.length+1,_=x+1;r.push(T,y,_),r.push(g,_,y)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.points,t.segments,t.phiStart,t.phiLength)}}class gn extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,h=e/l,f=[],p=[],M=[],m=[];for(let v=0;v<u;v++){const S=v*h-o;for(let b=0;b<c;b++){const x=b*d-r;p.push(x,-S,0),M.push(0,0,1),m.push(b/a),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let S=0;S<a;S++){const b=S+c*v,x=S+c*(v+1),T=S+1+c*(v+1),y=S+1+c*v;f.push(b,x,y),f.push(x,T,y)}this.setIndex(f),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(M,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ji extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new O,h=new O,f=[],p=[],M=[],m=[];for(let v=0;v<=n;v++){const S=[],b=v/n,x=o+b*a,T=t*Math.cos(x),y=Math.sqrt(t*t-T*T);let g=0;v===0&&o===0?g=.5/e:v===n&&l===Math.PI&&(g=-.5/e);for(let _=0;_<=e;_++){const R=_/e,A=s+R*r;d.x=-y*Math.cos(A),d.y=T,d.z=y*Math.sin(A),p.push(d.x,d.y,d.z),h.copy(d).normalize(),M.push(h.x,h.y,h.z),m.push(R+g,1-b),S.push(c++)}u.push(S)}for(let v=0;v<n;v++)for(let S=0;S<e;S++){const b=u[v][S+1],x=u[v][S],T=u[v+1][S],y=u[v+1][S+1];(v!==0||o>0)&&f.push(b,x,y),(v!==n-1||l<Math.PI)&&f.push(x,T,y)}this.setIndex(f),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(M,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Yn extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],d=[],h=new O,f=new O,p=new O;for(let M=0;M<=n;M++){const m=o+M/n*a;for(let v=0;v<=s;v++){const S=v/s*r;f.x=(t+e*Math.cos(m))*Math.cos(S),f.y=(t+e*Math.cos(m))*Math.sin(S),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(S),h.y=t*Math.sin(S),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(v/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){const v=(s+1)*M+m-1,S=(s+1)*(M-1)+m-1,b=(s+1)*(M-1)+m,x=(s+1)*M+m;l.push(v,S,x),l.push(S,b,x)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class oc extends Me{constructor(t=new Qh(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new O,l=new O,c=new ot;let u=new O;const d=[],h=[],f=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function M(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),S(),v()}function m(b){u=t.getPointAt(b/e,u);const x=o.normals[b],T=o.binormals[b];for(let y=0;y<=s;y++){const g=y/s*Math.PI*2,_=Math.sin(g),R=-Math.cos(g);l.x=R*x.x+_*T.x,l.y=R*x.y+_*T.y,l.z=R*x.z+_*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function v(){for(let b=1;b<=e;b++)for(let x=1;x<=s;x++){const T=(s+1)*(b-1)+(x-1),y=(s+1)*b+(x-1),g=(s+1)*b+x,_=(s+1)*(b-1)+x;p.push(T,y,_),p.push(y,g,_)}}function S(){for(let b=0;b<=e;b++)for(let x=0;x<=s;x++)c.x=b/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new oc(new Uo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(yu(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yu(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){const t={};for(let e=0;e<i.length;e++){const n=Ds(i[e]);for(const s in n)t[s]=n[s]}return t}function yu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Lp={clone:Ds,merge:ln};var Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new At().setHex(s.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Np extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ge extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Up extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fp extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Jo extends Oe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Op extends Jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Na=new ve,bu=new O,wu=new O;class ac{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Na,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const io=new O,so=new Us,kn=new O;class rd extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(io,so,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(io,so,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const wi=new O,Eu=new ot,Tu=new ot;class yn extends rd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lo*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Eu,Tu),e.subVectors(Tu,Eu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ra*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Bp extends ac{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Lo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class zp extends Jo{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class kp extends ac{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}}class Ko extends Jo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class od extends rd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gp extends ac{constructor(){super(new od(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Au extends Jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Gp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const gs=-90,vs=1;class lc extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(gs,vs,t,e);s.layers=this.layers,this.add(s);const r=new yn(gs,vs,t,e);r.layers=this.layers,this.add(r);const o=new yn(gs,vs,t,e);o.layers=this.layers,this.add(o);const a=new yn(gs,vs,t,e);a.layers=this.layers,this.add(a);const l=new yn(gs,vs,t,e);l.layers=this.layers,this.add(l);const c=new yn(gs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Hp extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Ru(i,t,e,n){const s=Vp(n);switch(e){case Ah:return i*t;case Xl:return i*t/s.components*s.byteLength;case ql:return i*t/s.components*s.byteLength;case Zi:return i*t*2/s.components*s.byteLength;case Yl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case Zl:return i*t*4/s.components*s.byteLength;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:case ja:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:case Eo:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ml:case Sl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case To:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case mn:case bh:return{byteLength:1,components:1};case hr:case wh:case $n:return{byteLength:2,components:1};case Vl:case Wl:return{byteLength:2,components:4};case Zn:case Hl:case bn:return{byteLength:4,components:1};case Eh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);function ad(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wp(i){const t=new WeakMap;function e(l,c){const u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){const d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){const M=h[f],m=h[p];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,M=h.length;p<M;p++){const m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,r0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p0=`#define PI 3.141592653589793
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
} // validated`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,H0=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,V0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cm=`float getShadowMask() {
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,Qm=`#define DISTANCE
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
}`,jm=`#define DISTANCE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`uniform float scale;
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,dg=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,pg=`#define STANDARD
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
}`,mg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,gg=`#define TOON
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
}`,vg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,_g=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:Zp,alphatest_fragment:$p,alphatest_pars_fragment:Jp,aomap_fragment:Kp,aomap_pars_fragment:Qp,batching_pars_vertex:jp,batching_vertex:t0,begin_vertex:e0,beginnormal_vertex:n0,bsdfs:i0,iridescence_fragment:s0,bumpmap_pars_fragment:r0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:a0,clipping_planes_pars_vertex:l0,clipping_planes_vertex:c0,color_fragment:u0,color_pars_fragment:h0,color_pars_vertex:d0,color_vertex:f0,common:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:v0,emissivemap_fragment:x0,emissivemap_pars_fragment:_0,colorspace_fragment:M0,colorspace_pars_fragment:S0,envmap_fragment:y0,envmap_common_pars_fragment:b0,envmap_pars_fragment:w0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:F0,envmap_vertex:T0,fog_vertex:A0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:P0,gradientmap_pars_fragment:L0,lightmap_pars_fragment:D0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:N0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:z0,lights_phong_pars_fragment:k0,lights_physical_fragment:G0,lights_physical_pars_fragment:H0,lights_fragment_begin:V0,lights_fragment_maps:W0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:J0,map_fragment:K0,map_pars_fragment:Q0,map_particle_fragment:j0,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:om,morphtarget_vertex:am,normal_fragment_begin:lm,normal_fragment_maps:cm,normal_pars_fragment:um,normal_pars_vertex:hm,normal_vertex:dm,normalmap_pars_fragment:fm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:vm,opaque_fragment:xm,packing:_m,premultiplied_alpha_fragment:Mm,project_vertex:Sm,dithering_fragment:ym,dithering_pars_fragment:bm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Rm,shadowmask_pars_fragment:Cm,skinbase_vertex:Pm,skinning_pars_vertex:Lm,skinning_vertex:Dm,skinnormal_vertex:Im,specularmap_fragment:Nm,specularmap_pars_fragment:Um,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:Bm,transmission_pars_fragment:zm,uv_pars_fragment:km,uv_pars_vertex:Gm,uv_vertex:Hm,worldpos_vertex:Vm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:$m,depth_vert:Jm,depth_frag:Km,distance_vert:Qm,distance_frag:jm,equirect_vert:tg,equirect_frag:eg,linedashed_vert:ng,linedashed_frag:ig,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:og,meshlambert_frag:ag,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:ug,meshnormal_frag:hg,meshphong_vert:dg,meshphong_frag:fg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:vg,points_vert:xg,points_frag:_g,shadow_vert:Mg,shadow_frag:Sg,sprite_vert:yg,sprite_frag:bg};class cc extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:bs});r.uniforms.tEquirect.value=e;const o=new Dt(s,r),a=e.minFilter;return e.minFilter===As&&(e.minFilter=sn),new lc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ld{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lc(1,10,null),this._boxMesh=new Dt(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Oo(i,t,e){return new cc(i,{minFilter:As,generateMipmaps:t,type:$n,colorSpace:Ao,depthBuffer:e})}function Fs(i,t,e){return new En({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:hn,blending:bs,depthTest:!1,depthWrite:!1})}function Cu(i){return Fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Pu(i){return Fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const wg=256,Lu=256,Eg=512;class Tg{constructor(t){this._cubeMapGenerator=new ld(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Al(6/r),16),wg),a=Math.min(2*o,Lu),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Oo(o,!1,!1),n.texture.minFilter=sn);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ag());const h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Li||t.mapping===Yi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Al(s),Lu),Eg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Ag(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Lt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Vn={basic:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:ln([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:ln([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new At(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:ln([Lt.points,Lt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:ln([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:ln([Lt.common,Lt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:ln([Lt.sprite,Lt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:ln([Lt.common,Lt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:ln([Lt.lights,Lt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Vn.physical={uniforms:ln([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const ro={r:0,b:0,g:0},Rg=new ve,cd=new Jt;cd.set(-1,0,0,0,1,0,0,0,1);function Cg(i,t,e,n,s,r){const o=new At(0);let a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function M(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){const g=y.mapping;(g===Li||g===Yi||g===mo||g===go)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(T):y=t.get(y)}return y}function m(T){const y=T.background;let g=f.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g));const _=T.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==_){const R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Tg(i)),g.renderTarget=p.fromTexture(y,_,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function v(T){let y=!1;const g=M(T);g===null?b(o,a):g&&g.isColor&&(b(g,1),y=!0);const _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,y){const g=M(y);g&&g.isCubeTexture?(c===void 0&&(c=new Dt(new Fe(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Ds(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cd),c.material.toneMapped=ce.getTransfer(g.colorSpace)!==xe,(u!==g||d!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Dt(new gn(2,2),new En({name:"BackgroundMaterial",uniforms:Ds(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ce.getTransfer(g.colorSpace)!==xe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,y){T.getRGB(ro,sd(i)),e.buffers.color.setClear(ro.r,ro.g,ro.b,y,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),a=y,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,b(o,a)},render:v,addToRenderList:S,dispose:x}}function Pg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(I,C,L,D,N){let z=!1;const U=d(I,D,L,C);r!==U&&(r=U,c(r.object)),z=f(I,D,L,N),z&&p(I,D,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(I,C,L,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function d(I,C,L,D){const N=D.wireframe===!0;let z=n[C.id];z===void 0&&(z={},n[C.id]=z);const U=I.isInstancedMesh===!0?I.id:0;let H=z[U];H===void 0&&(H={},z[U]=H);let G=H[L.id];G===void 0&&(G={},H[L.id]=G);let Z=G[N];return Z===void 0&&(Z=h(l()),G[N]=Z),Z}function h(I){const C=[],L=[],D=[];for(let N=0;N<e;N++)C[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,C,L,D){const N=r.attributes,z=C.attributes;let U=0;const H=L.getAttributes();for(const G in H)if(H[G].location>=0){const st=N[G];let ht=z[G];if(ht===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),st===void 0||st.attribute!==ht||ht&&st.data!==ht.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function p(I,C,L,D){const N={},z=C.attributes;let U=0;const H=L.getAttributes();for(const G in H)if(H[G].location>=0){let st=z[G];st===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(st=I.instanceColor));const ht={};ht.attribute=st,st&&st.data&&(ht.data=st.data),N[G]=ht,U++}r.attributes=N,r.attributesNum=U,r.index=D}function M(){const I=r.newAttributes;for(let C=0,L=I.length;C<L;C++)I[C]=0}function m(I){v(I,0)}function v(I,C){const L=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;L[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),N[I]!==C&&(i.vertexAttribDivisor(I,C),N[I]=C)}function S(){const I=r.newAttributes,C=r.enabledAttributes;for(let L=0,D=C.length;L<D;L++)C[L]!==I[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function b(I,C,L,D,N,z,U){U===!0?i.vertexAttribIPointer(I,C,L,N,z):i.vertexAttribPointer(I,C,L,D,N,z)}function x(I,C,L,D){M();const N=D.attributes,z=L.getAttributes(),U=C.defaultAttributeValues;for(const H in z){const G=z[H];if(G.location>=0){let Z=N[H];if(Z===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){const st=Z.normalized,ht=Z.itemSize,Ht=t.get(Z);if(Ht===void 0)continue;const Q=Ht.buffer,gt=Ht.type,mt=Ht.bytesPerElement,Rt=gt===i.INT||gt===i.UNSIGNED_INT||Z.gpuType===Hl;if(Z.isInterleavedBufferAttribute){const ft=Z.data,Nt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,kt=Z.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let V=0;V<G.locationSize;V++)v(G.location+V,ft.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let V=0;V<G.locationSize;V++)m(G.location+V);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let V=0;V<G.locationSize;V++)b(G.location+V,ht/G.locationSize,gt,st,Nt*mt,(kt+ht/G.locationSize*V)*mt,Rt)}else{if(Z.isInstancedBufferAttribute){for(let ft=0;ft<G.locationSize;ft++)v(G.location+ft,Z.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ft=0;ft<G.locationSize;ft++)m(G.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ft=0;ft<G.locationSize;ft++)b(G.location+ft,ht/G.locationSize,gt,st,ht*mt,ht/G.locationSize*ft*mt,Rt)}}else if(U!==void 0){const st=U[H];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(G.location,st);break;case 3:i.vertexAttrib3fv(G.location,st);break;case 4:i.vertexAttrib4fv(G.location,st);break;default:i.vertexAttrib1fv(G.location,st)}}}}S()}function T(){R();for(const I in n){const C=n[I];for(const L in C){const D=C[L];for(const N in D){const z=D[N];for(const U in z)u(z[U].object),delete z[U];delete D[N]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;const C=n[I.id];for(const L in C){const D=C[L];for(const N in D){const z=D[N];for(const U in z)u(z[U].object),delete z[U];delete D[N]}}delete n[I.id]}function g(I){for(const C in n){const L=n[C];for(const D in L){const N=L[D];if(N[I.id]===void 0)continue;const z=N[I.id];for(const U in z)u(z[U].object),delete z[U];delete N[I.id]}}}function _(I){for(const C in n){const L=n[C],D=I.isInstancedMesh===!0?I.id:0,N=L[D];if(N!==void 0){for(const z in N){const U=N[z];for(const H in U)u(U[H].object),delete U[H];delete N[z]}delete L[D],Object.keys(L).length===0&&delete n[C]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function Lg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Un&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const _=g===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==mn&&g!==bn&&!_&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:x,maxSamples:T,samples:y}}function Ig(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ci,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const p=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,v=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{const S=r?0:n,b=S*4;let x=v.clippingState||null;l.value=x,x=u(p,h,b,f);for(let T=0;T!==b;++T)x[T]=e[T];v.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){const M=d!==null?d.length:0;let m=null;if(M!==0){if(m=l.value,p!==!0||m===null){const v=f+M*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<v)&&(m=new Float32Array(v));for(let b=0,x=f;b!==M;++b,x+=4)o.copy(d[b]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}const Du=256,Ng=3,Ug=20,ud=256,hd=16,Fg=3,Og=new O,Bg=new At;class Bo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ld(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Og}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Bg));const m=new lc(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Du,Al(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===Yi?this._setSize(t.image.length===0?Du:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Oo(t,!1,!1),n=Math.log2(t)-Ng;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zg(),this._integrationMaterial=kg());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hd);for(let o=0;o<=n;o++){const a=Bo.lodToRoughness(o,n);if(o>n-Fg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(ud*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function zg(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kg(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gg(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ug}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===mo||f===go)if(t.has(h)){const p=t.get(h).texture;return a(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const M=new cc(p.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",c),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,p=f===mo||f===go,M=f===Li||f===Yi;if(p||M){let m=e.get(h);const v=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return n===null&&(n=new Bo(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const S=h.image;return p&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new Bo(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===mo?h.mapping=Li:f===go&&(h.mapping=Yi),h}function l(h){let f=0;const p=6;for(let M=0;M<p;M++)h[M]!==void 0&&f++;return f===p}function c(h){const f=h.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Vg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function Wg(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const M=r.get(p);M&&(t.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function u(p){const M=p.attributes;for(const m in M)t.update(M[m],i.ARRAY_BUFFER)}function d(p){const M=p.index,m=p.attributes.position;let v=0;if(m===void 0)return;const S=M!==null?M.count:m.count-1,b=m.count>=65535?kh:zh,x=new b(Math.ceil(S/3)*6,1),T=x.array;if(M!==null){const g=M.array;v=M.version;for(let _=0,R=0;_<S;_+=3){const A=g[_+0],I=g[_+1],C=g[_+2];T[R++]=A,T[R++]=I,T[R++]=I,T[R++]=C,T[R++]=C,T[R++]=A}}else{v=m.version;for(let g=0,_=0;g<S;g+=3){const R=g+0,A=g+1,I=g+2;T[_++]=R,T[_++]=A,T[_++]=A,T[_++]=I,T[_++]=I,T[_++]=R}}x.version=v;const y=r.get(p);y&&t.remove(y),r.set(p,x)}function h(p){const M=r.get(p);if(M){const m=p.index;m!==null&&M.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in s){const M=s[p].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Xg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let M=0;for(let m=0;m<f;m++)M+=h[m];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yg(i,t,e){const n=new WeakMap,s=new Re;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let A=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",A)};var f=A;h!==void 0&&h.texture.dispose();const p=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),M===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,y=1;T>t.maxTextureSize&&(y=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const g=new Float32Array(T*y*4*d),_=new Fh(g,T,y,d);_.type=bn,_.needsUpdate=!0;const R=x*4;for(let I=0;I<d;I++){const C=v[I],L=S[I],D=b[I],N=T*y*4*I;for(let z=0;z<C.count;z++){const U=z*R;p===!0&&(s.fromBufferAttribute(C,z),g[N+U+0]=s.x,g[N+U+1]=s.y,g[N+U+2]=s.z,g[N+U+3]=0),M===!0&&(s.fromBufferAttribute(L,z),g[N+U+4]=s.x,g[N+U+5]=s.y,g[N+U+6]=s.z,g[N+U+7]=0),m===!0&&(s.fromBufferAttribute(D,z),g[N+U+8]=s.x,g[N+U+9]=s.y,g[N+U+10]=s.z,g[N+U+11]=D.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new ot(T,y)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const M=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Zg(i,t,e,n,s){let r=new WeakMap;function o(c){const u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const $g={[gh]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[xh]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[Sh]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function Jg(i,t,e,n,s,r){const o=new qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Me;u.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new jt([0,2,0,0,2,0],2));const d=new Np({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Dt(u,d),f=new od(-1,1,1,-1,0,1);let p=null,M=null,m=!1,v,S=null,b=[],x=!1,T=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let _=0;_<b.length;_++){const R=b[_];R.setSize&&R.setSize(y,g)}},this.setEffects=function(y){b=y,x=b.length>0&&b[0].isRenderPass===!0;const g=o.width,_=o.height;b.length>0&&a===null&&(a=new qn(g,_,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new qn(g,_,{type:$n,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&b.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Cs(g,_),r===!0&&(c.format=di,c.type=Rs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<b.length;A++){const I=b[A];I.setSize&&I.setSize(g,_),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===vi&&b.length===0)return!1;if(S=g,g!==null){const _=g.width,R=g.height;(o.width!==_||o.height!==R)&&this.setSize(_,R)}return x===!1&&y.setRenderTarget(o),v=y.toneMapping,y.toneMapping=vi,!0},this.hasRenderPass=function(){return x},this.end=function(y){y.toneMapping=v,m=!0;const g=performance.now(),_=(g-T)/1e3;T=g;let R=o,A=a;for(let I=0;I<b.length;I++){const C=b[I];C.enabled!==!1&&(C.render(y,A,R,_),C.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(p!==y.outputColorSpace||M!==y.toneMapping){p=y.outputColorSpace,M=y.toneMapping,d.defines={},ce.getTransfer(p)===xe&&(d.defines.SRGB_TRANSFER="");const I=$g[M];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(S),y.render(h,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const dd=new rn,fd=new Cs(1,1),pd=new Yh(1),md=new Fh,gd=new Pf,vd=new qh,Iu=[],Nu=[],Uu=new Float32Array(16),Fu=new Float32Array(9),Ou=new Float32Array(4);function Os(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qo(i,t){let e=Nu[t];e===void 0&&(e=new Int32Array(t),Nu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function jg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function ev(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Ou.set(n),i.uniformMatrix2fv(this.addr,!1,Ou),Xe(e,n)}}function nv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Fu.set(n),i.uniformMatrix3fv(this.addr,!1,Fu),Xe(e,n)}}function iv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),Xe(e,n)}}function sv(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function lv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function uv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function jo(i){return i.version===0&&(i.compareFunction=Lh,i.needsUpdate=!0),i}function dv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jo(fd):r=dd,e.setTexture2D(t||r,s)}function fv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gd,s)}function pv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jo(pd):r=vd,e.setTextureCube(t||r,s)}function mv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||md,s)}function gv(i){switch(i){case 5126:return Kg;case 35664:return Qg;case 35665:return jg;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return uv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function vv(i,t){i.uniform1fv(this.addr,t)}function xv(i,t){const e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function _v(i,t){const e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function Mv(i,t){const e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function Sv(i,t){const e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yv(i,t){const e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bv(i,t){const e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wv(i,t){i.uniform1iv(this.addr,t)}function Ev(i,t){i.uniform2iv(this.addr,t)}function Tv(i,t){i.uniform3iv(this.addr,t)}function Av(i,t){i.uniform4iv(this.addr,t)}function Rv(i,t){i.uniform1uiv(this.addr,t)}function Cv(i,t){i.uniform2uiv(this.addr,t)}function Pv(i,t){i.uniform3uiv(this.addr,t)}function Lv(i,t){i.uniform4uiv(this.addr,t)}function Dv(i,t,e){const n=this.cache,s=t.length,r=Qo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jo(fd):o=dd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Iv(i,t,e){const n=this.cache,s=t.length,r=Qo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gd,r[o])}function Nv(i,t,e){const n=this.cache,s=t.length,r=Qo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jo(pd):o=vd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Uv(i,t,e){const n=this.cache,s=t.length,r=Qo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||md,r[o])}function Fv(i){switch(i){case 5126:return vv;case 35664:return xv;case 35665:return _v;case 35666:return Mv;case 35674:return Sv;case 35675:return yv;case 35676:return bv;case 5124:case 35670:return wv;case 35667:case 35671:return Ev;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Uv}}class Ov{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}}class Bv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}}class zv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function Bu(i,t){i.seq.push(t),i.map[t.id]=t}function kv(i,t,e){const n=i.name,s=n.length;for(Ua.lastIndex=0;;){const r=Ua.exec(n),o=Ua.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bu(e,c===void 0?new Ov(a,i,t):new Bv(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new zv(a),Bu(e,d)),e=d}}}class So{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);kv(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function zu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Gv=37297;let Hv=0;function Vv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ku=new Jt;function Wv(i){ce._getMatrix(ku,ce.workingColorSpace,i);const t=`mat3( ${ku.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Ro:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vv(i.getShaderSource(t),a)}else return r}function Xv(i,t){const e=Wv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qv={[gh]:"Linear",[vh]:"Reinhard",[xh]:"Cineon",[Gl]:"ACESFilmic",[Mh]:"AgX",[Sh]:"Neutral",[_h]:"Custom"};function Yv(i,t){const e=qv[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const oo=new O;function Zv(){ce.getLuminanceCoefficients(oo);const i=oo.x.toFixed(4),t=oo.y.toFixed(4),e=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function Jv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function nr(i){return i!==""}function Hu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(i){return i.replace(Qv,jv)}function jv(i,t){const e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ll(e)}const tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(i){return i.replace(tx,ex)}function ex(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const nx={[ir]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function ix(i){return nx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sx={[Yi]:"ENVMAP_MODE_REFRACTION"};function rx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ox={[mh]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ox[i.combine]||"ENVMAP_BLENDING_NONE"}function lx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=ix(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rx(e),d=ax(e),h=$v(e),f=Jv(r),p=s.createProgram();let M,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(nr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(nr).join(`
`),m.length>0&&(m+=`
`)):(M=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),m=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?ne.tonemapping_pars_fragment:"",e.toneMapping!==vi?Yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Xv("linearToOutputTexel",e.outputColorSpace),Zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=Ll(o),o=Hu(o,e),o=Vu(o,e),a=Ll(a),a=Hu(a,e),a=Vu(a,e),o=Wu(o),a=Wu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=v+M+o,b=v+m+a,x=zu(s,s.VERTEX_SHADER,S),T=zu(s,s.FRAGMENT_SHADER,b);s.attachShader(p,x),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(T)||"",D=I.trim(),N=C.trim(),z=L.trim();let U=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,T);else{const G=Gu(s,x,"vertex"),Z=Gu(s,T,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+G+`
`+Z)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(N===""||z==="")&&(H=!1);H&&(A.diagnostics={runnable:U,programLog:D,vertexShader:{log:N,prefix:M},fragmentShader:{log:z,prefix:m}})}s.deleteShader(x),s.deleteShader(T),g=new So(s,p),_=Kv(s,p)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let _;this.getAttributes=function(){return _===void 0&&y(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Gv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=T,this}let cx=0;class ux{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new hx(t),e.set(t,n)),n}}class hx{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}}function dx(i){return i===Zi||i===Eo||i===To}function fx(i,t,e,n,s,r){const o=new Oh,a=new ux,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,_,R,A,I,C){const L=A.fog,D=I.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=t.get(g.envMap||N,z),H=h[g.type];let G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&Zt("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));const Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,st=Z!==void 0?Z.length:0;let ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let Ht,Q,gt,mt;if(H){const Pt=Vn[H];Ht=Pt.vertexShader,Q=Pt.fragmentShader}else{Ht=g.vertexShader,Q=g.fragmentShader;const Pt=a.getVertexShaderStage(g),ee=a.getFragmentShaderStage(g);a.update(g,Pt,ee),gt=Pt.id,mt=ee.id}const Rt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,kt=I.isBatchedMesh===!0,V=!!g.map,$=!!g.matcap,ut=!!U,q=ut&&U.isPMREMTexture===!0,nt=!!g.aoMap,rt=!!g.lightMap,Et=!!g.bumpMap&&g.wireframe===!1,bt=!!g.normalMap,Kt=!!g.displacementMap,Gt=!!g.emissiveMap,se=!!g.metalnessMap,ae=!!g.roughnessMap,de=g.anisotropy>0,k=g.clearcoat>0,ze=g.diffuseRoughness>0,re=g.dispersion>0,Se=g.retroreflectivity>0,vt=g.iridescence>0,Ie=g.sheen>0,Wt=g.transmission>0,$t=de&&!!g.anisotropyMap,P=k&&!!g.clearcoatMap,w=k&&!!g.clearcoatNormalMap,W=k&&!!g.clearcoatRoughnessMap,at=ze&&!!g.diffuseRoughnessMap,it=vt&&!!g.iridescenceMap,xt=vt&&!!g.iridescenceThicknessMap,Mt=Ie&&!!g.sheenColorMap,tt=Ie&&!!g.sheenRoughnessMap,et=!!g.specularMap,_t=!!g.specularColorMap,Ut=!!g.specularIntensityMap,F=Wt&&!!g.transmissionMap,j=Wt&&!!g.thicknessMap,lt=!!g.gradientMap,pt=!!g.alphaMap,Tt=g.alphaTest>0,Ct=!!g.alphaHash,Xt=!!g.extensions;let ct=vi;g.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(ct=i.toneMapping);const te=q?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,zt={shaderID:H,shaderType:g.type,shaderName:g.name,vertexShader:Ht,fragmentShader:Q,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:mt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:kt,batchingColor:kt&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:V,matcap:$,envMap:ut,envMapMode:ut&&U.mapping,envMapPMREM:q,envMapMaxLod:q?te.length-1:null,envMapSize:q?te[0].width:null,aoMap:nt,lightMap:rt,bumpMap:Et,normalMap:bt,displacementMap:Kt,emissiveMap:Gt,normalMapObjectSpace:bt&&g.normalMapType===ff,normalMapTangentSpace:bt&&g.normalMapType===Tl,packedNormalMap:bt&&g.normalMapType===Tl&&dx(g.normalMap.format),metalnessMap:se,roughnessMap:ae,anisotropy:de,anisotropyMap:$t,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:ze,diffuseRoughnessMap:at,dispersion:re,retroreflection:Se,iridescence:vt,iridescenceMap:it,iridescenceThicknessMap:xt,sheen:Ie,sheenColorMap:Mt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:_t,specularIntensityMap:Ut,transmission:Wt,transmissionMap:F,thicknessMap:j,gradientMap:lt,opaque:g.transparent===!1&&g.blending===sr&&g.alphaToCoverage===!1,alphaMap:pt,alphaTest:Tt,alphaHash:Ct,combine:g.combine,mapUv:V&&f(g.map.channel),aoMapUv:nt&&f(g.aoMap.channel),lightMapUv:rt&&f(g.lightMap.channel),bumpMapUv:Et&&f(g.bumpMap.channel),normalMapUv:bt&&f(g.normalMap.channel),displacementMapUv:Kt&&f(g.displacementMap.channel),emissiveMapUv:Gt&&f(g.emissiveMap.channel),metalnessMapUv:se&&f(g.metalnessMap.channel),roughnessMapUv:ae&&f(g.roughnessMap.channel),anisotropyMapUv:$t&&f(g.anisotropyMap.channel),clearcoatMapUv:P&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(g.sheenRoughnessMap.channel),specularMapUv:et&&f(g.specularMap.channel),specularColorMapUv:_t&&f(g.specularColorMap.channel),specularIntensityMapUv:Ut&&f(g.specularIntensityMap.channel),transmissionMapUv:F&&f(g.transmissionMap.channel),thicknessMapUv:j&&f(g.thicknessMap.channel),alphaMapUv:pt&&f(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(bt||de),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(V||pt),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&bt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ht,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:V&&g.map.isVideoTexture===!0&&ce.getTransfer(g.map.colorSpace)===xe,decodeVideoTextureEmissive:Gt&&g.emissiveMap.isVideoTexture===!0&&ce.getTransfer(g.emissiveMap.colorSpace)===xe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===He,flipSided:g.side===hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&g.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function M(g){const _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(const R in g.defines)_.push(R),_.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(_,g),v(_,g)),_.push(g.customProgramCacheKey),_.join()}function m(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function v(g,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function S(g){const _=h[g.type];let R;if(_){const A=Vn[_];R=Lp.clone(A.uniforms)}else R=g.uniforms;return R}function b(g,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new lx(i,_,g,s),c.push(R),u.set(_,R)),R}function x(g){if(--g.usedTimes===0){const _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:S,acquireProgram:b,releaseProgram:x,releaseShaderCache:T,programs:c,dispose:y}}function px(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,M,m,v){let S=i[t];return S===void 0?(S={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:m,group:v},i[t]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=p,S.materialVariant=o(h),S.groupOrder=M,S.renderOrder=h.renderOrder,S.z=m,S.group=v),t++,S}function l(h,f,p,M,m,v,S){S.reversedDepth===!0&&(m=-m);const b=a(h,f,p,M,m,v);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(h,f,p,M,m,v){const S=a(h,f,p,M,m,v);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function u(h,f){e.length>1&&e.sort(h||mx),n.length>1&&n.sort(f||qu),s.length>1&&s.sort(f||qu)}function d(){for(let h=t,f=i.length;h<f;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function gx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Yu,i.set(n,[o])):s>=r.length?(o=new Yu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new At};break;case"SpotLight":e={position:new O,direction:new O,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function xx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let _x=0;function Mx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sx(i){const t=new vx,e=xx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ve,o=new ve;function a(c){let u=0,d=0,h=0,f=0,p=0,M=0,m=0,v=0,S=0,b=0,x=0,T=0,y=0,g=0,_=0,R=0;c.sort(Mx);for(let I=0,C=c.length;I<C;I++){const L=c[I],D=L.color,N=L.intensity,z=L.distance;let U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Zi?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=D.r*N,d+=D.g*N,h+=D.b*N;else if(L.isSunLight){const H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,Z=e.get(L);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=U;const st=G.getViewportCount();for(let ht=0;ht<st;ht++)n.sunShadowMatrix[M+ht]=G.getMatrix(ht),n.sunShadowCascade[M+ht]=G._cascadeData[ht];M+=st,p++}n.sun[f]=H,f++}else if(L.isDirectionalLight){const H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,Z=e.get(L);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=L.shadow.matrix,T++}n.directional[m]=H,m++}else if(L.isSpotLight){const H=t.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(D).multiplyScalar(N),H.distance=z,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[S]=H;const G=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,G.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[S]=G.matrix,L.castShadow){const Z=e.get(L);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.spotShadow[S]=Z,n.spotShadowMap[S]=U,g++}S++}else if(L.isRectAreaLight){const H=t.get(L);H.color.copy(D).multiplyScalar(N),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=H,b++}else if(L.isPointLight){const H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const G=L.shadow,Z=e.get(L);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,n.pointShadow[v]=Z,n.pointShadowMap[v]=U,n.pointShadowMatrix[v]=L.shadow.matrix,y++}n.point[v]=H,v++}else if(L.isHemisphereLight){const H=t.get(L);H.skyColor.copy(L.color).multiplyScalar(N),H.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[x]=H,x++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==v||A.spotLength!==S||A.rectAreaLength!==b||A.hemiLength!==x||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==y||A.numSpotShadows!==g||A.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=b,n.point.length=v,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=m,A.pointLength=v,A.spotLength=S,A.rectAreaLength=b,A.hemiLength=x,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=y,A.numSpotShadows=g,A.numSpotMaps=_,n.version=_x++)}function l(c,u){let d=0,h=0,f=0,p=0,M=0,m=0;const v=u.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){const x=c[S];if(x.isSunLight){const T=n.sun[d];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(v),d++}else if(x.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(v),h++}else if(x.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(v),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(v),p++}else if(x.isRectAreaLight){const T=n.rectArea[M];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(v),o.identity(),r.copy(x.matrixWorld),r.premultiply(v),o.extractRotation(r),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(x.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(v),f++}else if(x.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(v),m++}}}return{setup:a,setupView:l,state:n}}function Zu(i){const t=new Sx(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Zu(i),t.set(s,[a])):r>=o.length?(a=new Zu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const bx=`void main() {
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ex=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Tx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],$u=new ve,$s=new O,Fa=new O;function Ax(i,t,e){let n=new fr;const s=new ot,r=new ot,o=new Re,a=new Up,l=new Fp,c={},u=e.maxTextureSize,d={[qi]:hn,[hn]:qi,[He]:He},h=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:bx,fragmentShader:wx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const p=new Me;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Dt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let v=this.type;this.render=function(y,g,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Vd&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);const R=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(bs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=v!==this.type;L&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=y.length;D<N;D++){const z=y[D],U=z.shadow;if(U===void 0){Zt("WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const H=U.getFrameExtents();s.multiply(H),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,U.mapSize.y=r.y));const G=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===tr){if(z.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new qn(s.x,s.y,{format:Zi,type:$n,minFilter:sn,magFilter:sn,generateMipmaps:!1}),U.map.texture.name=z.name+".shadowMap",U.map.depthTexture=new Cs(s.x,s.y,bn),U.map.depthTexture.name=z.name+".shadowMapDepth",U.map.depthTexture.format=_i,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ue,U.map.depthTexture.magFilter=Ue}else z.isPointLight?(U.map=new cc(s.x),U.map.depthTexture=new Yh(s.x,Zn)):(U.map=new qn(s.x,s.y),U.map.depthTexture=new Cs(s.x,s.y,Zn)),U.map.depthTexture.name=z.name+".shadowMap",U.map.depthTexture.format=_i,this.type===ir?(U.map.depthTexture.compareFunction=G?Ph:Ch,U.map.depthTexture.minFilter=sn,U.map.depthTexture.magFilter=sn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ue,U.map.depthTexture.magFilter=Ue);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();z.isPointLight!==!0&&U.updateMatrices(z,_);const st=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let ht=0;ht<Z;ht++){const Ht=U.getCamera(ht);if(z.isPointLight){const Q=U.camera,gt=U.matrix,mt=z.distance||Q.far;mt!==Q.far&&(Q.far=mt,Q.updateProjectionMatrix()),$s.setFromMatrixPosition(z.matrixWorld),Q.position.copy($s),Fa.copy(Q.position),Fa.add(Ex[ht]),Q.up.copy(Tx[ht]),Q.lookAt(Fa),Q.updateMatrixWorld(),gt.makeTranslation(-$s.x,-$s.y,-$s.z),$u.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U._frustum.setFromProjectionMatrix($u,Q.coordinateSystem,Q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(U.map),i.clear());const Q=U.getViewport(ht);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),C.viewport(o)}n=U.getFrustum(ht),x(g,_,Ht,z,st,this.type)}U.isPointLightShadow!==!0&&this.type===tr&&S(U,_),U.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,I)};function S(y,g){const _=t.update(M);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new qn(s.x,s.y,{format:Zi,type:$n}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,_,h,M,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,_,f,M,null)}function b(y,g,_,R){let A=null;const I=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)A=I;else if(A=_.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const C=A.uuid,L=g.uuid;let D=c[C];D===void 0&&(D={},c[C]=D);let N=D[L];N===void 0&&(N=A.clone(),D[L]=N,g.addEventListener("dispose",T)),A=N}if(A.visible=g.visible,A.wireframe=g.wireframe,R===tr?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:d[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const C=i.properties.get(A);C.light=_}return A}function x(y,g,_,R,A,I){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===tr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);const D=t.update(y),N=y.material;if(Array.isArray(N)){const z=D.groups;for(let U=0,H=z.length;U<H;U++){const G=z[U],Z=N[G.materialIndex];if(Z&&Z.visible){const st=b(y,Z,R,I);y.onBeforeShadow(i,y,g,_,D,st,G),i.renderBufferDirect(_,null,D,st,y,G),y.onAfterShadow(i,y,g,_,D,st,G)}}}else if(N.visible){const z=b(y,N,R,I);y.onBeforeShadow(i,y,g,_,D,z,null),i.renderBufferDirect(_,null,D,z,y,null),y.onAfterShadow(i,y,g,_,D,z,null)}}const L=y.children;for(let D=0,N=L.length;D<N;D++)x(L[D],g,_,R,A,I)}function T(y){y.target.removeEventListener("dispose",T);for(const _ in c){const R=c[_],A=y.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Rx(i,t){function e(){let F=!1;const j=new Re;let lt=null;const pt=new Re(0,0,0,0);return{setMask:function(Tt){lt!==Tt&&!F&&(i.colorMask(Tt,Tt,Tt,Tt),lt=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,Ct,Xt,ct,te){te===!0&&(Tt*=ct,Ct*=ct,Xt*=ct),j.set(Tt,Ct,Xt,ct),pt.equals(j)===!1&&(i.clearColor(Tt,Ct,Xt,ct),pt.copy(j))},reset:function(){F=!1,lt=null,pt.set(-1,0,0,0)}}}function n(){let F=!1,j=!1,lt=null,pt=null,Tt=null;return{setReversed:function(Ct){if(j!==Ct){const Xt=t.get("EXT_clip_control");Ct?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),j=Ct;const ct=Tt;Tt=null,this.setClear(ct)}},getReversed:function(){return j},setTest:function(Ct){Ct?ft(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(Ct){lt!==Ct&&!F&&(i.depthMask(Ct),lt=Ct)},setFunc:function(Ct){if(j&&(Ct=bf[Ct]),pt!==Ct){switch(Ct){case Ha:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Ct}},setLocked:function(Ct){F=Ct},setClear:function(Ct){Tt!==Ct&&(Tt=Ct,j&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){F=!1,lt=null,pt=null,Tt=null,j=!1}}}function s(){let F=!1,j=null,lt=null,pt=null,Tt=null,Ct=null,Xt=null,ct=null,te=null;return{setTest:function(zt){F||(zt?ft(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(zt){j!==zt&&!F&&(i.stencilMask(zt),j=zt)},setFunc:function(zt,Pt,ee){(lt!==zt||pt!==Pt||Tt!==ee)&&(i.stencilFunc(zt,Pt,ee),lt=zt,pt=Pt,Tt=ee)},setOp:function(zt,Pt,ee){(Ct!==zt||Xt!==Pt||ct!==ee)&&(i.stencilOp(zt,Pt,ee),Ct=zt,Xt=Pt,ct=ee)},setLocked:function(zt){F=zt},setClear:function(zt){te!==zt&&(i.clearStencil(zt),te=zt)},reset:function(){F=!1,j=null,lt=null,pt=null,Tt=null,Ct=null,Xt=null,ct=null,te=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let u={},d={},h={},f=new WeakMap,p=[],M=null,m=!1,v=null,S=null,b=null,x=null,T=null,y=null,g=null,_=new At(0,0,0),R=0,A=!1,I=null,C=null,L=null,D=null,N=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,H=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=H>=2);let Z=null,st={};const ht=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),Q=new Re().fromArray(ht),gt=new Re().fromArray(Ht);function mt(F,j,lt,pt){const Tt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(F,Ct),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<lt;Xt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(j+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Ct}const Rt={};Rt[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(ur),bt(!1),Kt(Nc),ft(i.CULL_FACE),rt(bs);function ft(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Nt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function kt(F,j){return F===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===j&&h[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),h[i.DRAW_FRAMEBUFFER]=j,h[i.READ_FRAMEBUFFER]=j,!0):h[F]===j?!1:(i.bindFramebuffer(F,j),h[F]=j,!0)}function V(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),h[F]||null}function $(F,j){let lt=p,pt=!1;if(F){lt=f.get(j),lt===void 0&&(lt=[],f.set(j,lt));const Tt=F.textures;if(lt.length!==Tt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Xt=Tt.length;Ct<Xt;Ct++)lt[Ct]=i.COLOR_ATTACHMENT0+Ct;lt.length=Tt.length,pt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,pt=!0);pt&&i.drawBuffers(lt)}function ut(F){return M!==F?(i.useProgram(F),M=F,!0):!1}const q={[Ss]:i.FUNC_ADD,[Xd]:i.FUNC_SUBTRACT,[qd]:i.FUNC_REVERSE_SUBTRACT};q[Yd]=i.MIN,q[Zd]=i.MAX;const nt={[$d]:i.ZERO,[Jd]:i.ONE,[Kd]:i.SRC_COLOR,[fh]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[jd]:i.DST_ALPHA,[Qd]:i.ONE_MINUS_SRC_COLOR,[ph]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(F,j,lt,pt,Tt,Ct,Xt,ct,te,zt){if(F===bs){m===!0&&(Nt(i.BLEND),m=!1);return}if(m===!1&&(ft(i.BLEND),m=!0),F!==Wd){if(F!==v||zt!==A){if((S!==Ss||T!==Ss)&&(i.blendEquation(i.FUNC_ADD),S=Ss,T=Ss),zt)switch(F){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",F);break}else switch(F){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",F);break}b=null,x=null,y=null,g=null,_.set(0,0,0),R=0,v=F,A=zt}return}Tt=Tt||j,Ct=Ct||lt,Xt=Xt||pt,(j!==S||Tt!==T)&&(i.blendEquationSeparate(q[j],q[Tt]),S=j,T=Tt),(lt!==b||pt!==x||Ct!==y||Xt!==g)&&(i.blendFuncSeparate(nt[lt],nt[pt],nt[Ct],nt[Xt]),b=lt,x=pt,y=Ct,g=Xt),(ct.equals(_)===!1||te!==R)&&(i.blendColor(ct.r,ct.g,ct.b,te),_.copy(ct),R=te),v=F,A=!1}function Et(F,j){F.side===He?Nt(i.CULL_FACE):ft(i.CULL_FACE);let lt=F.side===hn;j&&(lt=!lt),bt(lt),F.blending===sr&&F.transparent===!1?rt(bs):rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const pt=F.stencilWrite;a.setTest(pt),pt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),se(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Kt(F){F!==Gd?(ft(i.CULL_FACE),F!==C&&(F===Nc?i.cullFace(i.BACK):F===Hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),C=F}function Gt(F){F!==L&&(U&&i.lineWidth(F),L=F)}function se(F,j,lt){F?(ft(i.POLYGON_OFFSET_FILL),(D!==j||N!==lt)&&(D=j,N=lt,o.getReversed()&&(j=-j,lt=-lt),i.polygonOffset(j,lt))):Nt(i.POLYGON_OFFSET_FILL)}function ae(F){F?ft(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function de(F){F===void 0&&(F=i.TEXTURE0+z-1),Z!==F&&(i.activeTexture(F),Z=F)}function k(F,j,lt){lt===void 0&&(Z===null?lt=i.TEXTURE0+z-1:lt=Z);let pt=st[lt];pt===void 0&&(pt={type:void 0,texture:void 0},st[lt]=pt),(pt.type!==F||pt.texture!==j)&&(Z!==lt&&(i.activeTexture(lt),Z=lt),i.bindTexture(F,j||Rt[F]),pt.type=F,pt.texture=j)}function ze(){const F=st[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(F){he("WebGLState:",F)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(F){he("WebGLState:",F)}}function vt(){try{i.texSubImage2D(...arguments)}catch(F){he("WebGLState:",F)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(F){he("WebGLState:",F)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){he("WebGLState:",F)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(F){he("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){he("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){he("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){he("WebGLState:",F)}}function at(){try{i.texImage3D(...arguments)}catch(F){he("WebGLState:",F)}}function it(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function xt(F,j){d[F]!==j&&(i.pixelStorei(F,j),d[F]=j)}function Mt(F){Q.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function tt(F){gt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),gt.copy(F))}function et(F,j){let lt=c.get(j);lt===void 0&&(lt=new WeakMap,c.set(j,lt));let pt=lt.get(F);pt===void 0&&(pt=i.getUniformBlockIndex(j,F.name),i.uniformBlockBinding(j,pt,pt),lt.set(F,pt))}function _t(F,j,lt){const Tt=c.get(j).get(F);l[Tt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,lt),l[Tt]=lt)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Z=null,st={},h={},l={},f=new WeakMap,p=[],M=null,m=!1,v=null,S=null,b=null,x=null,T=null,y=null,g=null,_=new At(0,0,0),R=0,A=!1,I=null,C=null,L=null,D=null,N=null,Q.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Nt,bindFramebuffer:kt,getBoundFramebuffer:V,drawBuffers:$,useProgram:ut,setBlending:rt,setMaterial:Et,setFlipSided:bt,setCullFace:Kt,setLineWidth:Gt,setPolygonOffset:se,setScissorTest:ae,activeTexture:de,bindTexture:k,unbindTexture:ze,compressedTexImage2D:re,compressedTexImage3D:Se,texImage2D:W,texImage3D:at,pixelStorei:xt,getParameter:it,updateUBOMapping:et,uniformBlockBinding:_t,texStorage2D:P,texStorage3D:w,texSubImage2D:vt,texSubImage3D:Ie,compressedTexSubImage2D:Wt,compressedTexSubImage3D:$t,scissor:Mt,viewport:tt,reset:Ut}}function Cx(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,d=new Set;let h;const f=new WeakMap,p=new Set,M=new FinalizationRegistry(P=>p.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,w){return m?new OffscreenCanvas(P,w):Co("canvas")}function S(P,w,W){let at=1;const it=$t(P);if((it.width>W||it.height>W)&&(at=W/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const xt=Math.floor(at*it.width),Mt=Math.floor(at*it.height);h===void 0&&(h=v(xt,Mt));const tt=w?v(xt,Mt):h;return tt.width=xt,tt.height=Mt,tt.getContext("2d").drawImage(P,0,0,xt,Mt),Zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+xt+"x"+Mt+")."),tt}else return"data"in P&&Zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function b(P){return P.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function x(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,w,W,at,it,xt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Mt;at&&(Mt=t.get("EXT_texture_norm16"),Mt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8),W===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.R16_EXT),W===i.SHORT&&Mt&&(tt=Mt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),w===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8),W===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.RG16_EXT),W===i.SHORT&&Mt&&(tt=Mt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGB16_EXT),W===i.SHORT&&Mt&&(tt=Mt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),w===i.RGBA){const et=xt?Ro:ce.getTransfer(it);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=et===xe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGBA16_EXT),W===i.SHORT&&Mt&&(tt=Mt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function g(P,w){let W;return P?w===null||w===Zn||w===Rs?W=i.DEPTH24_STENCIL8:w===bn?W=i.DEPTH32F_STENCIL8:w===hr&&(W=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zn||w===Rs?W=i.DEPTH_COMPONENT24:w===bn?W=i.DEPTH_COMPONENT32F:w===hr&&(W=i.DEPTH_COMPONENT16),W}function _(P,w){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ue&&P.minFilter!==sn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){const w=new WeakRef(P);n.get(P).__ref=w,p.add(w),M.register(P,w,w)}function A(P){const w=n.get(P).__ref;w!==void 0&&(p.delete(w),M.unregister(w))}function I(P){L(P.target)}function C(P){D(P.target)}function L(P){P.removeEventListener("dispose",I),A(P),z(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function D(P){P.removeEventListener("dispose",C),A(P),H(P)}function N(){for(const P of p){const w=P.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):L(w))}p.clear(),d.clear()}function z(P){const w=n.get(P);if(w.__webglInit===void 0)return;const W=P.source,at=f.get(W);if(at){const it=at[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&U(P),Object.keys(at).length===0&&f.delete(W)}n.remove(P)}function U(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const W=P.source,at=f.get(W);delete at[w.__cacheKey],o.memory.textures--}function H(P){const w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();const W=P.depthTexture;if(W&&W.renderTarget===P&&L(W),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let xt=0;xt<w.__webglFramebuffer[it].length;xt++)i.deleteFramebuffer(w.__webglFramebuffer[it][xt]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const at=P.textures;for(let it=0,xt=at.length;it<xt;it++){const Mt=n.get(at[it]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(at[it])}n.remove(P)}let G=0;function Z(){G=0}function st(){return G}function ht(P){G=P}function Ht(){const P=G;return P>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function Q(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function gt(P,w){const W=n.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){const at=P.image;if(at===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(W,P,w);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function mt(P,w){const W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){rt(W,P,w);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function Rt(P,w){const W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){rt(W,P,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function ft(P,w){const W=n.get(P);if(P.version>0&&W.__version!==P.version){Et(W,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}const Nt={[Ts]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},kt={[Ue]:i.NEAREST,[ia]:i.NEAREST_MIPMAP_NEAREST,[Oc]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[hf]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},V={[mf]:i.NEVER,[Lh]:i.ALWAYS,[gf]:i.LESS,[Ch]:i.LEQUAL,[vf]:i.EQUAL,[Ph]:i.GEQUAL,[xf]:i.GREATER,[_f]:i.NOTEQUAL};function $(P,w){let W=w.magFilter,at=w.minFilter;if(w.type===bn&&w.format!==_i&&w.format!==di&&t.has("OES_texture_float_linear")===!1&&((W!==Ue||at!==Ue&&at!==ia)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ue,at=at!==Ue&&at!==sn&&w.mipmaps.length>0?ia:Ue),i.texParameteri(P,i.TEXTURE_WRAP_S,Nt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Nt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Nt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,kt[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,kt[at]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,V[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ue||w.minFilter!==Oc&&w.minFilter!==As||w.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ut(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I),R(w));const at=w.source;let it=f.get(at);it===void 0&&(it={},f.set(at,it));const xt=Q(w);if(xt!==P.__cacheKey){it[xt]===void 0&&(it[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),it[xt].usedTimes++;const Mt=it[P.__cacheKey];Mt!==void 0&&(it[P.__cacheKey].usedTimes--,Mt.usedTimes===0&&U(w)),P.__cacheKey=xt,P.__webglTexture=it[xt].texture}return W}function q(P,w,W){return Math.floor(Math.floor(P/W)/w)}function nt(P,w,W,at){const xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,at,w.data);else{xt.sort((Ut,F)=>Ut.start-F.start);let Mt=0;for(let Ut=1;Ut<xt.length;Ut++){const F=xt[Mt],j=xt[Ut],lt=F.start+F.count,pt=q(j.start,w.width,4),Tt=q(F.start,w.width,4);j.start<=lt+1&&pt===Tt&&q(j.start+j.count-1,w.width,4)===pt?F.count=Math.max(F.count,j.start+j.count-F.start):(++Mt,xt[Mt]=j)}xt.length=Mt+1;const tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ut=0,F=xt.length;Ut<F;Ut++){const j=xt[Ut],lt=Math.floor(j.start/4),pt=Math.ceil(j.count/4),Tt=lt%w.width,Ct=Math.floor(lt/w.width),Xt=pt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Ct,Xt,ct,W,at,w.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function rt(P,w,W){let at=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(at=i.TEXTURE_3D);const it=ut(P,w),xt=w.source;e.bindTexture(at,P.__webglTexture,i.TEXTURE0+W);const Mt=n.get(xt);if(xt.version!==Mt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ct=ce.getPrimaries(ce.workingColorSpace),te=w.colorSpace===fi?null:ce.getPrimaries(w.colorSpace),zt=w.colorSpace===fi||ct===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let et=S(w.image,!1,s.maxTextureSize);et=Wt(w,et);const _t=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type);let F=y(w.internalFormat,_t,Ut,w.normalized,w.colorSpace,w.isVideoTexture);$(at,w);let j;const lt=w.mipmaps,pt=w.isVideoTexture!==!0,Tt=Mt.__version===void 0||it===!0,Ct=xt.dataReady,Xt=_(w,et);if(w.isDepthTexture)F=g(w.format===di,w.type),Tt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,F,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,_t,Ut,null));else if(w.isDataTexture)if(lt.length>0){pt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,F,lt[0].width,lt[0].height);for(let ct=0,te=lt.length;ct<te;ct++)j=lt[ct],pt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,_t,Ut,j.data):e.texImage2D(i.TEXTURE_2D,ct,F,j.width,j.height,0,_t,Ut,j.data);w.generateMipmaps=!1}else pt?(Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,F,et.width,et.height),Ct&&nt(w,et,_t,Ut)):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,_t,Ut,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){pt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,F,lt[0].width,lt[0].height,et.depth);for(let ct=0,te=lt.length;ct<te;ct++)if(j=lt[ct],w.format!==Un)if(_t!==null)if(pt){if(Ct)if(w.layerUpdates.size>0){const zt=Ru(j.width,j.height,w.format,w.type);for(const Pt of w.layerUpdates){const ee=j.data.subarray(Pt*zt/j.data.BYTES_PER_ELEMENT,(Pt+1)*zt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Pt,j.width,j.height,1,_t,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,et.depth,_t,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,F,j.width,j.height,et.depth,0,j.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,et.depth,_t,Ut,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,F,j.width,j.height,et.depth,0,_t,Ut,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{pt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,F,lt[0].width,lt[0].height);for(let ct=0,te=lt.length;ct<te;ct++)j=lt[ct],w.format!==Un?_t!==null?pt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,F,j.width,j.height,0,j.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,_t,Ut,j.data):e.texImage2D(i.TEXTURE_2D,ct,F,j.width,j.height,0,_t,Ut,j.data)}else if(w.isDataArrayTexture)if(pt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,F,et.width,et.height,et.depth),Ct)if(w.layerUpdates.size>0){const ct=Ru(et.width,et.height,w.format,w.type);for(const te of w.layerUpdates){const zt=et.data.subarray(te*ct/et.data.BYTES_PER_ELEMENT,(te+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,et.width,et.height,1,_t,Ut,zt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,Ut,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,et.width,et.height,et.depth,0,_t,Ut,et.data);else if(w.isData3DTexture)pt?(Tt&&e.texStorage3D(i.TEXTURE_3D,Xt,F,et.width,et.height,et.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,Ut,et.data)):e.texImage3D(i.TEXTURE_3D,0,F,et.width,et.height,et.depth,0,_t,Ut,et.data);else if(w.isFramebufferTexture){if(Tt)if(pt)e.texStorage2D(i.TEXTURE_2D,Xt,F,et.width,et.height);else{let ct=et.width,te=et.height;for(let zt=0;zt<Xt;zt++)e.texImage2D(i.TEXTURE_2D,zt,F,ct,te,0,_t,Ut,null),ct>>=1,te>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),d.add(w),ct.onpaint=ee=>{const ke=ee.changedElements;for(const Cn of d)ke.includes(Cn.image)&&(Cn.needsUpdate=!0)},ct.requestPaint();return}let te;try{te=ct.getElementImageDefaultSize(et)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;ct.requestPaint();return}const zt=Math.ceil(te.width),Pt=Math.ceil(te.height);if(zt===0||Pt===0)return;(Tt||P.__width!==zt||P.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=zt,P.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:zt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(pt&&Tt){const ct=$t(lt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,F,ct.width,ct.height)}for(let ct=0,te=lt.length;ct<te;ct++)j=lt[ct],pt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,_t,Ut,j):e.texImage2D(i.TEXTURE_2D,ct,F,_t,Ut,j);w.generateMipmaps=!1}else if(pt){if(Tt){const ct=$t(et);e.texStorage2D(i.TEXTURE_2D,Xt,F,ct.width,ct.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ut,et)}else e.texImage2D(i.TEXTURE_2D,0,F,_t,Ut,et);b(w)&&w.mipmapsAutoUpdate===!0&&x(at),Mt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Et(P,w,W){if(w.image.length!==6)return;const at=ut(P,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);const xt=n.get(it);if(it.version!==xt.__version||at===!0){e.activeTexture(i.TEXTURE0+W);const Mt=ce.getPrimaries(ce.workingColorSpace),tt=w.colorSpace===fi?null:ce.getPrimaries(w.colorSpace),et=w.colorSpace===fi||Mt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const _t=w.isCompressedTexture||w.image[0].isCompressedTexture,Ut=w.image[0]&&w.image[0].isDataTexture,F=[];for(let Pt=0;Pt<6;Pt++)!_t&&!Ut?F[Pt]=S(w.image[Pt],!0,s.maxCubemapSize):F[Pt]=Ut?w.image[Pt].image:w.image[Pt],F[Pt]=Wt(w,F[Pt]);const j=F[0],lt=r.convert(w.format,w.colorSpace),pt=r.convert(w.type);let Tt=y(w.internalFormat,lt,pt,w.normalized,w.colorSpace);const Ct=w.isVideoTexture!==!0,Xt=xt.__version===void 0||at===!0,ct=it.dataReady;let te=_(w,j);$(i.TEXTURE_CUBE_MAP,w);let zt;if(w.isDepthTexture){if(Tt=g(w.format===di,w.type),Xt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,j.width,j.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,j.width,j.height,0,lt,pt,null)}else if(_t){Ct&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Tt,j.width,j.height);for(let Pt=0;Pt<6;Pt++){zt=F[Pt].mipmaps;for(let ee=0;ee<zt.length;ee++){const ke=zt[ee];w.format!==Un?lt!==null?Ct?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee,0,0,ke.width,ke.height,lt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee,Tt,ke.width,ke.height,0,ke.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee,0,0,ke.width,ke.height,lt,pt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee,Tt,ke.width,ke.height,0,lt,pt,ke.data)}}}else{if(zt=w.mipmaps,Ct&&Xt){zt.length>0&&te++;const Pt=$t(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Tt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Ut){Ct?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,F[Pt].width,F[Pt].height,lt,pt,F[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,F[Pt].width,F[Pt].height,0,lt,pt,F[Pt].data);for(let ee=0;ee<zt.length;ee++){const Cn=zt[ee].image[Pt].image;Ct?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee+1,0,0,Cn.width,Cn.height,lt,pt,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee+1,Tt,Cn.width,Cn.height,0,lt,pt,Cn.data)}}else{Ct?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,lt,pt,F[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,lt,pt,F[Pt]);for(let ee=0;ee<zt.length;ee++){const ke=zt[ee];Ct?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee+1,0,0,lt,pt,ke.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee+1,Tt,lt,pt,ke.image[Pt])}}}b(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),xt.__version=it.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function bt(P,w,W,at,it,xt){const Mt=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),et=y(W.internalFormat,Mt,tt,W.normalized,W.colorSpace),_t=n.get(w),Ut=n.get(W);if(Ut.__renderTarget=w,!_t.__hasExternalTextures){const F=Math.max(1,w.width>>xt),j=Math.max(1,w.height>>xt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,xt,et,F,j,w.depth,0,Mt,tt,null):e.texImage2D(it,xt,et,F,j,0,Mt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,it,Ut.__webglTexture,0,Se(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,it,Ut.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(P,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const at=w.depthTexture,it=at&&at.isDepthTexture?at.type:null,xt=g(w.stencilBuffer,it),Mt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(w),xt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(w),xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,P)}else{const at=w.textures;for(let it=0;it<at.length;it++){const xt=at[it],Mt=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),et=y(xt.internalFormat,Mt,tt,xt.normalized,xt.colorSpace);vt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(w),et,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(w),et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(P,w,W){const at=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=n.get(w.depthTexture);it.__renderTarget=w;const xt=at?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),at?ft(w.depthTexture,0):gt(w.depthTexture,0);const Mt=it.__webglTexture,tt=Se(w),et=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,_t=w.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===_i)vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,et,Mt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,et,Mt,0);else if(w.depthTexture.format===di)vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,et,Mt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,_t,et,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(P){const w=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const at=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),at){const it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=at}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let at=0;at<6;at++)Gt(w.__webglFramebuffer[at],P,at);else P.texture.mipmaps.length>0?Gt(w.__webglFramebuffer[0],P,0):Gt(w.__webglFramebuffer,P,0);else if(W){w.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[at]),w.__webglDepthbuffer[at]===void 0)w.__webglDepthbuffer[at]=i.createRenderbuffer(),Kt(w.__webglDepthbuffer[at],P,!1);else{const it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,xt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Kt(w.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(P,w,W){const at=n.get(P);w!==void 0&&bt(at.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&se(P)}function de(P){const w=P.texture,W=n.get(P),at=n.get(w);P.addEventListener("dispose",C),R(P);const it=P.textures,xt=P.isWebGLCubeRenderTarget===!0,Mt=it.length>1;if(Mt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=w.version,o.memory.textures++),xt){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<w.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=i.createFramebuffer()}else W.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)W.__webglFramebuffer[tt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let tt=0,et=it.length;tt<et;tt++){const _t=n.get(it[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&vt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){const et=it[tt];W.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);const _t=r.convert(et.format,et.colorSpace),Ut=r.convert(et.type),F=y(et.internalFormat,_t,Ut,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),j=Se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),$(i.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)bt(W.__webglFramebuffer[tt][et],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else bt(W.__webglFramebuffer[tt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);b(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let tt=0,et=it.length;tt<et;tt++){const _t=it[tt],Ut=n.get(_t);let F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Ut.__webglTexture),$(F,_t),bt(W.__webglFramebuffer,P,_t,i.COLOR_ATTACHMENT0+tt,F,0),b(_t)&&x(F)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),$(tt,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)bt(W.__webglFramebuffer[et],P,w,i.COLOR_ATTACHMENT0,tt,et);else bt(W.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,tt,0);b(w)?x(tt):w.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&se(P)}function k(P){const w=P.textures;for(let W=0,at=w.length;W<at;W++){const it=w[W];if(b(it)&&it.mipmapsAutoUpdate===!0){const xt=T(P),Mt=n.get(it).__webglTexture;e.bindTexture(xt,Mt),x(xt),e.unbindTexture()}}}const ze=[];function re(P){if(P.samples>0){if(vt(P)===!1){const w=P.textures,W=P.width,at=P.height;let it=i.COLOR_BUFFER_BIT;const xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(P),tt=w.length>1;if(tt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);const Ut=n.get(w[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,W,at,0,0,W,at,it,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ze.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);const Ut=n.get(w[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Se(P){return Math.min(s.maxSamples,P.samples)}function vt(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ie(P){const w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Wt(P,w){const W=P.colorSpace,at=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ao&&W!==fi&&(ce.getTransfer(W)===xe?(at!==Un||it!==mn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",W)),w}function $t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=Z,this.getTextureUnits=st,this.setTextureUnits=ht,this.setTexture2D=gt,this.setTexture2DArray=mt,this.setTexture3D=Rt,this.setTextureCube=ft,this.rebindTextures=ae,this.setupRenderTarget=de,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=vt,this.dispose=N}function Px(i,t){function e(n,s=fi){let r;const o=ce.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===wh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Rh)return i.RGB;if(n===Un)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Xl)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===Yl)return i.RG_INTEGER;if(n===Zl)return i.RGBA_INTEGER;if(n===vo||n===xo||n===_o||n===Mo)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Ka||n===Qa||n===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===Eo||n===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===al||n===ll||n===cl||n===ul||n===hl||n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===xl||n===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Sl||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===wl||n===To||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`;class Ix{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Zh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new En({vertexShader:Lx,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nx extends Qi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null;const M=typeof XRWebGLBinding<"u",m=new Ix,v={},S=e.getContextAttributes();let b=null,x=null;const T=[],y=[],g=new ot;let _=null,R=null;const A=new yn;A.viewport=new Re;const I=new yn;I.viewport=new Re;const C=[A,I],L=new Hp;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let gt=T[Q];return gt===void 0&&(gt=new pa,T[Q]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Q){let gt=T[Q];return gt===void 0&&(gt=new pa,T[Q]=gt),gt.getGripSpace()},this.getHand=function(Q){let gt=T[Q];return gt===void 0&&(gt=new pa,T[Q]=gt),gt.getHandSpace()};function z(Q){const gt=y.indexOf(Q.inputSource);if(gt===-1)return;const mt=T[gt];mt!==void 0&&(mt.update(Q.inputSource,Q.frame,c||o),mt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let Q=0;Q<T.length;Q++){const gt=y[Q];gt!==null&&(y[Q]=null,T[Q].disconnect(gt))}D=null,N=null,m.reset();for(const Q in v)delete v[Q];if(t.setRenderTarget(b),f=null,h=null,d=null,s=null,x=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(g.width,g.height,!1),R!==null){const Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),S.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Rt=null,ft=null;S.depth&&(ft=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=S.stencil?di:_i,Rt=S.stencil?Rs:Zn);const Nt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Nt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new qn(h.textureWidth,h.textureHeight,{format:Un,type:mn,depthTexture:new Cs(h.textureWidth,h.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const mt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new qn(f.framebufferWidth,f.framebufferHeight,{format:Un,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Q){for(let gt=0;gt<Q.removed.length;gt++){const mt=Q.removed[gt],Rt=y.indexOf(mt);Rt>=0&&(y[Rt]=null,T[Rt].disconnect(mt))}for(let gt=0;gt<Q.added.length;gt++){const mt=Q.added[gt];let Rt=y.indexOf(mt);if(Rt===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=y.length){y.push(mt),Rt=Nt;break}else if(y[Nt]===null){y[Nt]=mt,Rt=Nt;break}if(Rt===-1)break}const ft=T[Rt];ft&&ft.connect(mt)}}function G(Q,gt){gt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(gt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let gt=Q.near,mt=Q.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),L.near=I.near=A.near=gt,L.far=I.far=A.far=mt,(D!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,N=L.far),L.layers.mask=Q.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;const Rt=Q.parent,ft=L.cameras;G(L,Rt);for(let Nt=0;Nt<ft.length;Nt++)G(ft[Nt],Rt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),Z(Q,L,Rt)};function Z(Q,gt,mt){mt===null?Q.matrix.copy(gt.matrixWorld):(Q.matrix.copy(mt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(gt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(gt.projectionMatrix),Q.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Lo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Q){return v[Q]};let st=null;function ht(Q,gt){if(u=gt.getViewerPose(c||o),p=gt,u!==null){const mt=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Rt=!1;mt.length!==L.cameras.length&&(L.cameras.length=0,Rt=!0);for(let V=0;V<mt.length;V++){const $=mt[V];let ut=null;if(f!==null)ut=f.getViewport($);else{const nt=d.getViewSubImage(h,$);ut=nt.viewport,V===0&&(t.setRenderTargetTextures(x,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(x))}let q=C[V];q===void 0&&(q=new yn,q.layers.enable(V),q.viewport=new Re,C[V]=q),q.matrix.fromArray($.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray($.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(ut.x,ut.y,ut.width,ut.height),V===0&&(L.matrix.copy(q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Rt===!0&&L.cameras.push(q)}const ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();const V=d.getDepthInformation(mt[0]);V&&V.isValid&&V.texture&&m.init(V,s.renderState)}if(ft&&ft.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let V=0;V<mt.length;V++){const $=mt[V].camera;if($){let ut=v[$];ut||(ut=new Zh,v[$]=ut);const q=d.getCameraImage($);ut.sourceTexture=q}}}}for(let mt=0;mt<T.length;mt++){const Rt=y[mt],ft=T[mt];Rt!==null&&ft!==void 0&&ft.update(Rt,gt,c||o)}st&&st(Q,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}const Ht=new ad;Ht.setAnimationLoop(ht),this.setAnimationLoop=function(Q){st=Q},this.dispose=function(){}}}const Ux=new ve,xd=new Jt;xd.set(-1,0,0,0,1,0,0,0,1);function Fx(i,t){function e(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function n(m,v){v.color.getRGB(m.fogColor.value,sd(i)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function s(m,v,S,b,x){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(m,v):v.isMeshLambertMaterial?(r(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(m,v),d(m,v)):v.isMeshPhongMaterial?(r(m,v),u(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(m,v),h(m,v),v.isMeshPhysicalMaterial&&f(m,v,x)):v.isMeshMatcapMaterial?(r(m,v),p(m,v)):v.isMeshDepthMaterial?r(m,v):v.isMeshDistanceMaterial?(r(m,v),M(m,v)):v.isMeshNormalMaterial?r(m,v):v.isLineBasicMaterial?(o(m,v),v.isLineDashedMaterial&&a(m,v)):v.isPointsMaterial?l(m,v,S,b):v.isSpriteMaterial?c(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,e(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,e(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===hn&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,e(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===hn&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,e(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,e(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);const S=t.get(v),b=S.envMap,x=S.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xd),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,m.aoMapTransform))}function o(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,e(v.map,m.mapTransform))}function a(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function l(m,v,S,b){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*S,m.scale.value=b*.5,v.map&&(m.map.value=v.map,e(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function c(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,e(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function u(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function d(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function h(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function f(m,v,S){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===hn&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,v){v.matcap&&(m.matcap.value=v.matcap)}function M(m,v){const S=t.get(v).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,t,e,n){let s={},r={};function o(S,b){const x=b.program;n.uniformBlockBinding(S,x,s[S.id])}function a(S,b){let x=s[S.id];x===void 0&&(p(S),x=l(S),s[S.id]=x,S.addEventListener("dispose",m));const T=b.program;n.updateUBOMapping(S,T);const y=t.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){const b=i.createBuffer(),x=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,x,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(S){const b=s[S.id],x=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,g=x.length;y<g;y++){const _=x[y];if(Array.isArray(_))for(let R=0,A=_.length;R<A;R++)u(_[R],y,R,T);else u(_,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,b,x,T){if(h(S,b,x,T)===!0){const y=S.__offset,g=S.value;if(Array.isArray(g)){let _=0;for(let R=0;R<g.length;R++){const A=g[R],I=M(A,!0);d(A,S.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function d(S,b,x){typeof S=="number"||typeof S=="boolean"?b[x]=S:S.isMatrix3?(b[x]=S.elements[0],b[x+1]=S.elements[1],b[x+2]=S.elements[2],b[x+3]=0,b[x+4]=S.elements[3],b[x+5]=S.elements[4],b[x+6]=S.elements[5],b[x+7]=0,b[x+8]=S.elements[6],b[x+9]=S.elements[7],b[x+10]=S.elements[8],b[x+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-x),x):S.toArray(b,x)}function h(S,b,x,T){const y=S.value,g=b+"_"+x;if(Array.isArray(y)){T[g]===void 0&&(T[g]=[]);const _=T[g];let R=!1;for(let A=0;A<y.length;A++)f(y[A],_,A)===!0&&(R=!0);return R}return f(y,T,g)}function f(S,b,x){if(b[x]===void 0)return typeof S=="number"||typeof S=="boolean"?b[x]=S:ArrayBuffer.isView(S)?b[x]=S.slice():b[x]=S.clone(),!0;{const T=b[x];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return b[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function p(S){const b=S.uniforms;let x=0;const T=16;for(let g=0,_=b.length;g<_;g++){const R=Array.isArray(b[g])?b[g]:[b[g]];for(let A=0,I=R.length;A<I;A++){const C=R[A],L=Array.isArray(C.value)?C.value:[C.value],D=Array.isArray(b[g])||Array.isArray(C.value);let N=x;for(let U=0,H=L.length;U<H;U++){const G=L[U],Z=M(G,D),st=x%T,ht=st%Z.boundary,Ht=st+ht;x+=ht,Ht!==0&&T-Ht<Z.storage&&(x+=T-Ht),U===0&&(N=x),x+=Z.storage}const z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((x-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}const y=x%T;return y>0&&(x+=T-y),S.__size=x,S.__cache={},this}function M(S,b){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=16,x.storage=48):S.isMatrix4?(x.boundary=16,x.storage=64):S.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(x.boundary=16,x.storage=S.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(S){const b=S.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function v(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:v}}const Bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gn=null;function zx(){return Gn===null&&(Gn=new Ql(Bx,16,16,Zi,$n),Gn.name="DFG_LUT",Gn.minFilter=sn,Gn.magFilter=sn,Gn.wrapS=wn,Gn.wrapT=wn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}class kx{constructor(t={}){const{canvas:e=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=mn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const M=f,m=new Set([Zl,Yl,ql]),v=new Set([mn,Zn,hr,Rs,Vl,Wl]),S=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,y=null;const g=[],_=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,C=null,L=null,D=null,N=null;this._outputColorSpace=cn;let z=0,U=0,H=null,G=-1,Z=null;const st=new Re,ht=new Re;let Ht=null;const Q=new At(0);let gt=0,mt=e.width,Rt=e.height,ft=1,Nt=null,kt=null;const V=new Re(0,0,mt,Rt),$=new Re(0,0,mt,Rt);let ut=!1;const q=new fr,nt=new jl;let rt=!1,Et=!1;const bt=new ve,Kt=new O,Gt=new Re,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function de(){return H===null?ft:1}let k=n;function ze(E,B){return e.getContext(E,B)}let re,Se,vt,Ie,Wt,$t,P,w,W,at,it,xt,Mt,tt,et,_t,Ut,F,j,lt,pt,Tt,Ct;try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kl}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),k===null){const B="webgl2";if(k=ze(B,E),k===null)throw ze(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(E){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),he("WebGLRenderer: "+E.message),E}function Xt(){re=new Vg(k),re.init(),pt=new Px(k,re),Se=new Dg(k,re,t,pt),vt=new Rx(k,re),Se.reversedDepthBuffer&&h&&vt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),D=k.createFramebuffer(),N=k.createFramebuffer(),Ie=new qg(k),Wt=new px,$t=new Cx(k,re,vt,Wt,Se,pt,Ie),P=new Hg(A),w=new Wp(k),Tt=new Pg(k,w),W=new Wg(k,w,Ie,Tt),at=new Zg(k,W,w,Tt,Ie),F=new Yg(k,Se,$t),et=new Ig(Wt),it=new fx(A,P,re,Se,Tt,et),xt=new Fx(A,Wt),Mt=new gx,tt=new yx(re),Ut=new Cg(A,P,vt,at,p,l),_t=new Ax(A,at,Se),Ct=new Ox(k,Ie,Se,vt),j=new Lg(k,re,Ie),lt=new Xg(k,re,Ie),Ie.programs=it.programs,A.capabilities=Se,A.extensions=re,A.properties=Wt,A.renderLists=Mt,A.shadowMap=_t,A.state=vt,A.info=Ie}M!==mn&&(R=new Jg(M,e.width,e.height,a,s,r));const ct=new Nx(A,k);this.xr=ct,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(E){E===void 0||E===ft||(ft=E,this.setSize(mt,Rt,!1))},this.getSize=function(E){return E.set(mt,Rt)},this.setSize=function(E,B,K=!0){if(ct.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=E,Rt=B,e.width=Math.floor(E*ft),e.height=Math.floor(B*ft),K===!0&&(e.style.width=E+"px",e.style.height=B+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(mt*ft,Rt*ft).floor()},this.setDrawingBufferSize=function(E,B,K){mt=E,Rt=B,ft=K,e.width=Math.floor(E*K),e.height=Math.floor(B*K),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(M===mn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(V)},this.setViewport=function(E,B,K,X){E.isVector4?V.set(E.x,E.y,E.z,E.w):V.set(E,B,K,X),vt.viewport(st.copy(V).multiplyScalar(de()).round())},this.getScissor=function(E){return E.copy($)},this.setScissor=function(E,B,K,X){E.isVector4?$.set(E.x,E.y,E.z,E.w):$.set(E,B,K,X),vt.scissor(ht.copy($).multiplyScalar(de()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(E){vt.setScissorTest(ut=E)},this.setOpaqueSort=function(E){Nt=E},this.setTransparentSort=function(E){kt=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,K=!0){let X=0;if(E){let Y=!1;if(H!==null){const St=H.texture.format;Y=m.has(St)}if(Y){const St=H.texture.type,Ft=v.has(St),yt=Ut.getClearColor(),It=Ut.getClearAlpha(),Vt=yt.r,Yt=yt.g,le=yt.b;Ft?(S[0]=Vt,S[1]=Yt,S[2]=le,S[3]=It,k.clearBufferuiv(k.COLOR,0,S)):(b[0]=Vt,b[1]=Yt,b[2]=le,b[3]=It,k.clearBufferiv(k.COLOR,0,b))}else X|=k.COLOR_BUFFER_BIT}B&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),R!==null&&R.dispose(),Ut.dispose(),Mt.dispose(),tt.dispose(),$t.dispose(),Wt.dispose(),P.dispose(),at.dispose(),W.dispose(),Tt.dispose(),Ct.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",wc),ct.removeEventListener("sessionend",Ec),Ui.stop()};function te(E){E.preventDefault(),Po("WebGLRenderer: Context Lost."),I=!0}function zt(){Po("WebGLRenderer: Context Restored."),I=!1;const E=Ie.autoReset,B=_t.enabled,K=_t.autoUpdate,X=_t.needsUpdate,Y=_t.type;Xt(),Ie.autoReset=E,_t.enabled=B,_t.autoUpdate=K,_t.needsUpdate=X,_t.type=Y}function Pt(E){he("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){const B=E.target;B.removeEventListener("dispose",ee),ke(B)}function ke(E){Cn(E),Wt.remove(E)}function Cn(E){const B=Wt.get(E).programs;B!==void 0&&(B.forEach(function(K){it.releaseProgram(K)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,K,X,Y,St){B===null&&(B=se);const Ft=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=Bd(E,B,K,X,Y);vt.setMaterial(X,Ft);let It=K.index,Vt=1;if(X.wireframe===!0){if(It=W.getWireframeAttribute(K),It===void 0)return;Vt=2}const Yt=K.drawRange,le=K.attributes.position;let Bt=Yt.start*Vt,oe=(Yt.start+Yt.count)*Vt;St!==null&&(Bt=Math.max(Bt,St.start*Vt),oe=Math.min(oe,(St.start+St.count)*Vt)),It!==null?(Bt=Math.max(Bt,0),oe=Math.min(oe,It.count)):le!=null&&(Bt=Math.max(Bt,0),oe=Math.min(oe,le.count));const Ne=oe-Bt;if(Ne<0||Ne===1/0)return;Tt.setup(Y,X,yt,K,It);let Te,ye=j;if(It!==null&&(Te=w.get(It),ye=lt,ye.setIndex(Te)),Y.isMesh)X.wireframe===!0?(vt.setLineWidth(X.wireframeLinewidth*de()),ye.setMode(k.LINES)):ye.setMode(k.TRIANGLES);else if(Y.isLine){let Ke=X.linewidth;Ke===void 0&&(Ke=1),vt.setLineWidth(Ke*de()),Y.isLineSegments?ye.setMode(k.LINES):Y.isLineLoop?ye.setMode(k.LINE_LOOP):ye.setMode(k.LINE_STRIP)}else Y.isPoints?ye.setMode(k.POINTS):Y.isSprite&&ye.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(re.get("WEBGL_multi_draw"))ye.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ke=Y._multiDrawStarts,Ot=Y._multiDrawCounts,on=Y._multiDrawCount,me=It?w.get(It).bytesPerElement:1,Fi=Wt.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<on;Qe++)Fi.setValue(k,"_gl_DrawID",Qe),ye.render(Ke[Qe]/me,Ot[Qe])}else if(Y.isInstancedMesh)ye.renderInstances(Bt,Ne,Y.count);else if(K.isInstancedBufferGeometry){const Ke=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ot=Math.min(K.instanceCount,Ke);ye.renderInstances(Bt,Ne,Ot)}else ye.render(Bt,Ne)};function bc(E,B,K,X){C!==null&&E.isNodeMaterial&&C.setObject(X,E),rt===!0&&et.setState(E,K,!1),E.transparent===!0&&E.side===He&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,Bs(E,B,X),E.side=qi,E.needsUpdate=!0,Bs(E,B,X),E.side=He):Bs(E,B,X)}this.compile=function(E,B,K=null){K===null&&(K=E),C!==null&&C.renderStart(E,B,K),y=tt.get(K),y.init(B),_.push(y),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),E!==K&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),C!==null&&C.updateLights(y.state.lightsArray),Et=this.localClippingEnabled,rt=et.init(this.clippingPlanes,Et),rt===!0&&et.setGlobalState(this.clippingPlanes,B),C!==null&&_t.render(y.state.shadowsArray,K,B);const X=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const St=Y.material;if(St)if(Array.isArray(St))for(let Ft=0;Ft<St.length;Ft++){const yt=St[Ft];bc(yt,K,B,Y),X.add(yt)}else bc(St,K,B,Y),X.add(St)}),y=_.pop(),C!==null&&C.renderEnd(),X},this.compileAsync=function(E,B,K=null){const X=this.compile(E,B,K);return new Promise(Y=>{function St(){if(X.forEach(function(Ft){const It=Wt.get(Ft).currentProgram;(It===void 0||It.isReady())&&X.delete(Ft)}),X.size===0){Y(E);return}setTimeout(St,10)}re.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let ea=null;function Fd(E){ea&&ea(E)}function wc(){Ui.stop()}function Ec(){Ui.start()}const Ui=new ad;Ui.setAnimationLoop(Fd),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(E){ea=E,ct.setAnimationLoop(E),E===null?Ui.stop():Ui.start()},ct.addEventListener("sessionstart",wc),ct.addEventListener("sessionend",Ec),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(E,B);const K=ct.enabled===!0&&ct.isPresenting===!0,X=R!==null&&(H===null||K)&&R.begin(A,H);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,H),y=tt.get(E,_.length),y.init(B),y.state.textureUnits=$t.getTextureUnits(),_.push(y),bt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?nt.setFromArrayCamera(B):q.setFromProjectionMatrix(bt,Fn,B.reversedDepth),Et=this.localClippingEnabled,rt=et.init(this.clippingPlanes,Et),T=Mt.get(E,g.length),T.init(),g.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){const Ft=A.xr.getDepthSensingMesh();Ft!==null&&na(Ft,B,-1/0,A.sortObjects)}na(E,B,0,A.sortObjects),T.finish(),C!==null&&C.updateLights(y.state.lightsArray),A.sortObjects===!0&&T.sort(Nt,kt),ae=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ae&&Ut.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),rt===!0&&et.beginShadows();const Y=y.state.shadowsArray;if(_t.render(Y,E,B),rt===!0&&et.endShadows(),(X&&R.hasRenderPass())===!1){const Ft=T.opaque,yt=T.transmissive;if(y.setupLights(),B.isArrayCamera){const It=B.cameras;if(yt.length>0)for(let Vt=0,Yt=It.length;Vt<Yt;Vt++){const le=It[Vt];Ac(Ft,yt,E,le)}ae&&Ut.render(E);for(let Vt=0,Yt=It.length;Vt<Yt;Vt++){const le=It[Vt];Tc(T,E,le,le.viewport)}}else yt.length>0&&Ac(Ft,yt,E,B),ae&&Ut.render(E),Tc(T,E,B)}H!==null&&U===0&&($t.updateMultisampleRenderTarget(H),$t.updateRenderTargetMipmap(H)),X&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),Tt.resetDefaultState(),G=-1,Z=null,_.pop(),_.length>0?(y=_[_.length-1],$t.setTextureUnits(y.state.textureUnits),rt===!0&&et.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,C!==null&&C.renderEnd()};function na(E,B,K,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){const Ft=B.isArrayCamera?nt:q;if(!E.frustumCulled||E.intersectsFrustum(Ft)){X&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);const yt=at.update(E),It=E.material;It.visible&&T.push(E,yt,It,K,Gt.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){const Ft=B.isArrayCamera?nt:q;if(!E.frustumCulled||E.intersectsFrustum(Ft)){const yt=at.update(E),It=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Gt.copy(yt.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(It)){const Vt=yt.groups;for(let Yt=0,le=Vt.length;Yt<le;Yt++){const Bt=Vt[Yt],oe=It[Bt.materialIndex];oe&&oe.visible&&T.push(E,yt,oe,K,Gt.z,Bt,B)}}else It.visible&&T.push(E,yt,It,K,Gt.z,null,B)}}}const St=E.children;for(let Ft=0,yt=St.length;Ft<yt;Ft++)na(St[Ft],B,K,X)}function Tc(E,B,K,X){const{opaque:Y,transmissive:St,transparent:Ft}=E;y.setupLightsView(K),rt===!0&&et.setGlobalState(A.clippingPlanes,K),X&&vt.viewport(st.copy(X)),Y.length>0&&wr(Y,B,K),St.length>0&&wr(St,B,K),Ft.length>0&&wr(Ft,B,K),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ac(E,B,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){const Bt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new qn(1,1,{generateMipmaps:!0,type:Bt?$n:mn,minFilter:As,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const St=y.state.transmissionRenderTarget[X.id],Ft=X.viewport||st;St.setSize(Ft.z*A.transmissionResolutionScale,Ft.w*A.transmissionResolutionScale);const yt=A.getRenderTarget(),It=A.getActiveCubeFace(),Vt=A.getActiveMipmapLevel();A.setRenderTarget(St),A.getClearColor(Q),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),ae&&Ut.render(K);const Yt=A.toneMapping;A.toneMapping=vi;const le=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),rt===!0&&et.setGlobalState(A.clippingPlanes,X),wr(E,K,X),$t.updateMultisampleRenderTarget(St),$t.updateRenderTargetMipmap(St),re.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let oe=0,Ne=B.length;oe<Ne;oe++){const Te=B[oe],{object:ye,geometry:Ke,material:Ot,group:on}=Te;if(Ot.side===He&&ye.layers.test(X.layers)){const me=Ot.side;Ot.side=hn,Ot.needsUpdate=!0,Rc(ye,K,X,Ke,Ot,on),Ot.side=me,Ot.needsUpdate=!0,Bt=!0}}Bt===!0&&($t.updateMultisampleRenderTarget(St),$t.updateRenderTargetMipmap(St))}A.setRenderTarget(yt,It,Vt),A.setClearColor(Q,gt),le!==void 0&&(X.viewport=le),A.toneMapping=Yt}function wr(E,B,K){const X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,St=E.length;Y<St;Y++){const Ft=E[Y],{object:yt,geometry:It,group:Vt}=Ft;let Yt=Ft.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),yt.layers.test(K.layers)&&Rc(yt,B,K,It,Yt,Vt)}}function Rc(E,B,K,X,Y,St){C!==null&&Y.isNodeMaterial&&C.setObject(E,Y),E.onBeforeRender(A,B,K,X,Y,St),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(A,B,K,X,E,St),Y.transparent===!0&&Y.side===He&&Y.forceSinglePass===!1?(Y.side=hn,Y.needsUpdate=!0,A.renderBufferDirect(K,B,X,Y,E,St),Y.side=qi,Y.needsUpdate=!0,A.renderBufferDirect(K,B,X,Y,E,St),Y.side=He):A.renderBufferDirect(K,B,X,Y,E,St),E.onAfterRender(A,B,K,X,Y,St)}function Cc(E){let B=0;for(const K of E)K.texture!==null&&B++;return B}function Bs(E,B,K){B.isScene!==!0&&(B=se);const X=Wt.get(E),Y=y.state.lights,St=y.state.shadowsArray,Ft=Y.state.version,yt=it.getParameters(E,Y.state,St,B,K,y.state.lightProbeGridArray),It=it.getProgramCacheKey(yt);let Vt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;const Yt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=P.get(E.envMap||X.environment,Yt),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",ee),Vt=new Map,X.programs=Vt,X.programVariants=new Map);let le=Vt.get(It);if(le!==void 0){if(X.currentProgram===le&&X.lightsStateVersion===Ft)return Lc(E,yt),le}else yt.uniforms=it.getUniforms(E),C!==null&&E.isNodeMaterial&&C.build(E,K,yt),E.onBeforeCompile(yt,A),le=it.acquireProgram(yt,It),Vt.set(It,le),X.uniforms=yt.uniforms;const Bt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Bt.clippingPlanes=et.uniform),Lc(E,yt),X.needsLights=kd(E),X.lightsStateVersion=Ft,X.needsLights&&(Bt.ambientLightColor.value=Y.state.ambient,Bt.sunLights.value=Y.state.sun,Bt.sunLightShadows.value=Y.state.sunShadow,Bt.directionalLights.value=Y.state.directional,Bt.directionalLightShadows.value=Y.state.directionalShadow,Bt.spotLights.value=Y.state.spot,Bt.spotLightShadows.value=Y.state.spotShadow,Bt.rectAreaLights.value=Y.state.rectArea,Bt.ltc_1.value=Y.state.rectAreaLTC1,Bt.ltc_2.value=Y.state.rectAreaLTC2,Bt.pointLights.value=Y.state.point,Bt.pointLightShadows.value=Y.state.pointShadow,Bt.hemisphereLights.value=Y.state.hemi,Bt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Bt.sunShadowCascade.value=Y.state.sunShadowCascade,Bt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Bt.spotLightMatrix.value=Y.state.spotLightMatrix,Bt.spotLightMap.value=Y.state.spotLightMap,Bt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Cc(y.state.lightProbeGridArray),X.currentProgram=le,X.uniformsList=null,le}function Od(E,B,K,X,Y){const St=Wt.get(E),Ft=St.currentProgram.id+","+X+","+Y;let yt=St.programVariants.get(Ft);return yt===void 0?(yt=Bs(E,B,K),St.programVariants.set(Ft,yt)):(St.currentProgram=yt,St.uniformsList=null,St.outputColorSpace=X,St.toneMapping=Y),yt}function Pc(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=So.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Lc(E,B){const K=Wt.get(E);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Bd(E,B,K,X,Y){B.isScene!==!0&&(B=se),$t.resetTextureUnits();const St=B.fog,Ft=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,yt=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ce.workingColorSpace,It=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Vt=P.get(X.envMap||Ft,It),Yt=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,le=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Bt=!!K.morphAttributes.position,oe=!!K.morphAttributes.normal,Ne=!!K.morphAttributes.color;let Te=vi;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Te=A.toneMapping);const ye=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ke=ye!==void 0?ye.length:0,Ot=Wt.get(X),on=y.state.lights;if(rt===!0&&(Et===!0||E!==Z)){const Ae=E===Z&&X.id===G;et.setState(X,E,Ae)}let me=!1,Fi=!1;X.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==on.state.version||Y.isBatchedMesh&&Ot.batching===!1||!Y.isBatchedMesh&&Ot.batching===!0||Y.isBatchedMesh&&Ot.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ot.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ot.instancing===!1||!Y.isInstancedMesh&&Ot.instancing===!0||Y.isSkinnedMesh&&Ot.skinning===!1||!Y.isSkinnedMesh&&Ot.skinning===!0||Y.isInstancedMesh&&Ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ot.instancingMorph===!1&&Y.morphTexture!==null||Ot.envMap!==Vt||X.fog===!0&&Ot.fog!==St||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==et.numPlanes||Ot.numIntersection!==et.numIntersection)||Ot.vertexAlphas!==Yt||Ot.vertexTangents!==le||Ot.morphTargets!==Bt||Ot.morphNormals!==oe||Ot.morphColors!==Ne||Ot.morphTargetsCount!==Ke||Ot.numLightProbeGrids!==Cc(y.state.lightProbeGridArray)?me=!0:(Ot.outputColorSpace!==yt||Ot.toneMapping!==Te)&&(Fi=!0):(me=!0,Ot.__version=X.version);let Qe=Ot.currentProgram;(me===!0||Fi===!0)&&(Qe=Fi===!0?Od(X,B,Y,yt,Te):Bs(X,B,Y),C&&X.isNodeMaterial&&C.onUpdateProgram(X,Qe,Ot));let Er=!1,Mi=!1,Oi=!1;const ue=Qe.getUniforms(),qe=Ot.uniforms;if(vt.useProgram(Qe.program)&&(Er=!0,Mi=!0,Oi=!0),X.id!==G&&(G=X.id,Mi=!0),Er||Z!==E){vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ue.setValue(k,"projectionMatrix",E.projectionMatrix),ue.setValue(k,"viewMatrix",E.matrixWorldInverse);const Ve=ue.map.cameraPosition;Ve!==void 0&&Ve.setValue(k,Kt.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&ue.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ue.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,Mi=!0,Oi=!0)}if(Ot.needsLights&&(on.state.sunShadowMap.length>0&&ue.setValue(k,"sunShadowMap",on.state.sunShadowMap,$t),on.state.directionalShadowMap.length>0&&ue.setValue(k,"directionalShadowMap",on.state.directionalShadowMap,$t),on.state.spotShadowMap.length>0&&ue.setValue(k,"spotShadowMap",on.state.spotShadowMap,$t),on.state.pointShadowMap.length>0&&ue.setValue(k,"pointShadowMap",on.state.pointShadowMap,$t)),Y.isSkinnedMesh){ue.setOptional(k,Y,"bindMatrix"),ue.setOptional(k,Y,"bindMatrixInverse");const Ae=Y.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ue.setValue(k,"boneTexture",Ae.boneTexture,$t))}Y.isBatchedMesh&&(ue.setOptional(k,Y,"batchingTexture"),ue.setValue(k,"batchingTexture",Y._matricesTexture,$t),ue.setOptional(k,Y,"batchingIdTexture"),ue.setValue(k,"batchingIdTexture",Y._indirectTexture,$t),ue.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ue.setValue(k,"batchingColorTexture",Y._colorsTexture,$t));const Pn=K.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&F.update(Y,K,Qe),(Mi||Ot.receiveShadow!==Y.receiveShadow)&&(Ot.receiveShadow=Y.receiveShadow,ue.setValue(k,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(qe.envMapIntensity.value=B.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=zx()),Mi){if(ue.setValue(k,"toneMappingExposure",A.toneMappingExposure),Ot.needsLights&&zd(qe,Oi),St&&X.fog===!0&&xt.refreshFogUniforms(qe,St),xt.refreshMaterialUniforms(qe,X,ft,Rt,y.state.transmissionRenderTarget[E.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){const Ae=x;let Ve=0;for(const Bn of y.state.lightProbeGridArray)Bn.texture!==null&&(Ae.textures[Ve]=Bn.texture,Ae.min[Ve]=Bn.boundingBox.min,Ae.max[Ve]=Bn.boundingBox.max,Ae.resolution[Ve]=Bn.resolution,Ae.intensity[Ve]=Bn.intensity,Ve++);for(const Bn in Ae)Ae[Bn].length=Ve;qe.probesSH.value=Ae.textures,qe.probesMin.value=Ae.min,qe.probesMax.value=Ae.max,qe.probesResolution.value=Ae.resolution,qe.probesIntensity.value=Ae.intensity}So.upload(k,Pc(Ot),qe,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(So.upload(k,Pc(Ot),qe,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ue.setValue(k,"center",Y.center),ue.setValue(k,"modelViewMatrix",Y.modelViewMatrix),ue.setValue(k,"normalMatrix",Y.normalMatrix),ue.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const Ae=X.uniformsGroups;for(let Ve=0,Bn=Ae.length;Ve<Bn;Ve++){const Ic=Ae[Ve];Ct.update(Ic,Qe),Ct.bind(Ic,Qe)}}return Qe}function zd(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function kd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(E,B,K){const X=Wt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=B,Wt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const K=Wt.get(E);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,K=0){H=E,z=B,U=K;let X=null,Y=!1,St=!1;if(E){const yt=Wt.get(E);if(yt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(k.FRAMEBUFFER,yt.__webglFramebuffer),st.copy(E.viewport),ht.copy(E.scissor),Ht=E.scissorTest,vt.viewport(st),vt.scissor(ht),vt.setScissorTest(Ht),G=-1;return}else if(yt.__webglFramebuffer===void 0)$t.setupRenderTarget(E);else if(yt.__hasExternalTextures)$t.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Yt=E.depthTexture;if(yt.__boundDepthTexture!==Yt){if(Yt!==null&&Wt.has(Yt)&&(E.width!==Yt.image.width||E.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(E)}}const It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(St=!0);const Vt=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[B])?X=Vt[B][K]:X=Vt[B],Y=!0):E.samples>0&&$t.useMultisampledRTT(E)===!1?X=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?X=Vt[K]:X=Vt,st.copy(E.viewport),ht.copy(E.scissor),Ht=E.scissorTest}else st.copy(V).multiplyScalar(ft).round(),ht.copy($).multiplyScalar(ft).round(),Ht=ut;if(K!==0&&(X=L),vt.bindFramebuffer(k.FRAMEBUFFER,X)&&vt.drawBuffers(E,X),vt.viewport(st),vt.scissor(ht),vt.setScissorTest(Ht),Y){const yt=Wt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,yt.__webglTexture,K)}else if(St){const yt=B;for(let It=0;It<E.textures.length;It++){const Vt=Wt.get(E.textures[It]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+It,Vt.__webglTexture,K,yt)}}else if(E!==null&&K!==0){const yt=Wt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,K)}G=-1};function Dc(E){const B=Wt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Se.textureFormatReadable(E.format),B.__typeReadable=Se.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,K,X,Y,St,Ft,yt=0){if(!(E&&E.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It){const Vt=vt.getBoundFramebuffer(k.READ_FRAMEBUFFER);vt.bindFramebuffer(k.READ_FRAMEBUFFER,It);try{const Yt=E.textures[yt],le=Yt.format,Bt=Yt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);const oe=Dc(Yt);if(oe.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&K>=0&&K<=E.height-Y&&k.readPixels(B,K,X,Y,pt.convert(le),pt.convert(Bt),St)}finally{vt.bindFramebuffer(k.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(E,B,K,X,Y,St,Ft,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It)if(B>=0&&B<=E.width-X&&K>=0&&K<=E.height-Y){const Vt=vt.getBoundFramebuffer(k.READ_FRAMEBUFFER);vt.bindFramebuffer(k.READ_FRAMEBUFFER,It);const Yt=E.textures[yt],le=Yt.format,Bt=Yt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);const oe=Dc(Yt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ne=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ne),k.bufferData(k.PIXEL_PACK_BUFFER,St.byteLength,k.STREAM_READ),k.readPixels(B,K,X,Y,pt.convert(le),pt.convert(Bt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(k.READ_FRAMEBUFFER,Vt);const Te=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await yf(k,Te,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ne),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,St),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ne),k.deleteSync(Te),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,K=0){const X=Math.pow(2,-K),Y=Math.floor(E.image.width*X),St=Math.floor(E.image.height*X),Ft=B!==null?B.x:0,yt=B!==null?B.y:0;$t.setTexture2D(E,0),vt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,Ft,yt,Y,St),vt.unbindTexture()},this.copyTextureToTexture=function(E,B,K=null,X=null,Y=0,St=0){let Ft,yt,It,Vt,Yt,le,Bt,oe,Ne;const Te=E.isCompressedTexture?E.mipmaps[St]:E.image;if(K!==null)Ft=K.max.x-K.min.x,yt=K.max.y-K.min.y,It=K.isBox3?K.max.z-K.min.z:1,Vt=K.min.x,Yt=K.min.y,le=K.isBox3?K.min.z:0;else{const ue=Math.pow(2,-Y);Ft=Math.floor(E.width*ue),yt=Math.floor(E.height*ue),E.isDataArrayTexture?It=Te.depth:E.isData3DTexture?It=Math.floor(Te.depth*ue):It=1,Vt=0,Yt=0,le=0}X!==null?(Bt=X.x,oe=X.y,Ne=X.z):(Bt=0,oe=0,Ne=0);const ye=pt.convert(B.format),Ke=pt.convert(B.type);let Ot;B.isData3DTexture?($t.setTexture3D(B,0),Ot=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($t.setTexture2DArray(B,0),Ot=k.TEXTURE_2D_ARRAY):($t.setTexture2D(B,0),Ot=k.TEXTURE_2D),vt.activeTexture(k.TEXTURE0),vt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),vt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),vt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);const on=vt.getParameter(k.UNPACK_ROW_LENGTH),me=vt.getParameter(k.UNPACK_IMAGE_HEIGHT),Fi=vt.getParameter(k.UNPACK_SKIP_PIXELS),Qe=vt.getParameter(k.UNPACK_SKIP_ROWS),Er=vt.getParameter(k.UNPACK_SKIP_IMAGES);vt.pixelStorei(k.UNPACK_ROW_LENGTH,Te.width),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Te.height),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),vt.pixelStorei(k.UNPACK_SKIP_ROWS,Yt),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,le);const Mi=E.isDataArrayTexture||E.isData3DTexture,Oi=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const ue=Wt.get(E),qe=Wt.get(B),Pn=Wt.get(ue.__renderTarget),Ae=Wt.get(qe.__renderTarget);vt.bindFramebuffer(k.READ_FRAMEBUFFER,Pn.__webglFramebuffer),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ve=0;Ve<It;Ve++)Mi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,Y,le+Ve),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Wt.get(B).__webglTexture,St,Ne+Ve)),k.blitFramebuffer(Vt,Yt,Vt+Ft,Yt+yt,Bt,oe,Bt+Ft,oe+yt,k.DEPTH_BUFFER_BIT,k.NEAREST);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Wt.has(E)){const ue=Wt.get(E),qe=Wt.get(B);vt.bindFramebuffer(k.READ_FRAMEBUFFER,D),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let Pn=0;Pn<It;Pn++)Mi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ue.__webglTexture,Y,le+Pn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ue.__webglTexture,Y),Oi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.__webglTexture,St,Ne+Pn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qe.__webglTexture,St),Y!==0?k.blitFramebuffer(Vt,Yt,Vt+Ft,Yt+yt,Bt,oe,Bt+Ft,oe+yt,k.COLOR_BUFFER_BIT,k.NEAREST):Oi?k.copyTexSubImage3D(Ot,St,Bt,oe,Ne+Pn,Vt,Yt,Ft,yt):k.copyTexSubImage2D(Ot,St,Bt,oe,Vt,Yt,Ft,yt);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Oi?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ot,St,Bt,oe,Ne,Ft,yt,It,ye,Ke,Te.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Ot,St,Bt,oe,Ne,Te.width,Te.height,It,ye,Te.data):k.texSubImage3D(Ot,St,Bt,oe,Ne,Ft,yt,It,ye,Ke,Te):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,St,Bt,oe,Ft,yt,ye,Ke,Te.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,St,Bt,oe,Te.width,Te.height,ye,Te.data):k.texSubImage2D(k.TEXTURE_2D,St,Bt,oe,Ft,yt,ye,Ke,Te);vt.pixelStorei(k.UNPACK_ROW_LENGTH,on),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,Fi),vt.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,Er),St===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Ot),vt.unbindTexture()},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&$t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$t.setTextureCube(E,0):E.isData3DTexture?$t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$t.setTexture2DArray(E,0):$t.setTexture2D(E,0),vt.unbindTexture()},this.resetState=function(){z=0,U=0,H=null,vt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}function we(i,t=0,e=1){return i<t?t:i>e?e:i}function Pe(i,t,e){return i+(t-i)*e}function be(i,t,e){const n=we((e-i)/(t-i));return n*n*(3-2*n)}function Rn(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ao(i,t){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263);return e=e^e>>>13|0,e=Math.imul(e,1274126177),e=(e^e>>>16)>>>0,e/4294967296}function _d(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=ao(e,n),c=ao(e+1,n),u=ao(e,n+1),d=ao(e+1,n+1);return l+(c-l)*o+(u-l)*a+(l-c-u+d)*o*a}function pn(i,t,e=4,n=2.03,s=.5){let r=.5,o=1,a=0,l=0;for(let c=0;c<e;c++)a+=_d(i*o+c*19.19,t*o-c*7.77)*r,l+=r,r*=s,o*=n;return a/l}function Dl(i,t,e=4,n=2.07,s=.52){let r=.5,o=1,a=0,l=0;for(let c=0;c<e;c++){const u=1-Math.abs(_d(i*o+c*13.7,t*o+c*5.3)*2-1);a+=u*u*r,l+=r,r*=s,o*=n}return a/l}function Gx(i,t,e,n,s,r){const o=s-e,a=r-n,l=o*o+a*a;let c=l>1e-8?((i-e)*o+(t-n)*a)/l:0;return c=we(c,0,1),Math.hypot(i-(e+o*c),t-(n+a*c))}function Hx(i,t,e){let n=1/0;for(let s=0;s<e.length-1;s++){const r=Gx(i,t,e[s][0],e[s][1],e[s+1][0],e[s+1][1]);r<n&&(n=r)}return n}let uc=4;function hc(i){uc=Math.min(8,i||4)}function Ze(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function Je(i,{srgb:t=!0,repeat:e=!0,aniso:n=!0}={}){const s=new tc(i);return t&&(s.colorSpace=cn),s.wrapS=s.wrapT=e?Ts:wn,n&&(s.anisotropy=uc),s.needsUpdate=!0,s}function nn(i,t,e,n=1){return`rgba(${i|0},${t|0},${e|0},${n})`}function dc(i,[t,e,n],s){const r=(i()-.5)*s;return[t+r,e+r*.95,n+r*.85]}function Is(i,t,e,n,s,r=.08){for(let o=0;o<s;o++){const a=n()*t,l=n()*e,c=.5+n()*2.2,u=n()>.5;i.fillStyle=u?`rgba(255,250,235,${r*n()})`:`rgba(10,14,10,${r*1.5*n()})`,i.fillRect(a,l,c,c)}}function Vx(){const t=Ze(512,512),e=t.getContext("2d"),n=Rn(8123);e.fillStyle="#deded6",e.fillRect(0,0,512,512);for(let s=0;s<120;s++){const r=n()*512,o=n()*512,a=10+n()*55,l=n()>.45,c=e.createRadialGradient(r,o,0,r,o,a);c.addColorStop(0,l?"rgba(245,245,230,0.16)":"rgba(40,45,35,0.15)"),c.addColorStop(1,"rgba(180,180,170,0)"),e.fillStyle=c;for(const u of[-512,0,512])for(const d of[-512,0,512])e.save(),e.translate(u,d),e.fillRect(r-a,o-a,a*2,a*2),e.restore()}return Is(e,512,512,n,9e3,.09),Je(t,{srgb:!0,repeat:!0})}function Ju(i=11,t=null){const n=t||[[134,128,114],[150,142,126],[118,114,103],[142,133,117],[126,121,111]],s=Ze(512,512),r=Ze(512,512),o=s.getContext("2d"),a=r.getContext("2d"),l=Rn(i);o.fillStyle="#3b3a35",o.fillRect(0,0,512,512),a.fillStyle="#1c1c1c",a.fillRect(0,0,512,512);const c=8,u=512/c;for(let d=0;d<c;d++){const h=d*u,f=[0];let p=0;for(;p<442;){const m=58+l()*80;if(p+m>470)break;p+=m,f.push(p)}f.push(512);const M=d%2===0?0:-(30+l()*30);for(let m=0;m<f.length-1;m++){const v=f[m]+M,S=f[m+1]+M,b=dc(l,n[(d*5+m+Math.floor(l()*3))%n.length],16),x=118+l()*46;for(const T of[0,512,-512]){const y=v+T+2.5,g=S-v-5,_=h+2.5,R=u-5;if(y+g<0||y>512)continue;const A=4+l()*3;vr(o,y,_,g,R,A),o.fillStyle=nn(b[0],b[1],b[2]),o.fill();const I=o.createLinearGradient(y,_,y+g*.4,_+R);I.addColorStop(0,"rgba(255,250,235,0.16)"),I.addColorStop(.45,"rgba(255,255,255,0)"),I.addColorStop(1,"rgba(0,0,0,0.22)"),o.fillStyle=I,o.fill(),vr(a,y,_,g,R,A),a.fillStyle=nn(x,x,x),a.fill();const C=a.createLinearGradient(y,_,y,_+R);C.addColorStop(0,"rgba(255,255,255,0.28)"),C.addColorStop(.25,"rgba(255,255,255,0)"),C.addColorStop(1,"rgba(0,0,0,0.34)"),a.fillStyle=C,a.fill()}}}Is(o,512,512,l,6500,.11);for(let d=0;d<26;d++){const h=l()*512,f=l()*512,p=18+l()*60,M=o.createLinearGradient(h,f,h+3,f+p);M.addColorStop(0,"rgba(30,34,28,0.0)"),M.addColorStop(.3,`rgba(30,36,28,${.05+l()*.08})`),M.addColorStop(1,"rgba(30,36,28,0)"),o.fillStyle=M,o.fillRect(h,f,2+l()*4,p);for(const m of[-512,512])o.fillRect(h,f+m,2+l()*4,p)}for(let d=0;d<26;d++){const h=l()*512,f=l()*512,p=4+l()*15,M=o.createRadialGradient(h,f,0,h,f,p);M.addColorStop(0,`rgba(86,96,60,${.1+l()*.1})`),M.addColorStop(1,"rgba(86,96,60,0)"),o.fillStyle=M,o.fillRect(h-p,f-p,p*2,p*2)}return Is(a,512,512,l,3e3,.14),{map:Je(s),bump:Je(r,{srgb:!1})}}function vr(i,t,e,n,s,r){const o=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.quadraticCurveTo(t+n,e,t+n,e+o),i.lineTo(t+n,e+s-o),i.quadraticCurveTo(t+n,e+s,t+n-o,e+s),i.lineTo(t+o,e+s),i.quadraticCurveTo(t,e+s,t,e+s-o),i.lineTo(t,e+o),i.quadraticCurveTo(t,e,t+o,e),i.closePath()}function Wx(i=31){const e=Ze(512,512),n=Ze(512,512),s=e.getContext("2d"),r=n.getContext("2d"),o=Rn(i),a=8,l=9,c=512/a,u=512/l;s.fillStyle="#23282c",s.fillRect(0,0,512,512),r.fillStyle="#202020",r.fillRect(0,0,512,512);const d=[[76,86,96],[65,75,86],[88,96,102],[70,80,86],[98,101,99],[58,68,80]];for(let h=0;h<l;h++){const f=h*u,p=h%2*(c*.5);for(let M=-1;M<=a;M++){const m=M*c+p;for(const v of[0,512,-512]){const S=dc(o,d[Math.floor(o()*d.length)],14),b=m+v;if(b>514||b+c<-2)continue;s.beginPath(),s.moveTo(b+1.2,f-.5),s.lineTo(b+c-1.2,f-.5),s.lineTo(b+c-.3,f+u-4.5),s.quadraticCurveTo(b+c*.5,f+u+.5,b+.3,f+u-4.5),s.closePath();const x=s.createLinearGradient(b,f,b,f+u);x.addColorStop(0,nn(S[0]*.72,S[1]*.72,S[2]*.74)),x.addColorStop(.25,nn(S[0],S[1],S[2])),x.addColorStop(.88,nn(S[0]*.86,S[1]*.88,S[2]*.9)),x.addColorStop(1,"rgba(18,22,25,0.95)"),s.fillStyle=x,s.fill(),s.strokeStyle="rgba(15,18,22,0.45)",s.lineWidth=1.2,s.stroke(),o()>.84&&(s.fillStyle=`rgba(132,138,112,${.1+o()*.12})`,s.beginPath(),s.ellipse(b+c*(.3+o()*.4),f+u*(.3+o()*.4),c*.2,u*.16,0,0,6.3),s.fill());const T=90+o()*90,y=r.createLinearGradient(b,f,b,f+u);y.addColorStop(0,nn(T*.6,T*.6,T*.6)),y.addColorStop(.3,nn(T,T,T)),y.addColorStop(1,nn(T*.4,T*.4,T*.4)),r.fillStyle=y,r.fillRect(b+1,f,c-2,u-2)}}}return Is(s,512,512,o,2500,.09),{map:Je(e),bump:Je(n,{srgb:!1})}}function Xx(i=77){const e=Ze(512,512),n=Ze(512,512),s=e.getContext("2d"),r=n.getContext("2d"),o=Rn(i);s.fillStyle="#34322c",s.fillRect(0,0,512,512),r.fillStyle="#1a1a1a",r.fillRect(0,0,512,512);const a=[[122,117,104],[139,130,113],[108,104,95],[131,123,109],[100,102,96],[144,136,120]],l=6,c=512/l;for(let u=0;u<l;u++){const d=u*c;let h=u%2===0?-18:-54;for(;h<512;){const f=52+o()*62,p=dc(o,a[Math.floor(o()*a.length)],15);for(const M of[0,512,-512]){const m=h+M+2.5,v=d+2.5,S=f-5,b=c-5;vr(s,m,v,S,b,4+o()*4);const x=s.createLinearGradient(m,v,m+S,v+b);if(x.addColorStop(0,nn(p[0]+12,p[1]+11,p[2]+9)),x.addColorStop(.5,nn(p[0],p[1],p[2])),x.addColorStop(1,nn(p[0]*.82,p[1]*.82,p[2]*.82)),s.fillStyle=x,s.fill(),s.strokeStyle="rgba(24,22,18,0.5)",s.lineWidth=1.1,s.stroke(),o()>.78){s.strokeStyle="rgba(30,28,24,0.35)",s.lineWidth=1,s.beginPath();const y=m+o()*S*.6+S*.2;s.moveTo(y,v+o()*8),s.lineTo(y+(o()-.5)*20,v+b*.5),s.lineTo(y+(o()-.5)*26,v+b-o()*8),s.stroke()}vr(r,m,v,S,b,5);const T=110+o()*65;r.fillStyle=nn(T,T,T),r.fill()}h+=f}}for(let u=0;u<70;u++){const d=o()*512,h=o()*512,f=5+o()*22,p=s.createRadialGradient(d,h,0,d,h,f);p.addColorStop(0,`rgba(66,82,42,${.1+o()*.14})`),p.addColorStop(1,"rgba(66,82,42,0)"),s.fillStyle=p,s.fillRect(d-f,h-f,f*2,f*2)}return Is(s,512,512,o,4200,.1),{map:Je(e),bump:Je(n,{srgb:!1})}}function qx(i=52){const n=Ze(256,512),s=Ze(256,512),r=n.getContext("2d"),o=s.getContext("2d"),a=Rn(i);r.fillStyle="#d7d2c2",r.fillRect(0,0,256,512),o.fillStyle="#b0b0b0",o.fillRect(0,0,256,512);for(let l=0;l<80;l++){const c=a()*256,u=a()*512,d=10+a()*45,h=r.createRadialGradient(c,u,0,c,u,d),f=a()>.52;h.addColorStop(0,f?`rgba(112,108,94,${.08+a()*.1})`:`rgba(246,242,228,${.08+a()*.1})`),h.addColorStop(1,"rgba(210,205,190,0)"),r.fillStyle=h;for(const p of[-256,0,256])for(const M of[-512,0,512])r.save(),r.translate(p,M),r.fillRect(c-d,u-d,d*2,d*2),r.restore()}for(let l=0;l<26;l++){const c=a()*256,u=a()*512,d=20+a()*90,h=r.createLinearGradient(c,u,c,u+d);h.addColorStop(0,"rgba(72,70,60,0)"),h.addColorStop(.3,`rgba(72,70,60,${.08+a()*.1})`),h.addColorStop(1,"rgba(72,70,60,0)"),r.fillStyle=h,r.fillRect(c,u,1.5+a()*3,d)}for(let l=0;l<14;l++){let c=a()*256,u=a()*512;r.strokeStyle=`rgba(62,60,52,${.16+a()*.15})`,r.lineWidth=.8+a()*.8,r.beginPath(),r.moveTo(c,u);for(let d=0;d<5;d++)c+=(a()-.5)*18,u+=6+a()*16,r.lineTo(c,u);r.stroke()}Is(r,256,512,a,2500,.1);for(let l=0;l<900;l++){const c=a()*256,u=a()*512;o.fillStyle=a()>.5?"rgba(255,255,255,0.12)":"rgba(0,0,0,0.12)",o.fillRect(c,u,2+a()*6,2+a()*5)}return{map:Je(n),bump:Je(s,{srgb:!1})}}function Yx(i=91){const e=Ze(256,256),n=e.getContext("2d"),s=Rn(i);n.fillStyle="#3e2a1c",n.fillRect(0,0,256,256);const r=5;for(let o=0;o<r;o++){const a=o*256/r,l=[80+s()*26,54+s()*18,34+s()*12];n.fillStyle=nn(l[0],l[1],l[2]),n.fillRect(a+2,0,256/r-4,256);for(let c=0;c<45;c++){const u=a+4+s()*(256/r-8),d=s()*256;n.strokeStyle=`rgba(28,18,12,${.08+s()*.2})`,n.lineWidth=.6+s()*1.5,n.beginPath(),n.moveTo(u,d),n.bezierCurveTo(u+(s()-.5)*6,d+18,u+(s()-.5)*6,d+30,u+(s()-.5)*4,d+48),n.stroke()}n.fillStyle="rgba(16,10,6,0.55)",n.fillRect(a,0,2,256)}for(let o=0;o<5;o++){const a=30+s()*200,l=s()*200;n.strokeStyle="rgba(30,20,12,0.55)",n.lineWidth=1.3,n.beginPath(),n.ellipse(l,a,6+s()*6,2+s()*2,s()*.5,0,6.3),n.stroke()}return Je(e)}function Zx(){const e=Ze(256,512),n=e.getContext("2d");n.clearRect(0,0,256,512);const s=new Path2D;s.moveTo(10,8),s.lineTo(246,8),s.lineTo(246,494),s.lineTo(256*.5,408),s.lineTo(10,494),s.closePath();const r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,"#7c1420"),r.addColorStop(.5,"#961b26"),r.addColorStop(1,"#6e111c"),n.fillStyle=r,n.fill(s),n.save(),n.clip(s);for(let l=0;l<256;l+=16)n.fillStyle=l%32===0?"rgba(255,190,140,0.045)":"rgba(0,0,0,0.055)",n.fillRect(l,0,8,512);n.strokeStyle="#d8b25b",n.lineWidth=9,n.strokeRect(23,22,210,462),n.strokeStyle="rgba(255,235,170,0.45)",n.lineWidth=2,n.strokeRect(32,31,192,444),n.fillStyle="#e4c06a",n.beginPath(),n.moveTo(103,330),n.lineTo(153,330),n.lineTo(143,170),n.lineTo(113,170),n.closePath(),n.fill(),n.fillStyle="#7c1420",n.beginPath(),n.moveTo(107,278),n.lineTo(149,278),n.lineTo(146,244),n.lineTo(110,244),n.closePath(),n.fill(),n.beginPath(),n.moveTo(110,208),n.lineTo(146,208),n.lineTo(144,182),n.lineTo(112,182),n.closePath(),n.fill(),n.fillStyle="#e4c06a",n.fillRect(104,154,48,16),n.fillRect(116,122,24,34),n.beginPath(),n.moveTo(104,122),n.lineTo(152,122),n.lineTo(128,86),n.closePath(),n.fill(),n.fillStyle="#ffe9a8",n.beginPath(),n.moveTo(128,64),n.quadraticCurveTo(147,98,132,110),n.quadraticCurveTo(124,102,121,114),n.quadraticCurveTo(109,96,128,64),n.fill(),n.strokeStyle="#e4c06a",n.lineWidth=6,n.lineCap="round";for(let l=0;l<3;l++){const c=366+l*28;n.beginPath();for(let u=48;u<=208;u+=4){const d=c+Math.sin((u+l*24)*.095)*8;u===48?n.moveTo(u,d):n.lineTo(u,d)}n.stroke()}const o=Rn(55);for(let l=0;l<35;l++){const c=o()*256,u=o()*512,d=6+o()*30,h=n.createRadialGradient(c,u,0,c,u,d);h.addColorStop(0,`rgba(25,10,8,${.08+o()*.08})`),h.addColorStop(1,"rgba(25,10,8,0)"),n.fillStyle=h,n.fillRect(c-d,u-d,d*2,d*2)}return n.restore(),Je(e,{repeat:!1})}function Ku(i="tall",t=5){const s=Ze(256,512),r=Ze(256,512),o=s.getContext("2d"),a=r.getContext("2d"),l=Rn(t+i.length*13);o.clearRect(0,0,256,512),a.clearRect(0,0,256,512);function c(h,f=0){const p=46+f,M=210-f,m=490-f,v=i==="small"?300+f:205+f,S=i==="small"?165+f:34+f,b=256/2;h.beginPath(),h.moveTo(p,m),h.lineTo(p,v),h.quadraticCurveTo(p+6,(v+S)*.5+12,b,S),h.quadraticCurveTo(M-6,(v+S)*.5+12,M,v),h.lineTo(M,m),h.closePath()}c(o,-18);const u=o.createLinearGradient(0,0,256,0);u.addColorStop(0,"#9a9384"),u.addColorStop(.45,"#c5bca8"),u.addColorStop(1,"#857e70"),o.fillStyle=u,o.fill(),c(o,0),o.fillStyle="#1e242c",o.fill(),o.strokeStyle="rgba(20,18,15,0.65)",o.lineWidth=6,o.stroke(),o.fillStyle="#b5ac99",vr(o,12,478,232,28,5),o.fill(),o.fillStyle="rgba(30,26,22,0.35)",o.fillRect(18,500,220,8);function d(h,f){const p=h.createLinearGradient(0,40,0,482);return f?(p.addColorStop(0,"#fff1b8"),p.addColorStop(.35,"#ffc35c"),p.addColorStop(.75,"#ff983a"),p.addColorStop(1,"#d96622")):(p.addColorStop(0,"#34465c"),p.addColorStop(.45,"#1f2b3a"),p.addColorStop(1,"#131b26")),p}for(const[h,f]of[[o,!1],[a,!0]]){h.save(),c(h,5),h.clip(),h.fillStyle=d(h,f),h.fillRect(0,0,256,512);const p=62,M=74;for(let m=-1;m<9;m++)for(let v=-1;v<4;v++){const S=60+v*p+(m%2?p/2:0),b=70+m*(M/2),x=(l()-.5)*(f?26:10);h.fillStyle=f?`rgba(${255+x},${200+x},${120+x},${.12+l()*.14})`:`rgba(${150+x},${180+x},${210+x},${.07+l()*.08})`,h.beginPath(),h.moveTo(S,b-24),h.lineTo(S+22,b),h.lineTo(S,b+24),h.lineTo(S-22,b),h.closePath(),h.fill()}h.strokeStyle=f?"rgba(40,22,12,0.82)":"rgba(8,10,14,0.85)",h.lineWidth=4,h.beginPath();for(let m=-8;m<=8;m++)h.moveTo(30+m*70,0),h.lineTo(30+m*70+380,512),h.moveTo(30+m*70,0),h.lineTo(30+m*70-380,512);h.stroke(),h.strokeStyle=f?"rgba(22,12,8,0.95)":"rgba(12,13,16,0.98)",h.lineWidth=10,h.beginPath(),h.moveTo(256/2,20),h.lineTo(256/2,512),h.moveTo(40,210),h.lineTo(216,210),h.moveTo(40,350),h.lineTo(216,350),h.stroke(),h.strokeStyle=f?"rgba(255,220,140,0.28)":"rgba(210,225,240,0.18)",h.lineWidth=2,h.beginPath(),h.moveTo(256/2-7,20),h.lineTo(256/2-7,512),h.stroke(),h.restore(),c(h,0),h.strokeStyle="rgba(228,220,202,0.38)",h.lineWidth=3,h.stroke()}return{map:Je(s,{repeat:!1}),glow:Je(r,{repeat:!1})}}function $x(){const t=Ze(128,128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.16,"rgba(255,244,214,0.9)"),n.addColorStop(.38,"rgba(255,208,128,0.38)"),n.addColorStop(.7,"rgba(255,170,80,0.1)"),n.addColorStop(1,"rgba(255,150,60,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),Je(t,{repeat:!1,aniso:!1})}function Md(i=41){const n=Ze(256,1024),s=n.getContext("2d"),r=Rn(i);s.clearRect(0,0,256,1024);const o=10,a=1024/o;for(let c=0;c<o;c++){const u=c*a,h=r()>.36?2:1;for(let f=0;f<h;f++){const p=28+r()*10,M=228-r()*10,m=7,v=h===1||f===0?p:(p+M)/2+m/2,S=h===1?M:f===0?(p+M)/2-m/2:M,b=u+m/2,x=u+a-m/2,T=[122+r()*34,117+r()*30,103+r()*26],y=[],g=12;for(let R=0;R<g;R++){const A=R/g*Math.PI*2,I=(S-v)/2-2,C=(x-b)/2-2,L=.86+r()*.11;y.push([(v+S)/2+Math.cos(A)*I*L,(b+x)/2+Math.sin(A)*C*L])}s.beginPath();for(let R=0;R<g;R++){const A=y[R],I=y[(R+1)%g],C=(A[0]+I[0])/2,L=(A[1]+I[1])/2;R===0?s.moveTo(C,L):s.quadraticCurveTo(A[0],A[1],C,L)}s.quadraticCurveTo(y[0][0],y[0][1],(y[0][0]+y[11][0])/2,(y[0][1]+y[11][1])/2),s.closePath();const _=s.createLinearGradient(v,b,S,x);_.addColorStop(0,nn(T[0]+9,T[1]+8,T[2]+6)),_.addColorStop(.55,nn(T[0],T[1],T[2])),_.addColorStop(1,nn(T[0]*.78,T[1]*.78,T[2]*.78)),s.fillStyle=_,s.fill(),s.strokeStyle="rgba(48,44,36,0.5)",s.lineWidth=2.5,s.stroke(),s.save(),s.clip();for(let R=0;R<55;R++){const A=v+r()*(S-v),I=b+r()*(x-b);s.fillStyle=r()>.5?"rgba(235,230,214,0.1)":"rgba(30,28,22,0.12)",s.fillRect(A,I,1+r()*3,1+r()*3)}s.restore()}}for(let c=0;c<18;c++){const u=20+r()*16,d=r()*1024,h=6+r()*12,f=s.createRadialGradient(u,d,0,u,d,h);f.addColorStop(0,"rgba(96,120,58,0.28)"),f.addColorStop(1,"rgba(96,120,58,0)"),s.fillStyle=f,s.fillRect(u-h,d-h,h*2,h*2)}const l=new tc(n);return l.colorSpace=cn,l.wrapS=wn,l.wrapT=Ts,l.anisotropy=uc,l.needsUpdate=!0,l}function Jx(){const e=Ze(256,256),n=e.getContext("2d"),s=Rn(303);n.clearRect(0,0,256,256),n.lineCap="round";for(let r=0;r<34;r++){const o=256*(.22+s()*.56),a=252,l=o+(s()-.5)*150,c=256*(.08+s()*.48),u=o+(l-o)*.25+(s()-.5)*34,d=a-(a-c)*.62,h=190+s()*55;n.strokeStyle=`rgba(${h},${h+6},${h-14},${.82+s()*.18})`,n.lineWidth=2+s()*4.5,n.beginPath(),n.moveTo(o,a),n.quadraticCurveTo(u,d,l,c),n.stroke()}for(let r=0;r<6;r++){const o=256*(.2+s()*.6),a=256*(.12+s()*.4);n.fillStyle="rgba(240,226,180,0.85)",n.beginPath(),n.ellipse(o,a,4,11,(s()-.5)*.9,0,6.3),n.fill()}return Je(e,{repeat:!1,aniso:!1})}function Kx(){const t=Ze(128,128),e=t.getContext("2d");e.clearRect(0,0,128,128),e.strokeStyle="rgba(225,235,210,0.9)";for(let n=0;n<5;n++){const s=28+n*18+n%2*5,r=34+n%3*18;e.lineWidth=2.2,e.beginPath(),e.moveTo(s,124),e.quadraticCurveTo(s+(n-2)*3,128*.55,s,r),e.stroke(),e.fillStyle=n%2?"rgba(255,246,214,0.95)":"rgba(255,220,130,0.95)",e.beginPath(),e.arc(s,r,5+n%3,0,6.3),e.fill(),e.fillStyle="rgba(240,190,70,0.95)",e.beginPath(),e.arc(s,r,2.2,0,6.3),e.fill()}return Je(t,{repeat:!1,aniso:!1})}function Qx(){const t=Ze(256,256),e=t.getContext("2d"),n=Rn(410);e.clearRect(0,0,256,256);for(let s=0;s<38;s++){const r=256*(.25+n()*.5),o=256*(.3+n()*.4),a=28+n()*70,l=e.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,`rgba(255,255,255,${.04+n()*.07})`),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(r-a,o-a,a*2,a*2)}return Je(t,{repeat:!1,aniso:!1})}const jx=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,t_=`
  precision highp float;
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunVis;
  uniform vec3 uMoonDir;
  uniform vec3 uMoonColor;
  uniform float uMoonVis;
  uniform float uStars;
  uniform float uCloudCover;
  uniform vec3 uCloudDark;
  uniform vec3 uCloudLit;
  uniform vec2 uCloudOffset;
  uniform float uTime;
  uniform float uFlash;
  uniform float uCloudSharp;
  uniform float uStorm;
  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm4(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      s += a * noise(p);
      p = rot * p * 2.03 + 11.7;
      a *= 0.5;
    }
    return s / 0.9375;
  }
  float stars(vec3 d) {
    vec3 c = d * 320.0;
    vec3 id = floor(c);
    vec3 f = fract(c) - 0.5;
    float n = hash31(id);
    float present = step(0.83, n);
    float s = present * smoothstep(0.24, 0.02, length(f));
    float tw = 0.72 + 0.28 * sin(uTime * (1.2 + n * 3.0) + n * 60.0);
    vec3 c2 = d * 560.0;
    vec3 id2 = floor(c2);
    vec3 f2 = fract(c2) - 0.5;
    float n2 = hash31(id2 + 17.0);
    float s2 = step(0.9, n2) * smoothstep(0.2, 0.0, length(f2));
    return s * tw + s2 * 0.55;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    float up = clamp(h, 0.0, 1.0);

    vec3 sky = mix(uHorizon, uTop, pow(up, 0.44));
    // Below the horizon the sea and fog hide the sky, but keep it coherent.
    sky = mix(sky, uGround, smoothstep(0.0, -0.12, h));

    float sd = max(dot(d, uSunDir), 0.0);
    float md = max(dot(d, uMoonDir), 0.0);

    // Broad atmospheric glow around the sun.
    float lowGlow = pow(1.0 - up, 5.0) * (0.25 + 0.75 * pow(sd, 2.5));
    sky += uSunColor * uSunVis * (lowGlow * 0.32 + pow(sd, 9.0) * 0.18 + pow(sd, 90.0) * 0.4);

    // Stars, strongest at the zenith and dimmed near the horizon haze.
    float st = 0.0;
    if (uStars > 0.002 && h > 0.0) {
      st = stars(d) * smoothstep(-0.02, 0.2, h);
      sky += vec3(0.82, 0.89, 1.0) * st * uStars;
    }

    // Moon disc with soft maria shading and a cool halo.
    if (uMoonVis > 0.002) {
      vec3 mr = normalize(cross(vec3(0.0, 1.0, 0.0), uMoonDir));
      vec3 mu = cross(uMoonDir, mr);
      vec2 mp = vec2(dot(d, mr), dot(d, mu)) * 56.0;
      float disc = 1.0 - smoothstep(0.455, 0.49, length(mp));
      float maria = 0.8 + 0.2 * fbm4(mp * 5.0 + 4.0);
      float phase = smoothstep(0.66, 0.94, dot(normalize(mp + vec2(0.001)), vec2(-0.45, 0.35)));
      float lit = mix(0.55, 1.0, phase);
      sky += uMoonColor * uMoonVis * (disc * (1.55 + 0.5 * maria) * lit + pow(md, 650.0) * 0.5 + pow(md, 40.0) * 0.07);

      // A handful of brighter stars are faintly veiled by moonlight.
      sky -= vec3(0.82, 0.89, 1.0) * st * 0.25 * uMoonVis;
    }

    // Sun disc and tight corona.
    float sunDisc = smoothstep(0.99988, 0.99996, sd);
    sky += uSunColor * uSunVis * (sunDisc * 3.2 + pow(sd, 520.0) * 0.7);

    // Cloud deck projected onto a dome-like plane.
    float cloudAlpha = 0.0;
    vec3 cloudCol = uCloudDark;
    if (h > -0.04) {
      vec2 cp = d.xz / (max(h, 0.0) + 0.17);
      vec2 uv = cp * 0.82 + uCloudOffset;
      float w = fbm4(uv * 0.62 + vec2(3.7, 1.2));
      vec2 wuv = uv + (w - 0.5) * vec2(1.5, 0.9);
      float n1 = fbm4(wuv);
      float n2 = fbm4(wuv * 2.35 + vec2(8.3, 2.1));
      float n = n1 * 0.68 + n2 * 0.32;
      float th = mix(0.66, 0.12, smoothstep(0.0, 1.0, uCloudCover));
      float dens = smoothstep(th, th + 0.27, n);
      // Keep a little texture in the densest storm decks.
      dens = mix(dens, smoothstep(0.0, 1.0, dens), uCloudSharp);

      // Thin high veil for depth.
      float wisp = smoothstep(0.56, 0.8, fbm4(uv * 2.7 + uCloudOffset * 0.35 + 17.0));
      float hfade = smoothstep(-0.015, 0.16, h);
      float alpha = clamp(dens + wisp * 0.24 * (1.0 - dens), 0.0, 1.0) * hfade;

      float lit = clamp((n - th) * 2.4 + 0.32, 0.0, 1.0);
      float underlit = pow(max(dot(d, uSunDir) * 0.5 + 0.5, 0.0), 2.6);
      float sunFacing = pow(sd, 3.0);
      vec3 c = mix(uCloudDark, uCloudLit, clamp(lit * 0.8 + underlit * 0.38, 0.0, 1.0));
      // Silver lining on thinner cloud near the sun.
      c += uSunColor * uSunVis * sunFacing * (1.0 - dens * 0.6) * 0.55;
      // Tall billows catch more light at their crests.
      c += uCloudLit * smoothstep(0.55, 0.85, n2) * 0.22 * (0.4 + 0.6 * underlit);
      // Darker bellies in heavy cloud.
      c *= mix(1.0, 0.68, smoothstep(0.35, 0.9, dens) * (0.4 + 0.6 * uCloudSharp));
      cloudCol = c;
      cloudAlpha = alpha;

      sky = mix(sky, cloudCol, alpha);
      // Fade stars behind broken cloud.
      st *= (1.0 - alpha);
    }

    // Lightning lights the whole deck from inside.
    sky += vec3(0.72, 0.8, 1.0) * uFlash * (0.25 + 0.75 * cloudAlpha);
    sky += uCloudLit * uFlash * cloudAlpha * 1.8;
    sky += vec3(0.65, 0.74, 0.95) * uStorm * 0.025;

    // Thin horizon haze unifies the sky, mountains and sea.
    float haze = exp(-max(h, 0.0) * 13.0);
    sky = mix(sky, mix(uHorizon, uCloudLit, cloudAlpha * 0.55 + 0.12), haze * 0.42);

    gl_FragColor = vec4(sky, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,e_=`
  uniform float uTime;
  uniform float uWaveAmp;
  varying vec3 vWorld;

  float swell(vec2 p) {
    float t = uTime;
    float a = sin(dot(p, vec2(0.86, 0.5)) * 0.085 + t * 0.72) * 0.55;
    a += sin(dot(p, vec2(-0.42, 0.91)) * 0.15 + t * 1.05) * 0.3;
    a += sin(dot(p, vec2(0.7, -0.72)) * 0.26 + t * 1.6) * 0.15;
    a += sin(dot(p, vec2(-0.9, -0.3)) * 0.55 + t * 2.15) * 0.06;
    return a * uWaveAmp;
  }

  void main() {
    vec3 p = position;
    p.y += swell(p.xz);
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,n_=`
  precision highp float;
  uniform float uTime;
  uniform float uWaveAmp;
  uniform float uStorm;
  uniform float uRain;
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uCloudReflect;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uFoamColor;
  uniform vec3 uSpecColor;
  uniform vec3 uSpecDir;
  uniform float uSpecStrength;
  uniform float uSpecPower;
  uniform float uSpecVis;
  uniform float uFoamStrength;
  uniform float uCloudCover;
  uniform sampler2D uBedMap;
  uniform vec2 uMapMin;
  uniform float uMapSize;
  uniform float uMapLow;
  uniform float uMapHigh;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  varying vec3 vWorld;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm3(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) { s += a * noise(p); p = p * 2.07 + 3.1; a *= 0.5; }
    return s / 0.875;
  }

  vec2 waveGradient(vec2 p) {
    float t = uTime;
    vec2 g = vec2(0.0);
    vec2 d1 = vec2(0.86, 0.5); float k1 = 0.085;
    g += d1 * (k1 * 0.55) * cos(dot(p, d1) * k1 + t * 0.72);
    vec2 d2 = vec2(-0.42, 0.91); float k2 = 0.15;
    g += d2 * (k2 * 0.3) * cos(dot(p, d2) * k2 + t * 1.05);
    vec2 d3 = vec2(0.7, -0.72); float k3 = 0.26;
    g += d3 * (k3 * 0.15) * cos(dot(p, d3) * k3 + t * 1.6);
    vec2 d4 = vec2(-0.9, -0.3); float k4 = 0.55;
    g += d4 * (k4 * 0.06) * cos(dot(p, d4) * k4 + t * 2.15);
    // Wind chop and fine ripples, stronger in rough weather.
    float chop = 1.0 + uStorm * 1.1 + uRain * 0.25;
    vec2 d5 = vec2(0.42, 0.9); float k5 = 1.15;
    g += d5 * (k5 * 0.024) * chop * cos(dot(p, d5) * k5 * 2.2 + t * 2.8);
    vec2 d6 = vec2(-0.8, 0.6); float k6 = 1.7;
    g += d6 * (k6 * 0.016) * chop * cos(dot(p, d6) * k6 * 2.1 + t * 3.5);
    vec2 d7 = vec2(0.2, -0.98); float k7 = 2.6;
    g += d7 * (k7 * 0.011) * chop * cos(dot(p, d7) * k7 * 2.0 + t * 4.4);
    vec2 d8 = vec2(0.93, -0.36); float k8 = 3.4;
    g += d8 * (k8 * 0.008) * chop * cos(dot(p, d8) * k8 * 2.0 + t * 5.1);
    // Slow noise wrinkles break up any visible periodicity.
    vec2 np = p * 0.38 + vec2(t * 0.11, -t * 0.07);
    float e = 0.22;
    float n0 = fbm3(np);
    g += vec2(fbm3(np + vec2(e, 0.0)) - n0, fbm3(np + vec2(0.0, e)) - n0) * (0.34 + uStorm * 0.35);
    return g * uWaveAmp;
  }

  float bedHeight(vec2 xz) {
    vec2 uv = (xz - uMapMin) / uMapSize;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return uMapLow;
    return uMapLow + texture2D(uBedMap, uv).r * (uMapHigh - uMapLow);
  }

  void main() {
    vec2 p = vWorld.xz;
    vec2 g = waveGradient(p);
    float normalStrength = 1.9 + uStorm * 0.7;
    vec3 n = normalize(vec3(-g.x * normalStrength, 1.0, -g.y * normalStrength));
    vec3 V = normalize(cameraPosition - vWorld);
    float ndv = max(dot(n, V), 0.0);
    float fres = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);

    float bed = bedHeight(p);
    float depth = max(uMapLow - bed, 0.0);
    float shallowAmt = exp(-depth * 0.24);

    vec3 R = reflect(-V, n);
    R.y = abs(R.y) + 0.015;
    R = normalize(R);
    vec3 refl = mix(uHorizon, uTop, pow(clamp(R.y, 0.0, 1.0), 0.48));
    refl = mix(refl, uCloudReflect, clamp(uCloudCover * 0.55, 0.0, 1.0));

    vec3 waterCol = mix(uDeepColor, uShallowColor, shallowAmt * 0.9);
    // A little light scattering near the surface crests.
    waterCol += uShallowColor * max(g.x * 0.6 + g.y * 0.4, 0.0) * 0.22;

    vec3 col = mix(waterCol, refl, clamp(fres, 0.0, 1.0));

    // Sun or moon glitter path.
    float sdot = max(dot(R, uSpecDir), 0.0);
    float spec = pow(sdot, uSpecPower) * uSpecStrength;
    spec += pow(sdot, uSpecPower * 0.22) * uSpecStrength * 0.22;
    col += uSpecColor * spec * uSpecVis;

    // Shoreline foam, wash lines and storm whitecaps.
    float n1 = fbm3(p * 0.32 + vec2(uTime * 0.16, -uTime * 0.11));
    float n2 = noise(p * 1.15 + vec2(-uTime * 0.35, uTime * 0.22));
    float shore = smoothstep(3.2, 0.0, depth);
    float bands = sin(depth * 4.6 - uTime * 1.9 + n1 * 5.0) * 0.5 + 0.5;
    float edge = smoothstep(0.7, 0.0, depth) * 0.9;
    float foam = shore * smoothstep(0.42, 0.78, n1 * 0.62 + bands * 0.33 + n2 * 0.18) * 0.95;
    foam += edge * (0.65 + 0.35 * n2);
    foam += smoothstep(0.82, 0.97, bands * 0.55 + n1 * 0.45) * smoothstep(7.0, 1.2, depth) * 0.5;
    float caps = smoothstep(0.76, 0.93, n1 * 0.55 + n2 * 0.45) * uStorm * 0.55;
    caps += smoothstep(0.82, 0.96, noise(p * 0.55 - vec2(uTime * 0.3, uTime * 0.2))) * uStorm * 0.3;
    foam = clamp(foam * uFoamStrength + caps * uFoamStrength, 0.0, 1.0);
    col = mix(col, uFoamColor, foam);

    // Rain haze over the water.
    col = mix(col, uCloudReflect * 0.8, uRain * 0.08);

    float dist = length(vWorld - cameraPosition);
    float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,i_=`
  uniform float uTime;
  uniform float uGrow;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float k = uv.y;
    p.y *= mix(0.35, 1.0, uGrow);
    p.x += (sin(uTime * 5.2 + uv.y * 4.4) * 0.13 + sin(uTime * 9.1 + uv.y * 8.0) * 0.04) * k;
    p.z += cos(uTime * 4.1 + uv.y * 3.2) * 0.09 * k;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,s_=`
  precision highp float;
  uniform float uTime;
  uniform float uGrow;
  uniform float uSeed;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float s = 0.0; float a = 0.5;
    for (int i = 0; i < 3; i++) { s += a * noise(p); p = p * 2.05 + 7.1; a *= 0.5; }
    return s / 0.875;
  }
  void main() {
    vec2 uv = vUv;
    float y = uv.y;
    float x = (uv.x - 0.5) * 2.0;
    float t = uTime * 1.65 + uSeed;
    float n = fbm(vec2(uv.x * 2.6 + uSeed, y * 2.3 - t * 1.7));
    float n2 = noise(vec2(uv.x * 5.5 + 4.0, y * 5.2 - t * 2.6));
    float sway = (n - 0.5) * 0.7 * y + sin(y * 5.0 - t * 2.3) * 0.08 * y;
    float width = mix(0.62, 0.02, smoothstep(0.02, 0.98, y));
    float body = 1.0 - smoothstep(width * 0.35, max(width, 0.02), abs(x + sway) + (n2 - 0.5) * 0.2 * y);
    body *= smoothstep(0.0, 0.07, y) * smoothstep(1.0, 0.6, y + (n - 0.5) * 0.35);
    float core = 1.0 - smoothstep(0.0, max(width * 0.62, 0.02), abs(x + sway * 0.6));
    core *= smoothstep(0.03, 0.14, y) * smoothstep(0.82, 0.35, y);
    vec3 outer = vec3(1.0, 0.19, 0.02);
    vec3 mid = vec3(1.0, 0.52, 0.06);
    vec3 hot = vec3(1.0, 0.92, 0.62);
    vec3 col = mix(outer, mid, smoothstep(0.05, 0.55, body));
    col = mix(col, hot, core * 0.9);
    float alpha = clamp(body * 0.95 + core * 0.4, 0.0, 1.0) * uGrow;
    col *= 1.3 + core * 2.4;
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,r_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,o_=`
  precision highp float;
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float y = vUv.y;
    float fade = smoothstep(0.0, 0.025, y) * smoothstep(1.0, 0.45, y);
    float pulse = 0.68 + 0.32 * sin(uTime * 2.4 - y * 14.0);
    float ripple = 0.75 + 0.25 * sin(y * 60.0 - uTime * 4.0);
    float a = fade * pulse * ripple * uOpacity;
    gl_FragColor = vec4(uColor * 2.2, a * 0.62);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,a_=`
  uniform float uTime;
  uniform float uWind;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    vUv = uv;
    vec3 p = position;
    float t = 1.0 - uv.y;
    float amp = 0.18 + uWind * 0.25;
    float w1 = sin(t * 6.4 + uTime * (1.8 + uWind * 2.2) + position.x * 1.3) * amp * t;
    float w2 = sin(t * 12.5 - uTime * 2.6 + position.x * 2.1) * 0.06 * t;
    p.z += (w1 + w2) * 1.7;
    p.x += sin(t * 4.2 + uTime * 1.1) * 0.08 * t * (0.5 + uWind);
    p.y += cos(t * 5.0 + uTime * 1.7) * 0.045 * t * (0.5 + uWind);
    vShade = 0.74 + 0.26 * sin(t * 6.4 + uTime * (1.8 + uWind * 2.2) + 1.1);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,l_=`
  precision highp float;
  uniform sampler2D uMap;
  uniform float uLight;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.35) discard;
    vec3 col = tex.rgb * mix(0.72, 1.08, uLight) * vShade;
    col += tex.rgb * vec3(1.0, 0.55, 0.3) * uLight * 0.12;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,c_=`
  varying float vAlong;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  void main() {
    vAlong = position.z;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,u_=`
  precision highp float;
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uTime;
  varying float vAlong;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  void main() {
    vec3 V = normalize(cameraPosition - vWorld);
    float face = abs(dot(normalize(vNormalW), V));
    float along = clamp(vAlong, 0.0, 1.0);
    float a = pow(1.0 - along, 1.7) * smoothstep(0.0, 0.035, along);
    a *= 0.22 + 0.78 * pow(face, 1.4);
    a *= 0.82 + 0.18 * sin(uTime * 0.9 + along * 12.0);
    gl_FragColor = vec4(uColor * (1.2 + uIntensity * 0.6), a * uIntensity * 0.52);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function un(i,t,e,n=3.4,s=0,r=0){const o=new Fe(i,t,e),a=o.attributes.position,l=o.attributes.normal,c=o.attributes.uv;for(let u=0;u<a.count;u++){const d=a.getX(u),h=a.getY(u),f=a.getZ(u),p=Math.abs(l.getX(u)),M=Math.abs(l.getY(u));p>.5?c.setXY(u,f/n+s,h/n+r):M>.5?c.setXY(u,d/n+s,f/n+r):c.setXY(u,d/n+s,h/n+r)}return o}function yo(i,t=3.4,e=0,n=0){const s=i.attributes.uv;for(let r=0;r<s.count;r++)s.setXY(r,s.getX(r)/t+e,s.getY(r)/t+n);return i}function Ce(i,t,e,n=3.4,s=0,r=0){const o=i.attributes.uv,a=Math.max(1,Math.round(2*Math.PI*t/n)),l=Math.max(1,Math.round(e/n));for(let c=0;c<o.count;c++)o.setXY(c,o.getX(c)*a+s,o.getY(c)*l+r);return i}function h_(i){hc(i.capabilities.getMaxAnisotropy());const t=Ju(17),e=Ju(29,[[164,156,138],[177,168,148],[150,143,128],[170,160,141]]),n=Wx(33),s=Xx(71),r=qx(53),o=Yx(91),a=Zx(),l=Ku("tall",5),c=Ku("small",9),u=$x(),d=Md(43),h={textures:{stoneTex:t,trimTex:e,roofTex:n,cobbleTex:s,plasterTex:r,woodTex:o,heraldryTex:a,tallWin:l,smallWin:c,glowTex:u,pathTex:d},stone:new ge({map:t.map,bumpMap:t.bump,bumpScale:1.15,roughness:.93,metalness:.02}),stoneTrim:new ge({map:e.map,bumpMap:e.bump,bumpScale:.9,roughness:.88,metalness:.02}),stoneDark:new ge({map:t.map,bumpMap:t.bump,bumpScale:1,roughness:.9,color:11117207}),roof:new ge({map:n.map,bumpMap:n.bump,bumpScale:1.25,roughness:.82,metalness:.04}),cobble:new ge({map:s.map,bumpMap:s.bump,bumpScale:1.2,roughness:.9,metalness:.02}),plaster:new ge({map:r.map,bumpMap:r.bump,bumpScale:.8,roughness:.88,metalness:0}),wood:new ge({map:o,roughness:.82,metalness:0}),woodDark:new ge({map:o,roughness:.86,color:9402984}),metal:new ge({color:2369582,roughness:.46,metalness:.72}),bronze:new ge({color:8150326,roughness:.42,metalness:.7,emissive:2101252,emissiveIntensity:.2,side:He}),gold:new ge({color:14199892,roughness:.33,metalness:.78,emissive:4928008,emissiveIntensity:.22}),ironDark:new ge({color:1514272,roughness:.56,metalness:.62}),coal:new ge({color:2825237,roughness:.9,emissive:16731410,emissiveIntensity:0})};for(const[f,p]of[["tall",l],["small",c]])h[`window_${f}`]=new ge({map:p.map,emissiveMap:p.glow,emissive:16777215,emissiveIntensity:2,alphaTest:.22,roughness:.4,metalness:0,side:He});return h.windowMats=[h.window_tall,h.window_small],h.banner=new En({uniforms:{uMap:{value:a},uTime:{value:0},uWind:{value:.3},uLight:{value:1}},vertexShader:a_,fragmentShader:l_,side:He}),h.lanternGlass=new ge({color:3417108,emissive:16757847,emissiveIntensity:2.2,roughness:.35,metalness:0}),h.lighthouseGlass=new ge({color:6249040,emissive:16761445,emissiveIntensity:2.3,roughness:.18,metalness:.1,transparent:!0,opacity:.72}),h.clock=new ge({map:Qu(),emissiveMap:Qu(!0),emissive:16777215,emissiveIntensity:.2,roughness:.55,metalness:.1}),h.glowSprites=[],h}let Oa=null,Ba=null;function Qu(i=!1){if(!i&&Oa)return Oa;if(i&&Ba)return Ba;const t=512,e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d");n.clearRect(0,0,t,t);const s=t/2,r=t/2;n.beginPath(),n.arc(s,r,246,0,Math.PI*2),n.fillStyle=i?"#000000":"#6d6659",n.fill(),n.beginPath(),n.arc(s,r,224,0,Math.PI*2),n.fillStyle=i?"#3a2408":"#b7ad97",n.fill(),n.beginPath(),n.arc(s,r,204,0,Math.PI*2);const o=n.createRadialGradient(s-40,r-50,20,s,r,210);i?(o.addColorStop(0,"#ffd88f"),o.addColorStop(.65,"#f0a43c"),o.addColorStop(1,"#9c5a1e")):(o.addColorStop(0,"#f1e9d5"),o.addColorStop(.7,"#d9cdb2"),o.addColorStop(1,"#b3a487")),n.fillStyle=o,n.fill(),n.strokeStyle=i?"#3a2008":"#3b3127",n.fillStyle=i?"#3a2008":"#3b3127";for(let d=0;d<60;d++){const h=d/60*Math.PI*2,f=d%5===0;n.lineWidth=f?7:2.5;const p=f?172:182;n.beginPath(),n.moveTo(s+Math.sin(h)*p,r-Math.cos(h)*p),n.lineTo(s+Math.sin(h)*196,r-Math.cos(h)*196),n.stroke()}const a=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];n.font="bold 42px Georgia, serif",n.textAlign="center",n.textBaseline="middle";for(let d=0;d<12;d++){const h=d/12*Math.PI*2;n.fillText(a[d],s+Math.sin(h)*146,r-Math.cos(h)*146+2)}const l=(6+40/60)/12*Math.PI*2,c=40/60*Math.PI*2;n.lineCap="round",n.strokeStyle=i?"#2a1604":"#2c231b",n.lineWidth=15,n.beginPath(),n.moveTo(s,r),n.lineTo(s+Math.sin(l)*96,r-Math.cos(l)*96),n.stroke(),n.lineWidth=9,n.beginPath(),n.moveTo(s,r),n.lineTo(s+Math.sin(c)*150,r-Math.cos(c)*150),n.stroke(),n.beginPath(),n.arc(s,r,17,0,Math.PI*2),n.fillStyle=i?"#d08a35":"#c19a4b",n.fill(),n.strokeStyle=i?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.22)",n.lineWidth=5,n.beginPath(),n.arc(s,r,200,Math.PI*1.05,Math.PI*1.75),n.stroke();const u=new tc(e);return u.colorSpace=cn,u.anisotropy=4,i?Ba=u:Oa=u,u}const yr=28,Ye={x:47,z:5.5,padY:28.35},Sd=[[[0,11.6],[.3,17.5],[2.4,24.2],[6.3,31.2],[10.1,36.4],[12.6,40.4]],[[2.4,24.2],[11.5,23.2],[20.5,18.4],[28.5,14.2],[36.2,11.4],[42.2,8.6],[45.2,7]]],ju=[[-190,-255,92,95,88],[-98,-198,100,76,72],[-18,-302,148,108,102],[92,-330,176,122,120],[206,-292,142,92,98],[306,-352,122,98,104],[-302,-342,108,88,96],[26,-206,76,54,58],[132,-232,90,58,64],[242,-208,62,56,56],[-226,-196,70,60,62]];function yd(i,t,e,n,s,r){return Math.hypot((i-e)/s,(t-n)/r)}function ai(i,t){const e=(pn(i*.024+11.3,t*.024-7.1,3)-.5)*.085;return yd(i,t,0,12,66,71)+e}function d_(i,t){let e=0;for(let n=0;n<ju.length;n++){const[s,r,o,a,l]=ju[n],c=(i-s)/a,u=(t-r)/l,d=Dl(i*.016+n*9.1,t*.016-n*4.7,4),h=Math.sqrt(c*c+u*u)+(.5-d)*.3,f=Math.max(0,1-h);if(f<=0)continue;const p=.86+Dl(i*.035-n*2.3,t*.035+n*5.9,3)*.36,M=Math.pow(f,1.55)*o*p;M>e&&(e=M)}return e}function Le(i,t){const e=ai(i,t),n=(pn(i*.02-4.2,t*.02+8.6,3)-.5)*.11,s=yd(i,t,-10,-265,420,270)+n,r=(pn(i*.034+3.1,t*.034-5.4,4)-.5)*2.7,o=(pn(i*.11-2.3,t*.11+9.7,2)-.5)*.5,a=be(8,52,t)*1.9;let l=26.8+r+o+a;const c=Math.hypot(i-Ye.x,t-Ye.z),u=1-be(4.6,8.5,c);l=Pe(l,Ye.padY,u);const d=Math.max(Math.abs(i)-20.5,0),h=Math.max(Math.abs(t+3.5)-23.5,0),f=1-be(0,8.5,Math.hypot(d,h));l=Pe(l,yr,f);const p=1-be(.8,.985,e),M=Math.exp(-Math.pow((e-.895)/.055,2)),m=(pn(i*.13+5.2,t*.13-3.4,4)-.5)*5.4+(Dl(i*.08,t*.08,3)-.5)*3.2,v=l*p+M*m-(1-p)*12,S=be(-8,-78,t),x=7+be(-22,-78,t)*13.5+(pn(i*.03+1.7,t*.03+2.2,3)-.5)*7,T=d_(i,t)*be(-72,-150,t),y=1-be(.86,1.015,s),_=(x*S+T)*y-(1-y)*14;let R=Math.max(v,_);const A=be(.985,1.04,e)*(1-be(1.05,1.22,e));return R+=A*(pn(i*.18,t*.18,3)-.45)*3.2,R}function si(i,t){let e=1/0;for(const n of Sd)e=Math.min(e,Hx(i,t,n));return e}function f_(i,t){return Math.abs(i)<15.8&&t>-19.4&&t<13.2}function Wi(i,t){let e=Le(i,t);return f_(i,t)&&(e=Math.max(e,yr+.07)),e}const ui={minX:-460,minZ:-580,size:920,bytes:0,data:null,resolution:256};function p_(i){return we((i+18)/52,0,1)}let lo=null;function m_(){if(lo)return lo;const i=ui.resolution,t=new Uint8Array(i*i*4);for(let e=0;e<i;e++){const n=ui.minZ+(e+.5)/i*ui.size;for(let s=0;s<i;s++){const r=ui.minX+(s+.5)/i*ui.size,o=Math.round(p_(Le(r,n))*255),a=(e*i+s)*4;t[a]=o,t[a+1]=o,t[a+2]=o,t[a+3]=255}}return lo={data:t,size:i,range:ui},lo}const g_=280,v_=300,x_=-10,__=350,M_=610;function S_(i){return 55*i+100*i*i*i+305*i*i*i*i*i}function y_(i){const t=Math.abs(i),e=55*t+100*t*t*t+195*t*t*t*t*t;return x_+Math.sign(i)*e*(i>=0?__/350:M_/350)}function b_(i){hc(8);const t=g_,e=v_,n=(t+1)*(e+1),s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Float32Array(n*2),a=new Uint32Array(t*e*6),l=new At("#648a45"),c=new At("#939a58"),u=new At("#45643a"),d=new At("#6d7d54"),h=new At("#9c9485"),f=new At("#716c63"),p=new At("#56534e"),M=new At("#b7aa8d"),m=new At("#eef4f8"),v=new At("#3e5149"),S=new At,b={x:0,y:1,z:0};let x=0;for(let A=0;A<=e;A++){const I=A/e*2-1,C=y_(I);for(let L=0;L<=t;L++){const D=L/t*2-1,N=S_(D),z=Le(N,C);s[x*3]=N,s[x*3+1]=z,s[x*3+2]=C,o[x*2]=N/19,o[x*2+1]=C/19;const U=1.4,H=Le(N+U,C)-Le(N-U,C),G=Le(N,C+U)-Le(N,C-U);b.x=-H,b.y=2*U,b.z=-G;const Z=Math.hypot(b.x,b.y,b.z)||1;b.x/=Z,b.y/=Z,b.z/=Z;const st=pn(N*.055+3.2,C*.055-7.1,3),ht=pn(N*.012-9.1,C*.012+4.4,2),Ht=1-b.y;S.copy(l).lerp(c,be(.34,.72,st)),S.lerp(u,be(.52,.86,ht)*.42);const Q=be(46,88,z+(st-.5)*28);S.lerp(d,Q*.7),S.lerp(f,be(68,104,z+(st-.5)*34)*.6);const gt=be(.16,.46,Ht),mt=h.clone().lerp(f,we(st*1.25+Ht*.5-.2,0,1));mt.lerp(p,be(.44,.72,Ht)*.7),S.lerp(mt,gt);const Rt=98+(ht-.5)*34+(st-.5)*14;let ft=be(Rt-10,Rt+18,z);if(ft*=be(.24,.58,b.y+.08),ft*=.82+.18*be(.4,.68,st),z>100){const kt=be(.52,.74,pn(N*.04+11,C*.04-2,2));S.lerp(m,we(ft*(.72+.28*kt),0,1))}const Nt=(1-be(.9,3.6,z))*(1-gt*.55);S.lerp(M,Nt*.7),z<.2&&S.lerp(v,be(.2,-4.5,z)*.85),r[x*3]=S.r,r[x*3+1]=S.g,r[x*3+2]=S.b,x++}}let T=0;for(let A=0;A<e;A++)for(let I=0;I<t;I++){const C=I+A*(t+1),L=C+1,D=C+(t+1),N=D+1;a[T++]=C,a[T++]=D,a[T++]=N,a[T++]=C,a[T++]=N,a[T++]=L}const y=new Me;y.setAttribute("position",new $e(s,3)),y.setAttribute("color",new $e(r,3)),y.setAttribute("uv",new $e(o,2)),y.setIndex(new $e(a,1)),y.computeVertexNormals(),y.computeBoundingSphere();const g=Vx();g.wrapS=g.wrapT=Ts;const _=new ge({vertexColors:!0,map:g,roughness:.96,metalness:0}),R=new Dt(y,_);return R.receiveShadow=!0,R.castShadow=!1,R.name="terrain",i.add(R),R}function w_(i,t=1.4){const e=new sc(i.map(([o,a])=>new O(o,0,a)),!1,"centripetal",.5),n=e.getLength(),s=Math.max(8,Math.round(n/t)),r=[];for(let o=0;o<=s;o++){const a=e.getPointAt(o/s);r.push(new ot(a.x,a.z))}return r}function E_(i,t,e,n){const r=[],o=[],a=[];let l=0;for(let u=0;u<i.length;u++){const d=i[u],h=i[Math.max(0,u-1)],f=i[Math.min(i.length-1,u+1)],p=f.x-h.x,M=f.y-h.y,m=Math.hypot(p,M)||1,v=-M/m,S=p/m;u>0&&(l+=d.distanceTo(i[u-1]));const b=Math.min(1,.48+u/6,.48+(i.length-1-u)/6),x=t*b,T=Math.sin(u*1.7+n*3.1)*.12;for(let y=0;y<=4;y++){const g=y/4-.5,_=g*2*(x+T*Math.sign(g)),R=d.x+v*_,A=d.y+S*_,I=Le(R,A)+e+(n===1?.025:0)*Math.cos(g*3.14);r.push(R,I,A),o.push(y/4,l/4.1)}}for(let u=0;u<i.length-1;u++)for(let d=0;d<4;d++){const h=u*5+d,f=h+1,p=h+5,M=p+1;a.push(h,p,M,h,M,f)}const c=new Me;return c.setAttribute("position",new jt(r,3)),c.setAttribute("uv",new jt(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function T_(i){const t=Md(43),e=new _e;return e.name="trails",Sd.forEach((n,s)=>{const r=w_(n,1.15),o=E_(r,1.55,.075,s),a=new ge({map:t.clone(),roughness:.93,metalness:.01,alphaTest:.42,side:He,polygonOffset:!0,polygonOffsetFactor:-2-s,polygonOffsetUnits:-2-s,color:14866888});a.map.needsUpdate=!0;const l=new Dt(o,a);l.receiveShadow=!0,l.name=`trail-${s}`,e.add(l)}),i.add(e),e}function A_(i,t){const e={uTop:{value:new At("#2b6dbb")},uHorizon:{value:new At("#ffbe84")},uGround:{value:new At("#3a2f45")},uSunDir:{value:new O(0,.3,-1)},uSunColor:{value:new At("#ffd090")},uSunVis:{value:1},uMoonDir:{value:new O(-.43,.43,-.8)},uMoonColor:{value:new At("#e6efff")},uMoonVis:{value:0},uStars:{value:0},uCloudCover:{value:.3},uCloudDark:{value:new At("#6e5e7a")},uCloudLit:{value:new At("#ffc27c")},uCloudOffset:{value:new ot(12.3,4.1)},uTime:{value:0},uFlash:{value:0},uCloudSharp:{value:0},uStorm:{value:0}},n=new En({uniforms:e,vertexShader:jx,fragmentShader:t_,side:hn,depthWrite:!1,depthTest:!0,fog:!1}),s=new Dt(new Ji(3200,48,24),n);s.frustumCulled=!1,s.renderOrder=-20,i.add(s);const r=m_(),o=new Ql(r.data,r.size,r.size,Un,mn);o.magFilter=sn,o.minFilter=sn,o.wrapS=wn,o.wrapT=wn,o.colorSpace=fi,o.needsUpdate=!0;const a={uTime:{value:0},uWaveAmp:{value:.72},uStorm:{value:0},uRain:{value:0},uTop:{value:new At},uHorizon:{value:new At},uCloudReflect:{value:new At},uDeepColor:{value:new At},uShallowColor:{value:new At},uFoamColor:{value:new At},uSpecColor:{value:new At},uSpecDir:{value:new O(0,1,0)},uSpecStrength:{value:2},uSpecPower:{value:190},uSpecVis:{value:1},uFoamStrength:{value:1},uCloudCover:{value:.3},uBedMap:{value:o},uMapMin:{value:new ot(ui.minX,ui.minZ)},uMapSize:{value:ui.size},uMapLow:{value:-18},uMapHigh:{value:34},uFogColor:{value:new At},uFogDensity:{value:.002}},l=new En({uniforms:a,vertexShader:e_,fragmentShader:n_,fog:!1}),c=new gn(3600,3600,210,210);c.rotateX(-Math.PI/2);const u=new Dt(c,l);u.position.set(0,0,-150),u.frustumCulled=!1,u.renderOrder=-1,i.add(u);const d=new Op(12375278,6116932,1);i.add(d);const h=new Oe;h.position.set(2,31,2),i.add(h);const f=new Au(16769720,3.2);f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.camera.left=-78,f.shadow.camera.right=78,f.shadow.camera.top=80,f.shadow.camera.bottom=-68,f.shadow.camera.near=1,f.shadow.camera.far=560,f.shadow.bias=-35e-5,f.shadow.normalBias=.055,f.target=h,i.add(f);const p=new Au(10467551,.45);p.position.set(55,36,85),p.target=h,i.add(p),i.fog=new Jl(12568527,.0018);const M=1500,m=new Float32Array(M*6),v=[];for(let D=0;D<M;D++)v.push({x:(Math.random()-.5)*52,y:Math.random()*34,z:(Math.random()-.5)*52,len:.45+Math.random()*.9,speed:17+Math.random()*10});const S=new Me;S.setAttribute("position",new $e(m,3));const b=new Wh({color:11454434,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),x=new Kf(S,b);x.frustumCulled=!1,x.visible=!1,x.renderOrder=12,i.add(x);const T=Qx(),y=[],g=[[-36,25,30,54,18],[26,25,26,58,17],[2,24,52,50,15],[45,25,-6,44,16],[-58,18,-18,70,24],[6,14,-68,84,27],[62,17,-38,64,22],[-80,24,-70,96,30],[22,34,-150,130,36],[-55,30,-128,110,32],[-12,13,5,46,14],[38,29,18,46,16]];for(const[D,N,z,U,H]of g){const G=new Sr({map:T,transparent:!0,opacity:0,depthWrite:!1,fog:!0,color:16777215,rotation:(Math.random()-.5)*.5}),Z=new Zo(G);Z.position.set(D,N,z),Z.scale.set(U,H,1),Z.userData={baseX:D,baseY:N,phase:Math.random()*10,sx:U,sy:H},Z.renderOrder=4,i.add(Z),y.push(Z)}let _=0,R=18.4,A=7.3;const I=new ot(.86,.36).normalize();function C(D,N,z,U){const H=D.sky;e.uTop.value.copy(H.top),e.uHorizon.value.copy(H.horizon),e.uGround.value.copy(H.ground),e.uSunDir.value.copy(D.sunDir),e.uSunColor.value.copy(H.sunColor),e.uSunVis.value=H.sunVis,e.uMoonDir.value.copy(D.moonDir),e.uMoonColor.value.copy(H.moonColor),e.uMoonVis.value=H.moonVis,e.uStars.value=H.stars,e.uCloudCover.value=H.cloudCover,e.uCloudDark.value.copy(H.cloudDark),e.uCloudLit.value.copy(H.cloudLit),e.uCloudSharp.value=H.cloudSharp,e.uStorm.value=D.storm,e.uTime.value=U;const G=Math.min(z,.1),Z=.008+D.wind*.028;R+=I.x*Z*G,A+=I.y*Z*G,e.uCloudOffset.value.set(R,A),_=Math.max(0,_-G*(2.4+_*2.2)),D.storm>.4&&Math.random()<G*.32&&(_=Math.max(_,.65+Math.random()*.6));const st=_*(.65+.35*Math.sin(U*70));e.uFlash.value=st;const ht=D.ocean;a.uTime.value=U;for(const mt of["top","horizon","cloudReflect","deep","shallow","foam","fog"]){const Rt={top:"uTop",horizon:"uHorizon",cloudReflect:"uCloudReflect",deep:"uDeepColor",shallow:"uShallowColor",foam:"uFoamColor",fog:"uFogColor"}[mt];a[Rt].value.copy(ht[mt])}a.uWaveAmp.value=ht.waveAmp,a.uStorm.value=ht.storm,a.uRain.value=ht.rain,a.uCloudCover.value=ht.cloudCover,a.uFogDensity.value=ht.fogDensity,a.uSpecColor.value.copy(ht.specColor),a.uSpecDir.value.copy(ht.specDir),a.uSpecStrength.value=ht.specStrength,a.uSpecPower.value=ht.specPower,a.uSpecVis.value=ht.specVis,a.uFoamStrength.value=ht.foamStrength,d.color.copy(D.hemiSky),d.groundColor.copy(D.hemiGround),d.intensity=D.hemiIntensity,f.color.copy(D.dirColor),f.intensity=D.dirIntensity*(1+st*2.6);const Ht=D.lightDir;f.position.copy(h.position).addScaledVector(Ht,240),p.color.copy(D.hemiSky),p.intensity=.36*D.hemiIntensity+.25*D.lightDim,d.intensity+=st*1.4,i.fog.color.copy(D.fogColor),i.fog.density=D.fogDensity,t.toneMappingExposure=D.exposure,s.position.copy(N.position);const Q=D.rain;if(x.visible=Q>.015,x.visible){b.opacity=we(Q,0,1)*(.34+.1*Math.sin(U*2));const mt=D.hemiSky.clone().lerp(new At(16777215),.45);mt.multiplyScalar(.7+.3*D.lightDim),b.color.copy(mt),x.position.set(N.position.x,N.position.y-6,N.position.z);const Rt=I.x*(4+D.wind*9),ft=I.y*(4+D.wind*9);for(let Nt=0;Nt<M;Nt++){const kt=v[Nt],V=kt.speed*(.75+D.wind*.45);kt.y-=V*G,kt.x+=Rt*G,kt.z+=ft*G,kt.y<-2&&(kt.y+=36,kt.x=(Math.random()-.5)*52,kt.z=(Math.random()-.5)*52),kt.x>26&&(kt.x-=52),kt.x<-26&&(kt.x+=52),kt.z>26&&(kt.z-=52),kt.z<-26&&(kt.z+=52);const $=Nt*6,ut=.08+D.wind*.11;m[$]=kt.x,m[$+1]=kt.y,m[$+2]=kt.z,m[$+3]=kt.x-Rt*.045*kt.len,m[$+4]=kt.y+kt.len*(1+ut),m[$+5]=kt.z-ft*.045*kt.len}S.attributes.position.needsUpdate=!0}const gt=D.fogColor.clone().lerp(new At(16777215),.16);for(const mt of y){const Rt=mt.userData,ft=U*(.25+D.wind*.75);mt.position.x=Rt.baseX+Math.sin(U*.045+Rt.phase)*7+Rt.phase%1*ft*.25-1.5,mt.position.y=Rt.baseY+Math.sin(U*.03+Rt.phase)*.4;const Nt=we(D.sky.mist*(.55+D.rain*.8)*(.6+.4*Math.sin(U*.07+Rt.phase)),0,1)*.7;mt.material.opacity=Nt,mt.material.color.copy(gt);const kt=1+.05*Math.sin(U*.06+Rt.phase);mt.scale.set(Rt.sx*kt,Rt.sy*kt,1),mt.visible=Nt>.005}return st}function L(D=.9){_=Math.max(_,D)}return{sky:s,ocean:u,oceanUniforms:a,skyUniforms:e,hemi:d,sunLight:f,fillLight:p,rain:x,mists:y,applyAtmosphere:C,flash:L,get flashStrength(){return _}}}const wt=yr,ci=3.4;function Wn(i,t,e,{cast:n=!0,receive:s=!0}={}){const r=new Dt(t,e);return r.castShadow=n,r.receiveShadow=s,i.add(r),r}function fe(i,t,e,n,s,r,o,a,l={}){const c=un(e,n,s,l.tile||ci,l.ou||0,l.ov||0),u=Wn(i,c,l.mat||t.stone,l);return u.position.set(r,o+n/2,a),l.ry&&(u.rotation.y=l.ry),u}function _n(i,t,e,n,s,r,o,a,l="tall"){const c=new Dt(new gn(o,a),t[`window_${l}`]);return c.position.set(e,n,s),c.rotation.y=r,c.receiveShadow=!1,i.add(c),c}function xs(i,t,e,n,s,r,o,a=1.12){const l=Math.hypot(n-t,s-e),c=Math.abs(n-t)>Math.abs(s-e),u=Math.max(2,Math.round(l/2.02)),d=l/u;for(let h=0;h<u;h++){const f=(h+.5)/u;i.push({x:t+(n-t)*f,y:r+a/2,z:e+(s-e)*f,sx:c?d*.55:o,sy:a,sz:c?o:d*.55,ry:0})}}function th(i,t,e,n,s=.48,r=3){const o=new _e,a=t+s*2,l=e+s*2,c=s*n/(e/2),u=-c,d=n,h=Math.hypot(l/2,n+c),f=[],p=[],M=[];function m(C,L,D,N,z,U,H,G){const Z=f.length/3;f.push(...C,...L,...D,...N),p.push(...z,...U,...H,...G),M.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}const v=-a/2/r,S=a/2/r,b=0,x=h/r;m([-a/2,u,l/2],[a/2,u,l/2],[a/2,d,0],[-a/2,d,0],[v,b],[S,b],[S,x],[v,x]),m([-a/2,u,-l/2],[-a/2,d,0],[a/2,d,0],[a/2,u,-l/2],[v,b],[v,x],[S,x],[S,b]);const T=new Me;T.setAttribute("position",new jt(f,3)),T.setAttribute("uv",new jt(p,2)),T.setIndex(M),T.computeVertexNormals(),Wn(o,T,i.roof);const y=[],g=[],_=[];function R(C,L){const D=y.length/3;L?(y.push(C,0,e/2,C,0,-e/2,C,n-.02,0),g.push(e/2/r,0,-e/2/r,0,0,(n-.02)/r)):(y.push(C,0,-e/2,C,0,e/2,C,n-.02,0),g.push(-e/2/r,0,e/2/r,0,0,(n-.02)/r)),_.push(D,D+1,D+2)}R(-t/2+.03,!1),R(t/2-.03,!0);const A=new Me;return A.setAttribute("position",new jt(y,3)),A.setAttribute("uv",new jt(g,2)),A.setIndex(_),A.computeVertexNormals(),Wn(o,A,i.stone),Wn(o,un(a+.08,.22,.3,2.2),i.stoneDark).position.set(0,d+.02,0),o}function R_(i,t,e,n,s,r,o=1.25,a=3.9){const l=new _e;l.position.set(e,n,s),l.rotation.y=r;const c=new gn(o,a,9,24);c.translate(0,-a/2,0);const u=new Dt(c,t.banner);u.castShadow=!0,u.receiveShadow=!0,l.add(u);const d=new Dt(new qt(.055,.055,o+.42,8),t.gold);d.rotation.z=Math.PI/2,d.position.y=.04,d.castShadow=!0,l.add(d);for(const h of[-1,1]){const f=new Dt(new Ji(.1,8,6),t.gold);f.position.set(h*(o+.42)/2,.04,0),l.add(f)}return i.add(l),l}function _s(i,t,e,n,s){const{x:r,z:o,r:a,height:l,baseY:c=wt,flat:u=!0,roofH:d=6,windows:h=[],collider:f=!0,nMerlons:p=null,balcony:M=!1,finialFlag:m=!1}=s,v=new _e;v.position.set(r,c,o),i.add(v);const S=1.35,b=new Dt(Ce(new qt(a*1.02,a*1.14,S,28),a*1.1,S,ci),t.stone);b.position.y=S/2-.35,b.castShadow=!0,b.receiveShadow=!0,v.add(b);const x=l-1.1,T=new Dt(Ce(new qt(a*.97,a,x,30,1,!1),a,x,ci),t.stone);T.position.y=1.1+x/2,T.castShadow=!0,T.receiveShadow=!0,v.add(T);for(const g of[.34,.66]){const _=l*g,R=a*(1-.03*g)+.055,A=new Dt(Ce(new qt(R,R+.02,.22,30),R,.22,ci),t.stoneTrim);A.position.y=_,A.castShadow=!0,A.receiveShadow=!0,v.add(A)}let y=l;if(u){const g=new Dt(Ce(new qt(a+.36,a+.06,1.15,30),a+.2,1.15,ci),t.stone);g.position.y=l-.62,g.castShadow=!0,g.receiveShadow=!0,v.add(g);const _=new Dt(Ce(new qt(a+.36,a+.36,1.08,30,1,!0),a+.36,1.08,ci),t.stone);_.position.y=l+.52,_.castShadow=!0,_.receiveShadow=!0,v.add(_);const R=new Dt(new qt(a+.34,a+.34,.1,30),t.stoneDark);R.position.y=l+.7,R.receiveShadow=!0,v.add(R);const A=p||Math.round(2*Math.PI*(a+.22)/1.95);for(let I=0;I<A;I++){const C=I/A*Math.PI*2;e.push({x:r+Math.sin(C)*(a+.18),y:c+l+1.06+.57,z:o+Math.cos(C)*(a+.18),sx:1,sy:1.14,sz:.62,ry:C})}y=l+2.2}else{const g=new Dt(Ce(new qt(a+.55,a+.5,.28,30),a+.5,.28,ci),t.stoneTrim);g.position.y=l-.22,g.castShadow=!0,g.receiveShadow=!0,v.add(g);const _=new Jn(a+.56,d,30,1,!0),R=_.attributes.uv,A=Math.round(2*Math.PI*(a+.56)/3),I=Math.round(Math.hypot(d,a+.56)/3);for(let z=0;z<R.count;z++)R.setXY(z,R.getX(z)*A,R.getY(z)*I);const C=new Dt(_,t.roof);C.position.y=l-.1+d/2,C.castShadow=!0,C.receiveShadow=!0,v.add(C);const L=l-.1+d,D=new Dt(new Ji(.26,12,9),t.gold);D.position.y=L+.15,D.castShadow=!0,v.add(D);const N=new Dt(new qt(.035,.055,1.5,8),t.metal);if(N.position.y=L+.95,N.castShadow=!0,v.add(N),m){const z=new Dt(new qt(.04,.055,4.6,8),t.metal);z.position.y=L+2.35,z.castShadow=!0,v.add(z);const U=new gn(1.55,.9,6,6);U.translate(.82,-.1,0);const H=new Dt(U,t.banner);H.position.set(.03,L+4.3,0),H.castShadow=!0,v.add(H)}y=L}if(M){const g=l*.82,_=new Dt(Ce(new qt(a+1.05,a+.25,.55,30),a+.8,.55,ci),t.stoneTrim);_.position.y=g,_.castShadow=!0,_.receiveShadow=!0,v.add(_);const R=new Dt(new Yn(a+.95,.055,8,32),t.metal);R.rotation.x=Math.PI/2,R.position.y=g+.95,v.add(R);const A=14;for(let I=0;I<A;I++){const C=I/A*Math.PI*2,L=new Dt(new qt(.04,.04,1,6),t.metal);L.position.set(Math.sin(C)*(a+.95),g+.45,Math.cos(C)*(a+.95)),v.add(L)}}for(const g of h){const _=g.y/l,R=a*(1-.03*_)+.06;_n(v,t,Math.sin(g.angle)*R,g.y,Math.cos(g.angle)*R,g.angle,g.w||1.1,g.h||2.1,g.variant||"tall")}return f&&n.circles.push({x:r,z:o,r:a+.36}),{group:v,topWorldY:c+y}}function Js(i,t,e,n,s,r,o,a,l="z"){const c=new _e;return fe(c,t,r,o*.64,a,0,0,0,{mat:t.stone}),fe(c,t,r*.88,o*.26,a*.82,0,o*.64,-a*.09,{mat:t.stone}),fe(c,t,r*.72,o*.12,a*.62,0,o*.9,-a*.19,{mat:t.stoneTrim}),c.position.set(e,n,s),i.add(c),c}function C_(i,t,e){const n=new _e;n.name="fortress",i.add(n);const s=[],r=[],o=10.8,a=wt+8.4;fe(n,t,10.3,8.4,2.7,-10.55,wt,o),fe(n,t,10.3,8.4,2.7,10.55,wt,o),xs(s,-15.4,o,-5.5,o,a,2.38),xs(s,5.5,o,15.4,o,a,2.38);const l=15.25,c=wt+8.85;for(const C of[-1,1])fe(n,t,2.6,8.85,29.3,C*l,wt,-3.75),xs(s,C*l,-18.3,C*l,10.8,c,2.3);const u=-18.35,d=wt+9.1;fe(n,t,30.5,9.1,2.65,0,wt,u),xs(s,-15.2,u,15.2,u,d,2.32);for(const C of[-1,1])fe(n,t,.28,.3,29,C*(l+1.36),c-1.35,-3.75,{mat:t.stoneTrim});fe(n,t,10.1,.28,.28,-10.55,a-1.35,o+1.4,{mat:t.stoneTrim}),fe(n,t,10.1,.28,.28,10.55,a-1.35,o+1.4,{mat:t.stoneTrim});const h=[-13.4,-9.2,9.2,13.4];for(const C of h)Js(n,t,C,wt,o+1.55,1,7.6,.75);for(const C of[-1,1]){for(const L of[-14.8,-7.2,.5,7.2]){const D=Js(n,t,C*(l+1.5),wt,L,1,7.8,.75);D.rotation.y=Math.PI/2}for(const L of[-11.5,-2.5,5]){const D=new Dt(new gn(.22,1.25),t.ironDark);D.position.set(C*(l+1.31),wt+4.6,L),D.rotation.y=C*(Math.PI/2),n.add(D)}}for(const C of[-11.3,-7.2,7.2,11.3]){const L=new Dt(new gn(.22,1.25),t.ironDark);L.position.set(C,wt+4.6,o+1.36),n.add(L)}for(const C of[-10.2,10.2])Js(n,t,C,wt,u-1.5,1.1,8.6,.9);e.boxes.push({minX:-16.8,maxX:-2.12,minZ:9,maxZ:12.65,tag:"wall-front-l"},{minX:2.12,maxX:16.8,minZ:9,maxZ:12.65,tag:"wall-front-r"},{minX:-16.8,maxX:-13.9,minZ:-19.9,maxZ:12.65,tag:"wall-west"},{minX:13.9,maxX:16.8,minZ:-19.9,maxZ:12.65,tag:"wall-east"},{minX:-16.8,maxX:16.8,minZ:-19.95,maxZ:-17,tag:"wall-rear"});const f=9.05,p=3.5,M=wt+13.4,m=2.12,v=wt+4.85,S=wt+7.62;{const C=new ar;C.moveTo(-5.25,wt),C.lineTo(5.25,wt),C.lineTo(5.25,M),C.lineTo(-5.25,M),C.closePath();const L=new Fo;L.moveTo(m,wt),L.lineTo(m,v),L.quadraticCurveTo(m+.03,wt+6.7,0,S),L.quadraticCurveTo(-m-.03,wt+6.7,-m,v),L.lineTo(-m,wt),L.closePath(),C.holes.push(L);const D=new Es(C,{depth:p,bevelEnabled:!1,curveSegments:20});yo(D,ci,.17,.38);const N=Wn(n,D,t.stone);N.position.z=f;for(const z of[f+p+.025,f-.025]){const U=[new O(2.34,wt,z),new O(2.33,wt+4.9,z),new O(2.24,wt+5.8,z),new O(1.92,wt+6.55,z),new O(1.22,wt+7.18,z),new O(0,wt+7.72,z),new O(-1.22,wt+7.18,z),new O(-1.92,wt+6.55,z),new O(-2.24,wt+5.8,z),new O(-2.33,wt+4.9,z),new O(-2.34,wt,z)],H=new sc(U,!1,"centripetal",.35),G=Wn(n,new oc(H,56,.17,8,!1),t.stoneTrim);G.receiveShadow=!0}fe(n,t,.52,.85,.42,0,wt+7.42,f+p+.06,{mat:t.stoneTrim,tile:2.2});for(const z of[-1,1])fe(n,t,.34,.36,.5,z*2.02,wt+4.66,f+p+.06,{mat:t.stoneTrim,tile:2})}xs(s,-3.15,13.05,3.15,13.05,M,.85,1.1),xs(s,-3.15,8.7,3.15,8.7,M,.85,1.1),fe(n,t,10.5,.28,4.2,0,M-1.15,10.8,{mat:t.stoneTrim});{const C=new _e;C.position.set(0,wt+6.08,f+p-.35);for(let L=-3;L<=3;L++){const D=new Dt(new Fe(.07,1.35,.07),t.metal);D.position.x=L*.58,D.castShadow=!0,C.add(D);const N=new Dt(new Jn(.075,.24,6),t.metal);N.rotation.x=Math.PI,N.position.set(L*.58,-.78,0),C.add(N)}for(const L of[-.35,.3]){const D=new Dt(new Fe(3.65,.075,.075),t.metal);D.position.y=L,C.add(D)}n.add(C)}for(const D of[-1,1]){const N=new _e;N.position.set(D*2.12,wt+.03,f+p+.34),N.rotation.y=D*1.42,Wn(N,un(2,6,.16,2.4,.12,.1),t.woodDark).position.set(-D*2/2,6/2,0);for(const H of[6*.2,6*.55,6*.88]){const G=new Dt(new Fe(1.88,.13,.045),t.metal);G.position.set(-D*2/2,H,.095),N.add(G)}const U=new Dt(new Yn(.17,.035,8,18),t.metal);U.position.set(-D*2*.82,6*.46,.12),N.add(U),n.add(N)}{const C=new _e;C.position.set(0,M-.55,f+p+.08);const L=1.65,D=3.2,N=new gn(L,D,8,20);N.translate(0,-D/2,0);const z=new Dt(N,t.banner);z.castShadow=!0,C.add(z);const U=new Dt(new qt(.055,.055,L+.36,8),t.gold);U.rotation.z=Math.PI/2,U.position.y=.04,C.add(U),n.add(C),r.push(C)}_s(n,t,s,e,{x:-5.58,z:11.15,r:2.15,height:14,flat:!0,windows:[{angle:-.5,y:5,w:.8,h:1.6,variant:"small"},{angle:-.45,y:9.4,w:.85,h:1.8,variant:"small"},{angle:.5,y:7,w:.7,h:1.4,variant:"small"}]}),_s(n,t,s,e,{x:5.58,z:11.15,r:2.15,height:14,flat:!0,windows:[{angle:.5,y:5,w:.8,h:1.6,variant:"small"},{angle:.45,y:9.4,w:.85,h:1.8,variant:"small"},{angle:-.5,y:7,w:.7,h:1.4,variant:"small"}]}),_s(n,t,s,e,{x:-15.25,z:10.6,r:3,height:12.3,flat:!0,windows:[{angle:-.65,y:6,w:1,h:2},{angle:-.6,y:9.5,w:.9,h:1.7,variant:"small"},{angle:.7,y:8.6,w:.9,h:1.7,variant:"small"},{angle:2.2,y:6.6,w:.9,h:1.8}]}),_s(n,t,s,e,{x:15.25,z:10.6,r:3,height:12.3,flat:!0,windows:[{angle:.6,y:6,w:1,h:2},{angle:.55,y:9.5,w:.9,h:1.7,variant:"small"},{angle:-.7,y:8.6,w:.9,h:1.7,variant:"small"},{angle:2,y:6.6,w:.9,h:1.8}]}),_s(n,t,s,e,{x:-15.25,z:-18.5,r:3.25,height:16.6,flat:!1,roofH:6.6,windows:[{angle:.4,y:6.4,w:1,h:2.1},{angle:.25,y:11.2,w:.9,h:1.9},{angle:1.8,y:8,w:1,h:2}]});const b=_s(n,t,s,e,{x:14.45,z:-18.7,r:3.85,height:23.2,flat:!1,roofH:8.4,balcony:!0,finialFlag:!0,windows:[{angle:-.35,y:6.5,w:1.05,h:2.2},{angle:-.35,y:12,w:1.05,h:2.2},{angle:.85,y:9,w:1,h:2},{angle:-1.5,y:14.6,w:1,h:2}]});{const D=3.840864224137931,N=new Dt(new $o(1.42,48),t.clock);N.position.set(14.45+Math.sin(-.34)*D,wt+16.9,-18.7+Math.cos(-.34)*D),N.rotation.y=-.34,n.add(N)}const x={x:-7.7,z:-11.9,w:11.8,d:8.6},T=wt+18.2;fe(n,t,x.w,18.2,x.d,x.x,wt,x.z),fe(n,t,x.w+.45,1.1,x.d+.45,x.x,wt-.02,x.z,{mat:t.stoneDark});for(const C of[wt+11.5,T-.55])fe(n,t,x.w+.34,.32,x.d+.34,x.x,C,x.z,{mat:t.stoneTrim});for(const C of[x.x-5.35,x.x+5.35])Js(n,t,C,wt,x.z+x.d/2+.36,.95,15.8,.7);const y=th(t,x.w,x.d,6.05,.52);y.position.set(x.x,T+.06,x.z),n.add(y);for(const[C,L,D]of[[x.x-3.1,x.z+.5,T+8.2],[x.x+2.7,x.z-.4,T+7.8]]){fe(n,t,1.05,4,1.05,C,D,L,{mat:t.stone,tile:2.4}),fe(n,t,1.34,.3,1.34,C,D+4,L,{mat:t.stoneTrim,tile:2});const N=new Dt(Ce(new qt(.25,.3,.7,10),.3,.7,1.2),t.stoneDark);N.position.set(C,D+4.6,L),N.castShadow=!0,n.add(N)}const g=x.z+x.d/2;{fe(n,t,2.45,3.65,.16,x.x,wt+.08,g-.02,{mat:t.woodDark,tile:2.2,ou:.3});for(const H of[wt+.8,wt+1.95,wt+3.1])fe(n,t,2.45*.94,.12,.06,x.x,H,g+.075,{mat:t.metal,tile:1.5});const D=new Dt(new Yn(.18,.035,8,18),t.metal);D.position.set(x.x-.38,wt+1.85,g+.12),n.add(D);for(const H of[-1,1])fe(n,t,.42,4.2,.36,x.x+H*1.44,wt+.05,g+.13,{mat:t.stoneTrim,tile:2.3});fe(n,t,3.3,.42,.42,x.x,wt+4.16,g+.16,{mat:t.stoneTrim,tile:2.3}),fe(n,t,3.78,.24,.5,x.x,wt+4.58,g+.17,{mat:t.stoneTrim,tile:2.3});const N=new ar;N.moveTo(-1.7,0),N.lineTo(1.7,0),N.lineTo(0,.95),N.closePath();const z=new Es(N,{depth:.3,bevelEnabled:!1});yo(z,2.4),Wn(n,z,t.stoneTrim).position.set(x.x,wt+4.82,g+.05),_n(n,t,x.x-3.25,wt+7.25,g+.07,0,1.48,3.25,"tall"),_n(n,t,x.x+3.25,wt+7.25,g+.07,0,1.48,3.25,"tall"),_n(n,t,x.x-3.25,wt+14.55,g+.07,0,1.24,2.7,"tall"),_n(n,t,x.x+3.25,wt+14.55,g+.07,0,1.24,2.7,"tall");for(const H of[-1.78,0,1.78])R_(n,t,x.x+H,wt+17.15,g+.22,0,1.22,3.85);for(const[H,G]of[[wt+7.4,-13.2],[wt+7.4,-10.5],[wt+14.7,-12]])_n(n,t,x.x+x.w/2+.06,H,G,Math.PI/2,1.3,2.9,"tall");for(const[H,G]of[[wt+7.4,-13.2],[wt+7.4,-10.5],[wt+14.6,-12]])_n(n,t,x.x-x.w/2-.06,H,G,-Math.PI/2,1.35,3,"tall")}e.boxes.push({minX:-13.92,maxX:-1.48,minZ:-16.52,maxZ:-7.28,tag:"keep"});const _={x:6.95,z:-12.9,w:11,d:8.4},R=wt+11.4;fe(n,t,_.w,11.4,_.d,_.x,wt,_.z),fe(n,t,_.w+.4,.85,_.d+.4,_.x,wt-.02,_.z,{mat:t.stoneDark}),fe(n,t,_.w+.28,.28,_.d+.28,_.x,R-.6,_.z,{mat:t.stoneTrim});const A=_.z+_.d/2;for(const C of[_.x-4.7,_.x-1.62,_.x+1.62,_.x+4.7])Js(n,t,C,wt,A+.36,.72,9.3,.62);const I=th(t,_.w,_.d,6.35,.52);I.position.set(_.x,R+.06,_.z),n.add(I),fe(n,t,1,2.15,1,_.x,R+5.1,_.z,{mat:t.stoneTrim,tile:2.2});{const C=new Jn(.68,2.85,8,1,!0),L=C.attributes.uv;for(let U=0;U<L.count;U++)L.setXY(U,L.getX(U)*2,L.getY(U)*2);Wn(n,C,t.roof).position.set(_.x,R+7.25+1.42,_.z);const N=new Dt(new Fe(.07,1.25,.07),t.gold);N.position.set(_.x,R+7.25+3.1,_.z),n.add(N);const z=new Dt(new Fe(.07,.07,.62),t.gold);z.position.set(_.x,R+7.25+3.3,_.z),n.add(z)}_n(n,t,_.x-3.25,wt+6.35,A+.07,0,1.72,4.95,"tall"),_n(n,t,_.x+3.25,wt+6.35,A+.07,0,1.72,4.95,"tall");{fe(n,t,2.2,3.85,.16,_.x,wt+.18,A+.02,{mat:t.woodDark,tile:2.2,ou:.45});for(const z of[wt+.9,wt+2.1,wt+3.25])fe(n,t,2.04,.11,.06,_.x,z,A+.11,{mat:t.metal,tile:1.5});for(const z of[-1,1])fe(n,t,.44,4.05,.36,_.x+z*1.34,wt+.1,A+.15,{mat:t.stoneTrim,tile:2.3});const C=new ar;C.moveTo(-1.1,0),C.lineTo(1.1,0),C.quadraticCurveTo(.6,.75,0,1.05),C.quadraticCurveTo(-.6,.75,-1.1,0);const L=new Es(C,{depth:.14,bevelEnabled:!1});yo(L,2.2),Wn(n,L,t.woodDark).position.set(_.x,wt+4.02,A+.02);const N=new Dt(new Fe(.09,.09,.09),t.gold);N.position.set(_.x,wt+4.85,A+.18),n.add(N),fe(n,t,3.5,.2,1.25,_.x,wt+.06,A+.72,{mat:t.stoneTrim,tile:2}),fe(n,t,2.75,.18,.7,_.x,wt+.26,A+.37,{mat:t.stoneTrim,tile:2})}_n(n,t,_.x-_.w/2-.06,R+2.3,_.z,-Math.PI/2,1.15,2.15,"tall"),_n(n,t,_.x+_.w/2+.06,R+2.3,_.z,Math.PI/2,1.15,2.15,"tall"),_n(n,t,_.x+_.w/2+.06,wt+6,_.z-1.4,Math.PI/2,1.4,3.4,"tall"),_n(n,t,_.x+_.w/2+.06,wt+6,_.z+1.5,Math.PI/2,1.4,3.4,"tall"),e.boxes.push({minX:1.2,maxX:12.72,minZ:-17.4,maxZ:-8.4,tag:"hall"});{const C=un(1,1,1,2.7),L=new Vh(C,t.stone,s.length),D=new Oe;s.forEach((N,z)=>{D.position.set(N.x,N.y,N.z),D.rotation.set(0,N.ry,0),D.scale.set(N.sx,N.sy,N.sz),D.updateMatrix(),L.setMatrixAt(z,D.matrix)}),L.instanceMatrix.needsUpdate=!0,L.castShadow=!0,L.receiveShadow=!0,n.add(L)}return{group:n,banners:r,clockTower:b}}function dn(i,t,e,n,s,r){const o=new Dt(t,e);return o.position.set(n,s,r),o.castShadow=!0,o.receiveShadow=!0,i.add(o),o}function P_(i,t,e){const{x:n,z:s,padY:r}=Ye,o=new _e;o.name="lighthouse",o.position.set(n,r,s),i.add(o),dn(o,Ce(new qt(3.4,3.75,.55,8),3.6,.55,3.2),t.stone,0,.275,0),dn(o,Ce(new qt(3.05,3.25,.5,8),3.15,.5,3),t.stoneTrim,0,.8,0);const a=1.05,l=16.5,c=a+l,u=Ce(new qt(2.05,2.85,l,34,1,!1),2.45,l,3.4);dn(o,u,t.plaster,0,a+l/2,0),dn(o,Ce(new qt(2.76,2.86,.4,34),2.8,.4,3.2),t.stoneDark,0,a+1.1,0),dn(o,Ce(new qt(2.5,2.59,.34,34),2.55,.34,3.2),t.stoneTrim,0,a+5.6,0),dn(o,Ce(new qt(2.25,2.33,.32,34),2.3,.32,3.2),t.stoneTrim,0,a+10.3,0),dn(o,Ce(new qt(2.07,2.12,.3,34),2.1,.3,3.2),t.stoneDark,0,a+15,0);function d(z){const U=(z-a)/l;return 2.85+(2.05-2.85)*Math.max(0,Math.min(1,U))}const h=[[-.65,4,.72,1.5],[.25,6.6,.68,1.45],[-.4,9.4,.7,1.5],[.75,11.6,.68,1.45],[-.9,13.6,.66,1.4],[.15,15.2,.64,1.35]];for(const[z,U,H,G]of h){const Z=d(U)+.055,st=new Dt(new gn(H,G),t.window_small);st.position.set(Math.sin(z)*Z,U,Math.cos(z)*Z),st.rotation.y=z,o.add(st)}{const U=new _e;U.rotation.y=-.86,o.add(U);const H=d(2.2),G=new Dt(un(1.2,2.45,.14,2.2,.2,.1),t.woodDark);G.position.set(0,1.05+1.23,H+.03),G.castShadow=!0,U.add(G);for(const st of[-1,1]){const ht=new Dt(un(.3,2.72,.34,2.2),t.stoneTrim);ht.position.set(st*.78,1.05+1.36,H+.02),ht.castShadow=!0,U.add(ht)}const Z=new Dt(un(1.95,.32,.38,2.2),t.stoneTrim);Z.position.set(0,1.05+2.82,H+.03),U.add(Z)}dn(o,Ce(new qt(3.08,2,.62,34),2.55,.62,3.2),t.stone,0,c+.02,0),dn(o,Ce(new qt(3.12,3.08,.26,34),3.1,.26,3),t.stoneDark,0,c+.46,0);const f=c+.59;{const U=new Dt(new Yn(2.9,.055,8,44),t.metal);U.rotation.x=Math.PI/2,U.position.y=f+1.02,o.add(U);const H=new Dt(new Yn(2.9,.03,6,44),t.metal);H.rotation.x=Math.PI/2,H.position.y=f+.55,o.add(H);for(let G=0;G<18;G++){const Z=G/18*Math.PI*2,st=new Dt(new qt(.04,.045,1.08,6),t.metal);st.position.set(Math.sin(Z)*2.9,f+.54,Math.cos(Z)*2.9),st.castShadow=!0,o.add(st)}}const p=f+.04;dn(o,Ce(new qt(1.8,1.82,.28,26),1.8,.28,2.4),t.stoneDark,0,p+.14,0);const M=p+.28,m=2.35,v=M+m/2,S=new Dt(new qt(1.56,1.62,m,22,1,!0),t.lighthouseGlass);S.position.y=v,o.add(S);for(let z=0;z<8;z++){const U=z/8*Math.PI*2,H=new Dt(new Fe(.085,m,.085),t.metal);H.position.set(Math.sin(U)*1.6,v,Math.cos(U)*1.6),H.rotation.y=U,o.add(H)}dn(o,Ce(new qt(1.72,1.7,.24,26),1.7,.24,2.4),t.stoneDark,0,M+m+.1,0);const b=new Hh({color:16770992}),x=new Dt(new Ji(.55,20,14),b);x.scale.set(1,1.25,1),x.position.y=v,o.add(x);const T=new Dt(new qt(.44,.56,.55,16),t.bronze);T.position.y=v-.75,o.add(T);const y=2.55,g=new Jn(2.3,y,26,1,!1);{const z=g.attributes.uv;for(let U=0;U<z.count;U++)z.setXY(U,z.getX(U)*5,z.getY(U)*2)}dn(o,g,t.roof,0,M+m+.22+y/2,0),dn(o,new Ji(.22,12,9),t.gold,0,M+m+.3+y,0),dn(o,new qt(.035,.05,1.5,8),t.metal,0,M+m+.9+y,0);const _=r+v,R=new Ko(16762995,0,55,1.7);R.position.set(0,v,0),o.add(R);const A=new _e;A.position.set(n,_,s),i.add(A);const I=new Jn(1,1,30,1,!0);I.translate(0,-.5,0),I.rotateX(-Math.PI/2);const C=[],L=[];for(let z=0;z<2;z++){const U=new En({uniforms:{uColor:{value:new At("#ffd896")},uIntensity:{value:0},uTime:{value:0}},vertexShader:c_,fragmentShader:u_,transparent:!0,depthWrite:!1,blending:mi,side:He});C.push(U);const H=new Dt(I,U);H.rotation.y=z===0?0:Math.PI;const G=z===0?112:78,Z=z===0?10.5:7.5;H.scale.set(Z,Z,G),H.renderOrder=6,H.frustumCulled=!1,A.add(H),L.push(H)}const D=new zp(16768934,0,170,.19,.75,1.25),N=new Oe;return N.position.set(0,-5,70),D.position.set(0,0,2),D.target=N,A.add(D,N),e.circles.push({x:n,z:s,r:3.95,tag:"lighthouse"}),{group:o,beamGroup:A,beamMats:C,beams:L,lanternLight:R,lanternWorldY:_,spot:D,lampMat:b,lanternCenterY:v}}function fc(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Me;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=eh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let M=0;M<o[u].length;++M)f.push(o[u][M][h]);const p=eh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function eh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=u.isInterleavedBufferAttribute?bn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new $e(o,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/e;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<e;p++){const M=u.getComponent(h,p);a.setComponent(h+d,p,M)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const L_=new Float64Array(1);new Int32Array(L_.buffer);const br=[{id:"wayfarer",label:"Wayfarer's Rest",hint:"Beside the old approach trail",x:4.4,z:33.6},{id:"courtyard",label:"Courtyard Hearth",hint:"Inside the gatehouse",x:-8.4,z:2.6},{id:"westwalk",label:"West Walk",hint:"Outside the western curtain wall",x:-21.2,z:-4.2},{id:"seaward",label:"Seaward Watch",hint:"On the east meadow, toward the light",x:27.6,z:.8},{id:"lantern",label:"Lantern Point",hint:"Above the path to the lighthouse",x:41.2,z:13.1}];function D_(i,t,e,n){const s=Wi(i.x,i.z),r=new _e;r.position.set(i.x,s,i.z);const o=e.stoneTrim,a=Ce(new qt(.86,1.02,.26,8),.95,.26,2.2),l=new Dt(a,e.stone);l.position.y=.13,l.castShadow=!0,l.receiveShadow=!0,r.add(l);const c=new Dt(Ce(new qt(.62,.74,.2,8),.7,.2,2),o);c.position.y=.36,c.castShadow=!0,c.receiveShadow=!0,r.add(c);const u=new Dt(Ce(new qt(.34,.44,.82,10),.4,.82,2.2),e.stone);u.position.y=.87,u.castShadow=!0,u.receiveShadow=!0,r.add(u);const d=new Dt(Ce(new qt(.52,.4,.16,12),.46,.16,2),o);d.position.y=1.31,d.castShadow=!0,r.add(d);const h=[new ot(.34,0),new ot(.62,.1),new ot(.82,.3),new ot(.9,.44),new ot(.79,.46),new ot(.68,.27),new ot(.36,.16),new ot(.03,.13)],f=new rc(h,20),p=new Dt(f,e.bronze);p.position.y=1.36,p.castShadow=!0,p.receiveShadow=!0,r.add(p);const M=new Ls(.15,0),m=e.coal.clone(),v=new _e;for(let G=0;G<9;G++){const Z=G*2.399+t,st=.12+G*37%10*.03,ht=new Dt(M,m);ht.position.set(Math.sin(Z)*st,1.68+G%3*.035,Math.cos(Z)*st),ht.scale.setScalar(.78+G%4*.13),ht.rotation.set(G*1.1,Z,G*.7),v.add(ht)}r.add(v);const S={uTime:{value:0},uGrow:{value:0},uSeed:{value:t*3.17+.4}},b=new En({uniforms:S,vertexShader:i_,fragmentShader:s_,transparent:!0,depthWrite:!1,blending:mi,side:He}),x=new _e;x.position.y=1.72;const T=1.65,y=2.25;for(let G=0;G<2;G++){const Z=new gn(T,y,1,10);Z.translate(0,y/2,0);const st=new Dt(Z,b);st.rotation.y=G*(Math.PI/2),st.renderOrder=8,st.frustumCulled=!1,x.add(st)}x.visible=!1,r.add(x);const g=new Sr({map:e.textures.glowTex,color:16756832,transparent:!0,opacity:0,depthWrite:!1,blending:mi,fog:!1}),_=new Zo(g);_.position.y=2.75,_.scale.setScalar(7.5),_.renderOrder=7,r.add(_);const R=new qt(.32,.62,17,14,1,!0);R.translate(0,8.5,0);const A=new En({uniforms:{uColor:{value:new At("#ffd382")},uTime:{value:0},uOpacity:{value:1}},vertexShader:r_,fragmentShader:o_,transparent:!0,depthWrite:!1,blending:mi,side:He}),I=new Dt(R,A);I.position.y=1.5,I.renderOrder=6,r.add(I);const C=26,L=[],D=new Float32Array(C*3);for(let G=0;G<C;G++)L.push({phase:Math.random(),angle:Math.random()*Math.PI*2,radius:.22+Math.random()*.75,speed:.24+Math.random()*.38,spin:.4+Math.random()*.9,wobble:Math.random()*6.28});const N=new Me;N.setAttribute("position",new $e(D,3));const z=new Xh({color:16764784,size:.13,sizeAttenuation:!0,transparent:!0,opacity:.85,blending:mi,depthWrite:!1}),U=new Qf(N,z);U.frustumCulled=!1,U.renderOrder=9,r.add(U);const H=new Ko(16751695,0,24,1.9);return H.position.set(0,2.6,0),r.add(H),n.circles.push({x:i.x,z:i.z,r:.95,tag:`brazier-${i.id}`}),{...i,index:t,y:s,group:r,coalMat:m,flameUniforms:S,flameGroup:x,glowMat:g,glow:_,pillarMat:A,pillar:I,emberMat:z,emberGeo:N,emberPositions:D,emberData:L,light:H,lit:!1,litLevel:0,idleTime:Math.random()*10}}function I_(i,t,e){const n=new _e;n.name="wardfires",i.add(n);const s=br.map((r,o)=>{const a=D_(r,o,t,e);return a.group.name=`wardfire-${r.id}`,n.add(a.group),a});return{group:n,list:s}}const Ei={x:11.5,z:39.5};function Ti(i,t,e){for(const n of br)if(Math.hypot(i-n.x,t-n.z)<e)return!0;return!1}function N_(i,t,e=0){return i>-26.5-e&&i<26.8+e&&t>-26.4-e&&t<21.5+e}function Ks(i,t,e=0){return i>-17.6-e&&i<17.6+e&&t>-21.2-e&&t<15+e}function Qs(i,t){const n=Le(i+.7,t)-Le(i-.7,t),s=Le(i,t+.7)-Le(i,t-.7);return 2*.7/Math.hypot(n,2*.7,s)}function bd(i,t=.62,e=1.06,n=0,s=9){i.computeBoundingBox();const r=i.boundingBox,o=i.attributes.position,a=new Float32Array(o.count*3);for(let l=0;l<o.count;l++){const c=we((o.getY(l)-Math.max(n,r.min.y))/(Math.max(s,r.max.y)-Math.max(n,r.min.y))),u=t+(e-t)*c;a[l*3]=u,a[l*3+1]=u,a[l*3+2]=u}return i.setAttribute("color",new $e(a,3)),i}function U_(){const i=[[2.18,2.5,1.75],[2.02,2.45,2.75],[1.82,2.35,3.7],[1.6,2.25,4.6],[1.36,2.15,5.45],[1.08,2,6.3],[.8,1.85,7.1],[.52,1.7,7.85],[.28,1.45,8.55]],t=[];i.forEach(([n,s,r],o)=>{const a=new Jn(n,s,9,1,!1);a.rotateY(o*.63),a.translate(0,r+s/2,0),t.push(a)});const e=fc(t,!1);return e.computeBoundingBox(),bd(e,.58,1.08,1,9.8),e}function F_(){const t=[[0,4.8,0,2.15,1.9,2.05],[1.35,5.8,.25,1.55,1.4,1.5],[-1.25,5.35,-.4,1.6,1.45,1.5],[.25,6.75,-.5,1.35,1.25,1.3],[-.45,4.2,1.15,1.3,1.15,1.25],[.85,4.15,-1.05,1.25,1.05,1.2]].map(([n,s,r,o,a,l],c)=>{const u=new Ls(1,1);return u.scale(o,a,l),u.rotateY(c*.8),u.translate(n,s,r),u}),e=fc(t,!1);return e.computeBoundingBox(),bd(e,.62,1.08,2.6,7.9),e}function nh(i,t,e=3){const n=[];for(let s=0;s<e;s++){const r=new gn(i,t);r.translate(0,t/2,0),e===2?r.rotateY(s*(Math.PI/2)):r.rotateY(s*Math.PI/e),n.push(r)}return fc(n,!1)}function Ai(i,t,e,{castShadow:n=!1,receiveShadow:s=!0,colored:r=!1}={}){const o=new Vh(i,t,e.length),a=new Oe;return e.forEach((l,c)=>{a.position.set(l.x,l.y,l.z),a.rotation.set(l.rx||0,l.ry||0,l.rz||0),a.scale.set(l.sx,l.sy??l.sx,l.sz??l.sx),a.updateMatrix(),o.setMatrixAt(c,a.matrix),r&&o.setColorAt(c,l.color)}),o.instanceMatrix.needsUpdate=!0,r&&o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.castShadow=n,o.receiveShadow=s,o.frustumCulled=!1,o}function O_(i,t,e){hc(8);const n=Rn(92731),s=new _e;s.name="nature",i.add(s);const r=new ge({color:16777215,vertexColors:!0,roughness:.93,metalness:0}),o=new ge({color:4863782,roughness:.95,metalness:0}),a=["#3e5e3a","#46683d","#506f42","#395737","#5a7547","#48613a","#606d3d"].map(V=>new At(V)),l=[],c=[[-1.2,28.9,1.12],[-10.5,35.2,1.16],[-20.5,37.5,1.12],[-26.4,27.2,1.08],[-28.5,17.5,1],[-25.8,5.8,1.05],[-25.2,-5.5,.98],[-30.5,-12.5,1.15],[23.2,-4.2,.98],[34.2,-5.8,1.14],[38.8,-8.8,1.04],[42.8,-3.2,1],[53.6,-1.8,1.08],[39.2,18.5,.92],[22.8,43.8,1.04],[-12.5,46.5,1.14],[-24,46.2,1.1],[3.2,50.5,1.08],[-34,37,1.2],[-6.2,-31.4,1.24],[4.8,-33.2,1.18],[-16.4,-31.5,1.08],[15.8,-34.2,1.12],[-27.5,-29,1.06],[28.5,-29.6,1.2],[-35.5,-33.5,1.2],[37.5,-35,1.15]];for(const[V,$,ut]of c){if(si(V,$)<2.1)continue;const q=Le(V,$);l.push({x:V,y:q-.08,z:$,sx:ut,sy:ut*(.9+n()*.25),sz:ut*(.9+n()*.2),ry:n()*6.28,color:a[Math.floor(n()*a.length)],plateau:!0})}let u=0,d=0;for(;d<560&&u<16e3;){u++;const V=-205+n()*410,$=-36-n()*225,ut=Le(V,$);if(ut<7||ut>78||ai(V,$)<.91||$>-44&&Math.abs(V)<32||Qs(V,$)<.66)continue;let nt=be(6,17,ut)*(1-be(58,80,ut));if(nt*=.55+.45*pn(V*.021+4.1,$*.021-2.3,2),n()>nt*1.05)continue;const rt=.78+n()*.64;l.push({x:V,y:ut-.12*rt,z:$,sx:rt,sy:rt*(.9+n()*.3),sz:rt*(.88+n()*.22),ry:n()*6.28,color:a[Math.floor(n()*a.length)],plateau:!1}),d++}u=0;let h=0;for(;h<64&&u<6e3;){u++;const V=-62+n()*126,$=-40+n()*104,ut=ai(V,$);if(ut<.6||ut>.9||N_(V,$,1.5)||$>-2&&V>14&&V<47||Math.hypot(V-Ei.x,$-Ei.z)<10||Math.hypot(V-Ye.x,$-Ye.z)<11||si(V,$)<4.6||Ti(V,$,4.8))continue;const q=Le(V,$);if(q<18||Qs(V,$)<.76)continue;const nt=.72+n()*.62;l.push({x:V,y:q-.08,z:$,sx:nt,sy:nt*(.92+n()*.25),sz:nt,ry:n()*6.28,color:a[Math.floor(n()*a.length)],plateau:!0}),h++}const f=Ai(U_(),r,l,{castShadow:!0,colored:!0}),p=new qt(.2,.38,3.4,7);p.translate(0,1.7,0);const M=Ai(p,o,l,{castShadow:!0});s.add(f,M);for(const V of l)V.plateau&&e.circles.push({x:V.x,z:V.z,r:.42*V.sx,tag:"tree"});const m=new ge({color:16777215,vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),v=["#b77a2f","#c5933e","#a35d2b","#c9a54b","#8a8d3c","#79883e","#b96f2b","#d1ab51","#938f3d"].map(V=>new At(V)),S=[],b=[[-10.8,28.6,.95],[-18.5,42.2,.98],[20.6,33,.98],[22,26.4,.86],[-25,21.5,.92],[-23.6,10.8,.88],[20.2,9,.9],[30.4,5.2,.84],[35.5,21.5,.96],[38.8,15.8,.84],[-30.2,31.2,.9],[30.5,-8.5,.9],[-21.8,-21.5,.9],[22.5,-23,.84]];for(const[V,$,ut]of b)si(V,$)<2.6||Ti(V,$,3.6)||S.push({x:V,y:Le(V,$)+.05,z:$,sx:ut,sy:ut*(.92+n()*.2),sz:ut,ry:n()*6.28,color:v[Math.floor(n()*v.length)]});u=0;let x=0;for(;x<22&&u<5e3;){u++;const V=-52+n()*106,$=-34+n()*90,ut=ai(V,$);if(ut<.48||ut>.86||Ks(V,$,1.5)||Math.hypot(V-Ei.x,$-Ei.z)<7||Math.hypot(V-Ye.x,$-Ye.z)<9.5||si(V,$)<4||Ti(V,$,4.5)||Qs(V,$)<.8)continue;const q=.78+n()*.42;S.push({x:V,y:Le(V,$)+.05,z:$,sx:q,sy:q*(.92+n()*.2),sz:q,ry:n()*6.28,color:v[Math.floor(n()*v.length)]}),x++}const T=Ai(F_(),m,S,{castShadow:!0,colored:!0});s.add(T);const y=new qt(.24,.48,4.2,7);y.translate(0,2.1,0),s.add(Ai(y,o,S,{castShadow:!0}));for(const V of S)e.circles.push({x:V.x,z:V.z,r:.5*V.sx,tag:"tree"});const g=new ge({color:16777215,roughness:.94,flatShading:!0}),_=new Ls(1,1);{const V=_.attributes.position;for(let $=0;$<V.count;$++){const ut=V.getX($),q=V.getY($),nt=V.getZ($),rt=.82+pn(ut*2.1+3,nt*2.1+q,2)*.42;V.setXYZ($,ut*rt,q*.72*rt,nt*rt)}_.computeVertexNormals()}const R=["#4c6a3a","#5b743a","#737d3e","#8a7a3d","#646b36","#9b6b36"].map(V=>new At(V)),A=[];for(u=0;A.length<105&&u<5e3;){u++;const V=-42+n()*92,$=-33+n()*94,ut=ai(V,$);if(ut<.4||ut>.9||Ks(V,$,.7)||Math.hypot(V-Ei.x,$-Ei.z)<2.6||Math.hypot(V-Ye.x,$-Ye.z)<5.2||si(V,$)<2.2||Ti(V,$,2.2))continue;const q=Le(V,$);if(q<12)continue;const nt=.45+n()*.58;A.push({x:V,y:q+nt*.28,z:$,sx:nt*(.85+n()*.4),sy:nt*(.8+n()*.3),sz:nt,ry:n()*6.28,color:R[Math.floor(n()*R.length)]})}s.add(Ai(_,g,A,{castShadow:!0,colored:!0}));const I=new Ls(1,1);{const V=I.attributes.position;for(let $=0;$<V.count;$++){const ut=V.getX($),q=V.getY($),nt=V.getZ($),Et=.72+pn(ut*1.3+5.2,nt*1.3+q*1.7-2.1,3)*.58;V.setXYZ($,ut*Et*1.15,Math.max(q*Et*.82,-.55),nt*Et)}I.computeVertexNormals()}const C=new ge({color:16777215,roughness:.95,metalness:0,flatShading:!0}),L=["#8f887a","#7c756a","#9c9282","#69655e","#888373","#7e7f6d"].map(V=>new At(V)),D=[],N=[[17.8,35,.72],[22.2,29.4,.92],[-8.6,32.8,.62],[-14.8,46.2,.95],[13.8,46,.45],[24.6,7.6,.85],[33.8,19,.8],[36.6,4.3,.66],[-32,28.6,1.25],[-20.5,24.2,.58],[32.5,28.5,.95],[-6.5,48.2,.7],[44,17.2,.75],[51.8,11.2,1.05],[39.2,2.2,.6]];for(const[V,$,ut]of N){if(si(V,$)<2||Ti(V,$,2.2))continue;const q=Le(V,$);D.push({x:V,y:q+ut*.16,z:$,sx:ut*(.9+n()*.3),sy:ut*(.74+n()*.28),sz:ut,ry:n()*6.28,rx:(n()-.5)*.35,rz:(n()-.5)*.3,color:L[Math.floor(n()*L.length)]}),ut>.55&&e.circles.push({x:V,z:$,r:ut*.68,tag:"rock"})}u=0;let z=0;for(;z<190&&u<5e3;){u++;const V=n();let $,ut;if(V<.52){const rt=n()*Math.PI*2,Et=.79+n()*.115;$=Math.cos(rt)*66*Et,ut=12+Math.sin(rt)*71*Et}else if(V<.86){if($=-52+n()*106,ut=-32+n()*88,ai($,ut)>.86)continue}else if($=-120+n()*240,ut=-38-n()*125,Le($,ut)<12)continue;if(Ks($,ut,.8)||Math.hypot($-Ye.x,ut-Ye.z)<5||Math.hypot($-Ei.x,ut-Ei.z)<3.2||si($,ut)<2.2||Ti($,ut,2.3))continue;const q=.28+n()*n()*1.45,nt=Le($,ut);D.push({x:$,y:nt+q*.14,z:ut,sx:q*(.85+n()*.45),sy:q*(.7+n()*.35),sz:q*(.85+n()*.3),ry:n()*6.28,rx:(n()-.5)*.45,rz:(n()-.5)*.45,color:L[Math.floor(n()*L.length)]}),nt>10&&q>.62&&ai($,ut)<.85&&e.circles.push({x:$,z:ut,r:q*.66,tag:"rock"}),z++}s.add(Ai(I,C,D,{castShadow:!0,colored:!0}));const U=Jx(),H=new ge({map:U,alphaTest:.34,side:He,roughness:.94,metalness:0,color:16777215}),G=["#4d6b36","#5a783d","#6a8444","#7f914d","#90934f","#a09656","#49653a","#737f42"].map(V=>new At(V)),Z=[];for(u=0;Z.length<3300&&u<22e3;){u++;const V=-50+n()*106,$=-28+n()*88;if(ai(V,$)>.895||Ks(V,$,.25)||Math.hypot(V-Ye.x,$-Ye.z)<4.2||si(V,$)<1.72||Ti(V,$,1.35))continue;const q=Le(V,$);if(q<15||Qs(V,$)<.79||pn(V*.09+2.7,$*.09-4.2,2)<.3&&n()<.55)continue;const rt=.62+n()*.72;Z.push({x:V,y:q-.035,z:$,sx:rt*(.8+n()*.45),sy:rt*(.65+n()*.75),sz:rt,ry:n()*6.28,color:G[Math.floor(n()*G.length)]})}const st=Ai(nh(1.05,.92,3),H,Z,{castShadow:!1,receiveShadow:!0,colored:!0});st.renderOrder=2,s.add(st);const ht=new ge({map:Kx(),alphaTest:.36,side:He,roughness:.9,color:16777215}),Ht=["#fff1c7","#ffd06a","#ecd9ff","#ffc09a","#f7f4ea","#ffd98e"].map(V=>new At(V)),Q=[];for(u=0;Q.length<430&&u<9e3;){u++;const V=-36+n()*82,$=-18+n()*72;if(ai(V,$)>.84||Ks(V,$,.5)||Math.hypot(V-Ye.x,$-Ye.z)<4.6||si(V,$)<1.85||Ti(V,$,1.5))continue;const ut=Le(V,$);if(ut<17||Qs(V,$)<.83)continue;const q=.55+n()*.55;Q.push({x:V,y:ut-.02,z:$,sx:q,sy:q*(.85+n()*.4),sz:q,ry:n()*6.28,color:Ht[Math.floor(n()*Ht.length)]})}const gt=Ai(nh(.72,.62,2),ht,Q,{castShadow:!1,receiveShadow:!1,colored:!0});gt.renderOrder=3,s.add(gt);const mt=new ge({color:15262938,roughness:.85,metalness:0,side:He}),Rt=new Me;Rt.setAttribute("position",new jt([0,0,.18,-1.45,.05,.05,-.42,0,-.34,0,0,.18,.42,0,-.34,1.45,.05,.05],3)),Rt.computeVertexNormals();const ft=new Jn(.12,.8,5);ft.rotateX(-Math.PI/2);const Nt=[];for(let V=0;V<11;V++){const $=new _e;new Dt(Rt,mt);const ut=new Me;ut.setAttribute("position",new jt([0,0,.18,-1.5,.05,.02,-.36,0,-.32],3)),ut.computeVertexNormals();const q=new Me;q.setAttribute("position",new jt([0,0,.18,.36,0,-.32,1.5,.05,.02],3)),q.computeVertexNormals();const nt=new Dt(ut,mt),rt=new Dt(q,mt),Et=new Dt(ft,mt);Et.scale.set(1,.8,1),$.add(nt,rt,Et),$.userData={left:nt,right:rt,center:new O(8+V%4*11,47+V%3*6,2+V%5*8),radius:24+V*7.3%26,speed:.055+V%5*.012,phase:V*1.31,flap:3.4+V%4*.55,bob:1.8+V%3*.8},$.scale.setScalar(.85+V%3*.24),Nt.push($),s.add($)}Rt.dispose();function kt(V,$){const ut=$.rain<.75;for(const q of Nt){q.visible=ut;const nt=q.userData,rt=nt.phase+V*nt.speed;q.position.set(nt.center.x+Math.cos(rt)*nt.radius,nt.center.y+Math.sin(V*.23+nt.phase)*nt.bob,nt.center.z+Math.sin(rt)*nt.radius*.72),q.rotation.y=Math.PI-rt,q.rotation.z=Math.sin(V*.23+nt.phase)*.16;const Et=Math.sin(V*nt.flap+nt.phase)*.48;nt.left.rotation.z=Et,nt.right.rotation.z=-Et}}return{group:s,update:kt,pineCount:l.length}}const Ms=yr;function pe(i,t,e,n,s,r,o=!0){const a=new Dt(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=!0,i.add(a),a}function co(i,t){const e=new _e;pe(e,un(t,t,t,1.8,.13,.27),i.wood,0,t/2,0);const n=.08;for(const s of[-1,1])for(const r of[-1,1])pe(e,new Fe(n,t+.03,n),i.metal,s*t*.47,t/2,r*t*.47);for(const s of[.14,.86])pe(e,new Fe(t+.02,n,t+.02),i.metal,0,t*s,0);return e}function B_(i){const t=new _e;pe(t,Ce(new qt(.36,.38,1.02,16,1),.37,1.02,1.5),i.wood,0,.51,0).scale.set(1,1,.97);for(const n of[.16,.5,.85]){const s=pe(t,new qt(.39,.39,.07,16,1,!0),i.metal,0,n,0);s.material=i.metal}return t}function z_(i,t,e,n,s,r,o=!1,a=[]){const l=Wi(t,e),c=new _e;c.position.set(t,l,e),pe(c,new qt(.17,.25,.3,8),i.stoneDark,0,.15,0),pe(c,new qt(.052,.075,n,8),i.ironDark,0,.3+n/2,0),pe(c,new qt(.085,.085,.1,8),i.ironDark,0,.55,0),pe(c,new qt(.08,.08,.1,8),i.ironDark,0,.3+n-.1,0),pe(c,new Fe(.72,.055,.055),i.ironDark,.3,.3+n-.05,0);const u=pe(c,new Fe(.055,.6,.055),i.ironDark,.15,.3+n-.3,0);u.rotation.z=-.85;const d=.58,h=.3+n-.36;pe(c,new qt(.012,.012,.16,5),i.ironDark,d,h+.2,0,!1);const f=pe(c,new Jn(.23,.16,4),i.ironDark,d,h+.15,0,!1);f.rotation.y=Math.PI/4,pe(c,new Fe(.22,.3,.22),i.lanternGlass,d,h,0,!1),pe(c,new Fe(.27,.045,.27),i.ironDark,d,h-.17,0,!1);for(const[m,v]of[[-.115,-.115],[.115,-.115],[-.115,.115],[.115,.115]])pe(c,new Fe(.025,.32,.025),i.ironDark,d+m,h,v,!1);const p=new Sr({map:i.textures.glowTex,color:16757850,transparent:!0,opacity:.5,depthWrite:!1,blending:mi,fog:!1}),M=new Zo(p);if(M.position.set(d,h,0),M.scale.setScalar(2.9),M.renderOrder=7,c.add(M),s.push(p),o){const m=new Ko(16755800,0,15,1.9);m.position.set(d*.6,h+.2,.2),c.add(m),a.push(m)}return r.circles.push({x:t,z:e,r:.22,tag:"lantern"}),c}function k_(i,t,e){const n=new _e;n.name="courtyard-props",i.add(n);const s=[],r=[];{const c=Ms+.07,u=new _e;u.position.set(1.5,c,2.4);const d=new ar;d.absarc(0,0,1.34,0,Math.PI*2,!1);const h=new Fo;h.absarc(0,0,.95,0,Math.PI*2,!0),d.holes.push(h);const f=new Es(d,{depth:.98,bevelEnabled:!1,curveSegments:28});f.rotateX(-Math.PI/2),yo(f,3),pe(u,f,t.stone,0,1,0);const p=pe(u,new Yn(1.14,.11,8,32),t.stoneTrim,0,1.02,0,!1);p.rotation.x=Math.PI/2;const M=new ge({color:729129,roughness:.08,metalness:.2,emissive:200728,emissiveIntensity:.6}),m=new Dt(new $o(.97,28),M);m.rotation.x=-Math.PI/2,m.position.y=.62,u.add(m);for(const x of[-1,1]){pe(u,un(.15,2.45,.15,1.8),t.woodDark,x*1.2,1+1.22,0);const T=pe(u,un(.1,.9,.1,1.8),t.woodDark,x*1.02,1+.95,0);T.rotation.z=x*.55}pe(u,un(2.9,.16,.18,1.8),t.woodDark,0,3.42,0);for(const x of[-1,1]){const T=pe(u,un(1.72,.11,1.65,2),t.roof,x*.69,3.78,0);T.rotation.z=x*.52}pe(u,un(.12,.12,1.75,1.6),t.woodDark,0,4.22,0);const v=pe(u,new qt(.09,.09,2.45,10),t.wood,0,2.36,0);v.rotation.z=Math.PI/2,pe(u,new Fe(.06,.44,.06),t.metal,1.33,2.16,.1),pe(u,new Fe(.06,.06,.3),t.metal,1.33,1.94,.2);const S=pe(u,new qt(.022,.022,1,6),t.woodDark,0,1.84,0,!1);S.material=new ge({color:10258787,roughness:1});const b=pe(u,new qt(.23,.18,.34,12,1,!0),t.wood,0,1.28,0);b.material=new ge({map:t.wood.map,roughness:.85,side:He}),pe(u,new Yn(.22,.025,6,14),t.metal,0,1.37,0).rotation.x=Math.PI/2,pe(u,new Yn(.19,.025,6,14),t.metal,0,1.16,0).rotation.x=Math.PI/2,n.add(u),e.circles.push({x:1.5,z:2.4,r:1.58,tag:"well"})}{const a=co(t,1);a.position.set(-12.55,Ms+.09,5.5),a.rotation.y=.12,n.add(a);const l=co(t,.82);l.position.set(-11.45,Ms+.09,5.8),l.rotation.y=-.22,n.add(l);const c=co(t,.68);c.position.set(-12.15,Ms+1.07,5.62),c.rotation.y=.46,n.add(c);const u=co(t,.76);u.position.set(-12.6,Ms+.09,4.42),u.rotation.y=-.12,n.add(u),e.boxes.push({minX:-13.25,maxX:-10.95,minZ:3.95,maxZ:6.35,tag:"crates"});const d=[[12.45,4.6,0],[11.65,5.3,.5],[13.05,5.75,-.3],[12.7,3.4,1.1]];for(const[h,f,p]of d){const M=B_(t);M.position.set(h,Ms+.07,f),M.rotation.y=p,n.add(M)}e.circles.push({x:12.4,z:5.05,r:1.28,tag:"barrels"}),e.circles.push({x:12.7,z:3.4,r:.48,tag:"barrel"})}const o=[[-3.75,15.2,3.15,!0],[3.75,15.2,3.15,!1],[6.15,27.9,3,!0],[13.9,35,2.95,!1],[-5.3,-5.35,3.15,!1],[8.55,-6.35,3.15,!0],[43.3,9.8,2.95,!1],[-20.1,-8.6,2.82,!1],[24.8,-2,2.9,!1],[-1.9,45.1,2.9,!1]];for(const[a,l,c,u]of o)n.add(z_(t,a,l,c,s,e,u,r));for(const[a,l,c]of[[-2.65,3,.1],[4.45,.05,-.25]]){const u=new _e,d=Wi(a,l);pe(u,un(1.7,.13,.46,1.7),t.wood,0,.52,0);for(const h of[-.62,.62])pe(u,un(.16,.52,.42,1.5),t.woodDark,h,.26,0);u.position.set(a,d,l),u.rotation.y=c,n.add(u),e.circles.push({x:a,z:l,r:.7,tag:"bench"})}return{group:n,glowSprites:s,lanternLights:r}}const Xi=[{id:"morning",label:"Morning",hour:7.1},{id:"afternoon",label:"Afternoon",hour:14.2},{id:"evening",label:"Evening",hour:18.85},{id:"night",label:"Night",hour:22.7}],Kn=[{id:"clear",label:"Clear",cover:.26,dim:1,fogAdd:0,rain:0,wet:0,wind:.3,waveAmp:.72,storm:0,foam:.88,tint:"#ffffff",tintAmt:0,specMul:1,cloudSharp:0,fogMix:0,expMul:1,sound:0},{id:"cloudy",label:"Cloudy",cover:.7,dim:.86,fogAdd:7e-4,rain:0,wet:.12,wind:.55,waveAmp:1,storm:.06,foam:1,tint:"#c4cad3",tintAmt:.4,specMul:.4,cloudSharp:.16,fogMix:.18,expMul:1,sound:.15},{id:"rain",label:"Rain",cover:.94,dim:.68,fogAdd:.0026,rain:.68,wet:.86,wind:.8,waveAmp:1.3,storm:.24,foam:1.2,tint:"#8b98a8",tintAmt:.56,specMul:.15,cloudSharp:.36,fogMix:.32,expMul:1.02,sound:.55},{id:"storm",label:"Storm",cover:1,dim:.48,fogAdd:.004,rain:1,wet:1,wind:1,waveAmp:1.78,storm:1,foam:1.55,tint:"#5b697d",tintAmt:.72,specMul:.05,cloudSharp:.72,fogMix:.4,expMul:1.08,sound:1},{id:"fog",label:"Fog",cover:.5,dim:.8,fogAdd:.0105,rain:.03,wet:.52,wind:.16,waveAmp:.48,storm:0,foam:.8,tint:"#bcc5cb",tintAmt:.64,specMul:.08,cloudSharp:.04,fogMix:.62,expMul:1.02,sound:.22}].map(i=>({...i,cover:i.cover,tintColor:new At(i.tint)})),za={top:"#02050f",horizon:"#0b1730",ground:"#03060d",sunColor:"#ffcf9f",moonColor:"#e6efff",dirColor:"#8fa8ea",dirInt:1.25,hemiSky:"#2a3b66",hemiGround:"#0a0d15",hemiInt:.4,cloudDark:"#060b16",cloudLit:"#26365c",fog:"#0a1427",fogDensity:.0026,exposure:1.08,stars:1,window:3.8,lantern:1.25,deep:"#030a16",shallow:"#0e2d46",foam:"#90a8c9",specColor:"#bfd4ff",specStrength:2.8,cloudReflect:"#162441",mist:.12},li=[{h:0,...za},{h:4.9,top:"#0d1838",horizon:"#473a5c",ground:"#080b15",sunColor:"#ffb98b",moonColor:"#e2ebff",dirColor:"#9b8dc4",dirInt:.55,hemiSky:"#4a4a78",hemiGround:"#15121e",hemiInt:.5,cloudDark:"#171a2e",cloudLit:"#6f5578",fog:"#312c45",fogDensity:.003,exposure:1.07,stars:.5,window:3,lantern:1.05,deep:"#061224",shallow:"#1a334a",foam:"#a1a7bf",specColor:"#d3c3df",specStrength:1.4,cloudReflect:"#4b4663",mist:.2},{h:5.9,top:"#29427c",horizon:"#f29972",ground:"#2b2630",sunColor:"#ffd09a",moonColor:"#e6efff",dirColor:"#ffb27b",dirInt:2.15,hemiSky:"#8e8fbf",hemiGround:"#4b3a33",hemiInt:.7,cloudDark:"#3a3550",cloudLit:"#ffab80",fog:"#c98472",fogDensity:.0028,exposure:1.1,stars:.06,window:2.2,lantern:.95,deep:"#082136",shallow:"#3a5a6b",foam:"#e6c2b1",specColor:"#ffbe8a",specStrength:2.7,cloudReflect:"#b27f77",mist:.18},{h:7.2,top:"#3d75c0",horizon:"#f2c59b",ground:"#4b4a4a",sunColor:"#ffdfb5",moonColor:"#e6efff",dirColor:"#ffd2a0",dirInt:2.95,hemiSky:"#a9bfe2",hemiGround:"#5c5344",hemiInt:.88,cloudDark:"#6c7890",cloudLit:"#ffd9b6",fog:"#dcb999",fogDensity:.0024,exposure:1.12,stars:0,window:1.4,lantern:.55,deep:"#07314b",shallow:"#1f7b88",foam:"#e8e4da",specColor:"#ffd8a4",specStrength:3,cloudReflect:"#b9b1ad",mist:.16},{h:10,top:"#2f78cc",horizon:"#b8d7ec",ground:"#69767f",sunColor:"#fff0d2",moonColor:"#e6efff",dirColor:"#fff1d8",dirInt:3.3,hemiSky:"#b8d5f2",hemiGround:"#68604f",hemiInt:1,cloudDark:"#8797b0",cloudLit:"#fffaf0",fog:"#bcd3e2",fogDensity:.0019,exposure:1.12,stars:0,window:.85,lantern:.25,deep:"#074663",shallow:"#1b8f9a",foam:"#f0f1ee",specColor:"#fff6df",specStrength:3.4,cloudReflect:"#b9cce0",mist:.12},{h:13.5,top:"#266fc9",horizon:"#a9d1ed",ground:"#6f7d88",sunColor:"#fff2d8",moonColor:"#e6efff",dirColor:"#fff4e0",dirInt:3.55,hemiSky:"#b8d5f2",hemiGround:"#69604e",hemiInt:1.05,cloudDark:"#8998b0",cloudLit:"#ffffff",fog:"#b9d0e0",fogDensity:.00165,exposure:1.12,stars:0,window:.7,lantern:.2,deep:"#074566",shallow:"#1b8f9a",foam:"#f0f1ee",specColor:"#fff6df",specStrength:3.5,cloudReflect:"#b9cce0",mist:.12},{h:16.5,top:"#3170bd",horizon:"#d9d6c4",ground:"#726e62",sunColor:"#ffe6b8",moonColor:"#e6efff",dirColor:"#ffe4b6",dirInt:3.35,hemiSky:"#b3c8df",hemiGround:"#6d5c45",hemiInt:.98,cloudDark:"#7d8598",cloudLit:"#ffe7c8",fog:"#cfc6b0",fogDensity:.0019,exposure:1.12,stars:0,window:1,lantern:.35,deep:"#07405a",shallow:"#1b858f",foam:"#ebe7dc",specColor:"#ffe0ab",specStrength:3.2,cloudReflect:"#bcb6ab",mist:.16},{h:18.3,top:"#3769ae",horizon:"#ffbb78",ground:"#5e534c",sunColor:"#ffd393",moonColor:"#e6efff",dirColor:"#ffb25e",dirInt:3.15,hemiSky:"#a9b5d6",hemiGround:"#6b513a",hemiInt:.87,cloudDark:"#6e5e7a",cloudLit:"#ffc27c",fog:"#d9a273",fogDensity:.0021,exposure:1.13,stars:0,window:1.8,lantern:.7,deep:"#093a58",shallow:"#287c86",foam:"#ecd8c2",specColor:"#ffb45e",specStrength:3.8,cloudReflect:"#cd9f80",mist:.2},{h:19.15,top:"#2a3f80",horizon:"#ff814f",ground:"#3a2f45",sunColor:"#ffb26a",moonColor:"#e6efff",dirColor:"#ff8642",dirInt:2.65,hemiSky:"#8a7ba8",hemiGround:"#5a3a33",hemiInt:.74,cloudDark:"#473a61",cloudLit:"#ff9260",fog:"#c36f61",fogDensity:.0023,exposure:1.13,stars:.05,window:2.8,lantern:1.05,deep:"#0d2a45",shallow:"#39566a",foam:"#e1b6a8",specColor:"#ff8e4f",specStrength:4,cloudReflect:"#a9686a",mist:.22},{h:19.8,top:"#172550",horizon:"#bc6478",ground:"#19182b",sunColor:"#ff9c74",moonColor:"#e6efff",dirColor:"#bf7c9a",dirInt:1,hemiSky:"#5c5f91",hemiGround:"#2e2430",hemiInt:.6,cloudDark:"#25233b",cloudLit:"#ad5f76",fog:"#734f68",fogDensity:.0026,exposure:1.1,stars:.3,window:3.3,lantern:1.2,deep:"#07172b",shallow:"#2c3d55",foam:"#b3a9bd",specColor:"#e79a9c",specStrength:2.2,cloudReflect:"#5e4a64",mist:.24},{h:20.8,top:"#08112b",horizon:"#25335a",ground:"#070b15",sunColor:"#ffcf9f",moonColor:"#e6efff",dirColor:"#9d9ac6",dirInt:.62,hemiSky:"#3a4670",hemiGround:"#12131c",hemiInt:.48,cloudDark:"#101627",cloudLit:"#42476a",fog:"#1c2842",fogDensity:.0026,exposure:1.08,stars:.75,window:3.6,lantern:1.25,deep:"#04101f",shallow:"#18324a",foam:"#9ea9c3",specColor:"#bac6ee",specStrength:1.6,cloudReflect:"#27314e",mist:.16},{h:22.2,...za},{h:24,...za}],wd=["top","horizon","ground","sunColor","moonColor","dirColor","hemiSky","hemiGround","cloudDark","cloudLit","fog","deep","shallow","foam","specColor","cloudReflect"],G_=["dirInt","hemiInt","fogDensity","exposure","stars","window","lantern","specStrength","mist"];for(const i of li)for(const t of wd)i[t]=new At(i[t]);const uo=5.8,js=19.65,ih=-8,sh=230,H_=64*Math.PI/180,ho=new O(-.43,.43,-.8).normalize();function V_(i){const t=(i%24+24)%24;let e,n;if(t>=uo&&t<=js){const r=(t-uo)/(js-uo);e=Math.sin(Math.PI*r)*H_,n=Pe(ih,sh,r)}else{const r=t>js?t-js:uo-t,o=we(r/4.2,0,1);e=-Math.sin(o*Math.PI/2)*(44*Math.PI/180),n=(t>js?sh:ih)*Math.PI/180}const s=Math.cos(e);return new O(s*Math.cos(n),Math.sin(e),s*Math.sin(n))}function W_(i){const t=(i%24+24)%24;let e=li[0],n=li[li.length-1];for(let a=0;a<li.length-1;a++)if(t>=li[a].h&&t<=li[a+1].h){e=li[a],n=li[a+1];break}const s=n.h-e.h||1,r=be(0,1,(t-e.h)/s),o={};for(const a of wd)o[a]=new At().copy(e[a]).lerp(n[a],r);for(const a of G_)o[a]=Pe(e[a],n[a],r);return o}function en(i,t,e,n){const s=i.clone();return s.lerp(t.tintColor,we(e,0,1)),n!==1&&s.multiplyScalar(n),s}function X_(i,t){const e=W_(i),n=V_(i),s=n.y,r=be(-.05,.015,s),o=be(.04,-.06,s),a=s>-.012,l=t,c=l.cover,u=l.dim,d=l.tintAmt,h=en(e.top,l,d*.72,Pe(1,u,.28)),f=en(e.horizon,l,d*.82,Pe(1,u,.22)),p=en(e.ground,l,d*.7,Pe(1,u,.25));let M=en(e.fog,l,d*.76,Pe(1,u,.18));if(l.fogMix>0){const N=l.tintColor.clone().multiplyScalar(.22+.78*Pe(1,u,.3));M.lerp(N,l.fogMix*.75)}const m=en(e.cloudDark,l,d*.45,Pe(1,u,.35)),v=en(e.cloudLit,l,d*.5,Pe(1,u,.5)),S=en(e.deep,l,d*.45,Pe(1,u,.22)),b=en(e.shallow,l,d*.38,Pe(1,u,.18)),x=en(e.foam,l,d*.42,Pe(1,u,.16)),T=en(e.cloudReflect,l,d*.55,Pe(1,u,.4)),y=Pe(1,u,.88),g=en(e.dirColor,l,d*.45,y),_=en(e.hemiSky,l,d*.45,y),R=en(e.hemiGround,l,d*.35,y),A=en(e.sunColor,l,d*.35,1),I=en(e.moonColor,l,0,1),C=en(a?e.specColor:I,l,d*.4,1),L=e.specStrength*l.specMul*(a?Pe(.25,1,r):1.05),D=e.fogDensity+l.fogAdd;return{sunDir:n,moonDir:ho.clone(),sunVis:r,moonVis:o,lightDir:a?n:ho,lightIsMoon:!a,dirIntensity:e.dirInt*y,hemiIntensity:e.hemiInt*Pe(1,u,.72)*1.02,dirColor:g,hemiSky:_,hemiGround:R,sunColor:A,moonColor:I,specColor:C,specDir:a?n:ho,specStrength:L,specPower:Pe(190,55,we(l.storm+l.rain*.4,0,1)),specVis:we(r+o,0,1),sky:{top:h,horizon:f,ground:p,cloudDark:m,cloudLit:v,fog:M,stars:e.stars*Pe(1.05,.25,c*.7),cloudCover:c,cloudSharp:l.cloudSharp,mist:we(e.mist*(1+c*.35)+l.fogMix*.55+l.rain*.1+l.storm*.08,0,1),sunColor:A,moonColor:I,sunVis:r,moonVis:o},ocean:{top:h,horizon:f,cloudReflect:T,deep:S,shallow:b,foam:x,fog:M,waveAmp:l.waveAmp,storm:l.storm,rain:l.rain,foamStrength:l.foam,cloudCover:c,fogDensity:D,specColor:C,specDir:a?n:ho,specStrength:L,specPower:Pe(190,55,we(l.storm+l.rain*.4,0,1)),specVis:we(r+o,0,1)},fogColor:M,fogDensity:D,exposure:e.exposure*l.expMul,windowGlow:e.window*Pe(1,.82,l.storm*.5),lanternGlow:e.lantern,lightDim:y,wetness:l.wet,wind:l.wind,rain:l.rain,storm:l.storm}}function Il(i){return{cover:i.cover,dim:i.dim,fogAdd:i.fogAdd,rain:i.rain,wet:i.wet,wind:i.wind,waveAmp:i.waveAmp,storm:i.storm,foam:i.foam,tint:i.tintColor.clone(),tintAmt:i.tintAmt,specMul:i.specMul,cloudSharp:i.cloudSharp,fogMix:i.fogMix,expMul:i.expMul,sound:i.sound,tintColor:i.tintColor.clone()}}function q_(i,t,e){for(const n of["cover","dim","fogAdd","rain","wet","wind","waveAmp","storm","foam","tintAmt","specMul","cloudSharp","fogMix","expMul","sound"])i[n]=Pe(i[n],t[n],e);i.tint.lerp(t.tintColor,e),i.tintColor.copy(i.tint)}const Y_=1.72,Z_=.42,$_=4.15,rh=6.3,J_=5.35,K_=16.5,fo={minX:-78,maxX:79,minZ:-45,maxZ:62};class Q_{constructor(t,e,n,s={}){this.camera=t,this.canvas=e,this.colliders=n,this.callbacks=s,this.x=11.8,this.z=40.6,this.feetY=Wi(this.x,this.z),this.yaw=-.07,this.pitch=.015,this.velX=0,this.velZ=0,this.vy=0,this.grounded=!0,this.active=!1,this.locked=!1,this.everLocked=!1,this.dragging=!1,this.dragPointer=null,this.lastX=0,this.lastY=0,this.keys=Object.create(null),this.touch={forward:0,strafe:0,lookId:null,lastX:0,lastY:0},this.stickId=null,this.jumpPressed=!1,this.bobPhase=0,this.bobAmp=0,this.bobTarget=0,this.landKick=0,this.stepIndex=0,this.speed=0,this.sprinting=!1,this.sensitivity=.00215,this.baseFov=68,this.wantFov=68,this.reducedMotion=!1;try{this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.isCoarse=window.matchMedia("(pointer: coarse)").matches}catch{this.isCoarse=!1}this.blockCooldown=0,this.blockReason="",this._bind()}_bind(){window.addEventListener("keydown",t=>{const e=t.target&&t.target.tagName;e==="INPUT"||e==="TEXTAREA"||(this.keys[t.code]=!0,this.active&&(t.code==="Space"||t.code.startsWith("Arrow"))&&t.preventDefault(),t.code==="Space"&&!t.repeat&&(this.jumpPressed=!0))}),window.addEventListener("keyup",t=>{this.keys[t.code]=!1}),window.addEventListener("blur",()=>{this.keys=Object.create(null),this.dragging=!1,this.dragPointer=null,this.touch.forward=0,this.touch.strafe=0,this.stickId=null,this.resetStickVisual()}),document.addEventListener("pointerlockchange",()=>{const t=document.pointerLockElement===this.canvas,e=this.locked;this.locked=t,t&&(this.everLocked=!0,this.dragging=!1,this.dragPointer=null),e!==t&&this.callbacks.onLockChange?.(t)}),document.addEventListener("pointerlockerror",()=>{this.callbacks.onLockError?.()}),window.addEventListener("mousemove",t=>{if(this.active){if(this.locked)this._look(t.movementX||0,t.movementY||0,this.sensitivity);else if(this.dragging){const e=t.movementX||t.clientX-this.lastX,n=t.movementY||t.clientY-this.lastY;this.lastX=t.clientX,this.lastY=t.clientY,this._look(e,n,this.sensitivity*1.55)}}}),this.canvas.addEventListener("mousedown",t=>{!this.active||this.locked||t.button!==0||(this.dragging=!0,this.lastX=t.clientX,this.lastY=t.clientY,this.canvas.classList.add("is-dragging"))}),window.addEventListener("mouseup",()=>{this.dragging&&(this.dragging=!1,this.canvas.classList.remove("is-dragging"))}),this._bindTouch()}_bindTouch(){const t=document.getElementById("joystick"),e=document.getElementById("joystick-knob");if(t&&e){const r=a=>{const l=t.getBoundingClientRect(),c=l.left+l.width/2,u=l.top+l.height/2;let d=a.clientX-c,h=a.clientY-u;const f=l.width*.33,p=Math.hypot(d,h);p>f&&(d=d/p*f,h=h/p*f),e.style.transform=`translate(calc(-50% + ${d}px), calc(-50% + ${h}px))`,this.touch.strafe=d/f,this.touch.forward=-h/f};t.addEventListener("pointerdown",a=>{if(this.active){a.preventDefault(),this.stickId=a.pointerId;try{t.setPointerCapture(a.pointerId)}catch{}r(a)}}),t.addEventListener("pointermove",a=>{a.pointerId===this.stickId&&r(a)});const o=a=>{a.pointerId===this.stickId&&(this.stickId=null,this.touch.forward=0,this.touch.strafe=0,e.style.transform="translate(-50%, -50%)")};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("lostpointercapture",o)}const n=document.getElementById("btn-jump");n&&n.addEventListener("pointerdown",r=>{r.preventDefault(),this.active&&(this.jumpPressed=!0)}),this.canvas.addEventListener("pointerdown",r=>{if(!(!this.active||r.pointerType!=="touch")&&this.touch.lookId===null){this.touch.lookId=r.pointerId,this.touch.lastX=r.clientX,this.touch.lastY=r.clientY;try{this.canvas.setPointerCapture(r.pointerId)}catch{}}}),window.addEventListener("pointermove",r=>{if(r.pointerId!==this.touch.lookId||!this.active)return;const o=r.clientX-this.touch.lastX,a=r.clientY-this.touch.lastY;this.touch.lastX=r.clientX,this.touch.lastY=r.clientY,this._look(o,a,.0042)});const s=r=>{r.pointerId===this.touch.lookId&&(this.touch.lookId=null)};window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s)}resetStickVisual(){const t=document.getElementById("joystick-knob");t&&(t.style.transform="translate(-50%, -50%)")}requestLock(){if(this.isCoarse||!this.canvas.requestPointerLock)return!1;try{const t=this.canvas.requestPointerLock();return t&&typeof t.catch=="function"&&t.catch(()=>{this.callbacks.onLockError?.()}),!0}catch{return this.callbacks.onLockError?.(),!1}}releaseLock(){if(document.pointerLockElement===this.canvas)try{document.exitPointerLock()}catch{}}enterAt(t,e,n=0,s=0){this.x=t,this.z=e,this.yaw=n,this.pitch=s,this.feetY=Wi(t,e),this.velX=0,this.velZ=0,this.vy=0,this.grounded=!0,this.bobPhase=0,this.bobAmp=0,this.bobTarget=0,this.landKick=0,this.stepIndex=0,this.jumpPressed=!1,this.keys=Object.create(null),this.touch.forward=0,this.touch.strafe=0,this.dragging=!1,this.active=!0,this.wantFov=this.baseFov,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.applyCamera()}setActive(t){this.active=t,t||(this.keys=Object.create(null),this.touch.forward=0,this.touch.strafe=0,this.stickId=null,this.dragging=!1,this.resetStickVisual(),this.canvas.classList.remove("is-dragging"))}_look(t,e,n){t=we(t,-180,180),e=we(e,-180,180),this.yaw-=t*n,this.pitch-=e*n,this.pitch=we(this.pitch,-1.32,1.34),this.yaw>Math.PI&&(this.yaw-=Math.PI*2),this.yaw<-Math.PI&&(this.yaw+=Math.PI*2)}get headingDeg(){let t=-this.yaw*180/Math.PI;return t%=360,t<0&&(t+=360),t}_canStand(t,e){if(t<fo.minX||t>fo.maxX||e<fo.minZ||e>fo.maxZ)return this.blockReason="bounds",!1;const n=Wi(t,e);if(n<1.1)return this.blockReason="sea",!1;if(this.grounded){if(n-this.feetY>1.15)return this.blockReason="steep",!1;if(n-this.feetY<-2.5)return this.blockReason="cliff",!1}return!0}_resolve(t,e){const n=Z_,s=this.colliders.boxes,r=this.colliders.circles;for(let o=0;o<3;o++){let a=!1;for(let l=0;l<s.length;l++){const c=s[l],u=we(t,c.minX,c.maxX),d=we(e,c.minZ,c.maxZ),h=t-u,f=e-d,p=h*h+f*f;if(!(p>=n*n))if(a=!0,p>1e-9){const M=Math.sqrt(p),m=(n-M)/M;t+=h*m,e+=f*m}else{const M=t-c.minX,m=c.maxX-t,v=e-c.minZ,S=c.maxZ-e,b=Math.min(M,m,v,S);b===M?t=c.minX-n:b===m?t=c.maxX+n:b===v?e=c.minZ-n:e=c.maxZ+n}}for(let l=0;l<r.length;l++){const c=r[l],u=t-c.x,d=e-c.z,h=n+c.r,f=u*u+d*d;if(!(f>=h*h))if(a=!0,f>1e-9){const p=Math.sqrt(f),M=(h-p)/p;t+=u*M,e+=d*M}else t+=h}if(!a)break}return{x:t,z:e}}_tryMove(t,e){if(t===0&&e===0)return;const n=this.x+t,s=this.z+e;if(!this._canStand(n,s)){t!==0&&(this.velX*=.15),e!==0&&(this.velZ*=.15),this._reportBlocked();return}const r=this._resolve(n,s);if(!this._canStand(r.x,r.z)){t!==0&&(this.velX*=.15),e!==0&&(this.velZ*=.15);return}this.x=r.x,this.z=r.z}_reportBlocked(){if(this.blockCooldown>0){this.blockReason="";return}this.blockCooldown=4.5,this.callbacks.onBlocked?.(this.blockReason||"edge"),this.blockReason=""}update(t){if(!this.active)return;t=Math.min(t,.05),this.blockCooldown=Math.max(0,this.blockCooldown-t);const e=this.keys;let n=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0)+this.touch.forward,s=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0)+this.touch.strafe;const r=Math.hypot(n,s);r>1&&(n/=r,s/=r);const o=!!(e.ShiftLeft||e.ShiftRight),a=o&&n>.15?rh:$_,l=Math.sin(this.yaw),c=Math.cos(this.yaw),u=(-l*n+c*s)*a,d=(-c*n-l*s)*a,h=this.grounded?12.5:4.6,f=1-Math.exp(-h*t);this.velX+=(u-this.velX)*f,this.velZ+=(d-this.velZ)*f,Math.hypot(this.velX,this.velZ)<.015&&(this.velX=0,this.velZ=0),this.jumpPressed&&(this.grounded&&(this.vy=J_,this.grounded=!1,this.bobTarget=0),this.jumpPressed=!1);const p=Math.max(1,Math.ceil(Math.max(Math.abs(this.velX),Math.abs(this.velZ))*t/.3)),M=t/p;for(let x=0;x<p;x++)this._tryMove(this.velX*M,0),this._tryMove(0,this.velZ*M);const m=Wi(this.x,this.z);if(this.grounded){const x=m-this.feetY;this.feetY+=x*Math.min(1,t*20),Math.abs(m-this.feetY)<.003&&(this.feetY=m)}else if(this.vy-=K_*t,this.feetY+=this.vy*t,this.feetY<=m){const x=-this.vy;this.feetY=m,this.vy=0,this.grounded=!0,this.landKick=Math.min(.13,x*.013)}this.speed=Math.hypot(this.velX,this.velZ),this.sprinting=o&&this.speed>4.6;const v=we(this.speed/rh,0,1),S=this.grounded&&v>.04;if(this.bobTarget=S?Math.min(1,v*1.6):0,this.bobAmp+=(this.bobTarget-this.bobAmp)*Math.min(1,t*7.5),S&&this.speed>.3){this.bobPhase+=t*(this.speed*2.08);const x=Math.floor(this.bobPhase/Math.PI);x!==this.stepIndex&&(this.stepIndex=x,this.callbacks.onStep?.(.5+v*.5))}this.landKick*=Math.exp(-t*10);const b=this.baseFov+(this.sprinting&&!this.reducedMotion?4.2:0);Math.abs(b-this.wantFov)>.01&&(this.wantFov+=(b-this.wantFov)*Math.min(1,t*5),this.camera.fov=this.wantFov,this.camera.updateProjectionMatrix()),this.applyCamera()}applyCamera(){const t=this.reducedMotion?0:1,e=this.bobAmp*t,n=Math.sin(this.bobPhase*2)*.028*e-this.landKick,s=Math.cos(this.bobPhase)*.024*e,r=Math.cos(this.yaw),o=-Math.sin(this.yaw);this.camera.position.set(this.x+r*s,this.feetY+Y_+n,this.z+o*s),this.camera.rotation.set(this.pitch,this.yaw,Math.sin(this.bobPhase)*.0042*e,"YXZ")}}class j_{constructor(){this.ctx=null,this.master=null,this.enabled=!0,this.started=!1,this.nodes={},this.gullTimer=4+Math.random()*5,this.lastUpdate=0}start(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{this.ctx=null;return}this.started=!0;const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.enabled?.85:0,this.master.connect(e.destination);const s=Math.floor(e.sampleRate*4),r=e.createBuffer(1,s,e.sampleRate),o=e.createBuffer(1,s,e.sampleRate);{const b=r.getChannelData(0),x=o.getChannelData(0);let T=0;for(let y=0;y<s;y++){const g=Math.random()*2-1;x[y]=g*.7,T=(T+.018*g)/1.018,b[y]=T*3.4}}this.buffers={brown:r,white:o};const a=b=>{const x=e.createBufferSource();return x.buffer=b,x.loop=!0,x.start(0,Math.random()*b.duration),x},l=e.createGain();l.gain.value=.11;const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=520,c.Q.value=.3,a(r).connect(c),c.connect(l),l.connect(this.master);{const b=e.createOscillator();b.frequency.value=.085;const x=e.createGain();x.gain.value=.045,b.connect(x).connect(l.gain),b.start();const T=e.createOscillator();T.frequency.value=.052;const y=e.createGain();y.gain.value=170,T.connect(y).connect(c.frequency),T.start()}const u=e.createGain();u.gain.value=.028;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=1050,d.Q.value=.55,a(r).connect(d),d.connect(u),u.connect(this.master);{const b=e.createOscillator();b.frequency.value=.13;const x=e.createGain();x.gain.value=.022,b.connect(x).connect(u.gain),b.start()}const h=e.createGain();h.gain.value=.05;const f=e.createBiquadFilter();f.type="bandpass",f.frequency.value=430,f.Q.value=.8,a(r).connect(f),f.connect(h),h.connect(this.master);{const b=e.createOscillator();b.frequency.value=.11;const x=e.createGain();x.gain.value=140,b.connect(x).connect(f.frequency),b.start();const T=e.createOscillator();T.frequency.value=.19;const y=e.createGain();y.gain.value=.018,T.connect(y).connect(h.gain),T.start()}const p=e.createGain();p.gain.value=0;const M=e.createBiquadFilter();M.type="highpass",M.frequency.value=1100;const m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=6800,a(o).connect(M),M.connect(m),m.connect(p),p.connect(this.master);const v=e.createGain();v.gain.value=0;const S=e.createBiquadFilter();S.type="lowpass",S.frequency.value=150,a(r).connect(S),S.connect(v),v.connect(this.master),this.nodes={oceanGain:l,washGain:u,windGain:h,windBP:f,rainGain:p,rumbleGain:v}}setEnabled(t){this.enabled=!!t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.enabled?.85:0,this.ctx.currentTime,.06)}update(t,e){if(!this.started||!this.ctx)return;const s=this.ctx.currentTime;this.lastUpdate=s;const r=t.waveAmp||0,o=t.wind||0,a=t.rain||0,l=t.storm||0,c=this.nodes;c.oceanGain.gain.setTargetAtTime(.055+r*.05+l*.045,s,.6),c.washGain.gain.setTargetAtTime(.015+r*.017+l*.014,s,.6),c.windGain.gain.setTargetAtTime(.022+o*o*.105,s,.6),c.windBP.frequency.setTargetAtTime(360+o*460+a*120,s,.8),c.rainGain.gain.setTargetAtTime(a*.062+l*.03,s,.5),c.rumbleGain.gain.setTargetAtTime(l*.075,s,.6),this.gullTimer-=e,this.gullTimer<=0&&(this.gullTimer=6+Math.random()*10,a<.45&&l<.3&&this.enabled&&this.seagull())}seagull(){const t=this.ctx;if(!t)return;const e=t.currentTime,n=t.createStereoPanner?t.createStereoPanner():null,s=t.createGain();s.gain.value=.55;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1750,r.Q.value=1.1,r.connect(s),n?(n.pan.value=Math.random()*1.5-.75,s.connect(n),n.connect(this.master)):s.connect(this.master);const o=2+Math.floor(Math.random()*2),a=.86+Math.random()*.3;for(let l=0;l<o;l++){const c=e+l*(.26+Math.random()*.05),u=.2+Math.random()*.06,d=t.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(1450*a,c),d.frequency.exponentialRampToValueAtTime(980*a,c+u*.55),d.frequency.exponentialRampToValueAtTime(1320*a,c+u);const h=t.createGain();h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(.036,c+.035),h.gain.exponentialRampToValueAtTime(8e-4,c+u),d.connect(h),h.connect(r),d.start(c),d.stop(c+u+.03)}}tone(t,e,n,s,r="sine"){const o=this.ctx;if(!o)return;const a=o.currentTime+e,l=o.createOscillator();l.type=r,l.frequency.value=t;const c=o.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(s,a+Math.min(.09,n*.2)),c.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c),c.connect(this.master),l.start(a),l.stop(a+n+.05)}noiseBurst({dur:t=.3,peak:e=.1,type:n="bandpass",freq:s=800,q:r=.8,endFreq:o=null,attack:a=.01,delay:l=0}){const c=this.ctx;if(!c)return;const u=c.currentTime+l,d=c.createBufferSource();d.buffer=this.buffers.white,d.loop=!0;const h=c.createBiquadFilter();h.type=n,h.frequency.setValueAtTime(s,u),o&&h.frequency.exponentialRampToValueAtTime(o,u+t),h.Q.value=r;const f=c.createGain();f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(e,u+a),f.gain.exponentialRampToValueAtTime(1e-4,u+t),d.connect(h),h.connect(f),f.connect(this.master),d.start(u,Math.random()*2),d.stop(u+t+.05)}footstep(t=.6){!this.ctx||!this.enabled||(this.noiseBurst({dur:.11,peak:.028*t,type:"bandpass",freq:420+Math.random()*380,q:.9,endFreq:240,attack:.006}),this.noiseBurst({dur:.07,peak:.012*t,type:"lowpass",freq:220,q:.4,attack:.004,delay:.02}))}discovery(){!this.ctx||!this.enabled||(this.tone(659.25,0,1.9,.05,"sine"),this.tone(987.77,.11,2.1,.04,"sine"),this.tone(1318.5,.22,1.6,.022,"triangle"))}kindle(){if(!this.ctx||!this.enabled)return;this.noiseBurst({dur:1.35,peak:.085,type:"bandpass",freq:240,q:.7,endFreq:1100,attack:.22}),[392,587.33,783.99,1174.66].forEach((e,n)=>{this.tone(e,.12+n*.13,2.9-n*.2,.065-n*.008,"sine"),this.tone(e*2,.12+n*.13,1.5,.016,"triangle")})}completion(){if(!this.ctx||!this.enabled)return;[261.63,392,523.25,659.25,783.99,1046.5].forEach((e,n)=>{this.tone(e,n*.17,5.4-n*.25,.055,"sine"),this.tone(e,n*.17+.02,3,.02,"triangle")}),this.tone(196,0,5.5,.055,"sine")}thunder(){if(!this.ctx||!this.enabled)return;const t=.12+Math.random()*.4;this.noiseBurst({dur:.35,peak:.22,type:"lowpass",freq:520,q:.4,endFreq:120,attack:.015,delay:t}),this.noiseBurst({dur:3.8,peak:.34,type:"lowpass",freq:140,q:.5,endFreq:48,attack:.25,delay:t+.08}),this.noiseBurst({dur:2.4,peak:.07,type:"bandpass",freq:190,q:.7,endFreq:80,attack:.3,delay:t+.5})}}const t1={wayfarer:{region:"The approach trail",lore:"First lit by pilgrims climbing up from the southern landing. Its embers keep the trail legible in sea mist."},courtyard:{region:"Inside the gatehouse",lore:"Soldiers and gulls alike warmed themselves here. On feast nights the whole yard smelled of woodsmoke and salt."},westwalk:{region:"Below the western wall",lore:"Wardens paced this wall at dusk, watching the western water for sails — or for weather."},seaward:{region:"The eastern meadow",lore:"Turned toward the open sea, it once guided fishing skiffs home through fog thick enough to drink."},lantern:{region:"On the path to the light",lore:"The last flame before the lighthouse. Sailors say the tower wakes when this one burns."}},Ns=[{id:"rise",title:"Wayfarer's Rise",x:12.2,z:41.2,r:9,lore:"The southern path begins in wind-bent grass and wildflowers. Far below, the sea breaks white against the cliffs."},{id:"gatehouse",title:"The Gatehouse",x:0,z:12.4,r:6.6,lore:"Twin drum towers flank a raised portcullis. Over the arch, weathered but legible: 'Hold the light, hold the tide.'"},{id:"courtyard",title:"The Outer Courtyard",x:-.5,z:-1.2,r:8.2,lore:"A working ward: well, stores, benches and the great clock overhead. The old paving still rings underfoot."},{id:"keep",title:"The Warden's Keep",x:-7.7,z:-11.9,r:8.2,lore:"The oldest stones of Tidewatch. Its tall chimneys have been cold for a generation."},{id:"hall",title:"The Great Hall",x:6.95,z:-12.9,r:7.2,lore:"Muster hall and storehouse. Its steep slate roof and gilded flèche are the first thing ships see at dawn."},{id:"watch",title:"The Grand Watch",x:13.1,z:-11.8,r:6.3,lore:"Its clock has kept time for two centuries. From the balcony a watchman could see thirty leagues down the coast."},{id:"lighthouse",title:"Tidewatch Light",x:47,z:5.5,r:9,lore:"Whitewashed, slate-capped and patient. Its lamp turns by clockwork older than anyone now living."},{id:"headland",title:"The Seaward Headland",x:55.2,z:15.2,r:8.5,lore:"Past the light, the meadow ends in a sheer fall of stone. On clear evenings the western isles float like clouds on the horizon."}];Object.fromEntries(Ns.map(i=>[i.id,i]));function lr(i){return(i%24+24)%24}function Ed(i){return(i+36)%24-12}function Td(i){const t=lr(i);return t>=5&&t<12?{id:"morning",label:"Morning",icon:"sunrise"}:t>=12&&t<17.5?{id:"afternoon",label:"Afternoon",icon:"sun"}:t>=17.5&&t<20.6?{id:"evening",label:"Evening",icon:"sunset"}:{id:"night",label:"Night",icon:"moon"}}function pc(i){const t=lr(i);let e=Math.floor(t),n=Math.floor((t-e)*60);return n>=60&&(n=0,e=(e+1)%24),`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function e1(i){return i<.25?"Still air":i<.45?"Light breeze":i<.66?"Fresh breeze":i<.88?"Strong wind":"Gale"}function n1(i){return i<.6?"Calm sea":i<.9?"Gentle swell":i<1.25?"Rolling swell":i<1.65?"Rough sea":"Heavy sea"}const i1={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2.3M12 19.7V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.3M19.7 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/>',sunrise:'<path d="M2 18h20M12 3v5M8.8 6.2 12 3l3.2 3.2M6.5 15a5.5 5.5 0 0 1 11 0M2.8 14l1.9 1M21.2 14l-1.9 1"/>',sunset:'<path d="M2 18h20M12 8V3M8.8 4.8 12 8l3.2-3.2M6.5 15a5.5 5.5 0 0 1 11 0M2.8 14l1.9 1M21.2 14l-1.9 1"/>',moon:'<path d="M20 15.4A8.6 8.6 0 0 1 8.6 4 8.6 8.6 0 1 0 20 15.4Z"/>',cloud:'<path d="M17.4 19H7.2a4.5 4.5 0 0 1-.7-8.95A6 6 0 0 1 18 11.4a3.85 3.85 0 0 1-.6 7.6Z"/>',rain:'<path d="M17.4 16H7.2a4.5 4.5 0 0 1-.7-8.95A6 6 0 0 1 18 8.4a3.85 3.85 0 0 1-.6 7.6Z"/><path d="M8 19v2M12 19.5v2.5M16 19v2"/>',storm:'<path d="M17.4 15.5H7.2a4.5 4.5 0 0 1-.7-8.95A6 6 0 0 1 18 7.9a3.85 3.85 0 0 1-.6 7.6Z"/><path d="m12.5 11-2.4 4.4h3.2L11 21"/>',fog:'<path d="M3 8h11a3 3 0 1 0-3-3M3 12h17M5 16h11M16 16h3"/>',flame:'<path d="M12 22c4.1 0 7-2.9 7-7 0-3-2.1-5.2-3.8-7.1.2 1.7-.7 2.9-1.8 3.4.2-2.9-1.2-5.6-3.6-7.8.2 3.3-1.8 5.2-3.4 7C5.1 12.2 5 13.7 5 15c0 4.1 2.9 7 7 7Z"/>',flameSmall:'<path d="M12 21c3 0 5.2-2.1 5.2-5.2 0-2.2-1.6-3.9-2.8-5.3.1 1.3-.5 2.1-1.3 2.5.1-2.2-.9-4.2-2.7-5.8.2 2.5-1.3 3.9-2.5 5.2C6.8 13.7 6.8 14.8 6.8 15.8 6.8 18.9 9 21 12 21Z"/>',soundOn:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="M15.5 8.7a4.8 4.8 0 0 1 0 6.6M18.4 6a8.7 8.7 0 0 1 0 12"/>',soundOff:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="m15.8 9.3 4.4 5.4M20.2 9.3l-4.4 5.4"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9.2a2.7 2.7 0 1 1 4.3 2.2c-.9.7-1.7 1.2-1.7 2.4"/><circle cx="12" cy="17.1" r="0.7" fill="currentColor" stroke="none"/>',chevron:'<path d="m6 9 6 6 6-6"/>',sky:'<path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M18 12h3M16.3 7.7l2.1-2.1"/><path d="M8 17.5h8.2a3.6 3.6 0 0 0 .6-7.15A5.2 5.2 0 0 0 7.2 11 3.3 3.3 0 0 0 8 17.5Z"/>',wind:'<path d="M3 8h10.5a2.7 2.7 0 1 0-2.7-2.7M3 12h15a2.7 2.7 0 1 1-2.7 2.7M3 16h7a2.4 2.4 0 1 1-2.4 2.4"/>',lighthouse:'<path d="M9.5 21 11 8h2l1.5 13M8 21h8M10.2 8h3.6M10.8 5.5h2.4M12 3v2.5M7.5 8.6 6 7M16.5 8.6 18 7"/>',landmark:'<path d="M12 21s6.8-5.4 6.8-10.7a6.8 6.8 0 1 0-13.6 0C5.2 15.6 12 21 12 21Z"/><circle cx="12" cy="10.2" r="2.3"/>',scroll:'<path d="M7 4h11a2 2 0 0 1 2 2v1h-4M7 4a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h1M6 8v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-1h-4M8 12h8M8 15.5h5"/>',check:'<path d="m5 12.5 4.2 4.2L19 6.8"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',mouse:'<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v4"/>',pin:'<circle cx="12" cy="12" r="3"/>'};function An(i,t=16,e=1.7){return`<svg class="ico" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i1[i]||""}</svg>`}const Ad={morning:"sunrise",afternoon:"sun",evening:"sunset",night:"moon"},s1={clear:"sun",cloudy:"cloud",rain:"rain",storm:"storm",fog:"fog"},Qt=i=>document.getElementById(i),dt={canvas:Qt("scene"),body:document.body,loading:Qt("loading"),loadingStatus:Qt("loading-status"),loadingBar:Qt("loading-bar"),intro:Qt("intro"),introMeta:Qt("start-meta"),btnStart:Qt("btn-start"),fatal:Qt("fatal"),fatalText:Qt("fatal-text"),hud:Qt("hud"),reticle:Qt("reticle"),brandSub:Qt("brand-sub"),clockIcon:Qt("clock-icon"),clockTime:Qt("clock-time"),clockLabel:Qt("clock-label"),btnSky:Qt("btn-sky"),btnSkyClose:Qt("btn-sky-close"),btnSound:Qt("btn-sound"),btnHelp:Qt("btn-help"),skyPanel:Qt("sky-panel"),skyReadout:Qt("sky-readout"),btnCycle:Qt("btn-cycle"),timeChips:Qt("time-chips"),weatherChips:Qt("weather-chips"),journal:Qt("journal"),journalToggle:Qt("journal-toggle"),journalChev:Qt("journal-chev"),journalTitle:Qt("journal-title"),wardList:Qt("ward-list"),landList:Qt("land-list"),wardCount:Qt("ward-count"),landCount:Qt("land-count"),toasts:Qt("toasts"),prompt:Qt("prompt"),promptText:Qt("prompt-text"),compassTrack:Qt("compass-track"),pause:Qt("pause"),pauseStats:Qt("pause-stats"),pauseText:Qt("pause-text"),btnResume:Qt("btn-resume"),btnGuidePause:Qt("btn-guide-pause"),guide:Qt("guide"),guideCloses:Array.from(document.querySelectorAll(".js-guide-close")),joystick:Qt("joystick"),btnJump:Qt("btn-jump")},po={x:11.8,z:40.6,yaw:.34,pitch:.02},bo=window.matchMedia("(max-width: 820px), (pointer: coarse)"),Nl=()=>bo.matches,r1=.07,o1=17.18,ka="clear",a1=56,Ga=82,l1=new At(16770992),J={phase:"loading",guideReturn:null,elapsed:0,hour:o1,hourAnim:null,timePresetId:null,autoCycle:!1,weather:Il(Kn.find(i=>i.id===ka)),weatherTarget:Il(Kn.find(i=>i.id===ka)),weatherPresetId:ka,soundOn:!0,litIds:new Set,discovered:new Set,allLit:!1,completion:0,nearBrazier:void 0,prevFlash:0,lastThunder:-10,pauseGuard:0,lockAttempts:0,lockFallbackNoted:!1};let Sn,Mn,On,fn,zo,ko,Pi,Ul,Go,Ki,Ee,Be,Vi,hi,Fl,wo;const Hn={time:"",label:"",iconName:"",readout:"",journalTitle:""},Ri=()=>new Promise(i=>setTimeout(i,16)),Xn=()=>{const i=document.activeElement;i&&i!==document.body&&typeof i.blur=="function"&&i.blur()},c1=i=>(i+540)%360-180,oh=(i,t)=>Math.atan2(i-Ee.x,-(t-Ee.z))*180/Math.PI;function ri(i,t){dt.loadingStatus.textContent=i,dt.loadingBar.style.width=`${t}%`}function ah(i){dt.fatalText.textContent=i,dt.fatal.classList.remove("is-hidden"),dt.loading.classList.add("is-hidden"),dt.intro.classList.add("is-hidden"),dt.hud.classList.add("is-hidden")}function xr({eyebrow:i="",title:t="",body:e="",type:n="",iconName:s="flame",duration:r=5400}){if(!t)return;const o=document.createElement("div");o.className=`toast${n?` toast--${n}`:""}`,o.setAttribute("role","status"),o.innerHTML=`<span class="toast__icon">${An(s,18,1.9)}</span><div class="toast__content">`+(i?`<p class="toast__eyebrow">${i}</p>`:"")+`<h3 class="toast__title">${t}</h3>`+(e?`<p class="toast__body">${e}</p>`:"")+"</div>",dt.toasts.appendChild(o);const a=Array.from(dt.toasts.children).filter(l=>!l.classList.contains("is-leaving"));for(;a.length>3;)a.shift().remove();requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add("is-visible"))),window.setTimeout(()=>{o.classList.remove("is-visible"),o.classList.add("is-leaving"),window.setTimeout(()=>o.remove(),520)},r)}function Rd(){const i=J.litIds.size,t=br.length-i;let e;t<=0?e="Every wardfire burns":i===0?e="Five wardfires have gone dark":t===1?e="One wardfire still sleeps":e=`${t} wardfires still sleep`,e!==Hn.journalTitle&&(Hn.journalTitle=e,dt.journalTitle.textContent=e)}function u1(){const i=J.litIds.size;dt.wardCount.textContent=`${i} / ${br.length}`,dt.wardList.innerHTML=Ki.list.map(t=>{const e=t.lit;return`<li class="ward${e?" is-lit":""}"><span class="ward__icon">${An(e?"flame":"flameSmall",14,1.8)}</span><span class="ward__text"><span class="ward__name">${t.label}</span><span class="ward__hint">${e?"Burning bright":t.hint}</span></span></li>`}).join(""),Rd()}function h1(){const i=J.discovered.size;dt.landCount.textContent=`${i} / ${Ns.length}`,dt.landList.innerHTML=Ns.map(t=>{const e=J.discovered.has(t.id);return`<li class="land${e?" is-found":""}"${e?` title="${t.lore}"`:""}><span class="land__dot" aria-hidden="true"></span><span>${e?t.title:"— — —"}</span></li>`}).join("")}function lh(i){dt.journal.classList.toggle("is-collapsed",i),dt.journalToggle.setAttribute("aria-expanded",i?"false":"true")}function d1(){if(!J.autoCycle&&J.timePresetId)return J.timePresetId;let i=null,t=.38;for(const e of Xi){const n=Math.abs(Ed(J.hour-e.hour));n<t&&(t=n,i=e.id)}return i}function Cd(){const i=d1();for(const t of dt.timeChips.children){const e=t.dataset.time===i;t.classList.contains("is-active")!==e&&(t.classList.toggle("is-active",e),t.setAttribute("aria-pressed",e?"true":"false"))}for(const t of dt.weatherChips.children){const e=t.dataset.weather===J.weatherPresetId;t.classList.contains("is-active")!==e&&(t.classList.toggle("is-active",e),t.setAttribute("aria-pressed",e?"true":"false"))}}function ta(){const i=Td(J.hour),t=pc(J.hour);t!==Hn.time&&(Hn.time=t,dt.clockTime.textContent=t);const e=Kn.find(o=>o.id===J.weatherPresetId)||Kn[0],n=`${i.label} · ${e.label}`;n!==Hn.label&&(Hn.label=n,dt.clockLabel.textContent=n);const s=Ad[i.id];s!==Hn.iconName&&(Hn.iconName=s,dt.clockIcon.innerHTML=An(s,20,1.8));const r=`${e1(J.weather.wind)} · ${n1(J.weather.waveAmp)}`;r!==Hn.readout&&(Hn.readout=r,dt.skyReadout.textContent=r),Cd()}function Ho(i){J.autoCycle=!!i,dt.btnCycle.setAttribute("aria-pressed",J.autoCycle?"true":"false"),J.autoCycle&&(J.hourAnim=null,J.timePresetId=null),Cd()}function mc(i){if(!i)return;Ho(!1),J.timePresetId=i.id;const t=Ed(i.hour-J.hour);Math.abs(t)<.015?(J.hour=i.hour,J.hourAnim=null):J.hourAnim={from:J.hour,delta:t,t:0,dur:we(.5+Math.abs(t)*.11,.55,2.1)},ta()}function gc(i){i&&(J.weatherPresetId=i.id,J.weatherTarget=Il(i),ta())}function f1(i){if(J.autoCycle)J.hour=lr(J.hour+i*r1);else if(J.hourAnim){const e=J.hourAnim;e.t+=i;const n=we(e.t/e.dur,0,1),s=n*n*(3-2*n);J.hour=lr(e.from+e.delta*s),n>=1&&(J.hour=lr(e.from+e.delta),J.hourAnim=null)}const t=1-Math.exp(-i*1.15);q_(J.weather,J.weatherTarget,t)}function vc(i){J.soundOn=!!i,Be&&(Be.setEnabled(J.soundOn),J.soundOn&&Be.ctx&&Be.ctx.state==="suspended"&&Be.ctx.resume().catch(()=>{})),dt.btnSound.innerHTML=An(J.soundOn?"soundOn":"soundOff",18,1.75),dt.btnSound.setAttribute("aria-pressed",J.soundOn?"true":"false"),dt.btnSound.setAttribute("aria-label",J.soundOn?"Mute sound":"Unmute sound"),dt.btnSound.title=`${J.soundOn?"Sound on":"Sound off"} (M)`,dt.btnSound.classList.toggle("is-off",!J.soundOn)}function ch(){vc(!J.soundOn)}function Ol(){J.lockFallbackNoted||(J.lockFallbackNoted=!0,xr({type:"survey",eyebrow:"Mouse capture unavailable",title:"Click and drag to look around",body:"Your browser did not grant pointer lock. Drag on the view to turn, use WASD to walk, and press H for the field guide.",iconName:"mouse",duration:6e3}))}function xc(){if(!Ee||Ee.isCoarse)return;J.lockAttempts=0,Ee.requestLock()||Ol()}function p1(i){if(dt.body.classList.toggle("is-locked",i),i){J.lockAttempts=0;return}J.phase==="playing"&&Wo()}function m1(){if(dt.body.classList.remove("is-locked"),!(J.phase!=="playing"||!Ee||Ee.isCoarse)){if(J.lockAttempts<1){J.lockAttempts+=1,window.setTimeout(()=>{J.phase==="playing"&&!Ee.locked&&(Ee.requestLock()||Ol())},1300);return}Ol()}}function _r(i){J.phase!=="guide"&&(J.guideReturn=i,J.phase="guide",i==="playing"&&(Ee.setActive(!1),Ee.releaseLock(),dt.body.classList.add("is-blocked")),dt.guide.classList.remove("is-hidden"),Xn())}function Vo(i=!1){if(J.phase!=="guide")return;dt.guide.classList.add("is-hidden"),dt.body.classList.remove("is-blocked");const t=J.guideReturn;if(J.guideReturn=null,t==="paused"){J.phase="paused",i&&cr();return}J.phase="playing",dt.body.classList.add("is-playing"),Ee.setActive(!0),Xn(),xc()}function g1(){J.phase==="playing"?_r("playing"):J.phase==="paused"?_r("paused"):J.phase==="guide"&&Vo()}function Mr(i){const t=typeof i=="boolean"?i:!dt.skyPanel.classList.contains("is-open");dt.skyPanel.classList.toggle("is-open",t),dt.btnSky.setAttribute("aria-expanded",t?"true":"false")}function Wo(){if(J.phase!=="playing")return;J.phase="paused",J.pauseGuard=performance.now()+350,J.lockAttempts=0,Ee.setActive(!1),Ee.releaseLock(),dt.body.classList.remove("is-playing","is-locked"),dt.body.classList.add("is-paused"),Mr(!1);const i=Td(J.hour),t=Kn.find(e=>e.id===J.weatherPresetId)||Kn[0];dt.pauseStats.textContent=`Wardfires ${J.litIds.size} / ${br.length}  ·  Landmarks ${J.discovered.size} / ${Ns.length}  ·  ${pc(J.hour)} ${i.label}  ·  ${t.label}`,dt.pause.classList.remove("is-hidden"),Xn()}function cr(){J.phase==="paused"&&(J.phase="playing",dt.pause.classList.add("is-hidden"),dt.body.classList.remove("is-paused"),dt.body.classList.add("is-playing"),Ee.setActive(!0),Xn(),xc())}function Pd(){J.phase==="intro"&&(J.phase="playing",Be.start(),Be.setEnabled(J.soundOn),dt.intro.classList.add("is-hidden"),dt.hud.classList.remove("is-hidden"),dt.reticle.classList.remove("is-hidden"),dt.body.classList.remove("is-intro"),dt.body.classList.add("is-playing"),Xn(),Ee.enterAt(po.x,po.z,po.yaw,po.pitch),ta(),xc())}function Ld(i){if(i.lit)return;i.lit=!0,J.litIds.add(i.id),Be&&Be.kindle(),u1();const t=t1[i.id];xr({eyebrow:`Wardfire kindled · ${t?t.region:i.hint}`,title:i.label,body:t?t.lore:"The flame catches and the dark steps back.",iconName:"flame",duration:5600}),J.litIds.size>=Ki.list.length&&!J.allLit&&(J.allLit=!0,window.setTimeout(()=>{Be&&Be.completion()},900),dt.brandSub.textContent="The Headland Wakes",xr({type:"complete",eyebrow:"The headland wakes",title:"All five wardfires burn",body:"The Grand Watch’s dial blazes and Tidewatch Light sweeps the sea at full strength. Stay a while — the cliffs are yours to wander.",iconName:"flame",duration:7800}),Rd())}function Bl(){if(J.phase!=="playing")return;const i=J.nearBrazier;!i||i.lit||Ld(i)}function Dd(i){J.discovered.has(i.id)||(J.discovered.add(i.id),Be&&Be.discovery(),h1(),xr({type:"discovery",eyebrow:"Landmark discovered",title:i.title,body:i.lore,iconName:"landmark",duration:6200}))}function uh(){let i=null;if(J.phase==="playing"){let t=3.75;for(const e of Ki.list){if(e.lit)continue;const n=Math.hypot(Ee.x-e.x,Ee.z-e.z);n<t&&(t=n,i=e)}}i!==J.nearBrazier&&(J.nearBrazier=i,i?(dt.promptText.textContent=`Kindle ${i.label}`,dt.prompt.setAttribute("aria-label",`Kindle ${i.label}`),dt.prompt.classList.add("is-visible"),dt.prompt.tabIndex=0,dt.reticle.classList.add("is-active")):(dt.prompt.classList.remove("is-visible"),dt.prompt.tabIndex=-1,dt.reticle.classList.remove("is-active")))}function v1(){if(!(J.discovered.size>=Ns.length))for(const i of Ns){if(J.discovered.has(i.id))continue;Math.hypot(Ee.x-i.x,Ee.z-i.z)<=i.r&&Dd(i)}}const hh={sea:{title:"The cliff’s edge",body:"The sea is far below. Tidewatch’s path runs along the headland."},cliff:{title:"A sheer drop",body:"The rock falls away here. Best to walk the other way."},steep:{title:"Too steep to climb",body:"The headland’s rocks are not meant for scrambling."},bounds:{title:"The path ends",body:"The western march fades into mist beyond this point."}};function x1(i){if(J.phase!=="playing")return;const t=hh[i]||hh.bounds;xr({type:"survey",eyebrow:"The path ends",title:t.title,body:t.body,iconName:"pin",duration:3600})}const Xo=[];function _1(){dt.compassTrack.innerHTML="",Xo.length=0;const i=e=>{dt.compassTrack.appendChild(e);const n={el:e,deg:0,kind:"fixed",key:""};return Xo.push(n),n},t={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"};for(let e=0;e<360;e+=15){const n=document.createElement("span");t[e]?(n.className=`compass__item ${e%90===0?"compass__item--major":"compass__item--mid"}`,n.textContent=t[e]):n.className="compass__item compass__item--minor";const s=i(n);s.deg=e,s.kind="heading"}{const e=document.createElement("span");e.className="compass__item compass__marker compass__marker--lighthouse",e.innerHTML=An("lighthouse",17,1.8);const n=i(e);n.kind="poi",n.key="lighthouse",n.target={x:Ye.x,z:Ye.z}}for(const e of Ki.list){const n=document.createElement("span");n.className="compass__item compass__marker",n.innerHTML=An("flameSmall",15,1.9);const s=i(n);s.kind="poi",s.key=e.id,s.target={x:e.x,z:e.z},s.brazier=e}}function M1(){if(!Xo.length)return;const i=dt.compassTrack.clientWidth;if(!i)return;const t=i/2,e=Ee?Ee.headingDeg:0;for(const n of Xo){if(n.kind==="poi")if(n.key==="lighthouse")n.deg=oh(n.target.x,n.target.z);else{if(n.brazier&&n.brazier.lit){n.el.style.display!=="none"&&(n.el.style.display="none");continue}n.deg=oh(n.target.x,n.target.z)}let s=c1(n.deg-e);if(!(Math.abs(s)<=Ga+6)){n.el.style.display!=="none"&&(n.el.style.display="none");continue}n.el.style.display==="none"&&(n.el.style.display="");const o=t+s/Ga*t,a=we(1-(Math.abs(s)-(Ga-18))/24,0,1);n.el.style.transform=`translate3d(${o.toFixed(1)}px, -50%, 0) translateX(-50%)`,n.el.style.opacity=a.toFixed(2)}}function S1(){Fl=new Sr({map:fn.textures.glowTex,color:16762222,transparent:!0,opacity:0,depthWrite:!1,blending:mi,fog:!1}),hi=new Zo(Fl);const i=ko.clockTower.group;hi.position.set(i.position.x,ko.clockTower.topWorldY+1.2,i.position.z),hi.scale.setScalar(13),hi.renderOrder=7,hi.visible=!1,Mn.add(hi),wo=new Ko(16762995,0,46,1.8),wo.position.set(14.45-.333*7,yr+16.2,-18.7+.943*7),Mn.add(wo),zo.sunLight.shadow.camera.updateProjectionMatrix()}function y1(i,t){const e=J.elapsed;for(const n of Ki.list){n.lit&&n.litLevel<1?n.litLevel=Math.min(1,n.litLevel+i*.9):!n.lit&&n.litLevel>0&&(n.litLevel=Math.max(0,n.litLevel-i*2.4));const s=n.litLevel,r=.93+.05*Math.sin(e*9.3+n.index*2.1)+.03*Math.sin(e*21.7+n.index);n.flameUniforms.uTime.value=e+n.idleTime,n.flameUniforms.uGrow.value=s,n.flameGroup.visible=s>.008,n.glowMat.opacity=s*(.32+.5*t)*r,n.glow.scale.setScalar((6.4+1.8*t)*(.94+.06*Math.sin(e*6.1+n.index))),n.pillarMat.uniforms.uTime.value=e,n.pillarMat.uniforms.uOpacity.value=(1-s)*(.55+.28*t)*(.92+.08*Math.sin(e*1.8+n.index)),n.pillar.visible=s<.995,n.coalMat.emissiveIntensity=s*(2.2+.7*Math.sin(e*5.3+n.index)),n.light.intensity=s*(8+26*t)*r,n.emberMat.color.setHex(s>.5?16754002:16765562),n.emberMat.opacity=.55+.35*t;const o=n.emberPositions;for(let a=0;a<n.emberData.length;a++){const l=n.emberData[a],c=(l.phase+e*l.speed*(.5+.75*s))%1,u=1.62+c*(1.05+1.35*s),d=l.angle+e*l.spin,h=l.radius*(1-c*.55)*(.62+.25*s);o[a*3]=Math.cos(d)*h+Math.sin(e*1.7+l.wobble+a)*.09*c,o[a*3+1]=u,o[a*3+2]=Math.sin(d)*h+Math.cos(e*1.3+l.wobble)*.09*c}n.emberGeo.attributes.position.needsUpdate=!0}}function b1(i){const t=J.elapsed,e=J.completion;Pi.beamGroup.rotation.y=t*.27;const n=i*(.44+.6*e);for(const r of Pi.beamMats)r.uniforms.uTime.value=t,r.uniforms.uIntensity.value=n;const s=n>.012;for(const r of Pi.beams)r.visible=s;Pi.lanternLight.intensity=i*(38+92*e)*(.96+.04*Math.sin(t*2.1)),Pi.spot.intensity=i*(85+175*e),Pi.lampMat.color.copy(l1).multiplyScalar(.62+.55*i+e*.22)}function w1(i,t,e){for(const n of fn.windowMats)n.emissiveIntensity=i.windowGlow;fn.lanternGlass.emissiveIntensity=i.lanternGlow*1.9,fn.lighthouseGlass.emissiveIntensity=i.lanternGlow*(1.9+1.2*J.completion),fn.clock.emissiveIntensity=i.lanternGlow*(.85+1.15*J.completion)+J.completion*.7,fn.banner.uniforms.uTime.value=J.elapsed,fn.banner.uniforms.uWind.value=we(J.weather.wind,0,1.25),fn.banner.uniforms.uLight.value=.2+.86*e;for(const n of Go.glowSprites)n.opacity=.22+.6*t;for(const n of Go.lanternLights)n.intensity=4+17*t}function E1(i){const t=J.completion;if(hi.visible=t>.004,hi.visible){Fl.opacity=t*(.36+.5*i)*(.9+.1*Math.sin(J.elapsed*1.7));const e=10+t*5+Math.sin(J.elapsed*1.3)*.7;hi.scale.set(e,e,1)}wo.intensity=t*(8+44*i)*(.94+.06*Math.sin(J.elapsed*5.1))}const oi={pos:new O(20.6,34.4,51.5),look:new O(4.2,31.2,-3.5),sway:new O(.9,.22,.6)};function T1(){const i=J.elapsed,t=Math.sin(i*.06),e=Math.sin(i*.043+1.2);On.position.set(oi.pos.x+t*oi.sway.x,oi.pos.y+Math.sin(i*.09)*oi.sway.y,oi.pos.z+e*oi.sway.z),On.lookAt(oi.look.x+t*.5,oi.look.y+Math.sin(i*.07)*.15,oi.look.z)}function Id(i){J.elapsed+=i,f1(i),J.allLit&&J.completion<1&&(J.completion=Math.min(1,J.completion+i/2.6)),J.phase==="intro"||J.phase==="loading"?T1():J.phase==="playing"&&Ee.update(i);const t=X_(J.hour,J.weather),e=zo.applyAtmosphere(t,On,i,J.elapsed);e>.32&&J.prevFlash<=.32&&J.elapsed-J.lastThunder>3&&(J.lastThunder=J.elapsed,Be&&Be.thunder()),J.prevFlash=e;const n=we((t.lanternGlow-.22)/1,0,1),s=we((t.hemiIntensity-.28)/.72,0,1);Ul.update(J.elapsed,t),w1(t,n,s),y1(i,n),b1(n),E1(n),J.phase==="playing"?(uh(),v1()):J.nearBrazier&&uh(),ta(),M1(),Be&&Be.update(J.weather,i)}function Nd(){Sn.render(Mn,On)}let zl=0;function Ud(i){requestAnimationFrame(Ud);const t=Math.min(.05,Math.max(.001,(i-zl)/1e3||.016));zl=i,Id(t),Nd()}function dh(){if(!Sn||!On)return;const i=window.innerWidth,t=window.innerHeight;On.aspect=i/t,On.updateProjectionMatrix();const e=Ee&&Ee.isCoarse?1.5:2;Sn.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),Sn.setSize(i,t)}function A1(){dt.timeChips.innerHTML=Xi.map((i,t)=>`<button class="chip" type="button" data-time="${i.id}" aria-pressed="false" title="${i.label} · ${pc(i.hour)} (${t+1})" aria-label="Set time to ${i.label}">${An(Ad[i.id],14,1.8)}<span>${i.label}</span></button>`).join(""),dt.weatherChips.innerHTML=Kn.map((i,t)=>`<button class="chip" type="button" data-weather="${i.id}" aria-pressed="false" title="${i.label} weather (${t+5})" aria-label="Set weather to ${i.label}">${An(s1[i.id],14,1.8)}<span>${i.label}</span></button>`).join(""),dt.timeChips.addEventListener("click",i=>{const t=i.target.closest("[data-time]");t&&(mc(Xi.find(e=>e.id===t.dataset.time)),Nl()&&Mr(!1))}),dt.weatherChips.addEventListener("click",i=>{const t=i.target.closest("[data-weather]");t&&(gc(Kn.find(e=>e.id===t.dataset.weather)),Nl()&&Mr(!1))})}function R1(){A1(),dt.btnStart.innerHTML="Start",dt.btnStart.addEventListener("click",Pd),dt.btnSky.innerHTML=An("sky",19,1.75),dt.btnSky.addEventListener("click",()=>{Mr(),Xn()}),dt.btnSkyClose.innerHTML=An("close",16,1.9),dt.btnSkyClose.addEventListener("click",()=>{Mr(!1),Xn()}),dt.btnHelp.innerHTML=An("help",19,1.75),dt.btnHelp.addEventListener("click",()=>{(J.phase==="playing"||J.phase==="paused")&&_r(J.phase)}),dt.btnSound.addEventListener("click",()=>{ch(),Xn()}),dt.btnCycle.addEventListener("click",()=>{Ho(!J.autoCycle),Xn()}),dt.journalChev.innerHTML=An("chevron",16,1.9),dt.journalToggle.addEventListener("click",()=>{lh(!dt.journal.classList.contains("is-collapsed"))}),dt.btnResume.addEventListener("click",cr),dt.btnGuidePause.addEventListener("click",()=>{J.phase==="paused"&&_r("paused")});for(const i of dt.guideCloses)i.addEventListener("click",()=>{const t=i.classList.contains("btn--primary");Vo(t)});dt.prompt.addEventListener("click",()=>{Bl(),Xn()}),dt.prompt.tabIndex=-1,vc(J.soundOn),Nl()&&lh(!0),window.addEventListener("keydown",i=>{if(i.repeat)return;const t=i.target&&i.target.tagName;if(!(t==="INPUT"||t==="TEXTAREA")){if(i.code==="KeyM"){ch();return}if(J.phase!=="intro"){if(i.code==="Escape"){J.phase==="playing"?(i.preventDefault(),Wo()):J.phase==="paused"?performance.now()>J.pauseGuard&&cr():J.phase==="guide"&&(i.preventDefault(),Vo());return}if(i.code==="KeyH"){i.preventDefault(),g1();return}if(J.phase==="paused"){(i.code==="Enter"||i.code==="NumpadEnter")&&(i.preventDefault(),cr());return}if(J.phase==="playing"){if(i.code==="KeyE")Bl();else if(i.code==="KeyT")Ho(!J.autoCycle);else if(/^Digit[1-9]$/.test(i.code)){const e=Number(i.code.slice(5));e<=Xi.length?mc(Xi[e-1]):e-Xi.length-1<Kn.length&&gc(Kn[e-Xi.length-1])}}}}}),document.addEventListener("visibilitychange",()=>{document.hidden&&J.phase==="playing"&&Wo()})}async function C1(){document.body.classList.add("is-intro"),window.matchMedia("(pointer: coarse)").matches&&document.body.classList.add("is-touch");const i=()=>document.body.classList.toggle("is-compact",bo.matches);i(),typeof bo.addEventListener=="function"&&bo.addEventListener("change",i);try{ri("Charting the headland…",6),await Ri();try{Sn=new kx({canvas:dt.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1})}catch(t){console.error(t),ah("WebGL could not be started in this browser. Try enabling hardware acceleration or a recent version of Chrome, Edge, Firefox or Safari.");return}Sn.setClearColor(528671,1),Sn.shadowMap.enabled=!0,Sn.shadowMap.type=ir,Sn.toneMapping=Gl,Sn.toneMappingExposure=1.1,Mn=new Bf,On=new yn(a1,window.innerWidth/window.innerHeight,.12,5e3),On.rotation.order="YXZ",ri("Raising the cliffs and the endless sea…",20),await Ri(),b_(Mn),T_(Mn),zo=A_(Mn,Sn),ri("Quarrying stone for the old fortress…",42),await Ri(),fn=h_(Sn),Vi={boxes:[],circles:[]},ko=C_(Mn,fn,Vi),ri("Raising the keep, the hall and the Grand Watch…",58),await Ri(),Pi=P_(Mn,fn,Vi),ri("Seeding the meadow and waking the gulls…",72),await Ri(),Ul=O_(Mn,fn,Vi),ri("Setting lanterns, benches and wardfires…",84),await Ri(),Go=k_(Mn,fn,Vi),Ki=I_(Mn,fn,Vi),ri("Waking the wind and the tide…",92),await Ri(),Be=new j_,Be.setEnabled(J.soundOn),Ee=new Q_(On,dt.canvas,Vi,{onStep:t=>{Be&&Be.footstep(t)},onBlocked:x1,onLockChange:p1,onLockError:m1}),S1(),_1(),R1(),dh(),window.addEventListener("resize",dh),J.phase="loading",Id(.016),Nd(),ri("The lamp is lit.",100),await Ri(),J.phase="intro",dt.btnStart.disabled=!1,dt.btnStart.removeAttribute("aria-disabled"),dt.introMeta.textContent="17:18 · Clear skies over the headland",ri("Ready",100),dt.intro.classList.remove("is-hidden"),dt.loading.classList.add("is-hidden"),window.__tidewatch={state:J,player:Ee,camera:On,scene:Mn,renderer:Sn,env:zo,fortress:ko,lighthouse:Pi,nature:Ul,props:Go,braziers:Ki,setTimePreset:mc,setWeatherPreset:gc,setAutoCycle:Ho,kindleBrazier:Ld,discoverLandmark:Dd,startGame:Pd,interact:Bl,pauseGame:Wo,resumeGame:cr,openGuide:_r,closeGuide:Vo,setSound:vc},zl=performance.now(),requestAnimationFrame(Ud)}catch(t){console.error(t),ah(`The mist is too thick: ${t&&t.message?t.message:"unknown error"}`)}}C1();
