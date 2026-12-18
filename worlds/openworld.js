/* 方寸 B 的画法，含 three.js 0.187.0（MIT，Copyright 2010-2026 Three.js Authors），见 NOTICE */
var ad=0,nu=1,cd=2;var Xr=1,ld=2,Wo=3,fr=0,ai=1,Dn=2,Bs=0,ur=1,ja=2,iu=3,su=4,hd=5;var qr=100,fd=101,ud=102,dd=103,pd=104,md=200,gd=201,xd=202,_d=203,ru=204,ou=205,yd=206,vd=207,Md=208,bd=209,wd=210,Sd=211,Ed=212,Ad=213,Td=214,fl=0,ul=1,dl=2,Io=3,pl=4,ml=5,gl=6,xl=7,au=0,Cd=1,Rd=2,ki=0,Ya=1,Za=2,Ja=3,Ka=4,Qa=5,$r=6,tc=7;var cu=300,jr=301,Xo=302,Ul=303,Ol=304,rr=1e3,hs=1001,_l=1002,Ve=1003,Id=1004;var ec=1005;var ln=1006,Bl=1007;var Ki=1008;var qn=1009,lu=1010,hu=1011,qo=1012,zl=1013,Qi=1014,Li=1015,Rn=1016,Hl=1017,Gl=1018,Yr=1020,fu=35902,uu=35899,du=1021,pu=1022,Si=1023,Ns=1026,zs=1027,Vl=1028,Wl=1029,dr=1030,Xl=1031;var ql=1033,nc=33776,ic=33777,sc=33778,rc=33779,$l=35840,jl=35841,Yl=35842,Zl=35843,Jl=36196,Kl=37492,Ql=37496,th=37488,eh=37489,oc=37490,nh=37491,ih=37808,sh=37809,rh=37810,oh=37811,ah=37812,ch=37813,lh=37814,hh=37815,fh=37816,uh=37817,dh=37818,ph=37819,mh=37820,gh=37821,xh=36492,_h=36494,yh=36495,vh=36283,Mh=36284,ac=36285,bh=36286;var Ma=2300,yl=2301,ll=2302,qf=2303,$f=2400,jf=2401,Yf=2402;var Pd=3200,mu=3201;var cc=0,kd=1,Hs="",Cn="srgb",ba="srgb-linear",wa="linear",Ue="srgb";var hl=7680;var Ld=519,Dd=512,Fd=513,Nd=514,gu=515,Ud=516,Od=517,xu=518,_u=519,Bd=35044,lc=35048;var yu="300 es",Ii=2e3,Po=2001;function vg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Mg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zd(){let n=Sa("canvas");return n.style.display="block",n}var k0={},ko=null;function vu(...n){let t="THREE."+n.shift();ko?ko("log",t,...n):console.log(t,...n)}function Hd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function de(...n){n=Hd(n);let t="THREE."+n.shift();if(ko)ko("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function pe(...n){n=Hd(n);let t="THREE."+n.shift();if(ko)ko("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function va(...n){let t=n.join(" ");t in k0||(k0[t]=!0,de(...n))}function Gd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Vd={[fl]:fl,[dl]:gl,[pl]:pl,[Io]:ml,[ul]:ul,[gl]:dl,[xl]:xl,[ml]:Io},fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sf=Math.PI/180,vl=180/Math.PI;function hc(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]+"-"+Wn[t&255]+Wn[t>>8&255]+"-"+Wn[t>>16&15|64]+Wn[t>>24&255]+"-"+Wn[e&63|128]+Wn[e>>8&255]+"-"+Wn[e>>16&255]+Wn[e>>24&255]+Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function bg(n,t){return(n%t+t)%t}function Ef(n,t,e){return(1-e)*n+e*t}function Wd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Mu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wg(n,t){if(t.constructor===Float32Array)return n;let e=Mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Sg(n,t){if(t.constructor===Float32Array)return n;let e=Mu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ne=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],h=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||c!==f||l!==h||u!==g){let p=c*f+l*h+u*g+d*x;p<0&&(f=-f,h=-h,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),w=Math.sin(v);m=Math.sin(m*v)/w,o=Math.sin(o*v)/w,c=c*m+f*o,l=l*m+h*o,u=u*m+g*o,d=d*m+x*o}else{c=c*m+f*o,l=l*m+h*o,u=u*m+g*o,d=d*m+x*o;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],f=r[a+1],h=r[a+2],g=r[a+3];return t[e]=o*g+u*d+c*h-l*f,t[e+1]=c*g+u*f+l*d-o*h,t[e+2]=l*g+u*h+o*f-c*d,t[e+3]=u*g-o*d-c*f-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),f=c(i/2),h=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d+f*h*g;break;case"YZX":this._x=f*u*d+l*h*g,this._y=l*h*d+f*u*g,this._z=l*u*g-f*h*d,this._w=l*u*d-f*h*g;break;case"XZY":this._x=f*u*d-l*h*g,this._y=l*h*d-f*u*g,this._z=l*u*g+f*h*d,this._w=l*u*d+f*h*g;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=i+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(L0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(L0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Af.copy(this).projectOnVector(t),this.sub(Af)}reflect(t){return this.sub(Af.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Af=new vt,L0=new Pi,me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],h=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],w=s[4],y=s[7],M=s[2],b=s[5],_=s[8];return r[0]=a*x+o*v+c*M,r[3]=a*p+o*w+c*b,r[6]=a*m+o*y+c*_,r[1]=l*x+u*v+d*M,r[4]=l*p+u*w+d*b,r[7]=l*m+u*y+d*_,r[2]=f*x+h*v+g*M,r[5]=f*p+h*w+g*b,r[8]=f*m+h*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,f=o*c-u*r,h=l*r-a*c,g=e*d+i*f+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=h*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return va("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tf.makeScale(t,e)),this}rotate(t){return va("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tf.makeRotation(-t)),this}translate(t,e){return va("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tf=new me,D0=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),F0=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let n={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=Ro(s.r),s.g=Ro(s.g),s.b=Ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ba]:{primaries:t,whitePoint:i,transfer:wa,toXYZ:D0,fromXYZ:F0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:i,transfer:Ue,toXYZ:D0,fromXYZ:F0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}var Ee=Eg();function Fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mo,Ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{mo===void 0&&(mo=Sa("canvas")),mo.width=t.width,mo.height=t.height;let s=mo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=mo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fs(e[i]/255)*255):e[i]=Fs(e[i]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ag=0,Lo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=hc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cf(s[a].image)):r.push(Cf(s[a]))}else r=Cf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Cf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var Tg=0,Rf=new vt,si=class n extends fs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hs,s=hs,r=ln,a=Ki,o=Si,c=qn,l=n.DEFAULT_ANISOTROPY,u=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=hc(),this.name="",this.source=new Lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rf).x}get height(){return this.source.getSize(Rf).y}get depth(){return this.source.getSize(Rf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=cu;si.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,y=(h+1)/2,M=(m+1)/2,b=(u+f)/4,_=(d+x)/4,S=(g+p)/4;return w>y&&w>M?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=_/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=_/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new si({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends bl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ea=class extends si{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends si{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,u,d,f,h,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,u,d,f,h,g,x,p)}set(t,e,i,s,r,a,o,c,l,u,d,f,h,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/go.setFromMatrixColumn(t,0).length(),r=1/go.setFromMatrixColumn(t,1).length(),a=1/go.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,h=a*d,g=o*u,x=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=h+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+h*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,h=c*d,g=l*u,x=l*d;e[0]=f+x*o,e[4]=g*o-h,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=h*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,h=c*d,g=l*u,x=l*d;e[0]=f-x*o,e[4]=-a*d,e[8]=g+h*o,e[1]=h+g*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,h=a*d,g=o*u,x=o*d;e[0]=c*u,e[4]=g*l-h,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=h*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,h=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=x-f*d,e[8]=g*d+h,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=h*d+g,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,h=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+x,e[5]=a*u,e[9]=h*d-g,e[2]=g*d-h,e[6]=o*u,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cg,t,Rg)}lookAt(t,e,i){let s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Qs.crossVectors(i,Mi),Qs.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Qs.crossVectors(i,Mi)),Qs.normalize(),zc.crossVectors(Mi,Qs),s[0]=Qs.x,s[4]=zc.x,s[8]=Mi.x,s[1]=Qs.y,s[5]=zc.y,s[9]=Mi.y,s[2]=Qs.z,s[6]=zc.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],h=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],w=i[7],y=i[11],M=i[15],b=s[0],_=s[4],S=s[8],A=s[12],T=s[1],C=s[5],P=s[9],F=s[13],R=s[2],z=s[6],H=s[10],X=s[14],ht=s[3],q=s[7],at=s[11],J=s[15];return r[0]=a*b+o*T+c*R+l*ht,r[4]=a*_+o*C+c*z+l*q,r[8]=a*S+o*P+c*H+l*at,r[12]=a*A+o*F+c*X+l*J,r[1]=u*b+d*T+f*R+h*ht,r[5]=u*_+d*C+f*z+h*q,r[9]=u*S+d*P+f*H+h*at,r[13]=u*A+d*F+f*X+h*J,r[2]=g*b+x*T+p*R+m*ht,r[6]=g*_+x*C+p*z+m*q,r[10]=g*S+x*P+p*H+m*at,r[14]=g*A+x*F+p*X+m*J,r[3]=v*b+w*T+y*R+M*ht,r[7]=v*_+w*C+y*z+M*q,r[11]=v*S+w*P+y*H+M*at,r[15]=v*A+w*F+y*X+M*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],h=t[14],g=t[3],x=t[7],p=t[11],m=t[15],v=c*h-l*f,w=o*h-l*d,y=o*f-c*d,M=a*h-l*u,b=a*f-c*u,_=a*d-o*u;return e*(x*v-p*w+m*y)-i*(g*v-p*M+m*b)+s*(g*w-x*M+m*_)-r*(g*y-x*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],h=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=e*o-i*a,w=e*c-s*a,y=e*l-r*a,M=i*c-s*o,b=i*l-r*o,_=s*l-r*c,S=u*x-d*g,A=u*p-f*g,T=u*m-h*g,C=d*p-f*x,P=d*m-h*x,F=f*m-h*p,R=v*F-w*P+y*C+M*T-b*A+_*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/R;return t[0]=(o*F-c*P+l*C)*z,t[1]=(s*P-i*F-r*C)*z,t[2]=(x*_-p*b+m*M)*z,t[3]=(f*b-d*_-h*M)*z,t[4]=(c*T-a*F-l*A)*z,t[5]=(e*F-s*T+r*A)*z,t[6]=(p*y-g*_-m*w)*z,t[7]=(u*_-f*y+h*w)*z,t[8]=(a*P-o*T+l*S)*z,t[9]=(i*T-e*P-r*S)*z,t[10]=(g*b-x*y+m*v)*z,t[11]=(d*y-u*b-h*v)*z,t[12]=(o*A-a*C-c*S)*z,t[13]=(e*C-i*A+s*S)*z,t[14]=(x*w-g*M-p*v)*z,t[15]=(u*M-d*w+f*v)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,f=r*l,h=r*u,g=r*d,x=a*u,p=a*d,m=o*d,v=c*l,w=c*u,y=c*d,M=i.x,b=i.y,_=i.z;return s[0]=(1-(x+m))*M,s[1]=(h+y)*M,s[2]=(g-w)*M,s[3]=0,s[4]=(h-y)*b,s[5]=(1-(f+m))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(g+w)*_,s[9]=(p-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=go.set(s[0],s[1],s[2]).length(),o=go.set(s[4],s[5],s[6]).length(),c=go.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let l=1/a,u=1/o,d=1/c;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=d,Xi.elements[9]*=d,Xi.elements[10]*=d,e.setFromRotationMatrix(Xi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Ii,c=!1){let l=this.elements,u=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),h=(i+s)/(i-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Ii)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Po)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ii,c=!1){let l=this.elements,u=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),h=-(i+s)/(i-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Ii)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Po)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},go=new vt,Xi=new Oe,Cg=new vt(0,0,0),Rg=new vt(1,1,1),Qs=new vt,zc=new vt,Mi=new vt,N0=new Oe,U0=new Pi,Yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return N0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(N0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return U0.setFromEuler(this),this.setFromQuaternion(U0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ig=0,O0=new vt,xo=new Pi,Rs=new Oe,Hc=new vt,pa=new vt,Pg=new vt,kg=new Pi,B0=new vt(1,0,0),z0=new vt(0,1,0),H0=new vt(0,0,1),G0={type:"added"},Lg={type:"removed"},_o={type:"childadded",child:null},If={type:"childremoved",child:null},hn=class n extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=hc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new vt,e=new Yi,i=new Pi,s=new vt(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new me}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xo.setFromAxisAngle(t,e),this.quaternion.multiply(xo),this}rotateOnWorldAxis(t,e){return xo.setFromAxisAngle(t,e),this.quaternion.premultiply(xo),this}rotateX(t){return this.rotateOnAxis(B0,t)}rotateY(t){return this.rotateOnAxis(z0,t)}rotateZ(t){return this.rotateOnAxis(H0,t)}translateOnAxis(t,e){return O0.copy(t).applyQuaternion(this.quaternion),this.position.add(O0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(B0,t)}translateY(t){return this.translateOnAxis(z0,t)}translateZ(t){return this.translateOnAxis(H0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hc.copy(t):Hc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(pa,Hc,this.up):Rs.lookAt(Hc,pa,this.up),this.quaternion.setFromRotationMatrix(Rs),s&&(Rs.extractRotation(s.matrixWorld),xo.setFromRotationMatrix(Rs),this.quaternion.premultiply(xo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(G0),_o.child=t,this.dispatchEvent(_o),_o.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lg),If.child=t,this.dispatchEvent(If),If.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(G0),_o.child=t,this.dispatchEvent(_o),_o.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,Pg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),h=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new vt(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ds=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dg={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new vt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new vt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new vt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new vt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;l.inputState.pinching&&f>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ds;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},Gc={h:0,s:0,l:0};function Pf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=bg(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Pf(a,r,t+1/3),this.g=Pf(a,r,t),this.b=Pf(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let i=Xd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}copyLinearToSRGB(t){return this.r=Ro(t.r),this.g=Ro(t.g),this.b=Ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Ee.workingToColorSpace(Xn.copy(this),t),Math.round(Ie(Xn.r*255,0,255))*65536+Math.round(Ie(Xn.g*255,0,255))*256+Math.round(Ie(Xn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Xn.copy(this),e);let i=Xn.r,s=Xn.g,r=Xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Xn.copy(this),e),t.r=Xn.r,t.g=Xn.g,t.b=Xn.b,t}getStyle(t=Cn){Ee.workingToColorSpace(Xn.copy(this),t);let e=Xn.r,i=Xn.g,s=Xn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(tr),this.setHSL(tr.h+t,tr.s+e,tr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(tr),t.getHSL(Gc);let i=Ef(tr.h,Gc.h,e),s=Ef(tr.s,Gc.s,e),r=Ef(tr.l,Gc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new ee;ee.NAMES=Xd;var Aa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ta=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new vt,Is=new vt,kf=new vt,Ps=new vt,yo=new vt,vo=new vt,V0=new vt,Lf=new vt,Df=new vt,Ff=new vt,Nf=new We,Uf=new We,Of=new We,sr=class n{constructor(t=new vt,e=new vt,i=new vt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qi.subVectors(t,e),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qi.subVectors(s,e),Is.subVectors(i,e),kf.subVectors(t,e);let a=qi.dot(qi),o=qi.dot(Is),c=qi.dot(kf),l=Is.dot(Is),u=Is.dot(kf),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-h-g,g,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ps.x),c.addScaledVector(a,Ps.y),c.addScaledVector(o,Ps.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Nf.setScalar(0),Uf.setScalar(0),Of.setScalar(0),Nf.fromBufferAttribute(t,e),Uf.fromBufferAttribute(t,i),Of.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Nf,r.x),a.addScaledVector(Uf,r.y),a.addScaledVector(Of,r.z),a}static isFrontFacing(t,e,i,s){return qi.subVectors(i,e),Is.subVectors(t,e),qi.cross(Is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),qi.cross(Is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;yo.subVectors(s,i),vo.subVectors(r,i),Lf.subVectors(t,i);let c=yo.dot(Lf),l=vo.dot(Lf);if(c<=0&&l<=0)return e.copy(i);Df.subVectors(t,s);let u=yo.dot(Df),d=vo.dot(Df);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(i).addScaledVector(yo,a);Ff.subVectors(t,r);let h=yo.dot(Ff),g=vo.dot(Ff);if(g>=0&&h<=g)return e.copy(r);let x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(vo,o);let p=u*g-h*d;if(p<=0&&d-u>=0&&h-g>=0)return V0.subVectors(r,s),o=(d-u)/(d-u+(h-g)),e.copy(s).addScaledVector(V0,o);let m=1/(p+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(yo,a).addScaledVector(vo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},us=class{constructor(t=new vt(1/0,1/0,1/0),e=new vt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$i):$i.fromBufferAttribute(r,a),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vc.copy(i.boundingBox)),Vc.applyMatrix4(t.matrixWorld),this.union(Vc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ma),Wc.subVectors(this.max,ma),Mo.subVectors(t.a,ma),bo.subVectors(t.b,ma),wo.subVectors(t.c,ma),er.subVectors(bo,Mo),nr.subVectors(wo,bo),Br.subVectors(Mo,wo);let e=[0,-er.z,er.y,0,-nr.z,nr.y,0,-Br.z,Br.y,er.z,0,-er.x,nr.z,0,-nr.x,Br.z,0,-Br.x,-er.y,er.x,0,-nr.y,nr.x,0,-Br.y,Br.x,0];return!Bf(e,Mo,bo,wo,Wc)||(e=[1,0,0,0,1,0,0,0,1],!Bf(e,Mo,bo,wo,Wc))?!1:(Xc.crossVectors(er,nr),e=[Xc.x,Xc.y,Xc.z],Bf(e,Mo,bo,wo,Wc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ks),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ks=[new vt,new vt,new vt,new vt,new vt,new vt,new vt,new vt],$i=new vt,Vc=new us,Mo=new vt,bo=new vt,wo=new vt,er=new vt,nr=new vt,Br=new vt,ma=new vt,Wc=new vt,Xc=new vt,zr=new vt;function Bf(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zr.fromArray(n,r);let o=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),c=t.dot(zr),l=e.dot(zr),u=i.dot(zr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var pn=new vt,qc=new ne,Fg=0,Qe=class extends fs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bd,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=t!==void 0?Mu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qc.fromBufferAttribute(this,e),qc.applyMatrix3(t),this.setXY(e,qc.x,qc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sg(t,this.array)}};var Ca=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ra=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Fe=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ng=new us,ga=new vt,zf=new vt,Zi=class{constructor(t=new vt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ng.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);let e=ga.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ga,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(zf)),this.expandByPoint(ga.copy(t.center).sub(zf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ug=0,Ri=new Oe,Hf=new hn,So=new vt,bi=new us,xa=new us,Tn=new vt,rn=class n extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=hc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vg(t)?Ra:Ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,i){return Ri.makeTranslation(t,e,i),this.applyMatrix4(Ri),this}scale(t,e,i){return Ri.makeScale(t,e,i),this.applyMatrix4(Ri),this}lookAt(t){return Hf.lookAt(t),Hf.updateMatrix(),this.applyMatrix4(Hf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new vt(-1/0,-1/0,-1/0),new vt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new vt,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(bi.min,xa.min),bi.expandByPoint(Tn),Tn.addVectors(bi.max,xa.max),bi.expandByPoint(Tn)):(bi.expandByPoint(xa.min),bi.expandByPoint(xa.max))}bi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Tn.fromBufferAttribute(o,l),c&&(So.fromBufferAttribute(t,l),Tn.add(So)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new vt,c[A]=new vt;let u=new vt,d=new vt,f=new vt,h=new ne,g=new ne,x=new ne,p=new vt,m=new vt;function v(A,T,C){l[A]=l[T]=l[C]=1,u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,T),f.fromBufferAttribute(i,C),h.fromBufferAttribute(r,A),g.fromBufferAttribute(r,T),x.fromBufferAttribute(r,C),d.sub(u),f.sub(u),g.sub(h),x.sub(h);let P=1/(g.x*x.y-x.x*g.y);isFinite(P)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(P),m.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(P),o[A].add(p),o[T].add(p),o[C].add(p),c[A].add(m),c[T].add(m),c[C].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,T=w.length;A<T;++A){let C=w[A],P=C.start,F=C.count;for(let R=P,z=P+F;R<z;R+=3)v(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new vt,M=new vt,b=new vt,_=new vt;function S(A){b.fromBufferAttribute(s,A),_.copy(b);let T=o[A];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),M.crossVectors(_,T);let P=M.dot(c[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,T=i.count;A<T;++A)l[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let s=new vt,r=new vt,a=new vt,o=new vt,c=new vt,l=new vt,u=new vt,d=new vt;if(t)for(let f=0,h=t.count;f<h;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),h=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?h=c[x]*o.data.stride+o.offset:h=c[x]*u;for(let m=0;m<u;m++)f[g++]=l[h++]}return new Qe(f,u,d)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=t(f,i);c.push(h)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gf=new vt,Og=new vt,Bg=new me,ji=class{constructor(t=new vt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Gf.subVectors(i,e).cross(Og.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Gf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bg.getNormalMatrix(t),s=this.coplanarPoint(Gf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zg=0,Ji=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=hc(),this.name="",this.type="Material",this.blending=ur,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ls=new vt,Vf=new vt,$c=new vt,jc=new vt,Uo=class{constructor(t=new vt,e=new vt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ls.copy(this.origin).addScaledVector(this.direction,e),Ls.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Vf.copy(t).add(e).multiplyScalar(.5),$c.copy(e).sub(t).normalize(),jc.copy(this.origin).sub(Vf);let r=t.distanceTo(e)*.5,a=-this.direction.dot($c),o=jc.dot(this.direction),c=-jc.dot($c),l=jc.lengthSq(),u=Math.abs(1-a*a),d,f,h,g;if(u>0)if(d=a*c-o,f=a*o-c,g=r*u,d>=0)if(f>=-g)if(f<=g){let x=1/u;d*=x,f*=x,h=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vf).addScaledVector($c,f),h}intersectSphere(t,e){if(t.radius<0)return null;Ls.subVectors(t.center,this.origin);let i=Ls.dot(this.direction),s=Ls.dot(Ls)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ls)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,h=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,w=i.z-a.z,y=Math.abs(c),M=Math.abs(l),b=Math.abs(u),_,S,A,T,C,P,F,R,z,H,X,ht;if(y>=M&&y>=b?(A=c,P=d,z=g,ht=m,c>=0?(_=l,S=u,T=f,C=h,F=x,R=p,H=v,X=w):(_=u,S=l,T=h,C=f,F=p,R=x,H=w,X=v)):M>=b?(A=l,P=f,z=x,ht=v,l>=0?(_=u,S=c,T=h,C=d,F=p,R=g,H=w,X=m):(_=c,S=u,T=d,C=h,F=g,R=p,H=m,X=w)):(A=u,P=h,z=p,ht=w,u>=0?(_=c,S=l,T=d,C=f,F=g,R=x,H=m,X=v):(_=l,S=c,T=f,C=d,F=x,R=g,H=v,X=m)),A===0)return null;let q=_/A,at=S/A,J=1/A,ot=T-q*P,pt=C-at*P,ct=F-q*z,Et=R-at*z,ut=H-q*ht,xt=X-at*ht,W=ut*Et-xt*ct,$=ot*xt-pt*ut,Q=ct*pt-Et*ot;if(s){if(W<0||$<0||Q<0)return null}else if((W<0||$<0||Q<0)&&(W>0||$>0||Q>0))return null;let lt=W+$+Q;if(lt===0)return null;let dt=J*(W*P+$*z+Q*ht);return(lt>0?dt<0:dt>0)?null:this.at(dt/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vr=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},W0=new Oe,Hr=new Uo,Yc=new Zi,X0=new vt,Zc=new vt,Jc=new vt,Kc=new vt,Wf=new vt,Qc=new vt,q0=new vt,tl=new vt,yn=class extends hn{constructor(t=new rn,e=new Vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Qc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Wf.fromBufferAttribute(d,t),a?Qc.addScaledVector(Wf,u):Qc.addScaledVector(Wf.sub(e),u))}e.add(Qc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(r),Hr.copy(t.ray).recast(t.near),!(Yc.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Yc,X0)===null||Hr.origin.distanceToSquared(X0)>(t.far-t.near)**2))&&(W0.copy(r).invert(),Hr.copy(t.ray).applyMatrix4(W0),!(i.boundingBox!==null&&Hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,h.start),w=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let y=v,M=w;y<M;y+=3){let b=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);s=el(this,m,t,i,l,u,d,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let p=g,m=x;p<m;p+=3){let v=o.getX(p),w=o.getX(p+1),y=o.getX(p+2);s=el(this,a,t,i,l,u,d,v,w,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,h.start),w=Math.min(c.count,Math.min(p.start+p.count,h.start+h.count));for(let y=v,M=w;y<M;y+=3){let b=y,_=y+1,S=y+2;s=el(this,m,t,i,l,u,d,b,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let p=g,m=x;p<m;p+=3){let v=p,w=p+1,y=p+2;s=el(this,a,t,i,l,u,d,v,w,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Hg(n,t,e,i,s,r,a,o){let c;if(t.side===ai?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===fr,o),c===null)return null;tl.copy(o),tl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(tl);return l<e.near||l>e.far?null:{distance:l,point:tl.clone(),object:n}}function el(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Zc),n.getVertexPosition(c,Jc),n.getVertexPosition(l,Kc);let u=Hg(n,t,e,i,Zc,Jc,Kc,q0);if(u){let d=new vt;sr.getBarycoord(q0,Zc,Jc,Kc,d),s&&(u.uv=sr.getInterpolatedAttribute(s,o,c,l,d,new ne)),r&&(u.uv1=sr.getInterpolatedAttribute(r,o,c,l,d,new ne)),a&&(u.normal=sr.getInterpolatedAttribute(a,o,c,l,d,new vt),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new vt,materialIndex:0};sr.getNormal(Zc,Jc,Kc,f.normal),u.face=f,u.barycoord=d}return u}var ds=class extends si{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ve,u=Ve,d,f){super(null,a,o,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ia=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Eo=new Oe,$0=new Oe,nl=[],j0=new us,Gg=new Oe,_a=new yn,ya=new Zi,Wr=class extends yn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ia(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Gg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new us),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Eo),j0.copy(t.boundingBox).applyMatrix4(Eo),this.boundingBox.union(j0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Eo),ya.copy(t.boundingSphere).applyMatrix4(Eo),this.boundingSphere.union(ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(i),t.ray.intersectsSphere(ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Eo),$0.multiplyMatrices(i,Eo),_a.matrixWorld=$0,_a.raycast(t,nl);for(let a=0,o=nl.length;a<o;a++){let c=nl[a];c.instanceId=r,c.object=this,e.push(c)}nl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,Vl,Li));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gr=new Zi,Vg=new ne(.5,.5),il=new vt,or=class{constructor(t=new ji,e=new ji,i=new ji,s=new ji,r=new ji,a=new ji){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ii,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],h=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],w=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-a,h-u,m-g,M-v).normalize(),s[1].setComponents(l+a,h+u,m+g,M+v).normalize(),s[2].setComponents(l+o,h+d,m+x,M+w).normalize(),s[3].setComponents(l-o,h-d,m-x,M-w).normalize(),i)s[4].setComponents(c,f,p,y).normalize(),s[5].setComponents(l-c,h-f,m-p,M-y).normalize();else if(s[4].setComponents(l-c,h-f,m-p,M-y).normalize(),e===Ii)s[5].setComponents(l+c,h+f,m+p,M+y).normalize();else if(e===Po)s[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(t){Gr.center.set(0,0,0);let e=Vg.distanceTo(t.center);return Gr.radius=.7071067811865476+e,Gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Y0=new Oe,wl=class n{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Y0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new or),i[s].setFromProjectionMatrix(Y0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new or),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Oo=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Z0=new Oe,Zf=new Uo,sl=new Zi,rl=new vt,Pa=class extends hn{constructor(t=new rn,e=new Oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,t.ray.intersectsSphere(sl)===!1)return;Z0.copy(s).invert(),Zf.copy(t.ray).applyMatrix4(Z0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),h=Math.min(l.count,a.start+a.count);for(let g=f,x=h;g<x;g++){let p=l.getX(g);rl.fromBufferAttribute(d,p),J0(rl,p,c,s,t,e,this)}}else{let f=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let g=f,x=h;g<x;g++)rl.fromBufferAttribute(d,g),J0(rl,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function J0(n,t,e,i,s,r,a){let o=Zf.distanceSqToPoint(n);if(o<e){let c=new vt;Zf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ka=class extends si{constructor(t=[],e=jr,i,s,r,a,o,c,l,u){super(t,e,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},La=class extends si{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends si{constructor(t,e,i=Qi,s,r,a,o=Ve,c=Ve,l,u=Ns,d=1){if(u!==Ns&&u!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Da=class extends ri{constructor(t,e=Qi,i=jr,s,r,a=Ve,o=Ve,c,l=Ns){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fa=class extends si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ar=class n extends rn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(d,2));function g(x,p,m,v,w,y,M,b,_,S,A){let T=y/_,C=M/S,P=y/2,F=M/2,R=b/2,z=_+1,H=S+1,X=0,ht=0,q=new vt;for(let at=0;at<H;at++){let J=at*C-F;for(let ot=0;ot<z;ot++){let pt=ot*T-P;q[x]=pt*v,q[p]=J*w,q[m]=R,l.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[m]=b>0?1:-1,u.push(q.x,q.y,q.z),d.push(ot/_),d.push(1-at/S),X+=1}}for(let at=0;at<S;at++)for(let J=0;J<_;J++){let ot=f+J+z*at,pt=f+J+z*(at+1),ct=f+(J+1)+z*(at+1),Et=f+(J+1)+z*at;c.push(ot,pt,Et),c.push(pt,ct,Et),ht+=6}o.addGroup(h,ht,A),h+=ht,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sl=class n extends rn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],h=[],g=0,x=[],p=i/2,m=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Fe(d,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(h,2));function v(){let y=new vt,M=new vt,b=0,_=(e-t)/i;for(let S=0;S<=r;S++){let A=[],T=S/r,C=T*(e-t)+t;for(let P=0;P<=s;P++){let F=P/s,R=F*c+o,z=Math.sin(R),H=Math.cos(R);M.x=C*z,M.y=-T*i+p,M.z=C*H,d.push(M.x,M.y,M.z),y.set(z,_,H).normalize(),f.push(y.x,y.y,y.z),h.push(F,1-T),A.push(g++)}x.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let T=x[A][S],C=x[A+1][S],P=x[A+1][S+1],F=x[A][S+1];(t>0||A!==0)&&(u.push(T,C,F),b+=3),(e>0||A!==r-1)&&(u.push(C,P,F),b+=3)}l.addGroup(m,b,0),m+=b}function w(y){let M=g,b=new ne,_=new vt,S=0,A=y===!0?t:e,T=y===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,p*T,0),f.push(0,T,0),h.push(.5,.5),g++;let C=g;for(let P=0;P<=s;P++){let R=P/s*c+o,z=Math.cos(R),H=Math.sin(R);_.x=A*H,_.y=p*T,_.z=A*z,d.push(_.x,_.y,_.z),f.push(0,T,0),b.x=z*.5+.5,b.y=H*.5*T+.5,h.push(b.x,b.y),g++}for(let P=0;P<s;P++){let F=M+P,R=C+P;y===!0?u.push(R,R+1,F):u.push(R+1,R,F),S+=3}l.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Na=class n extends Sl{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ua=class n extends rn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=t/o,f=e/c,h=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let v=m*f-a;for(let w=0;w<l;w++){let y=w*d-r;g.push(y,-v,0),x.push(0,0,1),p.push(w/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let w=v+l*m,y=v+l*(m+1),M=v+1+l*(m+1),b=v+1+l*m;h.push(w,y,b),h.push(y,M,b)}this.setIndex(h),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Bo=class n extends rn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new vt,f=new vt,h=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let v=[],w=m/i,y=a+w*o,M=t*Math.cos(y),b=Math.sqrt(t*t-M*M),_=0;m===0&&a===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let A=S/e,T=s+A*r;d.x=-b*Math.cos(T),d.y=M,d.z=b*Math.sin(T),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(A+_,1-w),v.push(l++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let w=u[m][v+1],y=u[m][v],M=u[m+1][v],b=u[m+1][v+1];(m!==0||a>0)&&h.push(w,y,b),(m!==i-1||c<Math.PI)&&h.push(y,M,b)}this.setIndex(h),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oa=class extends Ji{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ee(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Zr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(K0(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(K0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function $n(n){let t={};for(let e=0;e<n.length;e++){let i=Zr(n[e]);for(let s in i)t[s]=i[s]}return t}function K0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var $o={clone:Zr,merge:$n},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=Wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new We().fromArray(s.value);break;case"m3":this.uniforms[i].value=new me().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zo=class extends oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Us=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ba=class extends Ji{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Ho=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ao(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ol(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends cr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$f,endingEnd:$f}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jf:r=t,o=2*e-i;break;case Yf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case jf:a=t,c=2*i-e;break;case Yf:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-h)*p+(1.5+h)*x+.5*g,y=h*p-h*x;for(let M=0;M!==o;++M)r[M]=m*a[u+M]+v*a[l+M]+w*a[c+M]+y*a[d+M];return r}},Tl=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(i-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},Cl=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rl=class extends cr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[c+p]*g;return r}let f=o*2,h=t-1;for(let g=0;g!==o;++g){let x=a[l+g],p=a[c+g],m=h*f+g*2,v=d[m],w=d[m+1],y=t*f+g*2,M=u[y],b=u[y+1],_=jg(i,e,v,M,s);r[g]=qd(_,x,w,b,p)}return r}};function qd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $g(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function jg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=qd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=$g(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ao(e,this.TimeBufferType),this.values=Ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ao(t.times,Array),values:Ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ol(t.settings)&&(i.settings={inTangents:Ao(t.settings.inTangents,Array),outTangents:Ao(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case qf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return de("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return qf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ol(this.settings)&&(Q0(this.settings.inTangents,t),Q0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ol(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){pe("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){pe("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Mg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){pe("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,f=d-i,h=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[f+g]||x!==e[h+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let h=0;h!==i;++h)e[f+h]=e[d+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Q0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function td(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=yl;var lr=class extends wi{constructor(t,e,i){super(t,e,i)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Ma;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};Il.prototype.ValueTypeName="color";var Pl=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};Pl.prototype.ValueTypeName="number";var kl=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)Pi.slerpFlat(r,0,a,l-o,a,l,c);return r}},za=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends wi{constructor(t,e,i){super(t,e,i)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Ma;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],g=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$d=new Dl,Fl=class{constructor(t){this.manager=t!==void 0?t:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ha=class extends Go{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xf=new Oe,ed=new vt,nd=new vt,Ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Xf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Po||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Xf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},al=new vt,cl=new Pi,ls=new vt,Va=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(al,cl,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,cl,ls.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(al,cl,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,cl,ls.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ir=new vt,id=new ne,sd=new ne,ui=class extends Va{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(Sf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ir.x,ir.y).multiplyScalar(-t/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-t/ir.z)}getViewSize(t,e){return this.getViewBounds(t,id,sd),e.subVectors(sd,id)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jf=class extends Ga{constructor(){super(new ui(90,1,.5,500)),this.isPointLightShadow=!0}},Wa=class extends Go{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Os=class extends Va{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kf=class extends Ga{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends Go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Kf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var To=-90,Co=1,Vo=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ui(To,Co,t,e);s.layers=this.layers,this.add(s);let r=new ui(To,Co,t,e);r.layers=this.layers,this.add(r);let a=new ui(To,Co,t,e);a.layers=this.layers,this.add(a);let o=new ui(To,Co,t,e);o.layers=this.layers,this.add(o);let c=new ui(To,Co,t,e);c.layers=this.layers,this.add(c);let l=new ui(To,Co,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Nl=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},qa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Yg.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Yg(){this._document.hidden===!1&&this.reset()}var wu="\\[\\]\\.:\\/",Zg=new RegExp("["+wu+"]","g"),Su="[^"+wu+"]",Jg="[^"+wu.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",Su),Qg=/(WCOD+)?/.source.replace("WCOD",Jg),t1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),e1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),n1=new RegExp("^"+Kg+Qg+t1+e1+"$"),i1=["material","materials","bones","map"],Qf=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(t){let e=n1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);i1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Qf;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mM=new Float32Array(1);var rd=new Oe,$a=class{constructor(t,e,i=0,s=1/0){this.ray=new Uo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(t,e=!0,i=[]){return tu(t,this,i,e),i.sort(od),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,i,e);return i.sort(od),i}};function od(n,t){return n.distance-t.distance}function tu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)tu(r[a],t,e,!0)}}var eu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Eu(n,t,e,i){let s=s1(i);switch(e){case du:return n*t;case Vl:return n*t/s.components*s.byteLength;case Wl:return n*t/s.components*s.byteLength;case dr:return n*t*2/s.components*s.byteLength;case Xl:return n*t*2/s.components*s.byteLength;case pu:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case ql:return n*t*4/s.components*s.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sc:case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:case Zl:return Math.max(n,16)*Math.max(t,8)/4;case $l:case Yl:return Math.max(n,8)*Math.max(t,8)/2;case Jl:case Kl:case th:case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ql:case oc:case nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xh:case _h:case yh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vh:case Mh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ac:case bh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s1(n){switch(n){case qn:case lu:return{byteLength:1,components:1};case qo:case hu:case Rn:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case Qi:case zl:case Li:return{byteLength:4,components:1};case fu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function o1(n){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],x=d[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let x=d[h];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var a1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c1=`#ifdef USE_ALPHAHASH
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
#endif`,l1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d1=`#ifdef USE_AOMAP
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
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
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
#endif`,g1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v1=`#ifdef USE_IRIDESCENCE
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
#endif`,M1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I1=`#define PI 3.141592653589793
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
} // validated`,P1=`vec3 transformedNormal = objectNormal;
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
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N1="gl_FragColor = linearToOutputTexel( gl_FragColor );",U1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$1=`#ifdef USE_GRADIENTMAP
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
}`,j1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K1=`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,sx=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,rx=`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xx=`float getShadowMask() {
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
}`,qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,y_=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,b_=`#define LAMBERT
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
}`,w_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,A_=`#define NORMAL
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
}`,T_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,I_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,k_=`#define TOON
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
}`,L_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,F_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,U_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:a1,alphahash_pars_fragment:c1,alphamap_fragment:l1,alphamap_pars_fragment:h1,alphatest_fragment:f1,alphatest_pars_fragment:u1,aomap_fragment:d1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:g1,begin_vertex:x1,beginnormal_vertex:_1,bsdfs:y1,iridescence_fragment:v1,bumpmap_pars_fragment:M1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:w1,clipping_planes_pars_vertex:S1,clipping_planes_vertex:E1,color_fragment:A1,color_pars_fragment:T1,color_pars_vertex:C1,color_vertex:R1,common:I1,defaultnormal_vertex:P1,displacementmap_pars_vertex:k1,displacementmap_vertex:L1,emissivemap_fragment:D1,emissivemap_pars_fragment:F1,colorspace_fragment:N1,colorspace_pars_fragment:U1,envmap_fragment:O1,envmap_common_pars_fragment:B1,envmap_pars_fragment:z1,envmap_pars_vertex:H1,envmap_physical_pars_fragment:K1,envmap_vertex:G1,fog_vertex:V1,fog_pars_vertex:W1,fog_fragment:X1,fog_pars_fragment:q1,gradientmap_pars_fragment:$1,lightmap_pars_fragment:j1,lights_lambert_fragment:Y1,lights_lambert_pars_fragment:Z1,lights_pars_begin:J1,lights_toon_fragment:Q1,lights_toon_pars_fragment:tx,lights_phong_fragment:ex,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ox,lights_fragment_end:ax,lightprobes_pars_fragment:cx,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:ux,map_fragment:dx,map_pars_fragment:px,map_particle_fragment:mx,map_particle_pars_fragment:gx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:_x,morphinstance_vertex:yx,morphcolor_vertex:vx,morphnormal_vertex:Mx,morphtarget_pars_vertex:bx,morphtarget_vertex:wx,normal_fragment_begin:Sx,normal_fragment_maps:Ex,normal_pars_fragment:Ax,normal_pars_vertex:Tx,normal_vertex:Cx,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Ix,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:kx,iridescence_pars_fragment:Lx,opaque_fragment:Dx,packing:Fx,premultiplied_alpha_fragment:Nx,project_vertex:Ux,dithering_fragment:Ox,dithering_pars_fragment:Bx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Wx,shadowmask_pars_fragment:Xx,skinbase_vertex:qx,skinning_pars_vertex:$x,skinning_vertex:jx,skinnormal_vertex:Yx,specularmap_fragment:Zx,specularmap_pars_fragment:Jx,tonemapping_fragment:Kx,tonemapping_pars_fragment:Qx,transmission_fragment:t_,transmission_pars_fragment:e_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:r_,background_vert:o_,background_frag:a_,backgroundCube_vert:c_,backgroundCube_frag:l_,cube_vert:h_,cube_frag:f_,depth_vert:u_,depth_frag:d_,distance_vert:p_,distance_frag:m_,equirect_vert:g_,equirect_frag:x_,linedashed_vert:__,linedashed_frag:y_,meshbasic_vert:v_,meshbasic_frag:M_,meshlambert_vert:b_,meshlambert_frag:w_,meshmatcap_vert:S_,meshmatcap_frag:E_,meshnormal_vert:A_,meshnormal_frag:T_,meshphong_vert:C_,meshphong_frag:R_,meshphysical_vert:I_,meshphysical_frag:P_,meshtoon_vert:k_,meshtoon_frag:L_,points_vert:D_,points_frag:F_,shadow_vert:N_,shadow_frag:U_,sprite_vert:O_,sprite_frag:B_},Kt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},ms={basic:{uniforms:$n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:$n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:$n([Kt.common,Kt.specularmap,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,Kt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:$n([Kt.common,Kt.envmap,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.roughnessmap,Kt.metalnessmap,Kt.fog,Kt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:$n([Kt.common,Kt.aomap,Kt.lightmap,Kt.emissivemap,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.gradientmap,Kt.fog,Kt.lights,{emissive:{value:new ee(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:$n([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,Kt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:$n([Kt.points,Kt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:$n([Kt.common,Kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:$n([Kt.common,Kt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:$n([Kt.common,Kt.bumpmap,Kt.normalmap,Kt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:$n([Kt.sprite,Kt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:$n([Kt.common,Kt.displacementmap,{referencePosition:{value:new vt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:$n([Kt.lights,Kt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};ms.physical={uniforms:$n([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var wh={r:0,b:0,g:0},z_=new Oe,gp=new me;gp.set(-1,0,0,0,1,0,0,0,1);function H_(n,t,e,i,s,r){let a=new ee(0),o=s===!0?0:1,c,l,u=null,d=0,f=null;function h(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let y=v.backgroundBlurriness>0;w=t.get(w,y)}return w}function g(v){let w=!1,y=h(v);y===null?p(a,o):y&&y.isColor&&(p(y,1),w=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,w){let y=h(w);y&&y.isCubeTexture?(l===void 0&&(l=new yn(new ar(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Zr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gp),l.material.toneMapped=Ee.getTransfer(y.colorSpace)!==Ue,(u!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new yn(new Ua(2,2),new oi({name:"BackgroundMaterial",uniforms:Zr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(y.colorSpace)!==Ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,w){v.getRGB(wh,bu(n)),e.buffers.color.setClear(wh.r,wh.g,wh.b,w,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:x,dispose:m}}function G_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(C,P,F,R,z){let H=!1,X=d(C,R,F,P);r!==X&&(r=X,l(r.object)),H=h(C,R,F,z),H&&g(C,R,F,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(C,P,F,R),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function l(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function d(C,P,F,R){let z=R.wireframe===!0,H=i[P.id];H===void 0&&(H={},i[P.id]=H);let X=C.isInstancedMesh===!0?C.id:0,ht=H[X];ht===void 0&&(ht={},H[X]=ht);let q=ht[F.id];q===void 0&&(q={},ht[F.id]=q);let at=q[z];return at===void 0&&(at=f(c()),q[z]=at),at}function f(C){let P=[],F=[],R=[];for(let z=0;z<e;z++)P[z]=0,F[z]=0,R[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:R,object:C,attributes:{},index:null}}function h(C,P,F,R){let z=r.attributes,H=P.attributes,X=0,ht=F.getAttributes();for(let q in ht)if(ht[q].location>=0){let J=z[q],ot=H[q];if(ot===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor)),J===void 0||J.attribute!==ot||ot&&J.data!==ot.data)return!0;X++}return r.attributesNum!==X||r.index!==R}function g(C,P,F,R){let z={},H=P.attributes,X=0,ht=F.getAttributes();for(let q in ht)if(ht[q].location>=0){let J=H[q];J===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let ot={};ot.attribute=J,J&&J.data&&(ot.data=J.data),z[q]=ot,X++}r.attributes=z,r.attributesNum=X,r.index=R}function x(){let C=r.newAttributes;for(let P=0,F=C.length;P<F;P++)C[P]=0}function p(C){m(C,0)}function m(C,P){let F=r.newAttributes,R=r.enabledAttributes,z=r.attributeDivisors;F[C]=1,R[C]===0&&(n.enableVertexAttribArray(C),R[C]=1),z[C]!==P&&(n.vertexAttribDivisor(C,P),z[C]=P)}function v(){let C=r.newAttributes,P=r.enabledAttributes;for(let F=0,R=P.length;F<R;F++)P[F]!==C[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function w(C,P,F,R,z,H,X){X===!0?n.vertexAttribIPointer(C,P,F,z,H):n.vertexAttribPointer(C,P,F,R,z,H)}function y(C,P,F,R){x();let z=R.attributes,H=F.getAttributes(),X=P.defaultAttributeValues;for(let ht in H){let q=H[ht];if(q.location>=0){let at=z[ht];if(at===void 0&&(ht==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),ht==="instanceColor"&&C.instanceColor&&(at=C.instanceColor)),at!==void 0){let J=at.normalized,ot=at.itemSize,pt=t.get(at);if(pt===void 0)continue;let ct=pt.buffer,Et=pt.type,ut=pt.bytesPerElement,xt=Et===n.INT||Et===n.UNSIGNED_INT||at.gpuType===zl;if(at.isInterleavedBufferAttribute){let W=at.data,$=W.isInterleavedBuffer===!0?W.stride:W.itemSize,Q=at.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let lt=0;lt<q.locationSize;lt++)m(q.location+lt,W.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let lt=0;lt<q.locationSize;lt++)p(q.location+lt);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let lt=0;lt<q.locationSize;lt++)w(q.location+lt,ot/q.locationSize,Et,J,$*ut,(Q+ot/q.locationSize*lt)*ut,xt)}else{if(at.isInstancedBufferAttribute){for(let W=0;W<q.locationSize;W++)m(q.location+W,at.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let W=0;W<q.locationSize;W++)p(q.location+W);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let W=0;W<q.locationSize;W++)w(q.location+W,ot/q.locationSize,Et,J,ot*ut,ot/q.locationSize*W*ut,xt)}}else if(X!==void 0){let J=X[ht];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(q.location,J);break;case 3:n.vertexAttrib3fv(q.location,J);break;case 4:n.vertexAttrib4fv(q.location,J);break;default:n.vertexAttrib1fv(q.location,J)}}}}v()}function M(){A();for(let C in i){let P=i[C];for(let F in P){let R=P[F];for(let z in R){let H=R[z];for(let X in H)u(H[X].object),delete H[X];delete R[z]}}delete i[C]}}function b(C){if(i[C.id]===void 0)return;let P=i[C.id];for(let F in P){let R=P[F];for(let z in R){let H=R[z];for(let X in H)u(H[X].object),delete H[X];delete R[z]}}delete i[C.id]}function _(C){for(let P in i){let F=i[P];for(let R in F){let z=F[R];if(z[C.id]===void 0)continue;let H=z[C.id];for(let X in H)u(H[X].object),delete H[X];delete z[C.id]}}}function S(C){for(let P in i){let F=i[P],R=C.isInstancedMesh===!0?C.id:0,z=F[R];if(z!==void 0){for(let H in z){let X=z[H];for(let ht in X)u(X[ht].object),delete X[ht];delete z[H]}delete F[R],Object.keys(F).length===0&&delete i[P]}}}function A(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function V_(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),e.update(l,i,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let h=0;h<u;h++)f+=l[h];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Si&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==qn&&_!==Li&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(de("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:M,samples:b}}function X_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ji,o=new me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||s;return s=f,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let v=r?0:i,w=v*4,y=m.clippingState||null;c.value=y,y=u(g,f,w,h);for(let M=0;M!==w;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,h,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=h+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,y=h;w!==x;++w,y+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var dc=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ar(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:Bs});r.uniforms.tEquirect.value=e;let a=new yn(s,r),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=ln),new Vo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},jd=256,q_=3,$_=20,xp=256,_p=16,j_=3,Y_=new vt,Z_=new ee,Eh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vo(1,10,null),this._boxMesh=new yn(new ar(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Y_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,h=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Z_));let p=new Vo(i,s,u);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=h,c.autoClearStencil=g,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jd,Wd(t))}_fromTexture(t,e){t.mapping===jr||t.mapping===Xo?this._setSize(t.image.length===0?jd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Yd(t,!1,!1),i=Math.log2(t)-q_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===jr||t.mapping===Xo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J_(),this._integrationMaterial=K_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_p);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-j_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(xp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Q_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Yd(n,t,e){return new dc(n,{minFilter:Ki,generateMipmaps:t,type:Rn,colorSpace:ba,depthBuffer:e})}function pc(n,t,e){return new oi({name:n,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:ai,blending:Bs,depthTest:!1,depthWrite:!1})}function J_(){return pc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xp}u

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
	`)}function K_(){return pc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_p}},`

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
	`)}function Q_(){return pc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$_}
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
	`)}function Zd(){return pc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jd(){return pc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function t2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,h=!1){return f==null?null:h?a(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===Ul||h===Ol)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new dc(g.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,g=h===Ul||h===Ol,x=h===jr||h===Xo;if(g||x){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Eh(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return g&&v&&v.height>0||x&&v&&c(v)?(i===null&&(i=new Eh(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,h){return h===Ul?f.mapping=jr:h===Ol&&(f.mapping=Xo),f}function c(f){let h=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&h++;return h===g}function l(f){let h=f.target;h.removeEventListener("dispose",l);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function e2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&va("WebGLRenderer: "+i+" extension not supported."),s}}}function n2(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(g){let x=g.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function d(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.array.length:p.array.length/3-1,w=p.count>=65535?Ra:Ca,y=new w(Math.ceil(v/3)*6,1),M=y.array;if(x!==null){let _=x.array;m=x.version;for(let S=0,A=0;S<v;S+=3){let T=_[S+0],C=_[S+1],P=_[S+2];M[A++]=T,M[A++]=C,M[A++]=C,M[A++]=P,M[A++]=P,M[A++]=T}}else{m=p.version;for(let _=0,S=0;_<v;_+=3){let A=_+0,T=_+1,C=_+2;M[S++]=A,M[S++]=T,M[S++]=T,M[S++]=C,M[S++]=C,M[S++]=A}}y.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,y)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return r.get(g)}function h(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:h}}function i2(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function l(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,r,d*a,h),e.update(f,i,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,h);let x=0;for(let p=0;p<h;p++)x+=f[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function s2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function r2(n,t,e){let i=new WeakMap,s=new We;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let A=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;h===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*M*4*d),_=new Ea(b,y,M,d);_.type=Li,_.needsUpdate=!0;let S=w*4;for(let T=0;T<d;T++){let C=p[T],P=m[T],F=v[T],R=y*M*4*T;for(let z=0;z<C.count;z++){let H=z*S;h===!0&&(s.fromBufferAttribute(C,z),b[R+H+0]=s.x,b[R+H+1]=s.y,b[R+H+2]=s.z,b[R+H+3]=0),g===!0&&(s.fromBufferAttribute(P,z),b[R+H+4]=s.x,b[R+H+5]=s.y,b[R+H+6]=s.z,b[R+H+7]=0),x===!0&&(s.fromBufferAttribute(F,z),b[R+H+8]=s.x,b[R+H+9]=s.y,b[R+H+10]=s.z,b[R+H+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new ne(y,M)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let g=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function o2(n,t,e,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var a2={[Ya]:"LINEAR_TONE_MAPPING",[Za]:"REINHARD_TONE_MAPPING",[Ja]:"CINEON_TONE_MAPPING",[Ka]:"ACES_FILMIC_TONE_MAPPING",[$r]:"AGX_TONE_MAPPING",[tc]:"NEUTRAL_TONE_MAPPING",[Qa]:"CUSTOM_TONE_MAPPING"};function c2(n,t,e,i,s,r){let a=new sn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new rn;u.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let d=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new yn(u,d),h=new Os(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,w=[],y=!1;this.setSize=function(M,b){a.setSize(M,b),o!==null&&o.setSize(M,b),c!==null&&c.setSize(M,b);for(let _=0;_<w.length;_++){let S=w[_];S.setSize&&S.setSize(M,b)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let b=a.width,_=a.height;w.length>0&&o===null&&(o=new sn(b,_,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),c=new sn(b,_,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&w.some(A=>A.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new ri(b,_),r===!0&&(l.format=zs,l.type=Yr)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let A=0;A<w.length;A++){let T=w[A];T.setSize&&T.setSize(b,_),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(l)}},this.begin=function(M,b){if(p||M.toneMapping===ki&&w.length===0)return!1;if(v=b,b!==null){let _=b.width,S=b.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=ki,!0},this.hasRenderPass=function(){return y},this.end=function(M,b){M.toneMapping=m,p=!0;let _=a,S=o;for(let A=0;A<w.length;A++){let T=w[A];T.enabled!==!1&&(T.render(M,S,_,b),T.needsSwap!==!1&&(_=S,S=S===o?c:o))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,d.defines={},Ee.getTransfer(g)===Ue&&(d.defines.SRGB_TRANSFER="");let A=a2[x];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(v),M.render(f,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var yp=new si,vp=new ri(1,1),Mp=new Da(1),bp=new Ea,wp=new Do,Sp=new ka,Kd=[],Qd=[],tp=new Float32Array(16),ep=new Float32Array(9),np=new Float32Array(4);function Yo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Mn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Th(n,t){let e=Qd[t];e===void 0&&(e=new Int32Array(t),Qd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function l2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function h2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),Mn(e,t)}}function f2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),Mn(e,t)}}function u2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),Mn(e,t)}}function d2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;np.set(i),n.uniformMatrix2fv(this.addr,!1,np),Mn(e,i)}}function p2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),Mn(e,i)}}function m2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,i))return;tp.set(i),n.uniformMatrix4fv(this.addr,!1,tp),Mn(e,i)}}function g2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function x2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),Mn(e,t)}}function _2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),Mn(e,t)}}function y2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),Mn(e,t)}}function v2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function M2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),Mn(e,t)}}function b2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),Mn(e,t)}}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),Mn(e,t)}}function Ch(n){return n.version===0&&(n.compareFunction=_u,n.needsUpdate=!0),n}function S2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ch(vp):r=yp,e.setTexture2D(t||r,s)}function E2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wp,s)}function A2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ch(Mp):r=Sp,e.setTextureCube(t||r,s)}function T2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bp,s)}function C2(n){switch(n){case 5126:return l2;case 35664:return h2;case 35665:return f2;case 35666:return u2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return x2;case 35668:case 35672:return _2;case 35669:case 35673:return y2;case 5125:return v2;case 36294:return M2;case 36295:return b2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return T2}}function R2(n,t){n.uniform1fv(this.addr,t)}function I2(n,t){let e=Yo(t,this.size,2);n.uniform2fv(this.addr,e)}function P2(n,t){let e=Yo(t,this.size,3);n.uniform3fv(this.addr,e)}function k2(n,t){let e=Yo(t,this.size,4);n.uniform4fv(this.addr,e)}function L2(n,t){let e=Yo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function D2(n,t){let e=Yo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F2(n,t){let e=Yo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function N2(n,t){n.uniform1iv(this.addr,t)}function U2(n,t){n.uniform2iv(this.addr,t)}function O2(n,t){n.uniform3iv(this.addr,t)}function B2(n,t){n.uniform4iv(this.addr,t)}function z2(n,t){n.uniform1uiv(this.addr,t)}function H2(n,t){n.uniform2uiv(this.addr,t)}function G2(n,t){n.uniform3uiv(this.addr,t)}function V2(n,t){n.uniform4uiv(this.addr,t)}function W2(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ch(vp):a=yp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function X2(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wp,r[a])}function q2(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ch(Mp):a=Sp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $2(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bp,r[a])}function j2(n){switch(n){case 5126:return R2;case 35664:return I2;case 35665:return P2;case 35666:return k2;case 35674:return L2;case 35675:return D2;case 35676:return F2;case 5124:case 35670:return N2;case 35667:case 35671:return U2;case 35668:case 35672:return O2;case 35669:case 35673:return B2;case 5125:return z2;case 36294:return H2;case 36295:return G2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return $2}}var Cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=C2(e.type)}},Ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j2(e.type)}},Iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Au=/(\w+)(\])?(\[|\.)?/g;function ip(n,t){n.seq.push(t),n.map[t.id]=t}function Y2(n,t,e){let i=n.name,s=i.length;for(Au.lastIndex=0;;){let r=Au.exec(i),a=Au.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ip(e,l===void 0?new Cu(o,n,t):new Ru(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Iu(o),ip(e,d)),e=d}}}var jo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Y2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function sp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Z2=37297,J2=0;function K2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var rp=new me;function Q2(n){Ee._getMatrix(rp,Ee.workingColorSpace,n);let t=`mat3( ${rp.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case wa:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function op(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+K2(n.getShaderSource(t),o)}else return r}function ty(n,t){let e=Q2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ey={[Ya]:"Linear",[Za]:"Reinhard",[Ja]:"Cineon",[Ka]:"ACESFilmic",[$r]:"AgX",[tc]:"Neutral",[Qa]:"Custom"};function ny(n,t){let e=ey[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sh=new vt;function iy(){Ee.getLuminanceCoefficients(Sh);let n=Sh.x.toFixed(4),t=Sh.y.toFixed(4),e=Sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uc).join(`
`)}function ry(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function oy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function uc(n){return n!==""}function ap(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(n){return n.replace(ay,cy)}function cy(n,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Pu(e)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(ly,hy)}function hy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var fy={[Xr]:"SHADOWMAP_TYPE_PCF",[Wo]:"SHADOWMAP_TYPE_VSM"};function uy(n){return fy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dy={[Xo]:"ENVMAP_MODE_REFRACTION"};function py(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var my={[au]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function gy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":my[n.combine]||"ENVMAP_BLENDING_NONE"}function xy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=uy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=py(e),d=gy(e),f=sy(e),h=ry(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(uc).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(uc).join(`
`),p.length>0&&(p+=`
`)):(x=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uc).join(`
`),p=[hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?be.tonemapping_pars_fragment:"",e.toneMapping!==ki?ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,ty("linearToOutputTexel",e.outputColorSpace),iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uc).join(`
`)),a=Pu(a),a=ap(a,e),a=cp(a,e),o=Pu(o),o=ap(o,e),o=cp(o,e),a=lp(a),o=lp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,w=m+p+o,y=sp(s,s.VERTEX_SHADER,v),M=sp(s,s.FRAGMENT_SHADER,w);s.attachShader(g,y),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(M)||"",R=C.trim(),z=P.trim(),H=F.trim(),X=!0,ht=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,M);else{let q=op(s,y,"vertex"),at=op(s,M,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+q+`
`+at)}else R!==""?de("WebGLProgram: Program Info Log:",R):(z===""||H==="")&&(ht=!1);ht&&(T.diagnostics={runnable:X,programLog:R,vertexShader:{log:z,prefix:x},fragmentShader:{log:H,prefix:p}})}s.deleteShader(y),s.deleteShader(M),_=new jo(s,g),S=oy(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,Z2)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=M,this}var _y=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lu(t),e.set(t,i)),i}},Lu=class{constructor(t){this.id=_y++,this.code=t,this.usedTimes=0}};function yy(n){return n===dr||n===oc||n===ac}function vy(n,t,e,i,s,r){let a=new Fo,o=new ku,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,S,A,T,C,P){let F=T.fog,R=C.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||z,H),ht=f[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&de("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let at=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,J=at!==void 0?at.length:0,ot=0;R.morphAttributes.position!==void 0&&(ot=1),R.morphAttributes.normal!==void 0&&(ot=2),R.morphAttributes.color!==void 0&&(ot=3);let pt,ct,Et,ut;if(ht){let Ft=ms[ht];pt=Ft.vertexShader,ct=Ft.fragmentShader}else{pt=_.vertexShader,ct=_.fragmentShader;let Ft=o.getVertexShaderStage(_),Jt=o.getFragmentShaderStage(_);o.update(_,Ft,Jt),Et=Ft.id,ut=Jt.id}let xt=n.getRenderTarget(),W=n.state.buffers.depth.getReversed(),$=C.isInstancedMesh===!0,Q=C.isBatchedMesh===!0,lt=!!_.map,dt=!!_.matcap,Pt=!!X,Ct=Pt&&X.isPMREMTexture===!0,Gt=!!_.aoMap,Dt=!!_.lightMap,Vt=!!_.bumpMap&&_.wireframe===!1,Z=!!_.normalMap,yt=!!_.displacementMap,kt=!!_.emissiveMap,Qt=!!_.metalnessMap,rt=!!_.roughnessMap,I=_.anisotropy>0,E=_.clearcoat>0,k=_.diffuseRoughness>0,V=_.dispersion>0,It=_.retroreflectivity>0,U=_.iridescence>0,st=_.sheen>0,mt=_.transmission>0,_t=I&&!!_.anisotropyMap,N=E&&!!_.clearcoatMap,L=E&&!!_.clearcoatNormalMap,it=E&&!!_.clearcoatRoughnessMap,Tt=k&&!!_.diffuseRoughnessMap,G=U&&!!_.iridescenceMap,Y=U&&!!_.iridescenceThicknessMap,Mt=st&&!!_.sheenColorMap,tt=st&&!!_.sheenRoughnessMap,At=!!_.specularMap,zt=!!_.specularColorMap,j=!!_.specularIntensityMap,Lt=mt&&!!_.transmissionMap,Rt=mt&&!!_.thicknessMap,Xt=!!_.gradientMap,Wt=!!_.alphaMap,D=_.alphaTest>0,B=!!_.alphaHash,nt=!!_.extensions,K=ki;_.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(K=n.toneMapping);let Nt=Ct?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ot={shaderID:ht,shaderType:_.type,shaderName:_.name,vertexShader:pt,fragmentShader:ct,defines:_.defines,customVertexShaderID:Et,customFragmentShaderID:ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Q,batchingColor:Q&&C._colorsTexture!==null,instancing:$,instancingColor:$&&C.instanceColor!==null,instancingMorph:$&&C.morphTexture!==null,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:lt,matcap:dt,envMap:Pt,envMapMode:Pt&&X.mapping,envMapPMREM:Ct,envMapMaxLod:Ct?Nt.length-1:null,envMapSize:Ct?Nt[0].width:null,aoMap:Gt,lightMap:Dt,bumpMap:Vt,normalMap:Z,displacementMap:yt,emissiveMap:kt,normalMapObjectSpace:Z&&_.normalMapType===kd,normalMapTangentSpace:Z&&_.normalMapType===cc,packedNormalMap:Z&&_.normalMapType===cc&&yy(_.normalMap.format),metalnessMap:Qt,roughnessMap:rt,anisotropy:I,anisotropyMap:_t,clearcoat:E,clearcoatMap:N,clearcoatNormalMap:L,clearcoatRoughnessMap:it,diffuseRoughness:k,diffuseRoughnessMap:Tt,dispersion:V,retroreflection:It,iridescence:U,iridescenceMap:G,iridescenceThicknessMap:Y,sheen:st,sheenColorMap:Mt,sheenRoughnessMap:tt,specularMap:At,specularColorMap:zt,specularIntensityMap:j,transmission:mt,transmissionMap:Lt,thicknessMap:Rt,gradientMap:Xt,opaque:_.transparent===!1&&_.blending===ur&&_.alphaToCoverage===!1,alphaMap:Wt,alphaTest:D,alphaHash:B,combine:_.combine,mapUv:lt&&h(_.map.channel),aoMapUv:Gt&&h(_.aoMap.channel),lightMapUv:Dt&&h(_.lightMap.channel),bumpMapUv:Vt&&h(_.bumpMap.channel),normalMapUv:Z&&h(_.normalMap.channel),displacementMapUv:yt&&h(_.displacementMap.channel),emissiveMapUv:kt&&h(_.emissiveMap.channel),metalnessMapUv:Qt&&h(_.metalnessMap.channel),roughnessMapUv:rt&&h(_.roughnessMap.channel),anisotropyMapUv:_t&&h(_.anisotropyMap.channel),clearcoatMapUv:N&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:L&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:G&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&h(_.sheenRoughnessMap.channel),specularMapUv:At&&h(_.specularMap.channel),specularColorMapUv:zt&&h(_.specularColorMap.channel),specularIntensityMapUv:j&&h(_.specularIntensityMap.channel),transmissionMapUv:Lt&&h(_.transmissionMap.channel),thicknessMapUv:Rt&&h(_.thicknessMap.channel),alphaMapUv:Wt&&h(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Z||I),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!R.attributes.uv&&(lt||Wt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&Z===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:W,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ot,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:lt&&_.map.isVideoTexture===!0&&Ee.getTransfer(_.map.colorSpace)===Ue,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(_.emissiveMap.colorSpace)===Ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dn,flipSided:_.side===ai,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||Q)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)S.push(A),S.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(p(S,_),m(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=f[_.type],A;if(S){let T=ms[S];A=$o.clone(T.uniforms)}else A=_.uniforms;return A}function w(_,S){let A=u.get(S);return A!==void 0?++A.usedTimes:(A=new xy(n,S,_,s),l.push(A),u.set(S,A)),A}function y(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function M(_){o.remove(_)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:b}}function My(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function by(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function fp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function up(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,g,x,p,m){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:h,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},n[t]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=g,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=m),t++,v}function c(f,h,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let w=o(f,h,g,x,p,m);g.transmission>0?i.push(w):g.transparent===!0?s.push(w):e.push(w)}function l(f,h,g,x,p,m){let v=o(f,h,g,x,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function u(f,h){e.length>1&&e.sort(f||by),i.length>1&&i.sort(h||fp),s.length>1&&s.sort(h||fp)}function d(){for(let f=t,h=n.length;f<h;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function wy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new up,n.set(i,[a])):s>=r.length?(a=new up,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Sy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new vt,color:new ee};break;case"SpotLight":e={position:new vt,direction:new vt,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new vt,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new vt,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new vt,halfWidth:new vt,halfHeight:new vt};break}return n[t.id]=e,e}}}function Ey(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ay=0;function Ty(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Cy(n){let t=new Sy,e=Ey(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new vt);let s=new vt,r=new Oe,a=new Oe;function o(l){let u=0,d=0,f=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let h=0,g=0,x=0,p=0,m=0,v=0,w=0,y=0,M=0,b=0,_=0,S=0,A=0,T=0;l.sort(Ty);for(let P=0,F=l.length;P<F;P++){let R=l[P],z=R.color,H=R.intensity,X=R.distance,ht=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===dr?ht=R.shadow.map.texture:ht=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=z.r*H,d+=z.g*H,f+=z.b*H;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],H);T++}else if(R.isSunLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let at=R.shadow,J=e.get(R);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=ht;let ot=at.getViewportCount();for(let pt=0;pt<ot;pt++)i.sunShadowMatrix[x+pt]=at.getMatrix(pt),i.sunShadowCascade[x+pt]=at._cascadeData[pt];x+=ot,g++}i.sun[h]=q,h++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let at=R.shadow,J=e.get(R);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=ht,i.directionalShadowMatrix[p]=R.shadow.matrix,M++}i.directional[p]=q,p++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(z).multiplyScalar(H),q.distance=X,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[v]=q;let at=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,at.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[v]=at.matrix,R.castShadow){let J=e.get(R);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=ht,_++}v++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(z).multiplyScalar(H),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[w]=q,w++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let at=R.shadow,J=e.get(R);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,J.shadowCameraNear=at.camera.near,J.shadowCameraFar=at.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=ht,i.pointShadowMatrix[m]=R.shadow.matrix,b++}i.point[m]=q,m++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(H),q.groundColor.copy(R.groundColor).multiplyScalar(H),i.hemi[y]=q,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Kt.LTC_FLOAT_1,i.rectAreaLTC2=Kt.LTC_FLOAT_2):(i.rectAreaLTC1=Kt.LTC_HALF_1,i.rectAreaLTC2=Kt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let C=i.hash;(C.sunLength!==h||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==w||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==M||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==T)&&(i.sun.length=h,i.directional.length=p,i.spot.length=v,i.rectArea.length=w,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,C.sunLength=h,C.directionalLength=p,C.pointLength=m,C.spotLength=v,C.rectAreaLength=w,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=M,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=T,i.version=Ay++)}function c(l,u){let d=0,f=0,h=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let v=0,w=l.length;v<w;v++){let y=l[v];if(y.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let M=i.point[h];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function dp(n){let t=new Cy(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function c(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ry(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dp(n),t.set(s,[o])):r>=a.length?(o=new dp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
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
}`,ky=[new vt(1,0,0),new vt(-1,0,0),new vt(0,1,0),new vt(0,-1,0),new vt(0,0,1),new vt(0,0,-1)],Ly=[new vt(0,-1,0),new vt(0,-1,0),new vt(0,0,1),new vt(0,0,-1),new vt(0,-1,0),new vt(0,-1,0)],pp=new Oe,fc=new vt,Tu=new vt;function Dy(n,t,e){let i=new or,s=new ne,r=new ne,a=new We,o=new Ho,c=new El,l={},u=e.maxTextureSize,d={[fr]:ai,[ai]:fr,[Dn]:Dn},f=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Iy,fragmentShader:Py}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yn(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let m=this.type;this.render=function(b,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===ld&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let A=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Bs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=m!==this.type;F&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(z=>z.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,z=b.length;R<z;R++){let H=b[R],X=H.shadow;if(X===void 0){de("WebGLShadowMap:",H,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ht=X.getFrameExtents();s.multiply(ht),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ht.x),s.x=r.x*ht.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ht.y),s.y=r.y*ht.y,X.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Wo){if(H.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new sn(s.x,s.y,{format:dr,type:Rn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),X.map.texture.name=H.name+".shadowMap",X.map.depthTexture=new ri(s.x,s.y,Li),X.map.depthTexture.name=H.name+".shadowMapDepth",X.map.depthTexture.format=Ns,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ve,X.map.depthTexture.magFilter=Ve}else H.isPointLight?(X.map=new dc(s.x),X.map.depthTexture=new Da(s.x,Qi)):(X.map=new sn(s.x,s.y),X.map.depthTexture=new ri(s.x,s.y,Qi)),X.map.depthTexture.name=H.name+".shadowMap",X.map.depthTexture.format=Ns,this.type===Xr?(X.map.depthTexture.compareFunction=q?xu:gu,X.map.depthTexture.minFilter=ln,X.map.depthTexture.magFilter=ln):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ve,X.map.depthTexture.magFilter=Ve);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let at=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();H.isPointLight!==!0&&X.updateMatrices(H,S);let J=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let ot=0;ot<at;ot++){let pt=X.getCamera(ot);if(H.isPointLight){let ct=X.camera,Et=X.matrix,ut=H.distance||ct.far;ut!==ct.far&&(ct.far=ut,ct.updateProjectionMatrix()),fc.setFromMatrixPosition(H.matrixWorld),ct.position.copy(fc),Tu.copy(ct.position),Tu.add(ky[ot]),ct.up.copy(Ly[ot]),ct.lookAt(Tu),ct.updateMatrixWorld(),Et.makeTranslation(-fc.x,-fc.y,-fc.z),pp.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),X._frustum.setFromProjectionMatrix(pp,ct.coordinateSystem,ct.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,ot),n.clear();else{ot===0&&(n.setRenderTarget(X.map),n.clear());let ct=X.getViewport(ot);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),P.viewport(a)}i=X.getFrustum(ot),y(_,S,pt,H,J,this.type)}X.isPointLightShadow!==!0&&this.type===Wo&&v(X,S),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(A,T,C)};function v(b,_){let S=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new sn(s.x,s.y,{format:dr,type:Rn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,S,f,x,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,S,h,x,null)}function w(b,_,S,A){let T=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=T.uuid,F=_.uuid,R=l[P];R===void 0&&(R={},l[P]=R);let z=R[F];z===void 0&&(z=T.clone(),R[F]=z,_.addEventListener("dispose",M)),T=z}if(T.visible=_.visible,T.wireframe=_.wireframe,A===Wo?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:d[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=n.properties.get(T);P.light=S}return T}function y(b,_,S,A,T,C){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Wo)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let R=t.update(b),z=b.material;if(Array.isArray(z)){let H=R.groups;for(let X=0,ht=H.length;X<ht;X++){let q=H[X],at=z[q.materialIndex];if(at&&at.visible){let J=w(b,at,A,C);b.onBeforeShadow(n,b,_,S,R,J,q),n.renderBufferDirect(S,null,R,J,b,q),b.onAfterShadow(n,b,_,S,R,J,q)}}}else if(z.visible){let H=w(b,z,A,C);b.onBeforeShadow(n,b,_,S,R,H,null),n.renderBufferDirect(S,null,R,H,b,null),b.onAfterShadow(n,b,_,S,R,H,null)}}let F=b.children;for(let R=0,z=F.length;R<z;R++)y(F[R],_,S,A,T,C)}function M(b){b.target.removeEventListener("dispose",M);for(let S in l){let A=l[S],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function Fy(n,t){function e(){let j=!1,Lt=new We,Rt=null,Xt=new We(0,0,0,0);return{setMask:function(Wt){Rt!==Wt&&!j&&(n.colorMask(Wt,Wt,Wt,Wt),Rt=Wt)},setLocked:function(Wt){j=Wt},setClear:function(Wt,D,B,nt,K){K===!0&&(Wt*=nt,D*=nt,B*=nt),Lt.set(Wt,D,B,nt),Xt.equals(Lt)===!1&&(n.clearColor(Wt,D,B,nt),Xt.copy(Lt))},reset:function(){j=!1,Rt=null,Xt.set(-1,0,0,0)}}}function i(){let j=!1,Lt=!1,Rt=null,Xt=null,Wt=null;return{setReversed:function(D){if(Lt!==D){let B=t.get("EXT_clip_control");D?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),Lt=D;let nt=Wt;Wt=null,this.setClear(nt)}},getReversed:function(){return Lt},setTest:function(D){D?W(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(D){Rt!==D&&!j&&(n.depthMask(D),Rt=D)},setFunc:function(D){if(Lt&&(D=Vd[D]),Xt!==D){switch(D){case fl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case dl:n.depthFunc(n.LESS);break;case Io:n.depthFunc(n.LEQUAL);break;case pl:n.depthFunc(n.EQUAL);break;case ml:n.depthFunc(n.GEQUAL);break;case gl:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Xt=D}},setLocked:function(D){j=D},setClear:function(D){Wt!==D&&(Wt=D,Lt&&(D=1-D),n.clearDepth(D))},reset:function(){j=!1,Rt=null,Xt=null,Wt=null,Lt=!1}}}function s(){let j=!1,Lt=null,Rt=null,Xt=null,Wt=null,D=null,B=null,nt=null,K=null;return{setTest:function(Nt){j||(Nt?W(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(Nt){Lt!==Nt&&!j&&(n.stencilMask(Nt),Lt=Nt)},setFunc:function(Nt,Ot,Ft){(Rt!==Nt||Xt!==Ot||Wt!==Ft)&&(n.stencilFunc(Nt,Ot,Ft),Rt=Nt,Xt=Ot,Wt=Ft)},setOp:function(Nt,Ot,Ft){(D!==Nt||B!==Ot||nt!==Ft)&&(n.stencilOp(Nt,Ot,Ft),D=Nt,B=Ot,nt=Ft)},setLocked:function(Nt){j=Nt},setClear:function(Nt){K!==Nt&&(n.clearStencil(Nt),K=Nt)},reset:function(){j=!1,Lt=null,Rt=null,Xt=null,Wt=null,D=null,B=null,nt=null,K=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,u={},d={},f={},h=new WeakMap,g=[],x=null,p=!1,m=null,v=null,w=null,y=null,M=null,b=null,_=null,S=new ee(0,0,0),A=0,T=!1,C=null,P=null,F=null,R=null,z=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ht=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=ht>=1):q.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=ht>=2);let at=null,J={},ot=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),ct=new We().fromArray(ot),Et=new We().fromArray(pt);function ut(j,Lt,Rt,Xt){let Wt=new Uint8Array(4),D=n.createTexture();n.bindTexture(j,D),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let B=0;B<Rt;B++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Lt,0,n.RGBA,1,1,Xt,0,n.RGBA,n.UNSIGNED_BYTE,Wt):n.texImage2D(Lt+B,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Wt);return D}let xt={};xt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),W(n.DEPTH_TEST),a.setFunc(Io),Vt(!1),Z(nu),W(n.CULL_FACE),Gt(Bs);function W(j){u[j]!==!0&&(n.enable(j),u[j]=!0)}function $(j){u[j]!==!1&&(n.disable(j),u[j]=!1)}function Q(j,Lt){return f[j]!==Lt?(n.bindFramebuffer(j,Lt),f[j]=Lt,j===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Lt),j===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Lt),!0):!1}function lt(j,Lt){let Rt=g,Xt=!1;if(j){Rt=h.get(Lt),Rt===void 0&&(Rt=[],h.set(Lt,Rt));let Wt=j.textures;if(Rt.length!==Wt.length||Rt[0]!==n.COLOR_ATTACHMENT0){for(let D=0,B=Wt.length;D<B;D++)Rt[D]=n.COLOR_ATTACHMENT0+D;Rt.length=Wt.length,Xt=!0}}else Rt[0]!==n.BACK&&(Rt[0]=n.BACK,Xt=!0);Xt&&n.drawBuffers(Rt)}function dt(j){return x!==j?(n.useProgram(j),x=j,!0):!1}let Pt={[qr]:n.FUNC_ADD,[fd]:n.FUNC_SUBTRACT,[ud]:n.FUNC_REVERSE_SUBTRACT};Pt[dd]=n.MIN,Pt[pd]=n.MAX;let Ct={[md]:n.ZERO,[gd]:n.ONE,[xd]:n.SRC_COLOR,[ru]:n.SRC_ALPHA,[wd]:n.SRC_ALPHA_SATURATE,[Md]:n.DST_COLOR,[yd]:n.DST_ALPHA,[_d]:n.ONE_MINUS_SRC_COLOR,[ou]:n.ONE_MINUS_SRC_ALPHA,[bd]:n.ONE_MINUS_DST_COLOR,[vd]:n.ONE_MINUS_DST_ALPHA,[Sd]:n.CONSTANT_COLOR,[Ed]:n.ONE_MINUS_CONSTANT_COLOR,[Ad]:n.CONSTANT_ALPHA,[Td]:n.ONE_MINUS_CONSTANT_ALPHA};function Gt(j,Lt,Rt,Xt,Wt,D,B,nt,K,Nt){if(j===Bs){p===!0&&($(n.BLEND),p=!1);return}if(p===!1&&(W(n.BLEND),p=!0),j!==hd){if(j!==m||Nt!==T){if((v!==qr||M!==qr)&&(n.blendEquation(n.FUNC_ADD),v=qr,M=qr),Nt)switch(j){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ja:n.blendFunc(n.ONE,n.ONE);break;case iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pe("WebGLState: Invalid blending: ",j);break}else switch(j){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ja:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iu:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",j);break}w=null,y=null,b=null,_=null,S.set(0,0,0),A=0,m=j,T=Nt}return}Wt=Wt||Lt,D=D||Rt,B=B||Xt,(Lt!==v||Wt!==M)&&(n.blendEquationSeparate(Pt[Lt],Pt[Wt]),v=Lt,M=Wt),(Rt!==w||Xt!==y||D!==b||B!==_)&&(n.blendFuncSeparate(Ct[Rt],Ct[Xt],Ct[D],Ct[B]),w=Rt,y=Xt,b=D,_=B),(nt.equals(S)===!1||K!==A)&&(n.blendColor(nt.r,nt.g,nt.b,K),S.copy(nt),A=K),m=j,T=!1}function Dt(j,Lt){j.side===Dn?$(n.CULL_FACE):W(n.CULL_FACE);let Rt=j.side===ai;Lt&&(Rt=!Rt),Vt(Rt),j.blending===ur&&j.transparent===!1?Gt(Bs):Gt(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),r.setMask(j.colorWrite);let Xt=j.stencilWrite;o.setTest(Xt),Xt&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),kt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(j){C!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),C=j)}function Z(j){j!==ad?(W(n.CULL_FACE),j!==P&&(j===nu?n.cullFace(n.BACK):j===cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),P=j}function yt(j){j!==F&&(X&&n.lineWidth(j),F=j)}function kt(j,Lt,Rt){j?(W(n.POLYGON_OFFSET_FILL),(R!==Lt||z!==Rt)&&(R=Lt,z=Rt,a.getReversed()&&(Lt=-Lt,Rt=-Rt),n.polygonOffset(Lt,Rt))):$(n.POLYGON_OFFSET_FILL)}function Qt(j){j?W(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function rt(j){j===void 0&&(j=n.TEXTURE0+H-1),at!==j&&(n.activeTexture(j),at=j)}function I(j,Lt,Rt){Rt===void 0&&(at===null?Rt=n.TEXTURE0+H-1:Rt=at);let Xt=J[Rt];Xt===void 0&&(Xt={type:void 0,texture:void 0},J[Rt]=Xt),(Xt.type!==j||Xt.texture!==Lt)&&(at!==Rt&&(n.activeTexture(Rt),at=Rt),n.bindTexture(j,Lt||xt[j]),Xt.type=j,Xt.texture=Lt)}function E(){let j=J[at];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function k(){try{n.compressedTexImage2D(...arguments)}catch(j){pe("WebGLState:",j)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(j){pe("WebGLState:",j)}}function It(){try{n.texSubImage2D(...arguments)}catch(j){pe("WebGLState:",j)}}function U(){try{n.texSubImage3D(...arguments)}catch(j){pe("WebGLState:",j)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(j){pe("WebGLState:",j)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(j){pe("WebGLState:",j)}}function _t(){try{n.texStorage2D(...arguments)}catch(j){pe("WebGLState:",j)}}function N(){try{n.texStorage3D(...arguments)}catch(j){pe("WebGLState:",j)}}function L(){try{n.texImage2D(...arguments)}catch(j){pe("WebGLState:",j)}}function it(){try{n.texImage3D(...arguments)}catch(j){pe("WebGLState:",j)}}function Tt(j){return d[j]!==void 0?d[j]:n.getParameter(j)}function G(j,Lt){d[j]!==Lt&&(n.pixelStorei(j,Lt),d[j]=Lt)}function Y(j){ct.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),ct.copy(j))}function Mt(j){Et.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),Et.copy(j))}function tt(j,Lt){let Rt=l.get(Lt);Rt===void 0&&(Rt=new WeakMap,l.set(Lt,Rt));let Xt=Rt.get(j);Xt===void 0&&(Xt=n.getUniformBlockIndex(Lt,j.name),n.uniformBlockBinding(Lt,Xt,Xt),Rt.set(j,Xt))}function At(j,Lt,Rt){let Wt=l.get(Lt).get(j);c[Wt]!==Rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Wt,Rt),c[Wt]=Rt)}function zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},at=null,J={},f={},c={},h=new WeakMap,g=[],x=null,p=!1,m=null,v=null,w=null,y=null,M=null,b=null,_=null,S=new ee(0,0,0),A=0,T=!1,C=null,P=null,F=null,R=null,z=null,ct.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:W,disable:$,bindFramebuffer:Q,drawBuffers:lt,useProgram:dt,setBlending:Gt,setMaterial:Dt,setFlipSided:Vt,setCullFace:Z,setLineWidth:yt,setPolygonOffset:kt,setScissorTest:Qt,activeTexture:rt,bindTexture:I,unbindTexture:E,compressedTexImage2D:k,compressedTexImage3D:V,texImage2D:L,texImage3D:it,pixelStorei:G,getParameter:Tt,updateUBOMapping:tt,uniformBlockBinding:At,texStorage2D:_t,texStorage3D:N,texSubImage2D:It,texSubImage3D:U,compressedTexSubImage2D:st,compressedTexSubImage3D:mt,scissor:Y,viewport:Mt,reset:zt}}function Ny(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,u=new WeakMap,d=new Set,f,h=new WeakMap,g=new Set,x=new FinalizationRegistry(N=>g.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,L){return p?new OffscreenCanvas(N,L):Sa("canvas")}function v(N,L,it){let Tt=1,G=_t(N);if((G.width>it||G.height>it)&&(Tt=it/Math.max(G.width,G.height)),Tt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Y=Math.floor(Tt*G.width),Mt=Math.floor(Tt*G.height);f===void 0&&(f=m(Y,Mt));let tt=L?m(Y,Mt):f;return tt.width=Y,tt.height=Mt,tt.getContext("2d").drawImage(N,0,0,Y,Mt),de("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+Y+"x"+Mt+")."),tt}else return"data"in N&&de("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),N;return N}function w(N){return N.generateMipmaps}function y(N){n.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,L,it,Tt,G,Y=!1){if(N!==null){if(n[N]!==void 0)return n[N];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Mt;Tt&&(Mt=t.get("EXT_texture_norm16"),Mt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=L;if(L===n.RED&&(it===n.FLOAT&&(tt=n.R32F),it===n.HALF_FLOAT&&(tt=n.R16F),it===n.UNSIGNED_BYTE&&(tt=n.R8),it===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.R16_EXT),it===n.SHORT&&Mt&&(tt=Mt.R16_SNORM_EXT)),L===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(tt=n.R8UI),it===n.UNSIGNED_SHORT&&(tt=n.R16UI),it===n.UNSIGNED_INT&&(tt=n.R32UI),it===n.BYTE&&(tt=n.R8I),it===n.SHORT&&(tt=n.R16I),it===n.INT&&(tt=n.R32I)),L===n.RG&&(it===n.FLOAT&&(tt=n.RG32F),it===n.HALF_FLOAT&&(tt=n.RG16F),it===n.UNSIGNED_BYTE&&(tt=n.RG8),it===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RG16_EXT),it===n.SHORT&&Mt&&(tt=Mt.RG16_SNORM_EXT)),L===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(tt=n.RG8UI),it===n.UNSIGNED_SHORT&&(tt=n.RG16UI),it===n.UNSIGNED_INT&&(tt=n.RG32UI),it===n.BYTE&&(tt=n.RG8I),it===n.SHORT&&(tt=n.RG16I),it===n.INT&&(tt=n.RG32I)),L===n.RGB_INTEGER&&(it===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),it===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),it===n.UNSIGNED_INT&&(tt=n.RGB32UI),it===n.BYTE&&(tt=n.RGB8I),it===n.SHORT&&(tt=n.RGB16I),it===n.INT&&(tt=n.RGB32I)),L===n.RGBA_INTEGER&&(it===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),it===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),it===n.UNSIGNED_INT&&(tt=n.RGBA32UI),it===n.BYTE&&(tt=n.RGBA8I),it===n.SHORT&&(tt=n.RGBA16I),it===n.INT&&(tt=n.RGBA32I)),L===n.RGB&&(it===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGB16_EXT),it===n.SHORT&&Mt&&(tt=Mt.RGB16_SNORM_EXT),it===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),it===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),L===n.RGBA){let At=Y?wa:Ee.getTransfer(G);it===n.FLOAT&&(tt=n.RGBA32F),it===n.HALF_FLOAT&&(tt=n.RGBA16F),it===n.UNSIGNED_BYTE&&(tt=At===Ue?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGBA16_EXT),it===n.SHORT&&Mt&&(tt=Mt.RGBA16_SNORM_EXT),it===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(N,L){let it;return N?L===null||L===Qi||L===Yr?it=n.DEPTH24_STENCIL8:L===Li?it=n.DEPTH32F_STENCIL8:L===qo&&(it=n.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Qi||L===Yr?it=n.DEPTH_COMPONENT24:L===Li?it=n.DEPTH_COMPONENT32F:L===qo&&(it=n.DEPTH_COMPONENT16),it}function S(N,L){return w(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ve&&N.minFilter!==ln?Math.log2(Math.max(L.width,L.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?L.mipmaps.length:1}function A(N){let L=new WeakRef(N);i.get(N).__ref=L,g.add(L),x.register(N,L,L)}function T(N){let L=i.get(N).__ref;L!==void 0&&(g.delete(L),x.unregister(L))}function C(N){F(N.target)}function P(N){R(N.target)}function F(N){N.removeEventListener("dispose",C),T(N),H(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&d.delete(N)}function R(N){N.removeEventListener("dispose",P),T(N),ht(N)}function z(){for(let N of g){let L=N.deref();L!==void 0&&(L.isRenderTarget===!0?R(L):F(L))}g.clear(),d.clear()}function H(N){let L=i.get(N);if(L.__webglInit===void 0)return;let it=N.source,Tt=h.get(it);if(Tt){let G=Tt[L.__cacheKey];G.usedTimes--,G.usedTimes===0&&X(N),Object.keys(Tt).length===0&&h.delete(it)}i.remove(N)}function X(N){let L=i.get(N);n.deleteTexture(L.__webglTexture);let it=N.source,Tt=h.get(it);delete Tt[L.__cacheKey],a.memory.textures--}function ht(N){let L=i.get(N);L.__depthDisposeCallback&&L.__depthDisposeCallback();let it=N.depthTexture;if(it&&it.renderTarget===N&&F(it),N.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(L.__webglFramebuffer[G]))for(let Y=0;Y<L.__webglFramebuffer[G].length;Y++)n.deleteFramebuffer(L.__webglFramebuffer[G][Y]);else n.deleteFramebuffer(L.__webglFramebuffer[G]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[G])}else{if(Array.isArray(L.__webglFramebuffer))for(let G=0;G<L.__webglFramebuffer.length;G++)n.deleteFramebuffer(L.__webglFramebuffer[G]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let G=0;G<L.__webglColorRenderbuffer.length;G++)L.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[G]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Tt=N.textures;for(let G=0,Y=Tt.length;G<Y;G++){let Mt=i.get(Tt[G]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),a.memory.textures--),i.remove(Tt[G])}i.remove(N)}let q=0;function at(){q=0}function J(){return q}function ot(N){q=N}function pt(){let N=q;return N>=s.maxTextures&&de("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,N}function ct(N){let L=[];return L.push(N.wrapS),L.push(N.wrapT),L.push(N.wrapR||0),L.push(N.magFilter),L.push(N.minFilter),L.push(N.anisotropy),L.push(N.internalFormat),L.push(N.format),L.push(N.type),L.push(N.generateMipmaps),L.push(N.mipmapsAutoUpdate),L.push(N.premultiplyAlpha),L.push(N.flipY),L.push(N.unpackAlignment),L.push(N.colorSpace),L.join()}function Et(N,L){let it=i.get(N);if(N.isVideoTexture&&st(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&it.__version!==N.version){let Tt=N.image;if(Tt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(it,N,L);return}}else N.isExternalTexture&&(it.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+L)}function ut(N,L){let it=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){Dt(it,N,L);return}else N.isExternalTexture&&(it.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+L)}function xt(N,L){let it=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){Dt(it,N,L);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+L)}function W(N,L){let it=i.get(N);if(N.version>0&&it.__version!==N.version){Vt(it,N,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+L)}let $={[rr]:n.REPEAT,[hs]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},Q={[Ve]:n.NEAREST,[Id]:n.NEAREST_MIPMAP_NEAREST,[ec]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[Bl]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},lt={[Dd]:n.NEVER,[_u]:n.ALWAYS,[Fd]:n.LESS,[gu]:n.LEQUAL,[Nd]:n.EQUAL,[xu]:n.GEQUAL,[Ud]:n.GREATER,[Od]:n.NOTEQUAL};function dt(N,L){if(L.type===Li&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===ln||L.magFilter===Bl||L.magFilter===ec||L.magFilter===Ki||L.minFilter===ln||L.minFilter===Bl||L.minFilter===ec||L.minFilter===Ki)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,$[L.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,$[L.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,$[L.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Q[L.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Q[L.minFilter]),L.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,lt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Ve||L.minFilter!==ec&&L.minFilter!==Ki||L.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function Pt(N,L){let it=!1;N.__webglInit===void 0&&(N.__webglInit=!0,L.addEventListener("dispose",C),A(L));let Tt=L.source,G=h.get(Tt);G===void 0&&(G={},h.set(Tt,G));let Y=ct(L);if(Y!==N.__cacheKey){G[Y]===void 0&&(G[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,it=!0),G[Y].usedTimes++;let Mt=G[N.__cacheKey];Mt!==void 0&&(G[N.__cacheKey].usedTimes--,Mt.usedTimes===0&&X(L)),N.__cacheKey=Y,N.__webglTexture=G[Y].texture}return it}function Ct(N,L,it){return Math.floor(Math.floor(N/it)/L)}function Gt(N,L,it,Tt){let Y=N.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,it,Tt,L.data);else{Y.sort((j,Lt)=>j.start-Lt.start);let Mt=0;for(let j=1;j<Y.length;j++){let Lt=Y[Mt],Rt=Y[j],Xt=Lt.start+Lt.count,Wt=Ct(Rt.start,L.width,4),D=Ct(Lt.start,L.width,4);Rt.start<=Xt+1&&Wt===D&&Ct(Rt.start+Rt.count-1,L.width,4)===Wt?Lt.count=Math.max(Lt.count,Rt.start+Rt.count-Lt.start):(++Mt,Y[Mt]=Rt)}Y.length=Mt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),At=e.getParameter(n.UNPACK_SKIP_PIXELS),zt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let j=0,Lt=Y.length;j<Lt;j++){let Rt=Y[j],Xt=Math.floor(Rt.start/4),Wt=Math.ceil(Rt.count/4),D=Xt%L.width,B=Math.floor(Xt/L.width),nt=Wt,K=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,D),e.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,D,B,nt,K,it,Tt,L.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,zt)}}function Dt(N,L,it){let Tt=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Tt=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Tt=n.TEXTURE_3D);let G=Pt(N,L),Y=L.source;e.bindTexture(Tt,N.__webglTexture,n.TEXTURE0+it);let Mt=i.get(Y);if(Y.version!==Mt.__version||G===!0){if(e.activeTexture(n.TEXTURE0+it),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let K=Ee.getPrimaries(Ee.workingColorSpace),Nt=L.colorSpace===Hs?null:Ee.getPrimaries(L.colorSpace),Ot=L.colorSpace===Hs||K===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment);let At=v(L.image,!1,s.maxTextureSize);At=mt(L,At);let zt=r.convert(L.format,L.colorSpace),j=r.convert(L.type),Lt=b(L.internalFormat,zt,j,L.normalized,L.colorSpace,L.isVideoTexture);dt(Tt,L);let Rt,Xt=L.mipmaps,Wt=L.isVideoTexture!==!0,D=Mt.__version===void 0||G===!0,B=Y.dataReady,nt=S(L,At);if(L.isDepthTexture)Lt=_(L.format===zs,L.type),D&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Lt,At.width,At.height):e.texImage2D(n.TEXTURE_2D,0,Lt,At.width,At.height,0,zt,j,null));else if(L.isDataTexture)if(Xt.length>0){Wt&&D&&e.texStorage2D(n.TEXTURE_2D,nt,Lt,Xt[0].width,Xt[0].height);for(let K=0,Nt=Xt.length;K<Nt;K++)Rt=Xt[K],Wt?B&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,Rt.width,Rt.height,zt,j,Rt.data):e.texImage2D(n.TEXTURE_2D,K,Lt,Rt.width,Rt.height,0,zt,j,Rt.data);L.generateMipmaps=!1}else Wt?(D&&e.texStorage2D(n.TEXTURE_2D,nt,Lt,At.width,At.height),B&&Gt(L,At,zt,j)):e.texImage2D(n.TEXTURE_2D,0,Lt,At.width,At.height,0,zt,j,At.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Wt&&D&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Lt,Xt[0].width,Xt[0].height,At.depth);for(let K=0,Nt=Xt.length;K<Nt;K++)if(Rt=Xt[K],L.format!==Si)if(zt!==null)if(Wt){if(B)if(L.layerUpdates.size>0){let Ot=Eu(Rt.width,Rt.height,L.format,L.type);for(let Ft of L.layerUpdates){let Jt=Rt.data.subarray(Ft*Ot/Rt.data.BYTES_PER_ELEMENT,(Ft+1)*Ot/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Ft,Rt.width,Rt.height,1,zt,Jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Rt.width,Rt.height,At.depth,zt,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Lt,Rt.width,Rt.height,At.depth,0,Rt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Rt.width,Rt.height,At.depth,zt,j,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,Lt,Rt.width,Rt.height,At.depth,0,zt,j,Rt.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Wt&&D&&e.texStorage2D(n.TEXTURE_2D,nt,Lt,Xt[0].width,Xt[0].height);for(let K=0,Nt=Xt.length;K<Nt;K++)Rt=Xt[K],L.format!==Si?zt!==null?Wt?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,Rt.width,Rt.height,zt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,K,Lt,Rt.width,Rt.height,0,Rt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?B&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,Rt.width,Rt.height,zt,j,Rt.data):e.texImage2D(n.TEXTURE_2D,K,Lt,Rt.width,Rt.height,0,zt,j,Rt.data)}else if(L.isDataArrayTexture)if(Wt){if(D&&e.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Lt,At.width,At.height,At.depth),B)if(L.layerUpdates.size>0){let K=Eu(At.width,At.height,L.format,L.type);for(let Nt of L.layerUpdates){let Ot=At.data.subarray(Nt*K/At.data.BYTES_PER_ELEMENT,(Nt+1)*K/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Nt,At.width,At.height,1,zt,j,Ot)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,zt,j,At.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,At.width,At.height,At.depth,0,zt,j,At.data);else if(L.isData3DTexture)Wt?(D&&e.texStorage3D(n.TEXTURE_3D,nt,Lt,At.width,At.height,At.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,zt,j,At.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,At.width,At.height,At.depth,0,zt,j,At.data);else if(L.isFramebufferTexture){if(D)if(Wt)e.texStorage2D(n.TEXTURE_2D,nt,Lt,At.width,At.height);else{let K=At.width,Nt=At.height;for(let Ot=0;Ot<nt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Lt,K,Nt,0,zt,j,null),K>>=1,Nt>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in n){let K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),At.parentNode!==K){K.appendChild(At),d.add(L),K.onpaint=Nt=>{let Ot=Nt.changedElements;for(let Ft of d)Ot.includes(Ft.image)&&(Ft.needsUpdate=!0)},K.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,At);else{let Ot=n.RGBA,Ft=n.RGBA,Jt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ot,Ft,Jt,At)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Xt.length>0){if(Wt&&D){let K=_t(Xt[0]);e.texStorage2D(n.TEXTURE_2D,nt,Lt,K.width,K.height)}for(let K=0,Nt=Xt.length;K<Nt;K++)Rt=Xt[K],Wt?B&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,zt,j,Rt):e.texImage2D(n.TEXTURE_2D,K,Lt,zt,j,Rt);L.generateMipmaps=!1}else if(Wt){if(D){let K=_t(At);e.texStorage2D(n.TEXTURE_2D,nt,Lt,K.width,K.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,zt,j,At)}else e.texImage2D(n.TEXTURE_2D,0,Lt,zt,j,At);w(L)&&L.mipmapsAutoUpdate===!0&&y(Tt),Mt.__version=Y.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function Vt(N,L,it){if(L.image.length!==6)return;let Tt=Pt(N,L),G=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+it);let Y=i.get(G);if(G.version!==Y.__version||Tt===!0){e.activeTexture(n.TEXTURE0+it);let Mt=Ee.getPrimaries(Ee.workingColorSpace),tt=L.colorSpace===Hs?null:Ee.getPrimaries(L.colorSpace),At=L.colorSpace===Hs||Mt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let zt=L.isCompressedTexture||L.image[0].isCompressedTexture,j=L.image[0]&&L.image[0].isDataTexture,Lt=[];for(let Ft=0;Ft<6;Ft++)!zt&&!j?Lt[Ft]=v(L.image[Ft],!0,s.maxCubemapSize):Lt[Ft]=j?L.image[Ft].image:L.image[Ft],Lt[Ft]=mt(L,Lt[Ft]);let Rt=Lt[0],Xt=r.convert(L.format,L.colorSpace),Wt=r.convert(L.type),D=b(L.internalFormat,Xt,Wt,L.normalized,L.colorSpace),B=L.isVideoTexture!==!0,nt=Y.__version===void 0||Tt===!0,K=G.dataReady,Nt=S(L,Rt);dt(n.TEXTURE_CUBE_MAP,L);let Ot;if(L.isDepthTexture){if(D=_(L.format===zs,L.type),nt)if(B)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,D,Rt.width,Rt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,D,Rt.width,Rt.height,0,Xt,Wt,null)}else if(zt){B&&nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,D,Rt.width,Rt.height);for(let Ft=0;Ft<6;Ft++){Ot=Lt[Ft].mipmaps;for(let Jt=0;Jt<Ot.length;Jt++){let Se=Ot[Jt];L.format!==Si?Xt!==null?B?K&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt,0,0,Se.width,Se.height,Xt,Se.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt,D,Se.width,Se.height,0,Se.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt,0,0,Se.width,Se.height,Xt,Wt,Se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt,D,Se.width,Se.height,0,Xt,Wt,Se.data)}}}else{if(Ot=L.mipmaps,B&&nt){Ot.length>0&&Nt++;let Ft=_t(Lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,D,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(j){B?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Lt[Ft].width,Lt[Ft].height,Xt,Wt,Lt[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,D,Lt[Ft].width,Lt[Ft].height,0,Xt,Wt,Lt[Ft].data);for(let Jt=0;Jt<Ot.length;Jt++){let cn=Ot[Jt].image[Ft].image;B?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt+1,0,0,cn.width,cn.height,Xt,Wt,cn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt+1,D,cn.width,cn.height,0,Xt,Wt,cn.data)}}else{B?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Xt,Wt,Lt[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,D,Xt,Wt,Lt[Ft]);for(let Jt=0;Jt<Ot.length;Jt++){let Se=Ot[Jt];B?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt+1,0,0,Xt,Wt,Se.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Jt+1,D,Xt,Wt,Se.image[Ft])}}}w(L)&&L.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Y.__version=G.version,L.onUpdate&&L.onUpdate(L)}N.__version=L.version}function Z(N,L,it,Tt,G,Y){let Mt=r.convert(it.format,it.colorSpace),tt=r.convert(it.type),At=b(it.internalFormat,Mt,tt,it.normalized,it.colorSpace),zt=i.get(L),j=i.get(it);if(j.__renderTarget=L,!zt.__hasExternalTextures){let Lt=Math.max(1,L.width>>Y),Rt=Math.max(1,L.height>>Y);G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?e.texImage3D(G,Y,At,Lt,Rt,L.depth,0,Mt,tt,null):e.texImage2D(G,Y,At,Lt,Rt,0,Mt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),U(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,G,j.__webglTexture,0,It(L)):(G===n.TEXTURE_2D||G>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Tt,G,j.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(N,L,it){if(n.bindRenderbuffer(n.RENDERBUFFER,N),L.depthBuffer){let Tt=L.depthTexture,G=Tt&&Tt.isDepthTexture?Tt.type:null,Y=_(L.stencilBuffer,G),Mt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;U(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(L),Y,L.width,L.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(L),Y,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Y,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,N)}else{let Tt=L.textures;for(let G=0;G<Tt.length;G++){let Y=Tt[G],Mt=r.convert(Y.format,Y.colorSpace),tt=r.convert(Y.type),At=b(Y.internalFormat,Mt,tt,Y.normalized,Y.colorSpace);U(L)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(L),At,L.width,L.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(L),At,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,At,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(N,L,it){let Tt=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=i.get(L.depthTexture);G.__renderTarget=L;let Y=Tt?L.depthTexture.image[0]:L.depthTexture.image;(!G.__webglTexture||Y.width!==L.width||Y.height!==L.height)&&(Y.width=L.width,Y.height=L.height,L.depthTexture.needsUpdate=!0),Tt?W(L.depthTexture,0):Et(L.depthTexture,0);let Mt=G.__webglTexture,tt=It(L),At=Tt?n.TEXTURE_CUBE_MAP_POSITIVE_X+it:n.TEXTURE_2D,zt=L.depthTexture.format===zs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(L.depthTexture.format===Ns)U(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,zt,At,Mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,zt,At,Mt,0);else if(L.depthTexture.format===zs)U(L)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,zt,At,Mt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,zt,At,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(N){let L=i.get(N),it=N.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==N.depthTexture){let Tt=N.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Tt){let G=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Tt.removeEventListener("dispose",G)};Tt.addEventListener("dispose",G),L.__depthDisposeCallback=G}L.__boundDepthTexture=Tt}if(N.depthTexture&&!L.__autoAllocateDepthBuffer)if(it)for(let Tt=0;Tt<6;Tt++)kt(L.__webglFramebuffer[Tt],N,Tt);else N.texture.mipmaps.length>0?kt(L.__webglFramebuffer[0],N,0):kt(L.__webglFramebuffer,N,0);else if(it){L.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[Tt]),L.__webglDepthbuffer[Tt]===void 0)L.__webglDepthbuffer[Tt]=n.createRenderbuffer(),yt(L.__webglDepthbuffer[Tt],N,!1);else{let G=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=L.__webglDepthbuffer[Tt];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,Y)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),yt(L.__webglDepthbuffer,N,!1);else{let G=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,Y)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(N,L,it){let Tt=i.get(N);L!==void 0&&Z(Tt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&Qt(N)}function I(N){let L=N.texture,it=i.get(N),Tt=i.get(L);N.addEventListener("dispose",P),A(N);let G=N.textures,Y=N.isWebGLCubeRenderTarget===!0,Mt=G.length>1;if(Mt||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture()),Tt.__version=L.version,a.memory.textures++),Y){it.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(L.mipmaps.length>0){it.__webglFramebuffer[tt]=[];for(let At=0;At<L.mipmaps.length;At++)it.__webglFramebuffer[tt][At]=n.createFramebuffer()}else it.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(L.mipmaps.length>0){it.__webglFramebuffer=[];for(let tt=0;tt<L.mipmaps.length;tt++)it.__webglFramebuffer[tt]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let tt=0,At=G.length;tt<At;tt++){let zt=i.get(G[tt]);zt.__webglTexture===void 0&&(zt.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&U(N)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let tt=0;tt<G.length;tt++){let At=G[tt];it.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[tt]);let zt=r.convert(At.format,At.colorSpace),j=r.convert(At.type),Lt=b(At.internalFormat,zt,j,At.normalized,At.colorSpace,N.isXRRenderTarget===!0),Rt=It(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Lt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,it.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(it.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,Tt.__webglTexture),dt(n.TEXTURE_CUBE_MAP,L);for(let tt=0;tt<6;tt++)if(L.mipmaps.length>0)for(let At=0;At<L.mipmaps.length;At++)Z(it.__webglFramebuffer[tt][At],N,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At);else Z(it.__webglFramebuffer[tt],N,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);w(L)?y(n.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let tt=0,At=G.length;tt<At;tt++){let zt=G[tt],j=i.get(zt),Lt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Lt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Lt,j.__webglTexture),dt(Lt,zt),Z(it.__webglFramebuffer,N,zt,n.COLOR_ATTACHMENT0+tt,Lt,0),w(zt)&&y(Lt)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(tt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,Tt.__webglTexture),dt(tt,L),L.mipmaps.length>0)for(let At=0;At<L.mipmaps.length;At++)Z(it.__webglFramebuffer[At],N,L,n.COLOR_ATTACHMENT0,tt,At);else Z(it.__webglFramebuffer,N,L,n.COLOR_ATTACHMENT0,tt,0);w(L)?y(tt):L.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Qt(N)}function E(N){let L=N.textures;for(let it=0,Tt=L.length;it<Tt;it++){let G=L[it];if(w(G)&&G.mipmapsAutoUpdate===!0){let Y=M(N),Mt=i.get(G).__webglTexture;e.bindTexture(Y,Mt),y(Y),e.unbindTexture()}}}let k=[];function V(N){if(N.samples>0){if(U(N)===!1){let L=N.textures,it=N.width,Tt=N.height,G=n.COLOR_BUFFER_BIT,Y=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(N),tt=L.length>1;if(tt)for(let zt=0;zt<L.length;zt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let zt=0;zt<L.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(G|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(G|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[zt]);let j=i.get(L[zt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,it,Tt,0,0,it,Tt,G,n.NEAREST),c===!0&&(k.length=0,k.push(n.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&k.push(Y),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,k))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let zt=0;zt<L.length;zt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[zt]);let j=i.get(L[zt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,j,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let L=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function It(N){return Math.min(s.maxSamples,N.samples)}function U(N){let L=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function st(N){let L=a.render.frame;u.get(N)!==L&&(u.set(N,L),N.update())}function mt(N,L){let it=N.colorSpace,Tt=N.format,G=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||it!==ba&&it!==Hs&&(Ee.getTransfer(it)===Ue?(Tt!==Si||G!==qn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",it)),L}function _t(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=pt,this.resetTextureUnits=at,this.getTextureUnits=J,this.setTextureUnits=ot,this.setTexture2D=Et,this.setTexture2DArray=ut,this.setTexture3D=xt,this.setTextureCube=W,this.rebindTextures=rt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=U,this.dispose=z}function Uy(n,t){function e(i,s=Hs){let r,a=Ee.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===Hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lu)return n.BYTE;if(i===hu)return n.SHORT;if(i===qo)return n.UNSIGNED_SHORT;if(i===zl)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===Rn)return n.HALF_FLOAT;if(i===du)return n.ALPHA;if(i===pu)return n.RGB;if(i===Si)return n.RGBA;if(i===Ns)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===Vl)return n.RED;if(i===Wl)return n.RED_INTEGER;if(i===dr)return n.RG;if(i===Xl)return n.RG_INTEGER;if(i===ql)return n.RGBA_INTEGER;if(i===nc||i===ic||i===sc||i===rc)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===jl||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jl||i===Kl||i===Ql||i===th||i===eh||i===oc||i===nh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jl||i===Kl)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ql)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===th)return r.COMPRESSED_R11_EAC;if(i===eh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===oc)return r.COMPRESSED_RG11_EAC;if(i===nh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===hh||i===fh||i===uh||i===dh||i===ph||i===mh||i===gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ih)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ah)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ch)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ph)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xh||i===_h||i===yh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xh)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===Mh||i===ac||i===bh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new oi({vertexShader:Oy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yn(new Ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends fs{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,g=null,x=typeof XRWebGLBinding<"u",p=new Du,m={},v=e.getContextAttributes(),w=null,y=null,M=[],b=[],_=new ne,S=null,A=null,T=new ui;T.viewport=new We;let C=new ui;C.viewport=new We;let P=[T,C],F=new Nl,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Et=M[ct];return Et===void 0&&(Et=new No,M[ct]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(ct){let Et=M[ct];return Et===void 0&&(Et=new No,M[ct]=Et),Et.getGripSpace()},this.getHand=function(ct){let Et=M[ct];return Et===void 0&&(Et=new No,M[ct]=Et),Et.getHandSpace()};function H(ct){let Et=b.indexOf(ct.inputSource);if(Et===-1)return;let ut=M[Et];ut!==void 0&&(ut.update(ct.inputSource,ct.frame,l||a),ut.dispatchEvent({type:ct.type,data:ct.inputSource}))}function X(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ht);for(let ct=0;ct<M.length;ct++){let Et=b[ct];Et!==null&&(b[ct]=null,M[ct].disconnect(Et))}R=null,z=null,p.reset();for(let ct in m)delete m[ct];if(t.setRenderTarget(w),h=null,f=null,d=null,s=null,y=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),A!==null){let ct=A.camera;ct.fov=A.fov,ct.zoom=A.zoom,ct.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,i.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,i.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ht),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,xt=null,W=null;v.depth&&(W=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?zs:Ns,xt=v.stencil?Yr:Qi);let $={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer($),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new sn(f.textureWidth,f.textureHeight,{format:Si,type:qn,depthTexture:new ri(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new sn(h.framebufferWidth,h.framebufferHeight,{format:Si,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ht(ct){for(let Et=0;Et<ct.removed.length;Et++){let ut=ct.removed[Et],xt=b.indexOf(ut);xt>=0&&(b[xt]=null,M[xt].disconnect(ut))}for(let Et=0;Et<ct.added.length;Et++){let ut=ct.added[Et],xt=b.indexOf(ut);if(xt===-1){for(let $=0;$<M.length;$++)if($>=b.length){b.push(ut),xt=$;break}else if(b[$]===null){b[$]=ut,xt=$;break}if(xt===-1)break}let W=M[xt];W&&W.connect(ut)}}function q(ct,Et){Et===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Et.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Et=ct.near,ut=ct.far;p.texture!==null&&(p.depthNear>0&&(Et=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),F.near=C.near=T.near=Et,F.far=C.far=T.far=ut,(R!==F.near||z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),R=F.near,z=F.far),F.layers.mask=ct.layers.mask|6,T.layers.mask=F.layers.mask&-5,C.layers.mask=F.layers.mask&-3;let xt=ct.parent,W=F.cameras;q(F,xt);for(let $=0;$<W.length;$++)q(W[$],xt);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&ct.isPerspectiveCamera&&(A={camera:ct,fov:ct.fov,zoom:ct.zoom}),at(ct,F,xt)};function at(ct,Et,ut){ut===null?ct.matrix.copy(Et.matrixWorld):(ct.matrix.copy(ut.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Et.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Et.projectionMatrix),ct.projectionMatrixInverse.copy(Et.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=vl*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(ct){c=ct,f!==null&&(f.fixedFoveation=ct),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ct)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(ct){return m[ct]};let J=null;function ot(ct,Et){if(u=Et.getViewerPose(l||a),g=Et,u!==null){let ut=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let xt=!1;ut.length!==F.cameras.length&&(F.cameras.length=0,xt=!0);for(let lt=0;lt<ut.length;lt++){let dt=ut[lt],Pt=null;if(h!==null)Pt=h.getViewport(dt);else{let Gt=d.getViewSubImage(f,dt);Pt=Gt.viewport,lt===0&&(t.setRenderTargetTextures(y,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(y))}let Ct=P[lt];Ct===void 0&&(Ct=new ui,Ct.layers.enable(lt),Ct.viewport=new We,P[lt]=Ct),Ct.matrix.fromArray(dt.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(dt.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),lt===0&&(F.matrix.copy(Ct.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),xt===!0&&F.cameras.push(Ct)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let lt=d.getDepthInformation(ut[0]);lt&&lt.isValid&&lt.texture&&p.init(lt,s.renderState)}if(W&&W.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let lt=0;lt<ut.length;lt++){let dt=ut[lt].camera;if(dt){let Pt=m[dt];Pt||(Pt=new Fa,m[dt]=Pt);let Ct=d.getCameraImage(dt);Pt.sourceTexture=Ct}}}}for(let ut=0;ut<M.length;ut++){let xt=b[ut],W=M[ut];xt!==null&&W!==void 0&&W.update(xt,Et,l||a)}J&&J(ct,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),g=null}let pt=new mp;pt.setAnimationLoop(ot),this.setAnimationLoop=function(ct){J=ct},this.dispose=function(){}}},zy=new Oe,Ep=new me;Ep.set(-1,0,0,0,1,0,0,0,1);function Hy(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,bu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&h(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,v,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ai&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ai&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,y=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ep),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ai&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gy(n,t,e,i){let s={},r={};function a(v,w){let y=w.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,w){let y=s[v.id];y===void 0&&(g(v),y=c(v),s[v.id]=y,v.addEventListener("dispose",p));let M=w.program;i.updateUBOMapping(v,M);let b=t.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){let w=n.createBuffer(),y=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(v){let w=s[v.id],y=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,_=y.length;b<_;b++){let S=y[b];if(Array.isArray(S))for(let A=0,T=S.length;A<T;A++)u(S[A],b,A,M);else u(S,b,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,w,y,M){if(f(v,w,y,M)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let A=0;A<_.length;A++){let T=_[A],C=x(T,!0);d(T,v.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function d(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function f(v,w,y,M){let b=v.value,_=w+"_"+y;if(Array.isArray(b)){M[_]===void 0&&(M[_]=[]);let S=M[_],A=!1;for(let T=0;T<b.length;T++)h(b[T],S,T)===!0&&(A=!0);return A}return h(b,M,_)}function h(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let M=w[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let w=v.uniforms,y=0,M=16;for(let _=0,S=w.length;_<S;_++){let A=Array.isArray(w[_])?w[_]:[w[_]];for(let T=0,C=A.length;T<C;T++){let P=A[T],F=Array.isArray(P.value)?P.value:[P.value],R=Array.isArray(w[_])||Array.isArray(P.value),z=y;for(let X=0,ht=F.length;X<ht;X++){let q=F[X],at=x(q,R),J=y%M,ot=J%at.boundary,pt=J+ot;y+=ot,pt!==0&&M-pt<at.storage&&(y+=M-pt),X===0&&(z=y),y+=at.storage}let H=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new H((y-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let b=y%M;return b>0&&(y+=M-b),v.__size=y,v.__cache={},this}function x(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):de("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let w=v.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function Wy(){return ps===null&&(ps=new ds(Vy,16,16,dr,Rn),ps.name="DFG_LUT",ps.minFilter=ln,ps.magFilter=ln,ps.wrapS=hs,ps.wrapT=hs,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var Ah=class{constructor(t={}){let{canvas:e=zd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=qn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=h,p=new Set([ql,Xl,Wl]),m=new Set([qn,Qi,qo,Yr,Hl,Gl]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,b=null,_=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,P=null,F=null,R=null,z=null;this._outputColorSpace=Cn;let H=0,X=0,ht=null,q=-1,at=null,J=new We,ot=new We,pt=null,ct=new ee(0),Et=0,ut=e.width,xt=e.height,W=1,$=null,Q=null,lt=new We(0,0,ut,xt),dt=new We(0,0,ut,xt),Pt=!1,Ct=new or,Gt=new wl,Dt=!1,Vt=!1,Z=new Oe,yt=new vt,kt=new We,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function I(){return ht===null?W:1}let E=i;function k(O,et){return e.getContext(O,et)}let V,It,U,st,mt,_t,N,L,it,Tt,G,Y,Mt,tt,At,zt,j,Lt,Rt,Xt,Wt,D,B;try{let O={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),E===null){let et="webgl2";if(E=k(et,O),E===null)throw k(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(O){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),pe("WebGLRenderer: "+O.message),O}function nt(){V=new e2(E),V.init(),Wt=new Uy(E,V),It=new W_(E,V,t,Wt),U=new Fy(E,V),It.reversedDepthBuffer&&f&&U.buffers.depth.setReversed(!0),F=E.createFramebuffer(),R=E.createFramebuffer(),z=E.createFramebuffer(),st=new s2(E),mt=new My,_t=new Ny(E,V,U,mt,It,Wt,st),N=new t2(T),L=new o1(E),D=new G_(E,L),it=new n2(E,L,st,D),Tt=new o2(E,it,L,D,st),Lt=new r2(E,It,_t),At=new X_(mt),G=new vy(T,N,V,It,D,At),Y=new Hy(T,mt),Mt=new wy,tt=new Ry(V),j=new H_(T,N,U,Tt,g,c),zt=new Dy(T,Tt,It),B=new Gy(E,st,It,U),Rt=new V_(E,V,st),Xt=new i2(E,V,st),st.programs=G.programs,T.capabilities=It,T.extensions=V,T.properties=mt,T.renderLists=Mt,T.shadowMap=zt,T.state=U,T.info=st}x!==qn&&(A=new c2(x,e.width,e.height,o,s,r));let K=new Fu(T,E);this.xr=K,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let O=V.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=V.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(O){O!==void 0&&(W=O,this.setSize(ut,xt,!1))},this.getSize=function(O){return O.set(ut,xt)},this.setSize=function(O,et,wt=!0){if(K.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=O,xt=et,e.width=Math.floor(O*W),e.height=Math.floor(et*W),wt===!0&&(e.style.width=O+"px",e.style.height=et+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,O,et)},this.getDrawingBufferSize=function(O){return O.set(ut*W,xt*W).floor()},this.setDrawingBufferSize=function(O,et,wt){ut=O,xt=et,W=wt,e.width=Math.floor(O*wt),e.height=Math.floor(et*wt),this.setViewport(0,0,O,et)},this.setEffects=function(O){if(x===qn){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let et=0;et<O.length;et++)if(O[et].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(J)},this.getViewport=function(O){return O.copy(lt)},this.setViewport=function(O,et,wt,ft){O.isVector4?lt.set(O.x,O.y,O.z,O.w):lt.set(O,et,wt,ft),U.viewport(J.copy(lt).multiplyScalar(I()).round())},this.getScissor=function(O){return O.copy(dt)},this.setScissor=function(O,et,wt,ft){O.isVector4?dt.set(O.x,O.y,O.z,O.w):dt.set(O,et,wt,ft),U.scissor(ot.copy(dt).multiplyScalar(I()).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(O){U.setScissorTest(Pt=O)},this.setOpaqueSort=function(O){$=O},this.setTransparentSort=function(O){Q=O},this.getClearColor=function(O){return O.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(O=!0,et=!0,wt=!0){let ft=0;if(O){let bt=!1;if(ht!==null){let Ht=ht.texture.format;bt=p.has(Ht)}if(bt){let Ht=ht.texture.type,$t=m.has(Ht),qt=j.getClearColor(),Yt=j.getClearAlpha(),ie=qt.r,xe=qt.g,Ce=qt.b;$t?(v[0]=ie,v[1]=xe,v[2]=Ce,v[3]=Yt,E.clearBufferuiv(E.COLOR,0,v)):(w[0]=ie,w[1]=xe,w[2]=Ce,w[3]=Yt,E.clearBufferiv(E.COLOR,0,w))}else ft|=E.COLOR_BUFFER_BIT}et&&(ft|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),wt&&(ft|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&E.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),P=O},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),j.dispose(),Mt.dispose(),tt.dispose(),_t.dispose(),mt.dispose(),N.dispose(),Tt.dispose(),it.dispose(),D.dispose(),B.dispose(),G.dispose(),K.dispose(),K.removeEventListener("sessionstart",fa),K.removeEventListener("sessionend",Nr),cs.stop()};function Nt(O){O.preventDefault(),vu("WebGLRenderer: Context Lost."),C=!0}function Ot(){vu("WebGLRenderer: Context Restored."),C=!1;let O=st.autoReset,et=zt.enabled,wt=zt.autoUpdate,ft=zt.needsUpdate,bt=zt.type;nt(),st.autoReset=O,zt.enabled=et,zt.autoUpdate=wt,zt.needsUpdate=ft,zt.type=bt}function Ft(O){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Jt(O){let et=O.target;et.removeEventListener("dispose",Jt),Se(et)}function Se(O){cn(O),mt.remove(O)}function cn(O){let et=mt.get(O).programs;et!==void 0&&(et.forEach(function(wt){G.releaseProgram(wt)}),O.isShaderMaterial&&G.releaseShaderCache(O))}this.renderBufferDirect=function(O,et,wt,ft,bt,Ht){et===null&&(et=Qt);let $t=bt.isMesh&&bt.matrixWorld.determinantAffine()<0,qt=oe(O,et,wt,ft,bt);U.setMaterial(ft,$t);let Yt=wt.index,ie=1;if(ft.wireframe===!0){if(Yt=it.getWireframeAttribute(wt),Yt===void 0)return;ie=2}let xe=wt.drawRange,Ce=wt.attributes.position,se=xe.start*ie,Re=(xe.start+xe.count)*ie;Ht!==null&&(se=Math.max(se,Ht.start*ie),Re=Math.min(Re,(Ht.start+Ht.count)*ie)),Yt!==null?(se=Math.max(se,0),Re=Math.min(Re,Yt.count)):Ce!=null&&(se=Math.max(se,0),Re=Math.min(Re,Ce.count));let dn=Re-se;if(dn<0||dn===1/0)return;D.setup(bt,ft,qt,wt,Yt);let je,$e=Rt;if(Yt!==null&&(je=L.get(Yt),$e=Xt,$e.setIndex(je)),bt.isMesh)ft.wireframe===!0?(U.setLineWidth(ft.wireframeLinewidth*I()),$e.setMode(E.LINES)):$e.setMode(E.TRIANGLES);else if(bt.isLine){let Gn=ft.linewidth;Gn===void 0&&(Gn=1),U.setLineWidth(Gn*I()),bt.isLineSegments?$e.setMode(E.LINES):bt.isLineLoop?$e.setMode(E.LINE_LOOP):$e.setMode(E.LINE_STRIP)}else bt.isPoints?$e.setMode(E.POINTS):bt.isSprite&&$e.setMode(E.TRIANGLES);if(bt.isBatchedMesh)if(V.get("WEBGL_multi_draw"))$e.renderMultiDraw(bt._multiDrawStarts,bt._multiDrawCounts,bt._multiDrawCount);else{let Gn=bt._multiDrawStarts,re=bt._multiDrawCounts,ii=bt._multiDrawCount,ze=Yt?L.get(Yt).bytesPerElement:1,Ur=mt.get(ft).currentProgram.getUniforms();for(let Vn=0;Vn<ii;Vn++)Ur.setValue(E,"_gl_DrawID",Vn),$e.render(Gn[Vn]/ze,re[Vn])}else if(bt.isInstancedMesh)$e.renderInstances(se,dn,bt.count);else if(wt.isInstancedBufferGeometry){let Gn=wt._maxInstanceCount!==void 0?wt._maxInstanceCount:1/0,re=Math.min(wt.instanceCount,Gn);$e.renderInstances(se,dn,re)}else $e.render(se,dn)};function Ci(O,et,wt,ft){P!==null&&O.isNodeMaterial&&P.setObject(ft,O),Dt===!0&&At.setState(O,wt,!1),O.transparent===!0&&O.side===Dn&&O.forceSinglePass===!1?(O.side=ai,O.needsUpdate=!0,Js(O,et,ft),O.side=fr,O.needsUpdate=!0,Js(O,et,ft),O.side=Dn):Js(O,et,ft)}this.compile=function(O,et,wt=null){wt===null&&(wt=O),P!==null&&P.renderStart(O,et,wt),b=tt.get(wt),b.init(et),S.push(b),wt.traverseVisible(function(bt){bt.isLight&&bt.layers.test(et.layers)&&(b.pushLight(bt),bt.castShadow&&b.pushShadow(bt))}),O!==wt&&O.traverseVisible(function(bt){bt.isLight&&bt.layers.test(et.layers)&&(b.pushLight(bt),bt.castShadow&&b.pushShadow(bt))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),Vt=this.localClippingEnabled,Dt=At.init(this.clippingPlanes,Vt),Dt===!0&&At.setGlobalState(this.clippingPlanes,et),P!==null&&zt.render(b.state.shadowsArray,wt,et);let ft=new Set;return O.traverse(function(bt){if(!(bt.isMesh||bt.isPoints||bt.isLine||bt.isSprite))return;let Ht=bt.material;if(Ht)if(Array.isArray(Ht))for(let $t=0;$t<Ht.length;$t++){let qt=Ht[$t];Ci(qt,wt,et,bt),ft.add(qt)}else Ci(Ht,wt,et,bt),ft.add(Ht)}),b=S.pop(),P!==null&&P.renderEnd(),ft},this.compileAsync=function(O,et,wt=null){let ft=this.compile(O,et,wt);return new Promise(bt=>{function Ht(){if(ft.forEach(function($t){let Yt=mt.get($t).currentProgram;(Yt===void 0||Yt.isReady())&&ft.delete($t)}),ft.size===0){bt(O);return}setTimeout(Ht,10)}V.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let as=null;function Zs(O){as&&as(O)}function fa(){cs.stop()}function Nr(){cs.start()}let cs=new mp;cs.setAnimationLoop(Zs),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(O){as=O,K.setAnimationLoop(O),O===null?cs.stop():cs.start()},K.addEventListener("sessionstart",fa),K.addEventListener("sessionend",Nr),this.render=function(O,et){if(et!==void 0&&et.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(O,et);let wt=K.enabled===!0&&K.isPresenting===!0,ft=A!==null&&(ht===null||wt)&&A.begin(T,ht);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(et),et=K.getCamera()),O.isScene===!0&&O.onBeforeRender(T,O,et,ht),b=tt.get(O,S.length),b.init(et),b.state.textureUnits=_t.getTextureUnits(),S.push(b),Z.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?Gt.setFromArrayCamera(et):Ct.setFromProjectionMatrix(Z,Ii,et.reversedDepth),Vt=this.localClippingEnabled,Dt=At.init(this.clippingPlanes,Vt),M=Mt.get(O,_.length),M.init(),_.push(M),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let $t=T.xr.getDepthSensingMesh();$t!==null&&vi($t,et,-1/0,T.sortObjects)}vi(O,et,0,T.sortObjects),M.finish(),P!==null&&P.updateLights(b.state.lightsArray),T.sortObjects===!0&&M.sort($,Q),rt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,rt&&j.addToRenderList(M,O),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&At.beginShadows();let bt=b.state.shadowsArray;if(zt.render(bt,O,et),Dt===!0&&At.endShadows(),(ft&&A.hasRenderPass())===!1){let $t=M.opaque,qt=M.transmissive;if(b.setupLights(),et.isArrayCamera){let Yt=et.cameras;if(qt.length>0)for(let ie=0,xe=Yt.length;ie<xe;ie++){let Ce=Yt[ie];ua($t,qt,O,Ce)}rt&&j.render(O);for(let ie=0,xe=Yt.length;ie<xe;ie++){let Ce=Yt[ie];Vi(M,O,Ce,Ce.viewport)}}else qt.length>0&&ua($t,qt,O,et),rt&&j.render(O),Vi(M,O,et)}ht!==null&&X===0&&(_t.updateMultisampleRenderTarget(ht),_t.updateRenderTargetMipmap(ht)),ft&&A.end(T),O.isScene===!0&&O.onAfterRender(T,O,et),D.resetDefaultState(),q=-1,at=null,S.pop(),S.length>0?(b=S[S.length-1],_t.setTextureUnits(b.state.textureUnits),Dt===!0&&At.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,P!==null&&P.renderEnd()};function vi(O,et,wt,ft){if(O.visible===!1)return;if(O.layers.test(et.layers)){if(O.isGroup)wt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(et);else if(O.isLight)b.pushLight(O),O.castShadow&&b.pushShadow(O);else if(O.isSprite){let $t=et.isArrayCamera?Gt:Ct;if(!O.frustumCulled||O.intersectsFrustum($t)){ft&&kt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Z);let qt=Tt.update(O),Yt=O.material;Yt.visible&&M.push(O,qt,Yt,wt,kt.z,null,et)}}else if(O.isMesh||O.isLine||O.isPoints){let $t=et.isArrayCamera?Gt:Ct;if(!O.frustumCulled||O.intersectsFrustum($t)){let qt=Tt.update(O),Yt=O.material;if(ft&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),kt.copy(O.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),kt.copy(qt.boundingSphere.center)),kt.applyMatrix4(O.matrixWorld).applyMatrix4(Z)),Array.isArray(Yt)){let ie=qt.groups;for(let xe=0,Ce=ie.length;xe<Ce;xe++){let se=ie[xe],Re=Yt[se.materialIndex];Re&&Re.visible&&M.push(O,qt,Re,wt,kt.z,se,et)}}else Yt.visible&&M.push(O,qt,Yt,wt,kt.z,null,et)}}}let Ht=O.children;for(let $t=0,qt=Ht.length;$t<qt;$t++)vi(Ht[$t],et,wt,ft)}function Vi(O,et,wt,ft){let{opaque:bt,transmissive:Ht,transparent:$t}=O;b.setupLightsView(wt),Dt===!0&&At.setGlobalState(T.clippingPlanes,wt),ft&&U.viewport(J.copy(ft)),bt.length>0&&Ts(bt,et,wt),Ht.length>0&&Ts(Ht,et,wt),$t.length>0&&Ts($t,et,wt),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function ua(O,et,wt,ft){if((wt.isScene===!0?wt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ft.id]===void 0){let se=V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ft.id]=new sn(1,1,{generateMipmaps:!0,type:se?Rn:qn,minFilter:Ki,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let Ht=b.state.transmissionRenderTarget[ft.id],$t=ft.viewport||J;Ht.setSize($t.z*T.transmissionResolutionScale,$t.w*T.transmissionResolutionScale);let qt=T.getRenderTarget(),Yt=T.getActiveCubeFace(),ie=T.getActiveMipmapLevel();T.setRenderTarget(Ht),T.getClearColor(ct),Et=T.getClearAlpha(),Et<1&&T.setClearColor(16777215,.5),T.clear(),rt&&j.render(wt);let xe=T.toneMapping;T.toneMapping=ki;let Ce=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),b.setupLightsView(ft),Dt===!0&&At.setGlobalState(T.clippingPlanes,ft),Ts(O,wt,ft),_t.updateMultisampleRenderTarget(Ht),_t.updateRenderTargetMipmap(Ht),V.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Re=0,dn=et.length;Re<dn;Re++){let je=et[Re],{object:$e,geometry:Gn,material:re,group:ii}=je;if(re.side===Dn&&$e.layers.test(ft.layers)){let ze=re.side;re.side=ai,re.needsUpdate=!0,Oc($e,wt,ft,Gn,re,ii),re.side=ze,re.needsUpdate=!0,se=!0}}se===!0&&(_t.updateMultisampleRenderTarget(Ht),_t.updateRenderTargetMipmap(Ht))}T.setRenderTarget(qt,Yt,ie),T.setClearColor(ct,Et),Ce!==void 0&&(ft.viewport=Ce),T.toneMapping=xe}function Ts(O,et,wt){let ft=et.isScene===!0?et.overrideMaterial:null;for(let bt=0,Ht=O.length;bt<Ht;bt++){let $t=O[bt],{object:qt,geometry:Yt,group:ie}=$t,xe=$t.material;xe.allowOverride===!0&&ft!==null&&(xe=ft),qt.layers.test(wt.layers)&&Oc(qt,et,wt,Yt,xe,ie)}}function Oc(O,et,wt,ft,bt,Ht){P!==null&&bt.isNodeMaterial&&P.setObject(O,bt),O.onBeforeRender(T,et,wt,ft,bt,Ht),O.modelViewMatrix.multiplyMatrices(wt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),bt.onBeforeRender(T,et,wt,ft,O,Ht),bt.transparent===!0&&bt.side===Dn&&bt.forceSinglePass===!1?(bt.side=ai,bt.needsUpdate=!0,T.renderBufferDirect(wt,et,ft,bt,O,Ht),bt.side=fr,bt.needsUpdate=!0,T.renderBufferDirect(wt,et,ft,bt,O,Ht),bt.side=Dn):T.renderBufferDirect(wt,et,ft,bt,O,Ht),O.onAfterRender(T,et,wt,ft,bt,Ht)}function da(O){let et=0;for(let wt of O)wt.texture!==null&&et++;return et}function Js(O,et,wt){et.isScene!==!0&&(et=Qt);let ft=mt.get(O),bt=b.state.lights,Ht=b.state.shadowsArray,$t=bt.state.version,qt=G.getParameters(O,bt.state,Ht,et,wt,b.state.lightProbeGridArray),Yt=G.getProgramCacheKey(qt),ie=ft.programs;ft.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?et.environment:null,ft.fog=et.fog;let xe=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;ft.envMap=N.get(O.envMap||ft.environment,xe),ft.envMapRotation=ft.environment!==null&&O.envMap===null?et.environmentRotation:O.envMapRotation,ie===void 0&&(O.addEventListener("dispose",Jt),ie=new Map,ft.programs=ie,ft.programVariants=new Map);let Ce=ie.get(Yt);if(Ce!==void 0){if(ft.currentProgram===Ce&&ft.lightsStateVersion===$t)return jt(O,qt),Ce}else qt.uniforms=G.getUniforms(O),P!==null&&O.isNodeMaterial&&P.build(O,wt,qt),O.onBeforeCompile(qt,T),Ce=G.acquireProgram(qt,Yt),ie.set(Yt,Ce),ft.uniforms=qt.uniforms;let se=ft.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(se.clippingPlanes=At.uniform),jt(O,qt),ft.needsLights=Ne(O),ft.lightsStateVersion=$t,ft.needsLights&&(se.ambientLightColor.value=bt.state.ambient,se.lightProbe.value=bt.state.probe,se.sunLights.value=bt.state.sun,se.sunLightShadows.value=bt.state.sunShadow,se.directionalLights.value=bt.state.directional,se.directionalLightShadows.value=bt.state.directionalShadow,se.spotLights.value=bt.state.spot,se.spotLightShadows.value=bt.state.spotShadow,se.rectAreaLights.value=bt.state.rectArea,se.ltc_1.value=bt.state.rectAreaLTC1,se.ltc_2.value=bt.state.rectAreaLTC2,se.pointLights.value=bt.state.point,se.pointLightShadows.value=bt.state.pointShadow,se.hemisphereLights.value=bt.state.hemi,se.sunShadowMatrix.value=bt.state.sunShadowMatrix,se.sunShadowCascade.value=bt.state.sunShadowCascade,se.directionalShadowMatrix.value=bt.state.directionalShadowMatrix,se.spotLightMatrix.value=bt.state.spotLightMatrix,se.spotLightMap.value=bt.state.spotLightMap,se.pointShadowMatrix.value=bt.state.pointShadowMatrix),ft.numLightProbeGrids=da(b.state.lightProbeGridArray),ft.currentProgram=Ce,ft.uniformsList=null,Ce}function Ut(O,et,wt,ft,bt){let Ht=mt.get(O),$t=Ht.currentProgram.id+","+ft+","+bt,qt=Ht.programVariants.get($t);return qt===void 0?(qt=Js(O,et,wt),Ht.programVariants.set($t,qt)):(Ht.currentProgram=qt,Ht.uniformsList=null,Ht.outputColorSpace=ft,Ht.toneMapping=bt),qt}function te(O){if(O.uniformsList===null){let et=O.currentProgram.getUniforms();O.uniformsList=jo.seqWithValue(et.seq,O.uniforms)}return O.uniformsList}function jt(O,et){let wt=mt.get(O);wt.outputColorSpace=et.outputColorSpace,wt.batching=et.batching,wt.batchingColor=et.batchingColor,wt.instancing=et.instancing,wt.instancingColor=et.instancingColor,wt.instancingMorph=et.instancingMorph,wt.skinning=et.skinning,wt.morphTargets=et.morphTargets,wt.morphNormals=et.morphNormals,wt.morphColors=et.morphColors,wt.morphTargetsCount=et.morphTargetsCount,wt.numClippingPlanes=et.numClippingPlanes,wt.numIntersection=et.numClipIntersection,wt.vertexAlphas=et.vertexAlphas,wt.vertexTangents=et.vertexTangents,wt.toneMapping=et.toneMapping}function oe(O,et,wt,ft,bt){et.isScene!==!0&&(et=Qt),_t.resetTextureUnits();let Ht=et.fog,$t=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?et.environment:null,qt=ht===null?T.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ee.workingColorSpace,Yt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,ie=N.get(ft.envMap||$t,Yt),xe=ft.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,Ce=!!wt.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),se=!!wt.morphAttributes.position,Re=!!wt.morphAttributes.normal,dn=!!wt.morphAttributes.color,je=ki;ft.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(je=T.toneMapping);let $e=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,Gn=$e!==void 0?$e.length:0,re=mt.get(ft),ii=b.state.lights;if(Dt===!0&&(Vt===!0||O!==at)){let tn=O===at&&ft.id===q;At.setState(ft,O,tn)}let ze=!1,Ur=!1;ft.version===re.__version?re.needsLights&&re.lightsStateVersion!==ii.state.version||bt.isBatchedMesh&&re.batching===!1||!bt.isBatchedMesh&&re.batching===!0||bt.isBatchedMesh&&re.batchingColor===!0&&bt._colorsTexture===null||bt.isBatchedMesh&&re.batchingColor===!1&&bt._colorsTexture!==null||bt.isInstancedMesh&&re.instancing===!1||!bt.isInstancedMesh&&re.instancing===!0||bt.isSkinnedMesh&&re.skinning===!1||!bt.isSkinnedMesh&&re.skinning===!0||bt.isInstancedMesh&&re.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&re.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&re.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&re.instancingMorph===!1&&bt.morphTexture!==null||re.envMap!==ie||ft.fog===!0&&re.fog!==Ht||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==At.numPlanes||re.numIntersection!==At.numIntersection)||re.vertexAlphas!==xe||re.vertexTangents!==Ce||re.morphTargets!==se||re.morphNormals!==Re||re.morphColors!==dn||re.morphTargetsCount!==Gn||re.numLightProbeGrids!==da(b.state.lightProbeGridArray)?ze=!0:(re.outputColorSpace!==qt||re.toneMapping!==je)&&(Ur=!0):(ze=!0,re.__version=ft.version);let Vn=re.currentProgram;(ze===!0||Ur===!0)&&(Vn=Ur===!0?Ut(ft,et,bt,qt,je):Js(ft,et,bt),P&&ft.isNodeMaterial&&P.onUpdateProgram(ft,Vn,re));let Bc=!1,Ks=!1,Or=!1,De=Vn.getUniforms(),Ln=re.uniforms;if(U.useProgram(Vn.program)&&(Bc=!0,Ks=!0,Or=!0),ft.id!==q&&(q=ft.id,Ks=!0),Bc||at!==O){U.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),De.setValue(E,"projectionMatrix",O.projectionMatrix),De.setValue(E,"viewMatrix",O.matrixWorldInverse);let An=De.map.cameraPosition;An!==void 0&&An.setValue(E,yt.setFromMatrixPosition(O.matrixWorld)),It.logarithmicDepthBuffer&&De.setValue(E,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&De.setValue(E,"isOrthographic",O.isOrthographicCamera===!0),at!==O&&(at=O,Ks=!0,Or=!0)}if(re.needsLights&&(ii.state.sunShadowMap.length>0&&De.setValue(E,"sunShadowMap",ii.state.sunShadowMap,_t),ii.state.directionalShadowMap.length>0&&De.setValue(E,"directionalShadowMap",ii.state.directionalShadowMap,_t),ii.state.spotShadowMap.length>0&&De.setValue(E,"spotShadowMap",ii.state.spotShadowMap,_t),ii.state.pointShadowMap.length>0&&De.setValue(E,"pointShadowMap",ii.state.pointShadowMap,_t)),bt.isSkinnedMesh){De.setOptional(E,bt,"bindMatrix"),De.setOptional(E,bt,"bindMatrixInverse");let tn=bt.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),De.setValue(E,"boneTexture",tn.boneTexture,_t))}bt.isBatchedMesh&&(De.setOptional(E,bt,"batchingTexture"),De.setValue(E,"batchingTexture",bt._matricesTexture,_t),De.setOptional(E,bt,"batchingIdTexture"),De.setValue(E,"batchingIdTexture",bt._indirectTexture,_t),De.setOptional(E,bt,"batchingColorTexture"),bt._colorsTexture!==null&&De.setValue(E,"batchingColorTexture",bt._colorsTexture,_t));let Wi=wt.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&Lt.update(bt,wt,Vn),(Ks||re.receiveShadow!==bt.receiveShadow)&&(re.receiveShadow=bt.receiveShadow,De.setValue(E,"receiveShadow",bt.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&et.environment!==null&&(Ln.envMapIntensity.value=et.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=Wy()),Ks){if(De.setValue(E,"toneMappingExposure",T.toneMappingExposure),re.needsLights&&Ae(Ln,Or),Ht&&ft.fog===!0&&Y.refreshFogUniforms(Ln,Ht),Y.refreshMaterialUniforms(Ln,ft,W,xt,b.state.transmissionRenderTarget[O.id]),re.needsLights&&re.numLightProbeGrids>0){let tn=y,An=0;for(let Cs of b.state.lightProbeGridArray)Cs.texture!==null&&(tn.textures[An]=Cs.texture,tn.min[An]=Cs.boundingBox.min,tn.max[An]=Cs.boundingBox.max,tn.resolution[An]=Cs.resolution,An++);for(let Cs in tn)tn[Cs].length=An;Ln.probesSH.value=tn.textures,Ln.probesMin.value=tn.min,Ln.probesMax.value=tn.max,Ln.probesResolution.value=tn.resolution}jo.upload(E,te(re),Ln,_t)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(jo.upload(E,te(re),Ln,_t),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&De.setValue(E,"center",bt.center),De.setValue(E,"modelViewMatrix",bt.modelViewMatrix),De.setValue(E,"normalMatrix",bt.normalMatrix),De.setValue(E,"modelMatrix",bt.matrixWorld),ft.uniformsGroups!==void 0){let tn=ft.uniformsGroups;for(let An=0,Cs=tn.length;An<Cs;An++){let P0=tn[An];B.update(P0,Vn),B.bind(P0,Vn)}}return Vn}function Ae(O,et){O.ambientLightColor.needsUpdate=et,O.lightProbe.needsUpdate=et,O.sunLights.needsUpdate=et,O.sunLightShadows.needsUpdate=et,O.directionalLights.needsUpdate=et,O.directionalLightShadows.needsUpdate=et,O.pointLights.needsUpdate=et,O.pointLightShadows.needsUpdate=et,O.spotLights.needsUpdate=et,O.spotLightShadows.needsUpdate=et,O.rectAreaLights.needsUpdate=et,O.hemisphereLights.needsUpdate=et}function Ne(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(O,et,wt){let ft=mt.get(O);ft.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),mt.get(O.texture).__webglTexture=et,mt.get(O.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:wt,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,et){let wt=mt.get(O);wt.__webglFramebuffer=et,wt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(O,et=0,wt=0){ht=O,H=et,X=wt;let ft=null,bt=!1,Ht=!1;if(O){let qt=mt.get(O);if(qt.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(E.FRAMEBUFFER,qt.__webglFramebuffer),J.copy(O.viewport),ot.copy(O.scissor),pt=O.scissorTest,U.viewport(J),U.scissor(ot),U.setScissorTest(pt),q=-1;return}else if(qt.__webglFramebuffer===void 0)_t.setupRenderTarget(O);else if(qt.__hasExternalTextures)_t.rebindTextures(O,mt.get(O.texture).__webglTexture,mt.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let xe=O.depthTexture;if(qt.__boundDepthTexture!==xe){if(xe!==null&&mt.has(xe)&&(O.width!==xe.image.width||O.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(O)}}let Yt=O.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ht=!0);let ie=mt.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(ie[et])?ft=ie[et][wt]:ft=ie[et],bt=!0):O.samples>0&&_t.useMultisampledRTT(O)===!1?ft=mt.get(O).__webglMultisampledFramebuffer:Array.isArray(ie)?ft=ie[wt]:ft=ie,J.copy(O.viewport),ot.copy(O.scissor),pt=O.scissorTest}else J.copy(lt).multiplyScalar(W).floor(),ot.copy(dt).multiplyScalar(W).floor(),pt=Pt;if(wt!==0&&(ft=F),U.bindFramebuffer(E.FRAMEBUFFER,ft)&&U.drawBuffers(O,ft),U.viewport(J),U.scissor(ot),U.setScissorTest(pt),bt){let qt=mt.get(O.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+et,qt.__webglTexture,wt)}else if(Ht){let qt=et;for(let Yt=0;Yt<O.textures.length;Yt++){let ie=mt.get(O.textures[Yt]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Yt,ie.__webglTexture,wt,qt)}}else if(O!==null&&wt!==0){let qt=mt.get(O.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,qt.__webglTexture,wt)}q=-1};function Hn(O){let et=mt.get(O);return(et.__readFormat!==O.format||et.__readType!==O.type)&&(et.__readFormat=O.format,et.__readType=O.type,et.__formatReadable=It.textureFormatReadable(O.format),et.__typeReadable=It.textureTypeReadable(O.type)),et}this.readRenderTargetPixels=function(O,et,wt,ft,bt,Ht,$t,qt=0){if(!(O&&O.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=mt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&$t!==void 0&&(Yt=Yt[$t],Array.isArray(Yt)&&(Yt=Yt[0])),Yt){U.bindFramebuffer(E.FRAMEBUFFER,Yt);try{let ie=O.textures[qt],xe=ie.format,Ce=ie.type;O.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+qt);let se=Hn(ie);if(se.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=O.width-ft&&wt>=0&&wt<=O.height-bt&&E.readPixels(et,wt,ft,bt,Wt.convert(xe),Wt.convert(Ce),Ht)}finally{let ie=ht!==null?mt.get(ht).__webglFramebuffer:null;U.bindFramebuffer(E.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(O,et,wt,ft,bt,Ht,$t,qt=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=mt.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&$t!==void 0&&(Yt=Yt[$t],Array.isArray(Yt)&&(Yt=Yt[0])),Yt)if(et>=0&&et<=O.width-ft&&wt>=0&&wt<=O.height-bt){U.bindFramebuffer(E.FRAMEBUFFER,Yt);let ie=O.textures[qt],xe=ie.format,Ce=ie.type;O.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+qt);let se=Hn(ie);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Re),E.bufferData(E.PIXEL_PACK_BUFFER,Ht.byteLength,E.STREAM_READ),E.readPixels(et,wt,ft,bt,Wt.convert(xe),Wt.convert(Ce),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null);let dn=ht!==null?mt.get(ht).__webglFramebuffer:null;U.bindFramebuffer(E.FRAMEBUFFER,dn);let je=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Gd(E,je,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Re),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Ht),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Re),E.deleteSync(je),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,et=null,wt=0){let ft=Math.pow(2,-wt),bt=Math.floor(O.image.width*ft),Ht=Math.floor(O.image.height*ft),$t=et!==null?et.x:0,qt=et!==null?et.y:0;_t.setTexture2D(O,0),E.copyTexSubImage2D(E.TEXTURE_2D,wt,0,0,$t,qt,bt,Ht),U.unbindTexture()},this.copyTextureToTexture=function(O,et,wt=null,ft=null,bt=0,Ht=0){let $t,qt,Yt,ie,xe,Ce,se,Re,dn,je=O.isCompressedTexture?O.mipmaps[Ht]:O.image;if(wt!==null)$t=wt.max.x-wt.min.x,qt=wt.max.y-wt.min.y,Yt=wt.isBox3?wt.max.z-wt.min.z:1,ie=wt.min.x,xe=wt.min.y,Ce=wt.isBox3?wt.min.z:0;else{let De=Math.pow(2,-bt);$t=Math.floor(je.width*De),qt=Math.floor(je.height*De),O.isDataArrayTexture?Yt=je.depth:O.isData3DTexture?Yt=Math.floor(je.depth*De):Yt=1,ie=0,xe=0,Ce=0}ft!==null?(se=ft.x,Re=ft.y,dn=ft.z):(se=0,Re=0,dn=0);let $e=Wt.convert(et.format),Gn=Wt.convert(et.type),re;et.isData3DTexture?(_t.setTexture3D(et,0),re=E.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(_t.setTexture2DArray(et,0),re=E.TEXTURE_2D_ARRAY):(_t.setTexture2D(et,0),re=E.TEXTURE_2D),U.activeTexture(E.TEXTURE0),U.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,et.flipY),U.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),U.pixelStorei(E.UNPACK_ALIGNMENT,et.unpackAlignment);let ii=U.getParameter(E.UNPACK_ROW_LENGTH),ze=U.getParameter(E.UNPACK_IMAGE_HEIGHT),Ur=U.getParameter(E.UNPACK_SKIP_PIXELS),Vn=U.getParameter(E.UNPACK_SKIP_ROWS),Bc=U.getParameter(E.UNPACK_SKIP_IMAGES);U.pixelStorei(E.UNPACK_ROW_LENGTH,je.width),U.pixelStorei(E.UNPACK_IMAGE_HEIGHT,je.height),U.pixelStorei(E.UNPACK_SKIP_PIXELS,ie),U.pixelStorei(E.UNPACK_SKIP_ROWS,xe),U.pixelStorei(E.UNPACK_SKIP_IMAGES,Ce);let Ks=O.isDataArrayTexture||O.isData3DTexture,Or=et.isDataArrayTexture||et.isData3DTexture;if(O.isDepthTexture){let De=mt.get(O),Ln=mt.get(et),Wi=mt.get(De.__renderTarget),tn=mt.get(Ln.__renderTarget);U.bindFramebuffer(E.READ_FRAMEBUFFER,Wi.__webglFramebuffer),U.bindFramebuffer(E.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let An=0;An<Yt;An++)Ks&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,mt.get(O).__webglTexture,bt,Ce+An),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,mt.get(et).__webglTexture,Ht,dn+An)),E.blitFramebuffer(ie,xe,ie+$t,xe+qt,se,Re,se+$t,Re+qt,E.DEPTH_BUFFER_BIT,E.NEAREST);U.bindFramebuffer(E.READ_FRAMEBUFFER,null),U.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(bt!==0||O.isRenderTargetTexture||mt.has(O)){let De=mt.get(O),Ln=mt.get(et);U.bindFramebuffer(E.READ_FRAMEBUFFER,R),U.bindFramebuffer(E.DRAW_FRAMEBUFFER,z);for(let Wi=0;Wi<Yt;Wi++)Ks?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,De.__webglTexture,bt,Ce+Wi):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,De.__webglTexture,bt),Or?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ln.__webglTexture,Ht,dn+Wi):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ln.__webglTexture,Ht),bt!==0?E.blitFramebuffer(ie,xe,ie+$t,xe+qt,se,Re,se+$t,Re+qt,E.COLOR_BUFFER_BIT,E.NEAREST):Or?E.copyTexSubImage3D(re,Ht,se,Re,dn+Wi,ie,xe,$t,qt):E.copyTexSubImage2D(re,Ht,se,Re,ie,xe,$t,qt);U.bindFramebuffer(E.READ_FRAMEBUFFER,null),U.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Or?O.isDataTexture||O.isData3DTexture?E.texSubImage3D(re,Ht,se,Re,dn,$t,qt,Yt,$e,Gn,je.data):et.isCompressedArrayTexture?E.compressedTexSubImage3D(re,Ht,se,Re,dn,$t,qt,Yt,$e,je.data):E.texSubImage3D(re,Ht,se,Re,dn,$t,qt,Yt,$e,Gn,je):O.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Ht,se,Re,$t,qt,$e,Gn,je.data):O.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Ht,se,Re,je.width,je.height,$e,je.data):E.texSubImage2D(E.TEXTURE_2D,Ht,se,Re,$t,qt,$e,Gn,je);U.pixelStorei(E.UNPACK_ROW_LENGTH,ii),U.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ze),U.pixelStorei(E.UNPACK_SKIP_PIXELS,Ur),U.pixelStorei(E.UNPACK_SKIP_ROWS,Vn),U.pixelStorei(E.UNPACK_SKIP_IMAGES,Bc),Ht===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&E.generateMipmap(re),U.unbindTexture()},this.initRenderTarget=function(O){mt.get(O).__webglFramebuffer===void 0&&_t.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?_t.setTextureCube(O,0):O.isData3DTexture?_t.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?_t.setTexture2DArray(O,0):_t.setTexture2D(O,0),U.unbindTexture()},this.resetState=function(){H=0,X=0,ht=null,U.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Ap={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xy=new Os(-1,1,1,-1,0,1),Nu=class extends rn{constructor(){super(),this.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Fe([0,2,0,0,2,0],2))}},qy=new Nu,mr=class{constructor(t){this._mesh=new yn(qy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var gr=class extends Ei{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof oi?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$o.clone(t.uniforms),this.material=new oi({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new mr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var mc=class extends Ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Rh=class extends Ei{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var gc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ne);this._width=i.width,this._height=i.height,e=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gr(Ap),this.copyPass.material.blending=Bs,this.timer=new qa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}mc!==void 0&&(a instanceof mc?i=!0:a instanceof Rh&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ih=class extends Ei{constructor(){super(),this.isOutputPass=!0,this.uniforms=$o.clone(xc.uniforms),this.material=new zo({name:xc.name,uniforms:this.uniforms,vertexShader:xc.vertexShader,fragmentShader:xc.fragmentShader}),this._fsQuad=new mr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ee.getTransfer(this._outputColorSpace)===Ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ya?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ph=class extends Ei{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ee}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var kh=class extends Ei{constructor(t,e,i,s={}){super(),this.pixelSize=t,this.scene=e,this.camera=i,this.normalEdgeStrength=s.normalEdgeStrength||.3,this.depthEdgeStrength=s.depthEdgeStrength||.4,this.pixelatedMaterial=this._createPixelatedMaterial(),this._resolution=new ne,this._renderResolution=new ne,this._normalMaterial=new Ba,this._beautyRenderTarget=new sn,this._beautyRenderTarget.texture.minFilter=Ve,this._beautyRenderTarget.texture.magFilter=Ve,this._beautyRenderTarget.texture.type=Rn,this._beautyRenderTarget.depthTexture=new ri,this._normalRenderTarget=new sn,this._normalRenderTarget.texture.minFilter=Ve,this._normalRenderTarget.texture.magFilter=Ve,this._normalRenderTarget.texture.type=Rn,this._fsQuad=new mr(this.pixelatedMaterial)}dispose(){this._beautyRenderTarget.dispose(),this._normalRenderTarget.dispose(),this.pixelatedMaterial.dispose(),this._normalMaterial.dispose(),this._fsQuad.dispose()}setSize(t,e){this._resolution.set(t,e),this._renderResolution.set(t/this.pixelSize|0,e/this.pixelSize|0);let{x:i,y:s}=this._renderResolution;this._beautyRenderTarget.setSize(i,s),this._normalRenderTarget.setSize(i,s),this._fsQuad.material.uniforms.resolution.value.set(i,s,1/i,1/s)}setPixelSize(t){this.pixelSize=t,this.setSize(this._resolution.x,this._resolution.y)}render(t,e){let i=this._fsQuad.material.uniforms;i.normalEdgeStrength.value=this.normalEdgeStrength,i.depthEdgeStrength.value=this.depthEdgeStrength,t.setRenderTarget(this._beautyRenderTarget),t.render(this.scene,this.camera);let s=this.scene.overrideMaterial;t.setRenderTarget(this._normalRenderTarget),this.scene.overrideMaterial=this._normalMaterial,t.render(this.scene,this.camera),this.scene.overrideMaterial=s,i.tDiffuse.value=this._beautyRenderTarget.texture,i.tDepth.value=this._beautyRenderTarget.depthTexture,i.tNormal.value=this._normalRenderTarget.texture,this.renderToScreen?t.setRenderTarget(null):(t.setRenderTarget(e),this.clear&&t.clear()),this._fsQuad.render(t)}_createPixelatedMaterial(){return new oi({uniforms:{tDiffuse:{value:null},tDepth:{value:null},tNormal:{value:null},resolution:{value:new We},normalEdgeStrength:{value:0},depthEdgeStrength:{value:0}},vertexShader:`
				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D tDiffuse;
				uniform sampler2D tDepth;
				uniform sampler2D tNormal;
				uniform vec4 resolution;
				uniform float normalEdgeStrength;
				uniform float depthEdgeStrength;
				varying vec2 vUv;

				float getDepth(int x, int y) {

					return texture2D( tDepth, vUv + vec2(x, y) * resolution.zw ).r;

				}

				vec3 getNormal(int x, int y) {

					return texture2D( tNormal, vUv + vec2(x, y) * resolution.zw ).rgb * 2.0 - 1.0;

				}

				float depthEdgeIndicator(float depth, vec3 normal) {

					float diff = 0.0;
					diff += clamp(getDepth(1, 0) - depth, 0.0, 1.0);
					diff += clamp(getDepth(-1, 0) - depth, 0.0, 1.0);
					diff += clamp(getDepth(0, 1) - depth, 0.0, 1.0);
					diff += clamp(getDepth(0, -1) - depth, 0.0, 1.0);
					return floor(smoothstep(0.01, 0.02, diff) * 2.) / 2.;

				}

				float neighborNormalEdgeIndicator(int x, int y, float depth, vec3 normal) {

					float depthDiff = getDepth(x, y) - depth;
					vec3 neighborNormal = getNormal(x, y);

					// Edge pixels should yield to faces who's normals are closer to the bias normal.
					vec3 normalEdgeBias = vec3(1., 1., 1.); // This should probably be a parameter.
					float normalDiff = dot(normal - neighborNormal, normalEdgeBias);
					float normalIndicator = clamp(smoothstep(-.01, .01, normalDiff), 0.0, 1.0);

					// Only the shallower pixel should detect the normal edge.
					float depthIndicator = clamp(sign(depthDiff * .25 + .0025), 0.0, 1.0);

					return (1.0 - dot(normal, neighborNormal)) * depthIndicator * normalIndicator;

				}

				float normalEdgeIndicator(float depth, vec3 normal) {

					float indicator = 0.0;

					indicator += neighborNormalEdgeIndicator(0, -1, depth, normal);
					indicator += neighborNormalEdgeIndicator(0, 1, depth, normal);
					indicator += neighborNormalEdgeIndicator(-1, 0, depth, normal);
					indicator += neighborNormalEdgeIndicator(1, 0, depth, normal);

					return step(0.1, indicator);

				}

				void main() {

					vec4 texel = texture2D( tDiffuse, vUv );

					float depth = 0.0;
					vec3 normal = vec3(0.0);

					if (depthEdgeStrength > 0.0 || normalEdgeStrength > 0.0) {

						depth = getDepth(0, 0);
						normal = getNormal(0, 0);

					}

					float dei = 0.0;
					if (depthEdgeStrength > 0.0)
						dei = depthEdgeIndicator(depth, normal);

					float nei = 0.0;
					if (normalEdgeStrength > 0.0)
						nei = normalEdgeIndicator(depth, normal);

					float Strength = dei > 0.0 ? (1.0 - depthEdgeStrength * dei) : (1.0 + normalEdgeStrength * nei);

					gl_FragColor = texel * Strength;

				}
			`})}};var Lh=class{constructor(t=.1,e=6){this.maxEdgeLength=t,this.maxIterations=e}modify(t){t.index!==null&&(t=t.toNonIndexed());let e=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,s=new vt,r=new vt,a=new vt,o=new vt,c=[s,r,a,o],l=new vt,u=new vt,d=new vt,f=new vt,h=[l,u,d,f],g=new ee,x=new ee,p=new ee,m=new ee,v=[g,x,p,m],w=new ne,y=new ne,M=new ne,b=new ne,_=[w,y,M,b],S=new ne,A=new ne,T=new ne,C=new ne,P=[S,A,T,C],F=t.attributes,R=F.normal!==void 0,z=F.color!==void 0,H=F.uv!==void 0,X=F.uv1!==void 0,ht=F.position.array,q=R?F.normal.array:null,at=z?F.color.array:null,J=H?F.uv.array:null,ot=X?F.uv1.array:null,pt=ht,ct=q,Et=at,ut=J,xt=ot,W=0,$=!0;function Q(dt,Pt,Ct){let Gt=c[dt],Dt=c[Pt],Vt=c[Ct];if(pt.push(Gt.x,Gt.y,Gt.z),pt.push(Dt.x,Dt.y,Dt.z),pt.push(Vt.x,Vt.y,Vt.z),R){let Z=h[dt],yt=h[Pt],kt=h[Ct];ct.push(Z.x,Z.y,Z.z),ct.push(yt.x,yt.y,yt.z),ct.push(kt.x,kt.y,kt.z)}if(z){let Z=v[dt],yt=v[Pt],kt=v[Ct];Et.push(Z.r,Z.g,Z.b),Et.push(yt.r,yt.g,yt.b),Et.push(kt.r,kt.g,kt.b)}if(H){let Z=_[dt],yt=_[Pt],kt=_[Ct];ut.push(Z.x,Z.y),ut.push(yt.x,yt.y),ut.push(kt.x,kt.y)}if(X){let Z=P[dt],yt=P[Pt],kt=P[Ct];xt.push(Z.x,Z.y),xt.push(yt.x,yt.y),xt.push(kt.x,kt.y)}}for(;$&&W<e;){W++,$=!1,ht=pt,pt=[],R&&(q=ct,ct=[]),z&&(at=Et,Et=[]),H&&(J=ut,ut=[]),X&&(ot=xt,xt=[]);for(let dt=0,Pt=0,Ct=ht.length;dt<Ct;dt+=9,Pt+=6){s.fromArray(ht,dt+0),r.fromArray(ht,dt+3),a.fromArray(ht,dt+6),R&&(l.fromArray(q,dt+0),u.fromArray(q,dt+3),d.fromArray(q,dt+6)),z&&(g.fromArray(at,dt+0),x.fromArray(at,dt+3),p.fromArray(at,dt+6)),H&&(w.fromArray(J,Pt+0),y.fromArray(J,Pt+2),M.fromArray(J,Pt+4)),X&&(S.fromArray(ot,Pt+0),A.fromArray(ot,Pt+2),T.fromArray(ot,Pt+4));let Gt=s.distanceToSquared(r),Dt=r.distanceToSquared(a),Vt=s.distanceToSquared(a);Gt>i||Dt>i||Vt>i?($=!0,Gt>=Dt&&Gt>=Vt?(o.lerpVectors(s,r,.5),R&&f.lerpVectors(l,u,.5),z&&m.lerpColors(g,x,.5),H&&b.lerpVectors(w,y,.5),X&&C.lerpVectors(S,A,.5),Q(0,3,2),Q(3,1,2)):Dt>=Gt&&Dt>=Vt?(o.lerpVectors(r,a,.5),R&&f.lerpVectors(u,d,.5),z&&m.lerpColors(x,p,.5),H&&b.lerpVectors(y,M,.5),X&&C.lerpVectors(A,T,.5),Q(0,1,3),Q(3,2,0)):(o.lerpVectors(s,a,.5),R&&f.lerpVectors(l,d,.5),z&&m.lerpColors(g,p,.5),H&&b.lerpVectors(w,M,.5),X&&C.lerpVectors(S,T,.5),Q(0,1,3),Q(3,1,2))):Q(0,1,2)}}let lt=new rn;return lt.setAttribute("position",new Fe(pt,3)),R&&lt.setAttribute("normal",new Fe(ct,3)),z&&lt.setAttribute("color",new Fe(Et,3)),H&&lt.setAttribute("uv",new Fe(ut,2)),X&&lt.setAttribute("uv1",new Fe(xt,2)),lt}};var Dh="#EFE9E1",Be={};function gt(n,t,e=null,i={}){Be[n]={id:n,c:t,pat:e,...i}}gt("soil_top","#9A6440",{t:"strata"});gt("soil_a","#7A4A2E",{t:"strata"});gt("soil_b","#B07A4C",{t:"strata"});gt("soil_c","#5F3B28",{t:"strata"});gt("rock","#8E877F",{t:"rock"});gt("bg",Dh,null,{bg:!0,ground:!0});gt("paving","#E3D9C9",{t:"tiles",w:.62,h:.62},{ground:!0});gt("paving_plaza","#D8CDB9",{t:"tiles",w:.5,h:.25,stagger:!0},{ground:!0});gt("curb","#CBC2B2",{t:"speckle",amp:.3});gt("asphalt","#555A63",{t:"speckle",amp:.45},{ground:!0});gt("stripe","#F2EFE8",null,{ground:!0});gt("stripe_yellow","#F0C24B",null,{ground:!0});gt("grass","#8CC26A",{t:"grass"},{ground:!0});gt("office","#F1EFEA",{t:"bands",h:.68});gt("office_band","#D9DCE1");gt("office_cap","#EEE4D0");gt("office_core","#CFD3D9");gt("membrane","#5B5F66",{t:"speckle",amp:.3});gt("frame_dark","#3B414A");gt("frame_white","#F4F1EA");gt("glass","#4A6A8C",{t:"glass"});gt("glass_warm","#FFB566",null,{emissive:!0});gt("white","#FBFAF7");gt("solar","#26425F",{t:"tiles",w:.3,h:.3});gt("brick","#D4825A",{t:"bricks",w:.5,h:.2,mortar:"mortar"});gt("mortar","#E8D8C2");gt("stone_trim","#EADCC6");gt("teal","#3F9A8F");gt("teal_stripes","#3F9A8F",{t:"stripes",w:.25,alt:"awning_white"});gt("red_stripes","#DE5A45",{t:"stripes",w:.25,alt:"awning_white"});gt("awning_white","#F4EFE4");gt("pink","#F2A397",{t:"speckle",amp:.2});gt("cream","#F6E7C9");gt("shop_green","#2F5D50");gt("gold","#E2B24A",null,{figure:!0});gt("roof_red","#C4553F",{t:"rows",h:.24});gt("roof_grey","#4A505B",{t:"rows",h:.2});gt("metal_dark","#3A3F47",null,{figure:!0});gt("metal_light","#C3C8CF",null,{figure:!0});gt("black","#26272B",null,{figure:!0});gt("lamp","#FFE2B0",null,{emissive:!0});gt("led_green","#7CFFB2",null,{emissive:!0});gt("led_blue","#7CC8FF",null,{emissive:!0});gt("screen","#5C88B4",null,{emissive:!0});gt("lens","#1E3348",null,{figure:!0});gt("scooter","#9FD3C7",null,{figure:!0});gt("bike","#E05A47",null,{figure:!0});gt("ac","#E9EAEC");gt("chalkboard","#2E3A35",null,{figure:!0});gt("wood","#D3A272",{t:"planks",w:1.2,h:.24});gt("wood_light","#E3C08F");gt("wood_dark","#8E5E3B");gt("floor_wood","#D9A877",{t:"planks",w:1.7,h:.27,along:"y"},{ground:!0});gt("deck","#C99A6B",{t:"planks",w:2.2,h:.3},{ground:!0});gt("crate","#D7B27E",{t:"planks",w:.6,h:.14});gt("wall","#F6F0E6");gt("wall_side","#EDE3D4");gt("wall_cut","#FBF8F3");gt("cabinet","#EFE9DE");gt("counter_top","#E9E6E0");gt("backsplash","#F4F1EA",{t:"tiles",w:.2,h:.1,stagger:!0});gt("rug","#E2805F",null,{ground:!0});gt("rug_light","#F3D9B5",null,{ground:!0});gt("sofa","#4E7FA0",null,{figure:!0});gt("cushion","#F2C14E",null,{figure:!0});gt("cushion2","#E9876B",null,{figure:!0});gt("curtain","#EEF2F2",{t:"stripes",w:.16,alt:"curtain_fold"});gt("curtain_fold","#D9E0E2");gt("lounger","#F0E6D2",null,{figure:!0});gt("ceramic","#E9E2D6",null,{figure:!0});gt("dog_tan","#DB9B4F",null,{figure:!0});gt("dog_white","#F7EEDF",null,{figure:!0});gt("dog_dark","#2B2220",null,{figure:!0});gt("fur_black","#353744",null,{figure:!0});gt("fur_smoke","#66636A",null,{figure:!0});gt("fur_russet","#B95829",null,{figure:!0});gt("fur_eyes","#241A1C",null,{figure:!0});gt("fur_ear","#F19A83",null,{figure:!0});gt("fur_nose","#A24D41",null,{figure:!0});gt("leaf","#86C066",{t:"leaves"},{sway:!0});gt("leaf_dark","#5E9A57",{t:"leaves"},{sway:!0});gt("leaf_light","#A9CF72",{t:"leaves"},{sway:!0});gt("blossom","#F2B3C6",{t:"leaves"},{sway:!0});gt("blossom_light","#F9D6E0",{t:"leaves"},{sway:!0});gt("crown_shade","#447D5C",null,{sway:!0});gt("crown","#78AE5F",null,{sway:!0});gt("crown_light","#A4CC6E",null,{sway:!0});gt("leaf_tip","#D4E696",null,{sway:!0});gt("petal_shade","#CB788D",null,{sway:!0});gt("petal_tip","#FFEED6",null,{sway:!0});gt("pine_tip","#689862",null,{sway:!0});gt("cypress","#4C7F4E",{t:"leaves"},{sway:!0});gt("birch","#E8E3D8",{t:"speckle",amp:.4});gt("pot","#D07A50",null,{figure:!0});gt("pot_white","#EEE9E0",null,{figure:!0});gt("trunk","#6E4B35");gt("pine","#3C7458",{t:"leaves"},{sway:!0});gt("snow","#F4F7FB",{t:"snow"},{ground:!0});gt("snow_cap","#F4F7FB",null,{sway:!0});gt("mrock","#8A8F98",{t:"rock"});gt("mrock_cut","#7F848D",{t:"strata"});gt("mountain","#F4F7FB",{t:"mountain",snow:"snow",rock:"mrock"});gt("stone","#D9C3A0",{t:"blocks",w:.6,h:.3});gt("stone_dark","#B9A07D",{t:"blocks",w:.6,h:.3});gt("travertine","#E0CCA4",{t:"blocks",w:.36,h:.16});gt("sand","#E8D2A6",{t:"sand"},{ground:!0});gt("column_red","#B0402F");gt("water","#6FB4C6",{t:"water"},{ground:!0,water:!0});gt("waterfall","#BFE3EE",{t:"falls"},{water:!0});gt("edge_fall","#92D2E4",null,{water:!0,opacity:.81});gt("fall_pool","#64B6CB",null,{water:!0,opacity:.78,ground:!0});gt("froth","#EFF8F6",null,{figure:!0});gt("stp_face","#DCCFB8",{t:"blocks",w:.3,h:.14});gt("stone_wall","#B9AE9C",{t:"blocks",w:.75,h:.38,amp:.7});gt("stone_rim","#A9A498",{t:"rock"});gt("moss","#7DAA55",{t:"leaves"},{sway:!0});gt("hydrangea","#8FA6E0",null,{figure:!0});gt("hydrangea_pink","#E9A3C4",null,{figure:!0});gt("paper_lamp","#FFE6B5",null,{emissive:!0});gt("forest_floor","#5F8E4C",{t:"grass"},{ground:!0});gt("meadow","#A9D36C",{t:"grass"},{ground:!0});gt("carpet_yellow","#A3CF68",{t:"grass",flowers:.34,palette:["flower_yellow","flower_yellow","flower_white"]},{ground:!0});gt("carpet_pink","#A3CF68",{t:"grass",flowers:.34,palette:["flower_pink","flower_pink","flower_white"]},{ground:!0});gt("carpet_blue","#A3CF68",{t:"grass",flowers:.34,palette:["hydrangea","hydrangea","flower_white"]},{ground:!0});gt("leaf_litter","#8F8A4A",{t:"speckle",amp:.5},{ground:!0});gt("sea","#45B5CB",{t:"water"},{water:!0,ground:!0,opacity:.5});gt("sea_deep","#2A7FA6",null,{water:!0,opacity:.45});gt("sea_floor","#EADFC0",{t:"speckle",amp:.3},{ground:!0,caustics:1});gt("sea_floor_mid","#A8D8D0",{t:"speckle",amp:.3},{ground:!0,caustics:.52});gt("sea_floor_deep","#6FB9CB",{t:"speckle",amp:.35},{ground:!0,caustics:.07});gt("foam","#F4FBFD",null,{figure:!0});gt("fire","#FF8A3D",null,{emissive:!0});gt("cliff","#A2998B",{t:"rock"});gt("path","#CDB894",{t:"speckle",amp:.35},{ground:!0});gt("hay","#E0BE6A",{t:"rows",h:.12},{figure:!0});gt("coral","#F07E6E",null,{figure:!0});gt("coral_yellow","#F4C95D",null,{figure:!0});gt("seaweed","#3F9A5C",null,{sway:!0});gt("coral_purple","#B07CC6",null,{figure:!0});gt("sea_mid","#2F98B8",{t:"water"},{water:!0,opacity:.38});gt("palm","#6AAA4E",{t:"leaves"},{sway:!0});gt("palm_trunk","#9C7B55",{t:"rows",h:.18});gt("surf","#F2C14E",null,{figure:!0});gt("surf_stripe","#E2553F",null,{figure:!0});gt("gingham","#EA9B82",null,{figure:!0});gt("tent","#E9744E",null,{figure:!0});gt("tent_dark","#B9563A",null,{figure:!0});gt("mushroom","#D9483A",null,{figure:!0});gt("crib","#F3E9DA",null,{figure:!0});gt("toy_red","#E5533E",null,{figure:!0});gt("toy_blue","#4F86C6",null,{figure:!0});gt("toy_yellow","#F2C14E",null,{figure:!0});gt("cat_grey","#8C8A8F",null,{figure:!0});gt("cat_orange","#E39A4B",null,{figure:!0});gt("guitar","#C9874A",null,{figure:!0});gt("wicker","#C9A06A",{t:"speckle",amp:.4},{figure:!0});gt("sail","#F3EBDD",null,{figure:!0});gt("willow","#A3C866",{t:"leaves"},{sway:!0});gt("fruit","#F2B33D",null,{figure:!0});gt("fruit_red","#E0493B",null,{figure:!0});gt("track_red","#C8634A",{t:"speckle",amp:.25},{ground:!0});gt("lane","#F6F1E7",null,{ground:!0});gt("medal_gold","#E8B83A",null,{figure:!0});gt("medal_silver","#CDD2D8",null,{figure:!0});gt("ribbon_red","#D9483A",null,{figure:!0});gt("ribbon_blue","#3F78C8",null,{figure:!0});gt("greenhouse_glass","#D6EEE6",null,{water:!0,opacity:.32});gt("soil_bed","#6E4B34",{t:"speckle",amp:.4},{ground:!0});gt("cabbage","#8CC45A",null,{figure:!0});gt("hull","#F4F1EA",null,{figure:!0});gt("hull_stripe","#2F6FA8",null,{figure:!0});gt("tank_yellow","#F2C14E",null,{figure:!0});gt("bc_black","#2E3138",null,{figure:!0});gt("banner","#F0603C",null,{figure:!0});gt("banner_blue","#3F7FD0",null,{figure:!0});gt("steel","#7D838C",null,{figure:!0});gt("chair_red","#D9483A",null,{figure:!0});gt("ski_run","#FCFDFF",{t:"snow"},{ground:!0});gt("chalet_wood","#A8724A",{t:"planks",w:2,h:.24});gt("bedding","#F3EDE3",null,{figure:!0});gt("bedding_blue","#9DB8D9",null,{figure:!0});gt("room_blue","#DCE6EE");gt("room_pink","#F2DFDA");gt("room_sage","#DDE6D3");gt("floor_tile","#E6E1D6",{t:"tiles",w:.4,h:.4},{ground:!0});gt("stp_col","#F3EAD8");gt("stp_steps","#C4BEB3",{t:"blocks",w:.8,h:.22});gt("bridge_stone","#E4E0D6");gt("rock_garden","#A7A39A",{t:"speckle",amp:.5});gt("lotus","#7DB85E");gt("lotus_pink","#F2A7BE",null,{figure:!0});for(let[n,t]of Object.entries({flower_pink:"#F29BB0",flower_yellow:"#F6CF4A",flower_white:"#F7F3EA",flower_red:"#E0503F",book_red:"#C9503E",book_blue:"#3F6E9E",book_cream:"#EFE3CB",book_green:"#5C8C5E",book_yellow:"#E8B948",book_navy:"#2C3E5C",product_a:"#E36B5A",product_b:"#5AA3C9",product_c:"#F1C75B",product_d:"#7FBF8A",product_e:"#F3EEE4",art_red:"#D9573F",art_blue:"#4E86B8",art_yellow:"#F0C14B",art_green:"#6FA56B",art_cream:"#F4E9D6",art_sky:"#BFD9EA"}))gt(n,t,null,{figure:!0});function xr(n){let t=parseInt(n.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function Uu(n){return n^=n>>>16,n=Math.imul(n,2146121005),n^=n>>>15,n=Math.imul(n,2221713035),n^=n>>>16,n>>>0}function Gs(n,t=0,e=0,i=0){let s=Uu((n|0)^Math.imul(i|0,2654435761));return s=Uu(s^Math.imul(t|0,2246822519)),Uu(s^Math.imul(e|0,3266489917))}var fn=(n,t=0,e=0,i=0)=>Gs(n,t,e,i)/4294967296;function _r(n){let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Di(n){let t=n>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.range=(i,s)=>i+(s-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)%i.length],e}var Ou=n=>n*n*(3-2*n);function Bt(n,t,e=0){let i=Math.floor(n),s=Math.floor(t),r=Ou(n-i),a=Ou(t-s),o=fn(i,s,0,e),c=fn(i+1,s,0,e),l=fn(i,s+1,0,e),u=fn(i+1,s+1,0,e);return o+(c-o)*r+(l-o)*a+(o-c-l+u)*r*a}function _c(n,t,e,i=0){let s=Math.floor(e),r=Ou(e-s),a=Bt(n,t,i+Math.imul(s,7919)),o=Bt(n,t,i+Math.imul(s+1,7919));return a+(o-a)*r}var Fh=n=>n-Math.floor(n),$y=["flower_pink","flower_yellow","flower_white"];function Nh(){return{cell:0,off:0,alt:null,grout:null,grass:null}}function Jr(n,t,e,i,s,r,a,o,c){if(c.cell=0,c.off=0,c.alt=null,c.grout=null,c.grass=null,!n)return c;let l=Math.abs(r),u=Math.abs(a),d=Math.abs(o),f,h,g;switch(d>=l&&d>=u?(f=e,h=i,g=0):l>=u?(f=i,h=s,g=1):(f=e,h=s,g=2),n.t){case"tiles":case"bricks":case"blocks":{let x=n.w,p=n.h,m=Math.floor(h/p),v=n.t!=="tiles"||n.stagger?(m&1)*.5:0,w=Math.floor(f/x+v);return c.cell=(Gs(w,m,g,t)|1)>>>0,c.off=(fn(w,m,g,t+1)-.5)*(n.amp??(n.t==="tiles"?.45:.6)),n.t==="blocks"&&(c.off+=(fn(Math.floor(f*14),Math.floor(h*14),g,t+2)-.5)*.35),c.grout=n.mortar||null,c}case"planks":{n.along==="y"&&g===0&&([f,h]=[h,f]);let x=Math.floor(h/n.h),p=fn(x,0,g,t+3),m=Math.floor(f/n.w+p);return c.cell=(Gs(m,x,g,t)|1)>>>0,c.off=(fn(m,x,g,t+1)-.5)*.55+(Bt(f*5,h*30,t)-.5)*.35,c}case"rows":{let x=l>u?e:i,p=l>u?i:e,m=Math.floor(x/n.h),v=Math.floor(p/(n.h*1.7)+(m&1)*.5);return c.cell=(Gs(v,m,7,t)|1)>>>0,c.off=(fn(v,m,7,t+1)-.5)*.5,c}case"bands":{if(g===0)return c;let x=Math.floor(s/n.h);return c.cell=(Gs(x,0,g,t)|1)>>>0,c.off=(fn(x,0,g,t+1)-.5)*.2,c}case"stripes":return Math.floor(f/n.w)&1&&(c.alt=n.alt),c;case"rock":{if(c.off=(_c(e*.7,i*.7,s*.7,t)-.5)*1.5+(_c(e*3,i*3,s*3,t+7)-.5)*.55,Math.abs(_c(e*1.3,i*1.3,s*.8,t+13)-.5)<.022&&(c.off-=1.1),g!==0){let x=s+Bt(f*.5,s*.4,t+3)*.42;c.off+=(Bt(f*.44,x*4.2,t+9)-.5)*1.08,Fh(x*2.5)<.1&&(c.off-=.58)}return c}case"sand":{let x=Bt(f*.68,h*.8,t)+.15*Bt(f*2.1,h*3.8,t+4),p=Fh(h*3.2+f*.82+x*1.4);return c.off=(x-.56)*.62+(p<.14?-.31:p<.3?.26:0)+(fn(Math.floor(f*16),Math.floor(h*16),g,t)-.5)*.32,c}case"speckle":{let x=n.amp??.4;return c.off=(Bt(f*6,h*6,t)-.5)*x+(fn(Math.floor(f*12),Math.floor(h*12),g,t)-.5)*x*.9,c}case"strata":{let x=s+.34*Bt(f*.43,s*.7,t)+.05*Bt(f*2.5,s*2,t+3),p=Fh(x*3.6);return c.off=(Bt(f*.48,x*5.4,t+5)-.5)*1.28+(p<.13?-.48:p<.27?.28:0)+(fn(Math.floor(f*16),Math.floor(s*16),g,t)-.5)*.54,c}case"grass":{let x=Math.floor(e*10),p=Math.floor(i*10),m=Bt(e*.54,i*.54,t+9);c.off=(m-.5)*1.44+(Bt(e*1.9,i*1.9,t)-.5)*.84+(fn(x,p,0,t)-.5)*.48;let v=n.palette||$y;return fn(x,p,1,t)<(n.flowers??.007)&&(c.alt=v[Gs(x,p,2,t)%v.length]),c}case"leaves":return c.off=(fn(Math.floor(e*9),Math.floor(i*9),Math.floor(s*9),t)-.5)*1.15,c;case"snow":return c.off=(Bt(e*.7,i*.7,t)-.5)*.4+(fn(Math.floor(e*10),Math.floor(i*10),0,t)-.5)*.18,c;case"water":return c.off=(Bt(e*.9,i*2.4,t)-.5)*1.2,fn(Math.floor(e*8),Math.floor(i*8),3,t)<.035&&(c.off+=1.4),c;case"glass":{let x=Fh((f*.7+h)/1.3);return c.off=x<.16?.9:x<.24?.4:-.1,c}case"mountain":{let x=Math.max(0,Math.min(1,(s-(n.z0??0))/(n.peak??6)));return .62*o+.42*x+(_c(e*1.4,i*1.4,s*1.4,t)-.5)*.55>.56?(c.alt=n.snow,c.off=(Bt(e*.7,i*.7,t)-.5)*.4,c):(Jr(jy,t+11,e,i,s,r,a,o,c),c.alt=n.rock,c)}case"terrain":{let x=n.fn(e,i,s,r,a,o),p=n.lookup(x);return Jr(p.pat,t+x.length*131,e,i,s,r,a,o,c),p.pat?.t==="grass"&&(c.grass=p),c.alt||(c.alt=x),c}case"falls":return c.off=(fn(Math.floor(f*9),0,g,t)-.5)*1.2+(Bt(f*3,s*1.2,t)-.5)*.6,fn(Math.floor(f*9),Math.floor(s*3),g,t+1)<.08&&(c.off+=1.2),c;case"mask":{let x=e-n.o[0],p=i-n.o[1],m=(x*n.U[0]+p*n.U[1])/n.lu,v=(s-n.o[2])/n.lv;if(m>=0&&m<1&&v>=0&&v<1){let w=n.mask,y=Math.floor(m*w.w),M=Math.floor((1-v)*w.h);w.data[M*w.w+y]&&(c.alt=n.alt)}return c}default:return c}}var jy={t:"rock"};var Uh=Math.SQRT1_2,yS=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(n=>(n+.5)/16),Yy=n=>{let t=Math.hypot(n[0],n[1],n[2]);return[n[0]/t,n[1]/t,n[2]/t]},Bu={elev:30,sun:Yy([-.522,-.668,.53])};function Tp(n,t,e,i,s,r=Bu.elev){let a=Math.sin(r*Math.PI/180),o=Math.cos(r*Math.PI/180),c=1/0,l=-1/0,u=1/0,d=-1/0,{pos:f,mat:h,materials:g}=n;for(let M=0;M<n.count;M++)if(!g[h[M]].bg)for(let b=0;b<3;b++){let _=(M*3+b)*3,S=f[_],A=f[_+1],T=f[_+2],C=(S+A)*Uh,P=(S-A)*Uh*a-T*o;C<c&&(c=C),C>l&&(l=C),P<u&&(u=P),P>d&&(d=P)}let x=Math.round(e/2-(c+l)/2*s),p=Math.round(i/2-(u+d)/2*s),m=(e/2-x)/s,v=(i/2-p)/s,w=v*a,y=-v*o;return{OX:x,OY:p,S:s,W:e,H:i,se:a,ce:o,target:[(m+w)*Uh,(m-w)*Uh,y],extent:[l-c,d-u]}}var _e=n=>1+[3,7,15,31].filter(t=>n>=t).length;function Cp(n,t){let e=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let s=t;s<n.length;s+=3)for(let r=0;r<3;r++)n[s+r]<e[r]&&(e[r]=n[s+r]),n[s+r]>i[r]&&(i[r]=n[s+r]);return{min:e,max:i}}function xs(n){return Number.isInteger(n.seed)?n.seed>>>0:_r(JSON.stringify(n.regions.map(t=>t.title?[t.key,t.title,t.parts.map(e=>`${e.key}|${e.title||""}`)]:[t.key,t.parts.map(e=>e.key)])))}function yr(n,t,{logo:e=null,items:i=new Map},s){e&&(n.custom.logo={id:"logo",c:`#${e.hex}`,pat:null,figure:!0});let r={logo:e?.mask||null,rand:a=>Di(t^_r(a)),report:a=>s.push(a),itemMeta:a=>i.get(a)?.meta||null,placeLandmark(a,o,c,l){let u=i.get(a),d=n.P.length;if(!u){n.object(()=>n.at(o.x,o.y,o.z,()=>{n.box(-.7,-.35,0,.7,.35,1.1,"stone"),n.pyramid(-.75,-.4,.75,.4,1.1,.5,"stone_dark")})),n.tag(d/9,l,"landmark"),s.push(`\u5730\u6807 ${a}\uFF08${c}\uFF09\uFF1A\u8FD8\u6CA1\u6709\u753B\u6CD5\uFF0C\u5148\u653E\u4E00\u5757\u77F3\u7891`);return}let[f,h]=u.meta?.footprint||[o.w,o.d],g=Math.min(o.w/f,o.d/h,u.meta?.maxScale??3);n.object(()=>n.at(o.x,o.y,o.z,{scale:g,rot:o.rot||0},()=>u.default(n,{rand:r.rand(`item:${l?.key||c}`)}))),n.tag(d/9,l,"landmark");let x=Cp(n.P,d),p=x.min[0]<o.x-o.w/2-.15||x.max[0]>o.x+o.w/2+.15||x.min[1]<o.y-o.d/2-.15||x.max[1]>o.y+o.d/2+.15,m=u.category?u.category+" \u6A21\u677F":"\u7528\u6237\u7269\u4EF6";s.push(`\u5730\u6807 ${a}\uFF08${c}\uFF09\uFF1A${m}\uFF0C\u653E\u5927 ${g.toFixed(2)} \u500D\uFF0C${(n.P.length-d)/9} \u4E2A\u4E09\u89D2\u5F62${p?"\uFF0C\u8D85\u51FA\u4E86\u683C\u5B50":""}`)}};return r}var en=1.25,Oh=(n,t)=>(e,i,s)=>{let r=s-t;if(r<1.2)return n(e,i,s);let a=Math.floor(r/.7+(Bt(e*.18,i*.18,5)-.5)*.9),o=n(e,i,s);return o!=="mrock_cut"&&o!=="soil_top"&&o!=="soil_b"?o:a%3===1?"rock":"mrock_cut"};function vr(n,t,{skipTop:e=!1,skipPebble:i=null}={}){n.object(()=>{let r=[[.35,"soil_top",0],[.9,"soil_b",.02],[.7,"soil_a",0],[.9,"soil_c",.03],[.75,"rock",.01]],a=0;r.forEach(([o,c,l],u)=>{let d=24/2+l/2;e&&u<2||n.box(-d,-d,a-o,d,d,a,c),a-=o})});let s=t.rand("pebbles");n.object(()=>{for(let r of["front","right"])for(let a=0;a<26;a++){let o=-24/2+.8+s()*(24-1.6),c=-3.6+.3+s()*(3.6-.8),l=.12+s()*.2,u=a%3?"rock":"soil_top";i?.(r,o,c+l)||(r==="front"?n.sphere(o,-24/2-.02,c,l,u,{sx:1.2,sy:.5,sz:.8,segs:8,rings:5}):n.sphere(24/2+.02,o,c,l,u,{sx:.5,sy:1.2,sz:.8,segs:8,rings:5}))}})}function Mr(n){n.object(()=>n.box(-200,-200,-3.6-.1,200,200,-3.6,"bg"))}var br=n=>typeof n=="string"?n.trim():"";function zu(n,{report:t=!1,visit:e=null}={}){function i(r,a,o){return e&&e(r,a),t&&r.title&&(o.title=r.title),{key:a,...o}}let s=n.regions.map((r,a)=>{let o="r"+a,c=(r.parts||[]).map((l,u)=>{let d=o+"p"+u,f=(l.items||[]).map((h,g)=>{let x={kind:h.kind};return h.kind==="landmark"&&(x.name=h.name,h.category&&(x.category=h.category),h.color&&(x.color=h.color)),(h.kind==="dog"||h.kind==="cat")&&["tan","black","grey","ginger","white"].includes(h.coat)&&(x.coat=h.coat),h.kind==="curtains"&&["nursery","bedroom"].includes(h.room)&&(x.room=h.room),h.rack===!0&&(h.kind==="bike"||h.kind==="surfboard")&&(x.rack=!0),i(h,d+"i"+g,x)});return i(l,d,{count:l.count,items:f})});return i(r,o,{tone:r.tone,count:r.count,parts:c})});return{version:1,seed:xs(n),layout:"place",regions:s,ground:{count:n.ground?.count??0}}}function Rp(n,t,{details:e=!1,highlights:i=n.source?.highlights||{}}={}){let s=new Map,r=new Map,a=new Map;for(let u of t||[])if(typeof u?.id=="string"&&u.id){s.set(u.id,u);let d=Array.isArray(u.parents)?u.parents:u.parent?[u.parent]:[];r.set(u.id,d.map(f=>typeof f=="string"?f:f?.id).filter(Boolean))}function o(u){if(a.has(u))return a.get(u);let d=s.get(u);if(!d||d.state==="cancelled")return!1;a.set(u,!1);let f=r.get(u),h=!f.length||f.some(o);return a.set(u,h),h}for(let u of n.regions){let d=u.eventIds?.[0];if(d&&u.title&&s.get(d)?.title!==u.title&&n.source?.derived)return{}}let c={};function l(u,d){let f=Array.isArray(u.eventIds)?u.eventIds.filter(o):[],h=u.kind&&f.length>1?new Set(f.flatMap(p=>r.get(p))):null,g=[];for(let p of f){if(h?.has(p))continue;let m=i[p]||s.get(p).highlight;m&&o(m)&&r.get(m).includes(p)&&g.push(m)}if(h)for(let p of f)h.has(p)||g.push(p);let x=[];for(let p of new Set([...g,...f])){let m=s.get(p),v=br(m.title);if(!v||v===p)continue;let w=e&&br(m.progress?.text??m.progress);x.push(w?{title:v,summary:w}:{title:v})}if(x.length){let p=br(u.label)||br(s.get(f[0])?.label);c[d]=p?{label:p,records:x}:{records:x}}}return zu(n,{visit:l}),c}function Ip(n,t){if(!t||n?.format!=="fangcun-local-1"||n.pair!==t)throw new Error("\u8FD9\u4EFD\u8BB0\u5F55\u548C\u5F53\u524D\u65B9\u5BF8\u4E0D\u5339\u914D\uFF0C\u8BF7\u9009\u62E9\u4E00\u8D77\u751F\u6210\u7684 .local.json \u6587\u4EF6\u3002");let e={};for(let[i,s]of Object.entries(n.stories||{})){if(!/^r\d+(?:p\d+(?:i\d+)?)?$/.test(i)||!Array.isArray(s?.records))continue;let r=s.records.filter(a=>br(a?.title)).map(a=>({title:br(a.title),summary:br(a.summary)}));r.length&&(e[i]={label:br(s.label),records:r})}if(!Object.keys(e).length)throw new Error("\u8FD9\u4EFD\u6587\u4EF6\u91CC\u6CA1\u6709\u80FD\u67E5\u770B\u7684\u8BB0\u5F55\u3002");return e}var Zy=[[/\bimport\b/,"import\uFF08\u7269\u4EF6\u53EA\u80FD\u7528\u4F20\u8FDB\u6765\u7684 b\uFF09"],[/\brequire\s*\(/,"require"],[/\bprocess\b/,"process"],[/\bglobalThis\b|\b(?:window|document|self|navigator|location)\s*[.[]/,"\u5168\u5C40\u5BF9\u8C61"],[/\bfetch\b|\bXMLHttpRequest\b|\bWebSocket\b|\bWorker\b/,"\u7F51\u7EDC"],[/\beval\b|\bFunction\s*\(/,"eval / Function"],[/\bMath\.random\b/,"Math.random\uFF08\u7528\u4F20\u8FDB\u6765\u7684 rand\uFF0C\u4E16\u754C\u624D\u6BCF\u6B21\u4E00\u6837\uFF09"],[/\bDate\b|\bperformance\b|\bsetTimeout\b|\bsetInterval\b/,"\u65F6\u95F4"],[/\bb\.(custom|mats|matIds|P|N|M|O|stack)\b/,"\u79EF\u6728\u7684\u5185\u90E8\u5B57\u6BB5"]];function Hu(n){let t=[];n.length>4e4&&t.push(`\u6587\u4EF6\u592A\u5927\uFF08${n.length} \u5B57\u7B26\uFF0C\u4E0A\u9650 40000\uFF09`),/export\s+default\s+function/.test(n)||t.push("\u6CA1\u6709 export default function build(b, { rand })"),/export\s+const\s+meta\s*=/.test(n)||t.push("\u6CA1\u6709 export const meta = { footprint: [\u5BBD, \u6DF1] }");let e=n.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g,"''");for(let[i,s]of Zy)i.test(e)&&t.push(`\u4E0D\u5141\u8BB8\uFF1A${s}`);return t}function Jy(n){let t=0,e=n.length,i=()=>{for(;t<e&&/[\s,]/.test(n[t]);)t++},s=()=>(i(),t<e&&/[a-zA-Z]/.test(n[t])),r=()=>{i();let _=/^[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/.exec(n.slice(t));if(!_)throw new Error(`SVG path \u8BFB\u4E0D\u61C2\uFF1A\u2026${n.slice(t,t+12)}`);return t+=_[0].length,parseFloat(_[0])},a=()=>{i();let _=n[t++];if(_!=="0"&&_!=="1")throw new Error("SVG \u5F27\u7EBF\u6807\u5FD7\u4E0D\u5BF9");return _==="1"},o=[],c=null,l=0,u=0,d=0,f=0,h=null,g=0,x=0,p=0,m=0,v="",w=(_,S)=>{c.push([_,S]),l=_,u=S},y=(_,S,A,T,C,P)=>{let F=l,R=u;for(let z=1;z<=12;z++){let H=z/12,X=1-H;c.push([X*X*X*F+3*X*X*H*_+3*X*H*H*A+H*H*H*C,X*X*X*R+3*X*X*H*S+3*X*H*H*T+H*H*H*P])}l=C,u=P,g=A,x=T},M=(_,S,A,T)=>{let C=l,P=u;for(let F=1;F<=8;F++){let R=F/8,z=1-R;c.push([z*z*C+2*z*R*_+R*R*A,z*z*P+2*z*R*S+R*R*T])}l=A,u=T,p=_,m=S},b=(_,S,A,T,C,P,F)=>{let R=l,z=u;if(_===0||S===0){w(P,F);return}_=Math.abs(_),S=Math.abs(S);let H=A*Math.PI/180,X=Math.cos(H),ht=Math.sin(H),q=(R-P)/2,at=(z-F)/2,J=X*q+ht*at,ot=-ht*q+X*at,pt=J*J/(_*_)+ot*ot/(S*S);pt>1&&(_*=Math.sqrt(pt),S*=Math.sqrt(pt));let ct=_*_*S*S-_*_*ot*ot-S*S*J*J,Et=Math.sqrt(Math.max(0,ct/(_*_*ot*ot+S*S*J*J)));T===C&&(Et=-Et);let ut=Et*_*ot/S,xt=-Et*S*J/_,W=X*ut-ht*xt+(R+P)/2,$=ht*ut+X*xt+(z+F)/2,Q=(Ct,Gt,Dt,Vt)=>Math.atan2(Ct*Vt-Gt*Dt,Ct*Dt+Gt*Vt),lt=Q(1,0,(J-ut)/_,(ot-xt)/S),dt=Q((J-ut)/_,(ot-xt)/S,(-J-ut)/_,(-ot-xt)/S);!C&&dt>0&&(dt-=2*Math.PI),C&&dt<0&&(dt+=2*Math.PI);let Pt=Math.max(4,Math.ceil(Math.abs(dt)/(Math.PI/12)));for(let Ct=1;Ct<=Pt;Ct++){let Gt=lt+dt*Ct/Pt;c.push([W+_*Math.cos(Gt)*X-S*Math.sin(Gt)*ht,$+_*Math.cos(Gt)*ht+S*Math.sin(Gt)*X])}l=P,u=F};for(;i(),!(t>=e);){if(s())h=n[t++];else if(!h)throw new Error("SVG path \u5F00\u5934\u4E0D\u662F\u547D\u4EE4");let _=h===h.toLowerCase(),S=h.toUpperCase(),A=_?l:0,T=_?u:0;if(S==="Z"){c&&(l=d,u=f),v="Z",h=null;continue}if(S==="M"){let C=r()+A,P=r()+T;c=[[C,P]],o.push(c),l=d=C,u=f=P,h=_?"l":"L",v="M";continue}if(c||(c=[[l,u]],o.push(c)),v==="Z"&&(c=[[l,u]],o.push(c)),S==="L")w(r()+A,r()+T);else if(S==="H")w(r()+A,u);else if(S==="V")w(l,r()+T);else if(S==="C"){let C=r()+A,P=r()+T,F=r()+A,R=r()+T,z=r()+A,H=r()+T;y(C,P,F,R,z,H)}else if(S==="S"){let C=/[CS]/.test(v)?2*l-g:l,P=/[CS]/.test(v)?2*u-x:u,F=r()+A,R=r()+T,z=r()+A,H=r()+T;y(C,P,F,R,z,H)}else if(S==="Q"){let C=r()+A,P=r()+T,F=r()+A,R=r()+T;M(C,P,F,R)}else if(S==="T"){let C=/[QT]/.test(v)?2*l-p:l,P=/[QT]/.test(v)?2*u-m:u,F=r()+A,R=r()+T;M(C,P,F,R)}else if(S==="A"){let C=r(),P=r(),F=r(),R=a(),z=a(),H=r()+A,X=r()+T;b(C,P,F,R,z,H,X)}else throw new Error(`SVG \u547D\u4EE4\u4E0D\u652F\u6301\uFF1A${h}`);v=S}return o.filter(_=>_.length>2)}function Gu(n,t,e,i=.06){let s=/viewBox="([^"]+)"/.exec(n)?.[1].split(/[\s,]+/).map(Number)||[0,0,24,24],r=[...n.matchAll(/<path[^>]*\sd="([^"]+)"/g)].flatMap(d=>Jy(d[1])),a=new Uint8Array(t*e),o=s[2]*(1+2*i),c=s[3]*(1+2*i),l=s[0]-s[2]*i,u=s[1]-s[3]*i;for(let d=0;d<e;d++)for(let f=0;f<t;f++){let h=l+(f+.5)/t*o,g=u+(d+.5)/e*c,x=0;for(let p of r)for(let m=0;m<p.length;m++){let[v,w]=p[m],[y,M]=p[(m+1)%p.length];w<=g?M>g&&(y-v)*(g-w)-(h-v)*(M-w)>0&&x++:M<=g&&(y-v)*(g-w)-(h-v)*(M-w)<0&&x--}a[d*t+f]=x!==0?1:0}return{w:t,h:e,data:a}}var jn=n=>Math.max(1,Math.min(64,Math.round(n)||1)),Bh=(n,t,e)=>Math.min(e,Math.max(t,n)),Vs=(n,t,e,i,s,r)=>n.box(-t/2,-e/2,i,t/2,e/2,s,r);function di(n,t,e,i,s){let r=e[0]-t[0],a=e[1]-t[1],o=e[2]-t[2],c=i[0]-t[0],l=i[1]-t[1],u=i[2]-t[2],d=[a*u-o*l,o*c-r*u,r*l-a*c],f=Math.hypot(...d);f>1e-10&&n.tri(t,e,i,s,d.map(h=>h/f))}function Vu(n,t,e,i,s,{levels:r=1,trim:a="wood_dark",end:o="cream",ridge:c=t>=e?"x":"y",lift:l=.34},u){let d=jn(r),f=i/d;n.at(0,0,0,c==="y"?90:0,()=>{for(let h=0;h<d;h++){let g=1-.44*h/d,x=(c==="y"?e:t)*g/2,p=(c==="y"?t:e)*g/2,m=h*f,v=Math.min(.13,f*.16),w=m+f;if(h&&Vs(n,x*1.58,p*1.58,m-f*.83,m,o),u==="swept"){let _=Bh(l,0,.62)*f,S=(A,T,C)=>{let P=(2*T-1)*(A>1?-1:1),F=A>1?1:-1,R=A%2?-F:P,z=A%2?P:F,H=v+_*Math.pow(P,4)*(1-C)+(f-v)*C*C;return[x*R*(1-C),p*z*(1-C),m+H]};for(let A=0;A<4;A++)for(let T=0;T<6;T++){let C=T/6,P=(T+1)/6,F=S(A,C,0),R=S(A,P,0),z=S(A,C,.44),H=S(A,P,.44),X=ht=>[ht[0],ht[1],ht[2]-v];di(n,X(F),X(R),R,a),di(n,X(F),R,F,a),di(n,F,R,H,s),di(n,F,H,z,s),di(n,z,H,[0,0,w],s),di(n,X(R),X(F),[0,0,m],a)}continue}Vs(n,2*x,2*p,m,m+v,a);let y=u==="gable"?x:Math.max(0,x-p),M=y?Math.min(v*.57,p*.12):0,b=w-M;if(u==="gable"){let _=Math.min(v,x*.18);n.extrude([[-p,m+v],[p,m+v],[0,b]],"x",-x+_,x-_,s,{cap:o});for(let S of[-1,1])n.extrude([[-p,m+v],[0,b],[p,m+v],[p-M*2,m+v],[0,b-v],[-p+M*2,m+v]],"x",Math.min(S*x,S*(x-_)),Math.max(S*x,S*(x-_)),a)}else{let _=Math.max(0,x-p),S=[-x,-p,m+v],A=[x,-p,m+v],T=[x,p,m+v],C=[-x,p,m+v],P=[-_,0,b],F=[_,0,b];di(n,S,A,F,s),di(n,S,F,P,s),di(n,A,T,F,s),di(n,T,C,P,s),di(n,T,P,F,s),di(n,C,S,P,s)}y>0&&n.cylX(-y,y,0,b,M,a,{sides:8})}})}var zh=class{gableRoof(t,e,i,s="roof_red",r={}){Vu(this,t,e,i,s,r,"gable")}hipRoof(t,e,i,s="roof_grey",r={}){Vu(this,t,e,i,s,r,"hip")}sweptRoof(t,e,i,s="roof_grey",r={}){Vu(this,t,e,i,s,r,"swept")}arch(t,e,i,s="stone",{levels:r=1,opening:a=.59,trim:o="stone_trim"}={}){let c=Math.min(t*Bh(a,.2,.87)/2,i*.68),l=i*.83-c,u=jn(r),d=Math.min(e*.19,t*.042),f=Math.min((t/2-c)*.78,i*.13)/u,h=c+u*f;this.wall(-t/2,t/2,-e/2+d,e/2-d,0,i*.965,s,[{x:0,z:0,w:2*h,h:l+h,arch:!0}]);let g=(x,p)=>[Math.cos(p*Math.PI/16)*x,l+Math.sin(p*Math.PI/16)*x];for(let x=0;x<u;x++){let p=c+x*f,m=p+f,v=e/2-x*d/u,w=x%2?s:o;for(let y of[-1,1])this.box(y*p,-v,0,y*m,v,l,w);for(let y=0;y<16;y++)this.extrude([g(p,y),g(m,y),g(m,y+1),g(p,y+1)],"y",-v,v,w)}Vs(this,t,e,i*.965,i,o)}colonnade(t,e,i,s="stp_col",{levels:r=1,columns:a=4,rows:o=1,trim:c="stone_trim",sides:l=8}={}){let u=jn(a),d=jn(o),f=jn(r),h=i/f,g=Math.min(h*.082,t/u*.21,e/d*.32),x=g*1.46,p=(m,v,w)=>v===1?0:(w-2*x)*(m/(v-1)-.5);for(let m=0;m<f;m++){let v=h*m;for(let w=0;w<u;w++)for(let y=0;y<d;y++){let M=p(w,u,t),b=p(y,d,e);this.box(M-x,b-x,v,M+x,b+x,v+.085*h,c),this.cyl(M,b,v+.085*h,g,h*.728,s,{r2:g*.79,sides:Math.max(4,jn(l))}),this.box(M-x,b-x,v+.813*h,M+x,b+x,v+h*.87,c)}Vs(this,t*.98,e*.94,v+.87*h,v+.95*h,s),Vs(this,t,e,v+.95*h,v+h,c)}}tower(t,e,i,s="stone",{levels:r=3,trim:a="stone_trim",taper:o=.24,glass:c="glass",bays:l=2}={}){let u=jn(r),d=i/u,f=jn(l);for(let h=0;h<u;h++){let g=1-Bh(o,0,.86)*h/Math.max(1,u-1),x=h*d,p=t*g,m=e*g,v=Math.min(.16,.11*d);if(Vs(this,p*.96,m*.96,x,x+v,a),Vs(this,p*.88,m*.88,x+v,x+d-v,s),Vs(this,p,m,x+d-v,x+d,a),!!c)for(let w=0;w<4;w++){let y=w%2?m:p,M=.44*(w%2?p:m);this.at(0,0,x,w*90,()=>{for(let b=0;b<f;b++){let _=((b+.5)/f-.5)*y*.8,S=Math.min(y*.16/f,d*.115);this.box(_-S,-M*1.03,d*.27,_+S,-M,d*.75,c)}})}}}dome(t,e,i,s="roof_grey",{levels:r=5,sides:a=16,trim:o="stone_trim"}={}){let c=jn(r),l=Math.max(4,Math.ceil(jn(a)/4)*4),u=i*.12,d=(h,g)=>{let x=Math.PI/2*h/c,p=g*2*Math.PI/l;return[t*.48*Math.cos(p)*Math.cos(x),e*.48*Math.sin(p)*Math.cos(x),u+(i-u)*Math.sin(x)]},f=Array.from({length:l},(h,g)=>[t*.5*Math.cos(g*2*Math.PI/l),e*.5*Math.sin(g*2*Math.PI/l)]);this.extrude(f,"z",0,u,o);for(let h=0;h<c;h++)for(let g=0;g<l;g++){let x=d(h,g),p=d(h,g+1),m=d(h+1,g+1);di(this,x,p,m,s),h+1<c&&di(this,x,m,d(h+1,g),s)}}facade(t,e,i,s="cream",{levels:r=1,bays:a=3,panes:o=2,trim:c="frame_white",glass:l="glass",back:u=!0,transom:d=!0}={}){let f=jn(r),h=jn(a),g=jn(o),x=t/h,p=i/f,m=Math.min(.095,x*.11,p*.12),v=e*.16;this.box(-t/2,-v,0,t/2,u?v:e/2,i,s);let w=()=>{for(let y=0;y<f;y++){let M=p*y,b=M+m,_=M+p-m;this.box(-t/2,-e/2,M,t/2,-v,b,c),this.box(-t/2,-.44*e,_,t/2,-v,M+p,c);for(let S=0;S<h;S++){let A=-t/2+x*S,T=A+m,C=A+x-m,P=typeof l=="function"?l(S,y):l;this.box(T,-.26*e,b,C,-v,_,P);for(let F=0;F<=g;F++){let R=T+(C-T)*F/g,z=F===0||F===g?m*.48:m*.3;this.box(R-z,-.39*e,b,R+z,-v,_,c)}if(d){let F=b+.69*(_-b);this.box(T,-.41*e,F,C,-.26*e,F+m*.56,c)}}}};w(),u&&this.at(0,0,0,180,w)}balcony(t,e,i,s="stone_trim",{levels:r=2,posts:a=6,rail:o="metal_dark",slabHeight:c=i*.18}={}){let l=Bh(c,i*.05,i*.52),u=jn(r),d=Math.max(2,jn(a)),f=Math.min(.074,t/d*.25,e*.14,(i-l)/(u*1.6));Vs(this,t,e,0,l,s);for(let h=0;h<d;h++){let g=(t-f)*(h/(d-1)-.5);this.box(g-f*.5,-e/2,l,g+f*.5,-e/2+f,i-f,o),(h===0||h===d-1)&&this.box(g-f*.5,e/2-f,l,g+f*.5,e/2,i-f,o)}for(let h=1;h<=u;h++){let g=l+(i-l)*h/u;this.box(-t/2,-e/2,g-f,t/2,-e/2+f,g,o);for(let x of[-1,1])this.box(x*t/2,-e/2+f,g-f,x*(t/2-f),e/2,g,o)}}stairs(t,e,i,s="stp_steps",{levels:r=5,trim:a=s}={}){let o=jn(r),c=i/o,l=e/o,u=[[-e/2,0]];for(let d=0;d<o;d++){let f=-e/2+d*l,h=c*(d+1);u.push([f,h],[f+l,h])}u.push([e/2,0]),this.extrude(u,"x",-t/2,t/2,a,{cap:s})}};var Zo=1e-9;function Ky(n){let t=n/90;if(Math.abs(t-Math.round(t))<1e-9){let i=(Math.round(t)%4+4)%4;return[[1,0],[0,1],[-1,0],[0,-1]][i]}let e=n*Math.PI/180;return[Math.cos(e),Math.sin(e)]}function Qy(n){let t=0;for(let e=0,i=n.length;e<i;e++){let[s,r]=n[e],[a,o]=n[(e+1)%i];t+=s*o-a*r}return t/2}function tv(n){let t=n.map((a,o)=>o),e=[],i=(a,o,c)=>(o[0]-a[0])*(c[1]-a[1])-(o[1]-a[1])*(c[0]-a[0]),s=(a,o,c,l)=>i(o,c,a)>=-Zo&&i(c,l,a)>=-Zo&&i(l,o,a)>=-Zo,r=0;for(;t.length>3&&r++<1e4;){let a=!1;for(let o=0;o<t.length;o++){let c=t[(o+t.length-1)%t.length],l=t[o],u=t[(o+1)%t.length],d=n[c],f=n[l],h=n[u],g=i(d,f,h);if(g<=Zo){if(Math.abs(g)<=Zo){t.splice(o,1),a=!0;break}continue}let x=!0;for(let p of t)if(!(p===c||p===l||p===u)&&s(n[p],d,f,h)){x=!1;break}if(x){e.push([c,l,u]),t.splice(o,1),a=!0;break}}if(!a)break}return t.length===3&&e.push([t[0],t[1],t[2]]),e}var _s=class extends zh{constructor({seed:t=1}={}){super(),this.P=[],this.N=[],this.M=[],this.O=[],this.mats=[],this.matIds=new Map,this.custom={},this.stack=[[0,0,0,1,0,1]],this.obj=0,this.nextObj=1,this.seed=t,this.rand=Di(t),this.min=[1/0,1/0,1/0],this.max=[-1/0,-1/0,-1/0],this.decals=0,this.lights=[],this.actors=[],this.features=[],this.covers=[]}mat(t){let e=this.matIds.get(t);if(e!==void 0)return e;let i=Be[t]||this.custom[t];if(!i)throw new Error(`\u6CA1\u6709\u8FD9\u79CD\u6750\u8D28\uFF1A${t}`);return e=this.mats.length,this.mats.push(i),this.matIds.set(t,e),i.pat?.alt&&this.mat(i.pat.alt),i.pat?.mortar&&this.mat(i.pat.mortar),i.pat?.snow&&(this.mat(i.pat.snow),this.mat(i.pat.rock)),e}at(t,e,i,s,r){typeof s=="function"&&(r=s,s={}),typeof s=="number"&&(s={rot:s});let[a,o,c,l,u,d]=this.stack[this.stack.length-1],[f,h]=Ky(s.rot||0),g=s.scale||1;this.stack.push([a+d*(l*t-u*e),o+d*(u*t+l*e),c+d*i,l*f-u*h,u*f+l*h,d*g]);try{r()}finally{this.stack.pop()}}object(t){let e=this.obj;this.obj=this.nextObj++;try{t()}finally{this.obj=e}}tag(t,e,i,s={}){if(this.M.length<=t)return;let r=(Array.isArray(e)?e:[e]).map(a=>a?.key).filter(Boolean);(r.length||s.scenery)&&this.features.push({start:t,end:this.M.length,keys:r,kind:i,...s})}feature(t,e,i,s){let r=this.M.length,a=i();return this.tag(r,t,e,s),a}cover(t,e){let i=this.M.length;e(),t?.key&&this.M.length>i&&this.covers.push({key:t.key,start:i,end:this.M.length})}_v(t){let[e,i,s,r,a,o]=this.stack[this.stack.length-1];return[e+o*(r*t[0]-a*t[1]),i+o*(a*t[0]+r*t[1]),s+o*t[2]]}_n(t){let e=this.stack[this.stack.length-1],i=e[3],s=e[4];return[i*t[0]-s*t[1],s*t[0]+i*t[1],t[2]]}tri(t,e,i,s,r,a=r,o=r){let c=typeof s=="number"?s:this.mat(s);for(let[l,u]of[[t,r],[e,a],[i,o]]){let d=this._v(l),f=this._n(u);this.P.push(d[0],d[1],d[2]),this.N.push(f[0],f[1],f[2]);for(let h=0;h<3;h++)d[h]<this.min[h]&&(this.min[h]=d[h]),d[h]>this.max[h]&&(this.max[h]=d[h])}this.M.push(c),this.O.push(this.obj)}quad(t,e,i,s,r,a){this.tri(t,e,i,r,a),this.tri(t,i,s,r,a)}box(t,e,i,s,r,a,o){t>s&&([t,s]=[s,t]),e>r&&([e,r]=[r,e]),i>a&&([i,a]=[a,i]);let c=this.mat(o);this.quad([t,e,a],[s,e,a],[s,r,a],[t,r,a],c,[0,0,1]),this.quad([t,e,i],[s,e,i],[s,e,a],[t,e,a],c,[0,-1,0]),this.quad([s,e,i],[s,r,i],[s,r,a],[s,e,a],c,[1,0,0]),this.quad([t,r,i],[t,e,i],[t,e,a],[t,r,a],c,[-1,0,0]),this.quad([s,r,i],[t,r,i],[t,r,a],[s,r,a],c,[0,1,0])}cyl(t,e,i,s,r,a,{r2:o=s,sides:c=16,start:l=0}={}){let u=this.mat(a),d=(s-o)/r,f=h=>l*Math.PI/180+h/c*Math.PI*2;for(let h=0;h<c;h++){let g=f(h),x=f(h+1),p=Math.cos(g),m=Math.sin(g),v=Math.cos(x),w=Math.sin(x),y=bn([p,m,d]),M=bn([v,w,d]),b=[t+s*p,e+s*m,i],_=[t+s*v,e+s*w,i],S=[t+o*p,e+o*m,i+r],A=[t+o*v,e+o*w,i+r];o>0?(this.tri(b,_,A,u,y,M,M),this.tri(b,A,S,u,y,M,y)):this.tri(b,_,S,u,y,M,bn([(p+v)/2,(m+w)/2,d])),o>0&&this.tri([t,e,i+r],S,A,u,[0,0,1])}}cylX(t,e,i,s,r,a,{sides:o=12}={}){this._hcyl("x",t,e,i,s,r,a,o)}cylY(t,e,i,s,r,a,{sides:o=12}={}){this._hcyl("y",t,e,i,s,r,a,o)}_hcyl(t,e,i,s,r,a,o,c){let l=this.mat(o),u=(x,p)=>t==="x"?[x,s+a*Math.cos(p),r+a*Math.sin(p)]:[s+a*Math.cos(p),x,r+a*Math.sin(p)],d=x=>t==="x"?[0,Math.cos(x),Math.sin(x)]:[Math.cos(x),0,Math.sin(x)],f=x=>t==="x"?[x,s,r]:[s,x,r],h=t==="x"?[-1,0,0]:[0,-1,0],g=t==="x"?[1,0,0]:[0,1,0];for(let x=0;x<c;x++){let p=x/c*Math.PI*2,m=(x+1)/c*Math.PI*2;this.tri(u(e,p),u(i,p),u(i,m),l,d(p),d(p),d(m)),this.tri(u(e,p),u(i,m),u(e,m),l,d(p),d(m),d(m)),this.tri(f(e),u(e,m),u(e,p),l,h),this.tri(f(i),u(i,p),u(i,m),l,g)}}sphere(t,e,i,s,r,{sx:a=1,sy:o=1,sz:c=1,segs:l=14,rings:u=9}={}){let d=this.mat(r),f=s*a,h=s*o,g=s*c,x=(p,m)=>{let v=p/l*Math.PI*2,w=m/u*Math.PI,y=Math.sin(w)*Math.cos(v),M=Math.sin(w)*Math.sin(v),b=Math.cos(w);return[[t+f*y,e+h*M,i+g*b],bn([y/a,M/o,b/c])]};for(let p=0;p<u;p++)for(let m=0;m<l;m++){let[v,w]=x(m,p),[y,M]=x(m+1,p),[b,_]=x(m+1,p+1),[S,A]=x(m,p+1);p>0&&this.tri(v,S,y,d,w,A,M),p<u-1&&this.tri(y,S,b,d,M,A,_)}}extrude(t,e,i,s,r,{side:a=r,cap:o=r}={}){let c=t.map(x=>[x[0],x[1]]);Qy(c)<0&&(c=c.reverse()),i>s&&([i,s]=[s,i]);let l=e==="y"?(x,p,m)=>[x,m,p]:e==="x"?(x,p,m)=>[m,x,p]:(x,p,m)=>[x,p,m],u=e==="y"?(x,p)=>[x,0,p]:e==="x"?(x,p)=>[0,x,p]:(x,p)=>[x,p,0],d=e==="y"?[[0,-1,0],[0,1,0]]:e==="x"?[[-1,0,0],[1,0,0]]:[[0,0,-1],[0,0,1]],f=this.mat(a),h=this.mat(o),g=tv(c);for(let[x,p,m]of g)e!=="z"&&this.tri(l(...c[x],i),l(...c[p],i),l(...c[m],i),h,d[0]),this.tri(l(...c[x],s),l(...c[p],s),l(...c[m],s),h,d[1]);for(let x=0;x<c.length;x++){let[p,m]=c[x],[v,w]=c[(x+1)%c.length],y=v-p,M=w-m,b=Math.hypot(y,M);if(b<Zo)continue;let _=u(M/b,-y/b);this.quad(l(p,m,i),l(v,w,i),l(v,w,s),l(p,m,s),f,_)}}gable(t,e,i,s,r,a,o,{ridge:c="x",over:l=.18,end:u=o}={}){if(c==="x"){let d=(s-e)/2,f=l*a/d,h=(e+s)/2;this.extrude([[e-l,r-f],[s+l,r-f],[h,r+a]],"x",t-l,i+l,o,{side:o,cap:u})}else{let d=(i-t)/2,f=l*a/d,h=(t+i)/2;this.extrude([[t-l,r-f],[i+l,r-f],[h,r+a]],"y",e-l,s+l,o,{side:o,cap:u})}}pyramid(t,e,i,s,r,a,o){let c=this.mat(o),l=[(t+i)/2,(e+s)/2,r+a],u=[[t,e,r],[i,e,r],[i,s,r],[t,s,r]];for(let d=0;d<4;d++){let f=u[d],h=u[(d+1)%4],g=bn(ev(Pp(h,f),Pp(l,f)));this.tri(f,h,l,c,g)}}wall(t,e,i,s,r,a,o,c=[]){let l=c.map(g=>{let x=g.x-g.w/2,p=g.x+g.w/2,m=g.z,v=g.z+g.h;return{...g,l:x,r:p,b:m,t:v,zs:g.arch?v-g.w/2:v}}),u=(g,x,p)=>{let m=g.map(w=>Math.min(p,Math.max(x,w))).sort((w,y)=>w-y),v=[];for(let w of m)(!v.length||w-v[v.length-1]>1e-6)&&v.push(w);return v[0]=x,v[v.length-1]=p,v},d=u([t,e,...l.flatMap(g=>[g.l,g.r])],t,e),f=u([r,a,...l.flatMap(g=>[g.b,g.t])],r,a),h=(g,x)=>l.some(p=>g>p.l&&g<p.r&&x>p.b&&x<p.t);for(let g=0;g+1<f.length;g++){let x=f[g],p=f[g+1],m=(x+p)/2,v=null;for(let w=0;w+1<d.length;w++){let y=d[w],M=d[w+1];if(!h((y+M)/2,m)){v=v?[v[0],M]:[y,M];continue}v&&(this.box(v[0],i,x,v[1],s,p,o),v=null)}v&&this.box(v[0],i,x,v[1],s,p,o)}for(let g of l){let x=g.w/2,p=8,m=(b,_)=>Array.from({length:p+1},(S,A)=>{let T=b+(_-b)*A/p;return[g.x+x*Math.cos(T),g.zs+x*Math.sin(T)]});g.arch&&(this.extrude([[g.l,g.zs],...m(Math.PI,Math.PI/2).slice(0,-1),[g.x,g.t],[g.l,g.t]],"y",i,s,o),this.extrude([[g.x,g.t],...m(Math.PI/2,0).slice(1),[g.r,g.zs],[g.r,g.t]],"y",i,s,o));let v=g.niche??(g.glass?Math.min(.06,(s-i)/2):null);if(v==null)continue;let w=g.niche!=null?g.back||o:g.glass,y=g.niche!=null?i+g.niche:i+v,M=g.niche!=null?s:y+.02;this.box(g.l,y,g.b,g.r,M,g.zs,w),g.arch&&this.extrude([[g.l,g.zs],[g.r,g.zs],...m(0,Math.PI).slice(1,-1)],"y",y,M,w)}}heightfield(t,e,i,s,r,a,o,c,{base:l=0,skirt:u=c}={}){let d=this.mat(c),f=this.mat(u),h=(i-t)/r,g=(s-e)/a,x=[];for(let y=0;y<=a;y++)for(let M=0;M<=r;M++)x.push(o(t+M*h,e+y*g));let p=(y,M)=>x[Math.max(0,Math.min(a,M))*(r+1)+Math.max(0,Math.min(r,y))],m=(y,M)=>bn([(p(y-1,M)-p(y+1,M))/(2*h),(p(y,M-1)-p(y,M+1))/(2*g),1]),v=(y,M)=>[t+y*h,e+M*g,p(y,M)];for(let y=0;y<a;y++)for(let M=0;M<r;M++)this.tri(v(M,y),v(M+1,y),v(M+1,y+1),d,m(M,y),m(M+1,y),m(M+1,y+1)),this.tri(v(M,y),v(M+1,y+1),v(M,y+1),d,m(M,y),m(M+1,y+1),m(M,y+1));let w=(y,M)=>{for(let b=0;b+1<y.length;b++){let _=y[b],S=y[b+1],A=Math.max(_[2],S[2]),T=Math.max(1,Math.ceil((A-l)/.5));for(let C=0;C<T;C++){let P=l+(A-l)*C/T,F=l+(A-l)*(C+1)/T,R=Math.min(_[2],P),z=Math.min(_[2],F),H=Math.min(S[2],P),X=Math.min(S[2],F);z-R<1e-6&&X-H<1e-6||this.quad([_[0],_[1],R],[S[0],S[1],H],[S[0],S[1],X],[_[0],_[1],z],f,M)}}};w(Array.from({length:r+1},(y,M)=>v(M,0)),[0,-1,0]),w(Array.from({length:a+1},(y,M)=>v(r,M)),[1,0,0]),w(Array.from({length:r+1},(y,M)=>v(r-M,a)),[0,1,0]),w(Array.from({length:a+1},(y,M)=>v(0,a-M)),[-1,0,0])}decal(t,e,i,s,r,a,o,c){let l=`decal_${this.decals++}`,u=this._v([t,r,i]),d=this._v([e,r,i]),f=this.stack[this.stack.length-1][5],h=Math.hypot(d[0]-u[0],d[1]-u[1]);this.custom[l]={...Be[c],id:l,pat:{t:"mask",mask:a,o:u,U:[(d[0]-u[0])/h,(d[1]-u[1])/h],lu:h,lv:(s-i)*f,alt:o}},this.mat(o),this.quad([t,r,i],[e,r,i],[e,r,s],[t,r,s],l,[0,-1,0])}light(t,e,i,s="#FFB566",r=1,a=4){this.lights.push({p:this._v([t,e,i]),color:s,intensity:r,distance:a*this.stack[this.stack.length-1][5]})}actor(t,e={}){let i=this.stack[this.stack.length-1][5],s=a=>this._v(a),r={kind:t,...e};if(e.at&&(r.at=s(e.at)),e.box){let a=s(e.box.slice(0,3)),o=s(e.box.slice(3));r.box=[Math.min(a[0],o[0]),Math.min(a[1],o[1]),Math.min(a[2],o[2]),Math.max(a[0],o[0]),Math.max(a[1],o[1]),Math.max(a[2],o[2])]}e.r&&(r.r=e.r*i),this.actors.push(r)}finish(){return{lights:this.lights,actors:this.actors,features:this.features,covers:this.covers,pos:Float32Array.from(this.P),nrm:Float32Array.from(this.N),mat:Uint16Array.from(this.M),obj:Uint32Array.from(this.O),materials:this.mats,count:this.M.length,min:this.min,max:this.max}}};function bn(n){let t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}var Pp=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],ev=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];var Ko=(n,t)=>Di(Gs(n.obj,Math.round(t*1e3),17,n.seed));function Jo(n,t,e,i,s,r,a="trunk"){n.at(0,0,i,t*180/Math.PI,()=>{let o=s-i;n.extrude([[-r,0],[r,0],[e+r*.45,o],[e-r*.45,o]],"y",-r*.68,r*.68,a)})}function Kr(n,t,e,i,s,r,a,o=.84,c=!1){let l=c?6:8,u=c?4:5,d=t()*Math.PI*2,f=n.mat(a),h=x=>{let p=Math.PI*x/u,m=Math.sin(p),v=Math.cos(p);return Array.from({length:l},(w,y)=>{let M=y/l*Math.PI*2,b=Math.cos(M)*m,_=Math.sin(M)*m,S=r*(1+m*(.082*Math.cos(M*3+d+v)+.111*Math.sin(5*M+2*p+d)));return{p:[e+b*S*1.08,i+_*S,s+r*o*(v+.11*Math.sin(d+3*M)*m)],n:bn([b/1.08,_,v/o+.1])}})},g=h(0);for(let x=1;x<=u;x++){let p=h(x);for(let m=0;m<l;m++){let v=(m+1)%l,w=g[m],y=p[m],M=p[v],b=g[v];x>1&&n.tri(w.p,y.p,b.p,f,w.n,y.n,b.n),x<u&&n.tri(b.p,y.p,M.p,f,b.n,y.n,M.n)}g=p}}function Ai(n,t=2.4,e=1,i=null){let s=Ko(n,t),r=Math.PI*2,a=s()*r,o=s()*r,c=i?["petal_shade","blossom","blossom_light","petal_tip"]:["crown_shade","crown","crown_light","leaf_tip"],l=e*(.08+.09*s()),u=e*(.97+.12*s());n.cyl(0,0,0,.127*e,t*.55,"trunk",{r2:.073*e,sides:8}),Jo(n,a,l*1.2,t*.37,t*.83,.073*e);for(let d=0;d<4;d++)Jo(n,a+d*1.57,(.22+.13*s())*e,t*.09,.035,.066*e);for(let d=0;d<7;d++){let f=i&&d<6?i:s,h=d/6,g=o+2.4*d+f()*.58,x=u*(d===6?.145:.7-.33*h),p=(.362+.096*f()+.083*h)*u,m=l*h*Math.cos(a)+x*Math.cos(g),v=l*h*Math.sin(a)+x*Math.sin(g),w=t*(.575+.4*h+.074*f()),y=d<1?0:d<5?1:2;Jo(n,g,x*.89,t*(.23+.055*d),w,.068*e),Kr(n,s,m,v,w-.1*p,p,c[y]);for(let M=0;M<3;M++){let b=g+1.95*M+s()*.45,_=p*(.61+.28*s());Kr(n,s,m+_*Math.cos(b),v+_*Math.sin(b),w+p*(.25+s()*.22),p*(M===1?.49+.21*s():.31+.24*s()),c[Math.min(2,y+(M===1?1:0))],.72+.25*s(),!0)}for(let M=0;M<12;M++){let b=r*s(),_=.1+.86*s(),S=Math.sqrt(1-_*_)*p*1.04,A=m+S*Math.cos(b),T=v+S*Math.sin(b),C=w+p*_*.74,P=b+.88*s(),F=(.032+s()*.033)*u,R=(.086+s()*.1)*u,z=Math.cos(P),H=Math.sin(P),X=A+z*R*.5,ht=T+H*R*.5,q=C+.067*s()*u;n.quad([A,T,C-.021],[X-H*F,ht+z*F,q+.024],[A+R*z,T+R*H,q],[X+H*F,ht-z*F,q+.024],c[M<(i?8:3)?3:2],bn([z*.46,H*.46,1]))}}for(let d=0;d<4;d++){let f=d*2.4+a,h=(.19+.11*s())*e;Kr(n,s,Math.cos(f)*h,Math.sin(f)*h,.1*e,(.12+s()*.07)*e,d%2?"leaf":"moss",1,!0)}}function Ws(n,t,e=2.4,i=1,s=Di(1)){if(t==="cypress"){let r=Ko(n,e);n.cyl(0,0,0,.08,e*.53,"trunk",{r2:.046,sides:6});for(let a=0;a<5;a++){let o=a*2.4+r(),c=(a===4?.034:.09)*i;n.sphere(c*Math.cos(o),c*Math.sin(o),e*(.36+a*.134),i*(.34-a*.048),a%2?"leaf_dark":"cypress",{sz:1.55+r()*.3,segs:8,rings:5})}return}if(t==="birch"){let r=Ko(n,e);n.cyl(0,0,0,.08,e*.88,"birch",{r2:.032,sides:7});for(let a=0;a<4;a++){let o=s(),c=a*1.7+o,l=(.28+.12*o)*i,u=e*(.62+.1*a);Jo(n,c,l,e*(.32+a*.11),u,.047*i,"birch");let d=Math.cos(c)*l,f=Math.sin(c)*l,h=i*(.33+.08*o);Kr(n,r,d,f,u,h,a%2?"leaf_light":"leaf",1.22),Kr(n,r,d*1.6,f*1.6,u-.28*h,h*.61,"crown_light",1.06,!0)}return}if(t==="blossom")return Ai(n,e,i,s);Ai(n,e,i)}function kp(n,t,e){let i=Ko(n,t);n.cyl(0,0,0,.16,t*.71,"trunk",{r2:.08,sides:8}),Kr(n,i,0,0,t*.88,.74,"willow",.68);for(let s=0;s<6;s++){let r=s*1.047+.28*i(),a=.56+.16*i(),o=t*(.73+.13*i());Jo(n,r,a,t*.38,o,.096),Kr(n,i,Math.cos(r)*a,Math.sin(r)*a,o,.53+.11*i(),s%2?"willow":"crown",.69)}for(let s=0;s<16;s++){let r=s/16*Math.PI*2+e()*.2,a=.84+e()*.24,o=1.2+e()*.94,c=i()*.27-.135,l=u=>[a*(.74+.51*Math.sin(u*2.42)),c*u,t*.82-o*u*u];n.at(0,0,0,r*180/Math.PI,()=>{for(let u=0;u<10;u++){let d=u/10,[f,h,g]=l(d),[x,p,m]=l(d+.1),v=.047-d*.031,w=bn([d+.31,0,1.05-d]);n.quad([f,h-v,g],[f,h+v,g],[x,p+v,m],[x,p-v,m],"willow",w);for(let y of[-1,1]){let M=.069+.092*i(),b=g-.082*d;n.tri([f,h,g],[f+.064,h+y*M,b-.13],[x+.059,p+y*M*.37,m-.25],(u+s)%3?"willow":"crown_light",bn([.7,y*.37,.52]))}}})}}function ys(n,t=1.8,e=!0){let i=Ko(n,t),s=(i()-.5)*.08*t;n.cyl(0,0,0,.07,t*.45,"trunk",{r2:.044,sides:6});for(let r=0;r<3;r++){let a=t*(.34-r*.08),o=t*(.18+r*.24),c=i()*Math.PI,l=[s*(r+1)/3,0,o+t*.4],u=[];for(let f=0;f<12;f++){let h=c+f*Math.PI/6,g=a*(f%2?.738:.98)*(.93+.16*i());u.push([s*r/3+Math.cos(h)*g,Math.sin(h)*g,o+t*(f%2*.055+i()*.035)])}let d=u.map(([f,h,g],x)=>{let p=(x%2?.52:.59)+i()*.13;return[l[0]+(f-l[0])*p,h*p,l[2]+(g-l[2])*p]});for(let f=0;f<u.length;f++){let h=(f+1)%u.length,g=c+(f+.5)*Math.PI/6,x=bn([Math.cos(g),Math.sin(g),a/(t*.4)]);if(e?(n.quad(u[f],u[h],d[h],d[f],"pine",x),n.tri(d[f],d[h],l,"snow_cap",x)):(n.quad(u[f],u[h],d[h],d[f],"pine",x),n.tri(d[f],d[h],l,r===2?"pine_tip":"pine",x)),f%2===0){let[p,m,v]=u[f],w=Math.cos(g),y=Math.sin(g),M=[p-y*a*.22,m+w*a*.22,v+.07*t],b=[p+y*a*.19,m-w*a*.19,v+.055*t],_=[p+w*a*.12,m+y*a*.12,v-t*.027],S=r===0&&f%4===0?"crown_shade":"pine";n.tri(d[f],M,_,S,x),n.tri(d[f],_,b,S,x)}}}}function Pe(n,t=.3,e=4,i){let s=0;for(let r=0;r<e;r++){s=r/e*Math.PI*2+i()*.87;let a=t*(.48+i()*.48),o=t*(.62+i()*.32);n.sphere(Math.cos(s)*t*.61,Math.sin(s)*t*.61,a,o,r%2?"leaf":"leaf_dark",{sz:.89,segs:7,rings:5})}n.sphere(.25*t*Math.cos(s),.25*t*Math.sin(s),t*1.13,t*.72,"leaf_light",{segs:7,rings:5}),n.sphere(-.59*t*Math.cos(s),-.59*t*Math.sin(s),t*1.27,t*.44,"leaf",{segs:6,rings:4})}function wr(n,t,e,i,s,r){let a=(o,c,l)=>[t+Math.cos(o)*s*c,e+Math.sin(o)*s*c,i+l*s];for(let o=0;o<5;o++){let c=o*Math.PI*.4;n.quad([t,e,i],a(c-.55,.75,.29),a(c,1,.53),a(c+.55,.75,.29),r,bn([-Math.cos(c)*.44,-Math.sin(c)*.44,1])),o%2===0&&n.tri(a(c-1.2,.35,-1),a(c,1.27,-.2),a(c+1.2,.35,-1),"leaf_dark",[0,0,1])}n.cyl(t,e,i,.34*s,s*.38,r==="flower_yellow"?"flower_red":"flower_yellow",{r2:.24*s,sides:5})}function Ye(n,t="bush",e=1.2,i,s="pot"){n.at(0,0,0,{scale:e},()=>{if(n.cyl(0,0,0,.15,.26,s,{r2:.19,sides:12}),n.cyl(0,0,.21,.198,.05,s,{sides:12}),n.cyl(0,0,.26,.17,.02,"soil_c",{sides:12}),t==="monstera")for(let r=0;r<6;r++){let a=r/6*Math.PI*2+i()*.4,o=.18+i()*.08,c=.5+i()*.35;Jo(n,a,o,.26,c,.013,"leaf_dark"),n.at(0,0,c,a*180/Math.PI,()=>{for(let l of[-1,1]){let u=[o-.06,0,.03],d=[o+.22,0,-.1],f=bn([.28,.4*l,1]),h=r%2?"leaf_dark":"leaf";n.quad([o-.16,0,0],[o-.08,l*.15,-.03],[o+.06,l*.17,-.05],u,h,f),n.quad(u,[o+.02,l*.08,-.017],[o+.14,l*.11,-.06],d,h,f)}})}else if(t==="snake")for(let r=0;r<6;r++){let a=r/6*Math.PI*2,o=.07,c=.45+i()*.25;n.at(0,0,.26,a*180/Math.PI,()=>{let l=[o+.09,0,c];for(let u of[-1,1])n.quad([o,0,0],[o,u*.046,c*.29],l,[o+.06,0,c*.5],u>0?"leaf":"leaf_dark",bn([1,u*.5,.1]))})}else if(n.at(0,0,.24,()=>Pe(n,.2,4,i)),t==="flower")for(let r=0;r<5;r++){let a=r/5*Math.PI*2;wr(n,Math.cos(a)*.13,Math.sin(a)*.13,.55+i()*.08,.077,["flower_pink","flower_yellow","flower_white"][r%3])}})}function vs(n,t=3){n.cyl(0,0,0,.07,.25,"metal_dark",{sides:8}),n.cyl(0,0,.25,.045,t-.25,"metal_dark",{sides:8}),n.box(-.03,-.55,t-.08,.03,0,t-.02,"metal_dark"),n.box(-.12,-.75,t-.2,.12,-.45,t-.06,"metal_dark"),n.box(-.1,-.73,t-.22,.1,-.47,t-.2,"lamp")}function Xs(n){for(let t=0;t<3;t++)n.box(-.8,-.2+t*.14,.42,.8,-.1+t*.14,.47,"wood");for(let t=0;t<2;t++)n.box(-.8,.22,.55+t*.16,.8,.27,.66+t*.16,"wood");for(let t of[-.65,.65])n.box(t-.04,-.2,0,t+.04,.2,.42,"metal_dark"),n.box(t-.04,.2,0,t+.04,.27,.9,"metal_dark")}function Gh(n){n.cyl(0,0,0,.08,.5,"metal_dark",{sides:8}),n.cyl(0,0,.5,.09,.05,"metal_light",{sides:8})}function ye(n,[t,e,i],[s,r,a],o,c){let l=Math.hypot(s-t,r-e),u=Math.hypot(l,a-i);if(u<1e-4)return;let d=(a-i)*o/u,f=l*o/u;n.at(t,e,i,Math.atan2(r-e,s-t)*180/Math.PI,()=>{n.extrude([[-d,f],[d,-f],[l+d,a-i-f],[l-d,a-i+f]],"y",-o,o,c)})}function Hh(n,t,e,i,s,r,a,o){let c=(l,u)=>[t+u*Math.cos(l*Math.PI/12),i+u*Math.sin(l*Math.PI/12)];for(let l=0;l<24;l++)n.extrude([c(l,s-r),c(l,s),c(l+1,s),c(l+1,s-r)],"y",e-a,e+a,typeof o=="string"?o:o(l))}function Ms(n,t=!1){let e=t?"teal":"bike";for(let s of[-.54,.54]){Hh(n,s,0,.35,.353,.048,.035,"bc_black"),Hh(n,s,0,.35,.31,.025,.032,"cream");for(let r=0;r<12;r++){let a=r*Math.PI/6;ye(n,[s,0,.35],[s+.29*Math.cos(a),0,.35+.29*Math.sin(a)],.007,"metal_light")}n.cylY(-.066,.066,s,.35,.043,"metal_dark",{sides:8})}let i=(s,r,a,o,c=0,l=.027,u=e)=>ye(n,[s,c,r],[a,c,o],l,u);for(let s of[-.057,.057])i(-.54,.35,-.21,.83,s,.02),i(-.54,.35,-.02,.29,s,.021),i(.54,.35,.34,.98,s);i(-.02,.29,-.26,.91),i(-.02,.29,.39,.81),i(-.22,.81,.38,.81),i(-.24,.86,-.29,1,0,.026,"metal_light"),i(.34,.91,.3,1.08,0,.024,"metal_light"),n.sphere(-.3,0,1.01,.128,"wood_dark",{sx:1.16,sy:.68,sz:.37,segs:10,rings:4}),n.cylY(-.246,.246,.3,1.08,.025,"metal_dark",{sides:7});for(let s of[-.27,.27])n.cylY(s-.075,s+.075,.3,1.08,.033,"wood_dark",{sides:7});if(n.sphere(.33,-.145,1.105,.048,"gold",{segs:7,rings:4}),n.cylY(-.105,.075,-.02,.29,.087,"metal_dark",{sides:12}),i(-.02,.29,.12,.2,-.1,.018,"metal_light"),n.box(.06,-.18,.17,.18,-.09,.2,"metal_dark"),ye(n,[-.02,0,.3],[-.25,.18,-.01],.019,"metal_dark"),t)for(let s of[-.51,.52])n.box(s-.024,-.39,.41+s*.054,s+.024,.022,.45+s*.054,"metal_dark"),n.box(s-.024,-.25,.425+s*.054,s+.024,-.216,.925,"metal_dark")}function Lp(n){let t=[[-1.35,-.14],[-1.3,-.21],[-.89,-.25],[-.3,-.277],[.36,-.27],[.89,-.23],[1.14,-.18],[1.3,-.105],[1.366,-.044],[1.38,0]],e=s=>s.map(([r,a])=>[r,.696+a+r*.054]);n.extrude(e([...t,...t.slice(0,-1).reverse().map(([s,r])=>[s,-r])]),"y",-.37,-.266,"surf",{side:"teal"});let i=(s,r,a=-.374)=>n.extrude(e(s),"y",a,a+.004,r);i([[-1.31,-.01],[1.35,-.01],[1.35,.01],[-1.31,.01]],"wood_dark"),i([[-1.34,-.114],[-1.3,-.201],[-1.16,-.21],[-1.01,.232],[-1.31,.2],[-1.34,.12]],"surf_stripe",-.379),i([[-1.08,-.216],[-1,-.223],[-.84,.237],[-.927,.239]],"surf_stripe",-.379),i([[-.948,-.229],[-.891,-.23],[-.728,.239],[-.79,.239]],"teal",-.379),i([[.854,.058],[1.13,.081],[.82,.136]],"teal");for(let s of[-.51,.52]){let r=.696+s*.054;n.box(s-.024,-.403,r-.287,s+.024,-.382,r+.288,"metal_dark");for(let a of[r-.29,r+.27])n.box(s-.024,-.403,a,s+.024,-.25,a+.03,"metal_dark");n.box(s-.03,-.412,r-.172,s+.03,-.396,r-.094,"cream")}}function Vh(n){n.box(-.5,-.16,.18,.5,.16,.5,"scooter"),n.box(-.4,-.15,.5,.1,.15,.62,"black"),n.box(.38,-.04,.4,.46,.04,1.05,"metal_dark"),n.box(.38,-.27,1,.46,.27,1.06,"black");for(let t of[-.38,.42])n.cylY(-.05,.05,t,.18,.18,"black",{sides:12})}function Wh(n,t){n.box(-.8,-.28,0,.8,.28,.45,"curb");for(let e=0;e<4;e++)n.at(-.58+e*.39,0,.4,()=>Pe(n,.2,3,t));for(let e=0;e<6;e++)n.sphere(-.65+e*.26,(t()-.5)*.3,.78+t()*.08,.07,["flower_pink","flower_yellow","flower_white"][e%3],{segs:6,rings:4})}function Xu(n,t=.5){n.box(-t/2,-t/2,0,t/2,t/2,t*.8,"crate")}function Dp(n){n.extrude([[-.28,0],[-.2,0],[-.03,.95],[-.1,.95]],"y",-.25,.25,"wood"),n.extrude([[.2,0],[.28,0],[.1,.95],[.03,.95]],"y",-.25,.25,"wood"),n.extrude([[-.27,.1],[-.21,.1],[-.05,.85],[-.11,.85]],"y",-.22,.22,"chalkboard")}function Je(n,t,e,i,s,r,{frame:a="frame_white",sill:o="stone_trim"}={}){n.at(t,-.045,e-.04,()=>n.facade(i+.12,.11,s+.12,a,{bays:1,back:!1,trim:a,glass:r?"glass_warm":"glass"})),n.box(t-i/2-.1,-.14,e-.08,t+i/2+.1,.01,e,o)}function Sr(n,t,e,i="frame_dark",s="glass_warm"){n.at(0,-.048,0,()=>n.facade(t,.1,e,i,{bays:1,panes:2,back:!1,trim:i,glass:s})),n.box(-t*.46,-.105,.06,t*.46,-.07,e*.17,i);for(let r of[-1,1])n.box(t*.095*r-.018,-.119,e*.4,t*.095*r+.018,-.072,e*.59,"gold")}function qu(n,t,e,i,s){n.box(t-i/2,-.32,e-.24,t+i/2,-.04,e,"wood_dark");for(let r=0;r<4;r++)n.sphere(t-i/2+.12+r*(i-.24)/3,-.18,e+.04,.11,r%2?"leaf":"leaf_dark",{segs:8,rings:5});for(let r=0;r<3;r++)wr(n,t-i/3+r*i/3,-.24,e+.15,.085,["flower_pink","flower_red","flower_yellow"][(r+Math.floor(s()*3))%3])}function $u(n,t,e,i,s,r,a){n.extrude([[0,i],[-s,i-r],[-s,i-r-.12],[-s+.06,i-r-.12],[0,i-.08]],"x",t,e,a)}function yc(n,t=1){n.at(0,0,0,{scale:t},()=>{n.box(-.4,-.32,0,.4,0,.55,"ac"),n.cylY(-.34,-.32,.08,.28,.17,"frame_dark",{sides:12})})}function Xh(n,t){n.box(-.05,-.12,0,.05,-.02,t,"metal_light")}function qh(n){n.cyl(0,0,.2,.42,.75,"ac",{sides:12}),n.box(-.35,-.35,0,.35,.35,.2,"metal_dark")}function Fp(n){n.extrude([[-.6,.15],[.6,.55],[.6,.6],[-.6,.2]],"x",-.9,.9,"solar");for(let t of[-.8,.8])n.box(t-.03,.45,0,t+.03,.51,.55,"metal_dark")}function Np(n,t=1.8){n.cyl(0,0,0,.03,t,"metal_dark",{sides:6});for(let e=0;e<3;e++)n.box(-.35+e*.08,-.02,t*(.55+e*.15),.35-e*.08,.02,t*(.55+e*.15)+.03,"metal_dark")}function Er(n,t){n.cyl(0,0,0,.42,.06,"wood",{sides:12}),n.cyl(0,0,.06,.05,.56,"metal_dark",{sides:6}),n.cyl(0,0,.62,.42,.04,"wood",{sides:12});for(let e=0;e<2;e++){let i=3.5+2.4*e;n.cyl(Math.cos(i)*.75,Math.sin(i)*.75,0,.2,.42,"wood",{sides:10})}n.cyl(0,0,.66,.03,1.5,"white",{sides:6}),n.cyl(0,0,1.8,1.05,.38,"teal_stripes",{r2:.05,sides:8})}function Qo(n,t=3){let e=t/2;n.box(-e,-.5,0,e,.5,.42,"sofa"),n.box(-e+.3,-.48,.42,-.02,.32,.58,"sofa"),n.box(.02,-.48,.42,e-.3,.32,.58,"sofa"),n.box(-e,.22,.42,e,.55,1.05,"sofa"),n.box(-e,-.5,0,-e+.32,.5,.72,"sofa"),n.box(e-.32,-.5,0,e,.5,.72,"sofa"),n.box(-e+.35,.05,.58,-e+.85,.22,.98,"cushion"),n.box(e-.85,.05,.58,e-.35,.22,.98,"cushion2")}function ta(n){n.box(-.75,-.42,.4,.75,.42,.47,"wood");for(let[t,e]of[[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]])n.cyl(t,e,0,.04,.4,"wood_dark",{sides:6})}function Up(n){n.cyl(0,0,0,.05,.55,"wood_dark",{sides:6}),n.cyl(0,0,.55,.3,.05,"wood",{sides:14})}function Qr(n,t,e){n.box(-t/2,-e/2,0,t/2,e/2,.03,"rug"),n.box(-t/2+.25,-e/2+.25,.03,t/2-.25,e/2-.25,.035,"rug_light"),n.box(-t/2+.45,-e/2+.45,.035,t/2-.45,e/2-.45,.04,"rug")}function ea(n){n.cyl(0,0,0,.22,.05,"metal_dark",{sides:12}),n.cyl(0,0,.05,.03,1.6,"metal_dark",{sides:6});let t=[];for(let s=0;s<=6;s++){let r=s/6*Math.PI*.55;t.push([Math.sin(r)*.9,1.65+Math.sin(r*1.6)*.45])}for(let s=0;s<6;s++){let[r,a]=t[s],[o,c]=t[s+1];n.box(Math.min(r,o)-.02,-.02,Math.min(a,c)-.02,Math.max(r,o)+.02,.02,Math.max(a,c)+.02,"metal_dark")}let[e,i]=t[6];n.cyl(e,0,i-.32,.26,.3,"white",{r2:.08,sides:12}),n.sphere(e,0,i-.32,.08,"lamp",{segs:8,rings:5})}function na(n){n.box(-.42,-.38,0,.42,.38,1.55,"metal_dark"),n.box(.42,-.31,.12,.45,.31,1.45,"lens");for(let t=0;t<5;t++){n.box(.45,-.28,.25+t*.22,.46,.28,.37+t*.22,"black");for(let e=0;e<4;e++)n.box(.46,-.2+e*.1,.3+t*.22,.475,-.16+e*.1,.33+t*.22,(t+e)%3?"led_green":"led_blue")}}function ia(n,t,e,i){n.box(0,-t/2,0,.7,t/2,e,"cabinet");for(let c=1;c<4;c++)n.box(.7,-t/2+c*t/4-.015,.12,.7+.01,-t/2+c*t/4+.015,e-.25,"wall_side");for(let c=0;c<4;c++){if(c===2)continue;let l=-t/2+(c+.5)*t/4+.32;n.box(.7,l-.025,1,.7+.04,l+.025,1.6,"metal_light")}let r=-t/2+t*.625;n.box(.7-.35,r-.5,1.45,.7+.005,r+.5,2.3,"wood"),n.box(.7-.35,r-.5,1.45,.7+.04,r+.5,1.5,"wood_dark");let a=["book_red","book_blue","book_cream","book_green","book_yellow","book_navy"],o=r-.42;for(;o<r+.38;){let c=.06+i()*.05,l=.3+i()*.22;n.box(.7-.3,o,1.5,.7-.06,o+c,1.5+l,a[Math.floor(i()*a.length)]),o+=c+.01}}function sa(n,t,e){n.cylX(-t*.61,t*.61,0,e,.022,"wood_dark",{sides:8});for(let i=0;i<5;i++){let s=t*(i-2)/5,r=i%2?.027:-.027;n.cyl(s,r,.048+i%2*.019,t*.16,e-.103,i%2?"curtain_fold":"curtain",{sides:8,r2:t*.122}),n.box(s-.022,-.023,e-.082,s+.022,.023,e+.027,"cream")}}function Wu(n,t,e,i,s,r=!1){n.cyl(t,e,i,.046,.081,s,{r2:.063,sides:14}),n.cyl(t,e,i+.081,.057,.002,r?"wood_dark":"metal_light",{sides:14}),r&&(n.cyl(t+.006,e,i+.083,.038,.002,"wood_light",{sides:12}),n.cyl(t+.009,e,i+.085,.022,.002,"cream",{sides:10}));let a=[t+.047,e,i+.015];for(let o=0;o<=6;o++){let c=o*Math.PI/6,l=[t+.058+.032*Math.sin(c),e,i+.043-.027*Math.cos(c)];ye(n,a,l,.007,s),a=l}}function to(n){n.box(-.286,-.356,0,.286,.186,.047,"bc_black"),n.box(-.29,-.357,.047,.29,.184,.066,"metal_light");for(let t=0;t<12;t++){let e=-.23+t*.04;n.box(e,-.34,.066,e+.022,-.105,.072,"metal_dark")}n.box(-.274,-.093,.066,.274,.19,.49,"teal"),n.box(-.243,-.109,.066,.243,-.092,.396,"metal_light"),n.box(-.294,-.272,.346,.294,.19,.544,"teal"),n.box(-.295,-.28,.347,.295,-.269,.372,"gold"),n.box(-.299,-.28,.543,.299,.191,.565,"metal_light");for(let[t,e,i]of[[-.29,.078,"gold"],[-.296,.065,"ceramic"]])n.cylY(t,-.264,-.176,.451,e,i,{sides:20});for(let t=-2;t<=2;t++){let e=t*.8;n.cylY(-.299,-.296,-.176+.052*Math.sin(e),.451+.052*Math.cos(e),.006,"bc_black",{sides:6})}ye(n,[-.176,-.3,.448],[-.15,-.3,.48],.005,"surf_stripe");for(let t of[-.021,.059,.139])n.cylY(-.285,-.272,t,.443,.022,t<0?"surf_stripe":"ceramic",{sides:10});n.cylY(-.328,-.273,.234,.46,.038,"wood_dark"),n.cyl(-.035,-.228,.285,.079,.061,"metal_light"),n.cyl(-.035,-.228,.26,.069,.026,"metal_dark"),n.cyl(-.035,-.228,.226,.02,.035,"gold"),ye(n,[-.035,-.255,.285],[.027,-.351,.286],.014,"metal_light"),ye(n,[.022,-.343,.286],[.105,-.482,.296],.025,"wood_dark"),ye(n,[.205,-.199,.35],[.25,-.24,.198],.012,"metal_light"),ye(n,[.25,-.24,.2],[.225,-.29,.128],.011,"metal_dark");for(let t of[-.152,.051])Wu(n,t,-.091,.565,"ceramic");Wu(n,-.035,-.228,.072,"ceramic",!0)}function vc(n){n.box(-.21,-.08,0,.21,.08,.225,"bc_black"),n.box(-.21,-.08,.225,.21,.08,.264,"metal_light"),n.box(.12,-.132,.008,.225,.08,.24,"wood_dark"),n.extrude([[-.124,.255],[.055,.255],[.014,.324],[-.087,.324]],"y",-.067,.088,"metal_light"),n.box(-.085,-.075,.275,.016,-.066,.303,"black"),n.box(-.18,.08,.035,.085,.09,.196,"lens"),n.cylY(-.3,-.08,-.03,.13,.1,"black",{sides:16});for(let[t,e,i]of[[-.117,.112,"metal_light"],[-.195,.108,"bc_black"],[-.238,.106,"metal_light"],[-.287,.105,"bc_black"]])n.cylY(t,t+.018,-.03,.13,e,i,{sides:16});n.cylY(-.306,-.3,-.03,.13,.078,"lens",{sides:16}),n.cylY(-.309,-.306,-.033,.13,.047,"black"),n.cylY(-.31,-.306,-.068,.167,.015,"metal_light",{sides:8}),n.cylY(-.096,-.08,.092,.191,.016,"toy_red",{sides:8});for(let t of[-.157,.12])n.cyl(t,.01,.264,.04,.022,"metal_dark",{sides:12});n.cyl(.12,.01,.286,.025,.012,"surf_stripe",{sides:8})}var Op={ginger:"cat_orange",tan:"dog_tan",white:"dog_white",black:"fur_black",grey:"cat_grey"},Bp=n=>(t,e,i,s,r,a=1,o=1,c=1,l=7)=>n.sphere(t,e,i,s,r,{sx:a,sy:o,sz:c,segs:l,rings:Math.ceil(l*.62)});function zp(n,t,e){let i;for(let s=0;s<t.length;s++){let[r,a,o,c]=t[s],l=t[s-1]||t[s],u=t[s+1]||t[s],[d,f,h]=bn([u[0]-l[0],u[1]-l[1],u[2]-l[2]]),g=Math.hypot(d,f)||1,x=[];for(let p=0;p<8;p++){let m=Math.cos(p*Math.PI*.25),v=Math.sin(p*Math.PI*.25),w=[(-f*m-d*h*v)/g,(d*m-f*h*v)/g,g*v];x.push({p:[r+w[0]*c,a+w[1]*c,o+w[2]*c],n:w})}if(i)for(let p=0;p<8;p++){let m=(p+1)%8,v=e(s),w=i[p],y=i[m],M=x[p],b=x[m];n.tri(w.p,y.p,b.p,v,w.n,y.n,b.n),n.tri(w.p,b.p,M.p,v,w.n,b.n,M.n)}i=x,s===t.length-1&&n.sphere(r,a,o,c,e(s),{segs:8,rings:4})}}function qs(n,t="tan"){let e=Bp(n),i=Op[t]||"dog_tan",s=t==="black",r=s?"dog_dark":"fur_russet",a=s?"fur_smoke":"dog_white";e(-.055,0,.214,.314,i,1.5,.75,.63,12),e(.246,0,.274,.256,i,.96,.89,1.03,11),e(.405,0,.254,.157,a,.74,1,1),n.cyl(.333,0,.375,.206,.067,"surf_stripe",{r2:.192,sides:14}),n.cylX(.529,.546,0,.35,.049,"gold",{sides:9}),e(.435,0,.569,.237,i,1.03,1,.97,14);for(let o of[-1,1]){e(-.314,.151*o,.146,.168,i,1.14,.73,.78),e(.407,.137*o,.082,.083,i,2.38,1.06,.94),e(.604,.151*o,.068,.076,a,1.41,1.07,.82);for(let c=-1;c<=1;c++)e(.68,.151*o+.038*c,.053,.028,a,1.21,.92,.88,6);n.extrude([[.064*o,.72],[.19*o,.907],[.216*o,.632]],"x",.318,.451,i),n.tri([.454,.109*o,.737],[.454,.18*o,.859],[.454,.188*o,.714],r,[1,0,0]),e(.646,.056*o,.5,.099,a,1.27,.94,.82,10),e(.629,.113*o,.61,.034,"fur_eyes",.83,1,1.15,10),e(.649,.126*o,.627,.011,"white"),e(.605,.118*o,.674,.022,s?"fur_smoke":"dog_white",.55,1.45,.69)}e(.757,0,.541,.05,"fur_eyes",.84,1.22,.87,10),e(.729,0,.436,.035,"fur_ear",.91,1.19,1.35),zp(n,[[-.37,0,.22,.066],[-.51,.02,.25,.069],[-.6,.048,.35,.077],[-.56,.083,.465,.082],[-.44,.11,.5,.075],[-.334,.117,.449,.046]],o=>o<5?i:a)}function ra(n,t="ginger"){let e=Bp(n),i=Op[t]||(t==="cat_grey"?t:"cat_orange"),s=t==="black",r=s?"dog_dark":i==="cat_orange"?"fur_russet":"cat_grey",a=s?"fur_smoke":"dog_white";e(-.16,.02,.172,.21,i,1.48,.89,.84,12),e(-.28,-.045,.125,.143,i,1.07,.98,.89);let o=[];for(let c=0;c<=19;c++){let l=c/19*3.86-.33;o.push([-.313-.19*Math.sin(l),-.015+.218*Math.cos(l),.093+.044*Math.cos(.8*l),.049-.01*c/19])}zp(n,o,c=>c>16?a:c%5<2?r:i);for(let c=0;c<3;c++)e(-.315+c*.1,.012,.304+.024*Math.sin(c*1.7),.038,r,.62,2.52,.61),e(-.305+c*.1,-.104,.248+.02*Math.sin(c*1.7),.036,r,.64,.69,1.79);e(.074,0,.168,.121,a,.91,.95,1),e(.125,0,.307,.168,i,.95,1.08,.94,14);for(let c of[-1,1])e(.082,c*.086,.098,.08,i,1.2,.93,1.05),e(.16,c*.08,.055,.07,a,1.36,.84,.78),n.extrude([[.035*c,.39],[.143*c,.542],[.157*c,.345]],"x",.061,.148,i),n.tri([.15,.076*c,.405],[.15,.137*c,.506],[.15,.132*c,.38],"fur_ear",[1,0,0]),e(.23,.044*c,.256,.073,a,.84,1,.78,10),s&&e(.26,.076*c,.324,.029,"gold",.61,1,1.02,9),e(s?.27:.258,.076*c,.324,.023,"fur_eyes",.75,.88,1.23,10),e(s?.286:.274,.079*c,.334,.008,"white"),e(.12,.17*c,.315,.026,r,1.7,.45,.44);for(let c=-1;c<=1;c++)e(.201,c*.048,.432,.022,r,1.9,.61,.98);e(.294,0,.271,.016,"fur_nose",.78,1.14,.85)}function Hp(n){n.box(-1,-.38,.82,1,.38,.88,"wood");for(let[t,e]of[[-.92,-.3],[.92,-.3],[-.92,.3],[.92,.3]])n.box(t-.03,e-.03,0,t+.03,e+.03,.82,"metal_dark");n.box(-.78,.12,1.06,.18,.17,1.64,"black"),n.box(-.74,.11,1.1,.14,.12,1.6,"screen"),n.box(-.33,.15,.88,-.27,.21,1.08,"metal_dark"),n.cyl(-.2,-.75,0,.03,.5,"metal_dark",{sides:6}),n.cyl(-.2,-.75,.5,.26,.08,"teal",{sides:12}),n.box(-.43,-1.04,.58,.03,-.98,1,"teal")}function Gp(n){n.box(-.2,-.2,0,.2,.2,.13,"metal_light"),n.box(-.03,-.205,.05,.03,-.2,.07,"lamp")}function Vp(n){n.box(-.25,-.25,0,.25,.25,.32,"soil_b"),n.box(-.25,-.25,.32,.25,.25,.39,"grass"),n.cyl(.1,.05,.39,.1,.3,"leaf_dark",{r2:0,sides:8}),n.box(-.18,-.15,.39,-.02,0,.52,"white"),n.pyramid(-.19,-.16,-.01,.01,.52,.08,"roof_red")}function eo(n,t,e){n.box(-t/2,-.2,0,-t/2+.04,.2,1.7,"wood_dark"),n.box(t/2-.04,-.2,0,t/2,.2,1.7,"wood_dark");let i=["book_red","book_blue","book_cream","book_green","book_yellow","book_navy"];for(let s=0;s<4;s++){let r=.35+s*.42;n.box(-t/2,-.2,r-.03,t/2,.2,r,"wood_dark");let a=-t/2+.06;for(;a<t/2-.12;){let o=.05+e()*.06;n.box(a,-.12,r,a+o,.14,r+.18+e()*.14,i[Math.floor(e()*i.length)]),a+=o+.01}}}function $h(n,t,e,i){n.box(-t/2,-.04,0,t/2,0,e,"wood_dark"),n.box(-t/2+.06,-.05,.06,t/2-.06,-.04,e-.06,i[0]),n.box(-t/2+.06,-.055,.06,t/2-.06,-.05,e*.45,i[1]),n.box(-t*.1,-.06,e*.45,t*.25,-.055,e*.7,i[2])}function Mc(n){n.box(-.35,-.95,.22,.35,.95,.3,"wood"),n.box(-.31,-.9,.3,.31,.45,.38,"lounger"),n.extrude([[.4,.3],[.48,.3],[.95,.85],[.87,.9]],"x",-.31,.31,"lounger");for(let[t,e]of[[-.28,-.8],[.28,-.8],[-.28,.8],[.28,.8]])n.box(t-.03,e-.03,0,t+.03,e+.03,.22,"wood_dark")}function Ar(n,t=3.2,e=Di(1),{lean:i=.5+e()*.3}={}){let s=(o,c)=>[i*o*o+Math.cos(c)*(.13-.04*o),Math.sin(c)*(.13-.04*o),t*o];for(let o=0;o<8;o++)for(let c=0;c<7;c++){let l=c*Math.PI*2/7,u=(c+1)*Math.PI*2/7,d=o/8;n.quad(s(d,l),s(d,u),s(d+.125,u),s(d+.125,l),"palm_trunk",bn([Math.cos((l+u)/2),Math.sin((l+u)/2),-2*i*d/t*Math.cos((l+u)/2)]))}let r=[i,0,t],a=Ko(n,t);for(let o=0;o<8;o++){let c=o*45+e()*25,l=1.35+e()*.35,u=o%2?.34:.16;n.at(i,0,t,c,()=>{let d=a()*.36-.18,f=.68+a()*.45,h=g=>[l*g,d*g*g,u*g*4*(1-g)-g*g*f];for(let g=0;g<9;g++)for(let x of[-1,1]){let p=g/9,m=(g+1)/9,v=(M,b)=>{let _=.29*Math.sin(Math.PI*(.12+.88*M)),[S,A,T]=h(M);return[S+.58*_-b,A+x*_,T-_*(.32+p*.72)]},w=bn([(1.88*p-4*u*(1-2*p))/l,x*.5,1]),y=g>5&&o%2?"crown_light":o%2?"leaf":"palm";g===8?n.tri(h(p),h(m),v(p,0),y,w):n.quad(h(p),h(m),v(m,.047),v(p,0),y,w)}})}n.sphere(r[0],0,r[2]-.05,.17,"palm_trunk",{segs:7,rings:5});for(let o=0;o<3;o++)n.sphere(r[0]+Math.cos(o*2.1)*.13,Math.sin(o*2.1)*.13,r[2]-.2,.07,"wood_dark",{segs:6,rings:4})}function Wp(n){n.extrude([[-.2,0],[.2,0],[.24,1.2],[.18,1.7],[0,1.95],[-.18,1.7],[-.24,1.2]],"y",-.04,.04,"surf"),n.box(-.03,-.045,.1,.03,.045,1.8,"surf_stripe")}function Xp(n){n.box(-.804,-.788,-.04,.804,.77,.044,"wood_dark"),n.extrude([[-.84,0],[.84,0],[0,1.138]],"y",.707,.746,"tent_dark"),n.box(-.45,-.794,.043,.39,.58,.097,"bedding_blue"),n.cylX(-.342,.295,-.48,.191,.095,"teal");for(let t of[-.23,.19])n.cylX(t,t+.04,-.48,.191,.101,"cream");for(let t of[-1,1]){let e=[[0,1.188],[t*.36,.657],[t*.93,.093]];for(let i=0;i<2;i++){let[s,r]=e[i],[a,o]=e[i+1];n.extrude([[s,r],[a,o],[a,o-.05],[s,r-.05]],"y",-.907,.879,"tent");for(let c of[-.913,.885])ye(n,[s,c,r-.015],[a,c,o-.015],.019,"cream")}n.extrude([[0,1.165],[t*.87,.008],[t*.413,.008],[t*.138,.632]],"y",-.781,-.74,"tent_dark"),n.extrude([[0,1.15],[t*.649,.329],[t*.322,.41]],"y",-.789,-.782,"tent"),ye(n,[t*.405,-.797,.051],[t*.016,-.797,1.055],.015,"book_cream"),n.cylY(-.909,.874,.921*t,.08,.03,"tent_dark",{sides:8});for(let i of[-.724,.722])ye(n,[.345*t,i,.675],[1.164*t,i,.048],.009,"cream"),n.cyl(1.165*t,i,-.042,.028,.175,"wood_dark",{sides:6})}n.cylY(-.968,.912,0,1.176,.032,"wood_dark",{sides:8}),ye(n,[0,-.915,1.18],[0,-.915,.979],.008,"gold"),n.cyl(0,-.915,.832,.071,.145,"paper_lamp",{sides:8}),n.cyl(0,-.915,.971,.095,.067,"shop_green",{r2:.027,sides:8}),n.cyl(0,-.915,.815,.084,.032,"shop_green",{sides:8})}function Tr(n){for(let[t,e]of[[-.32,-.2],[.32,-.2],[0,.38]])ye(n,[t,e,0],[0,0,1.07],.024,"metal_dark"),ye(n,[t*.58,e*.58,.45],[0,0,1.07],.032,"metal_light"),n.cyl(t,e,0,.044,.046,"bc_black",{sides:6});n.cyl(0,0,.94,.052,.22,"metal_dark",{sides:8}),n.cyl(0,0,1.16,.12,.04,"bc_black",{sides:8}),n.at(0,0,1.2,{scale:1.3},()=>vc(n))}function qp(n,t){n.box(-.814,-.614,-.015,.814,.614,.02,"cream");for(let e=0;e<12;e++)for(let i=0;i<9;i++){let s=-.8+e*2/15,r=-.6+i*2/15,a=e%2&&i%2?"book_red":(e+i)%2?"gingham":"cream";n.quad([s,r,.021],[s+2/15,r,.021],[s+2/15,r+2/15,.021],[s,r+2/15,.021],a,[0,0,1])}n.at(-.332,.13,.021,{rot:-14},()=>{n.box(-.239,-.16,0,.239,.16,.21,"wicker");for(let e=0;e<4;e++){let i=.02+e*.061;n.box(-.25,-.168,i,.25,.168,i+.018,"wood_dark")}for(let e of[-.173,.173])for(let i=0;i<8;i++){let s=r=>[.217*Math.cos(r*Math.PI/8),e,.188+.24*Math.sin(r*Math.PI/8)];ye(n,s(i),s(i+1),.015,"wood_dark")}n.box(-.237,-.152,.216,.237,.152,.24,"wood_light")});for(let e=0;e<2;e++)n.at(-.39+e*.34,-.315,.022,{scale:1.65,rot:18-54*e},()=>Wu(n,0,0,0,e?"teal":"ceramic",!0));n.cyl(.34,.081,.021,.211,.037,"ceramic",{r2:.242,sides:16});for(let e=0;e<3;e++){let i=.24+e*.107,s=e===1?.176:.009;n.sphere(i,s,.134,.085+.013*t(),e===1?"flower_yellow":"book_red",{segs:8,rings:6}),ye(n,[i,s,.21],[i-.018,s,.253],.011,"wood_dark"),n.sphere(i+.03,s,.224,.05,"leaf",{sy:.6,sz:.23,segs:6,rings:4})}}function no(n,t){for(let e=0;e<3;e++){let i=(e+t()*.19)*2.094,s=.135+.061*t(),r=s*Math.cos(i),a=s*Math.sin(i),o=.12+t()*.12,c=.08+t()*.04;n.cyl(r,a,0,.044,o,"cream",{r2:.028,sides:7}),n.sphere(r,a,o,c,"mushroom",{sz:.64,segs:9,rings:6});for(let l=0;l<4;l++){let u=i+l*Math.PI/2;n.sphere(r+.54*c*Math.sin(u),a+.54*c*Math.cos(u),o+.49*c,.148*c,"cream",{sz:.58,segs:5,rings:3})}}}function $p(n,t=3.4){n.cyl(0,0,0,.78,t,"cream",{r2:.5,sides:8,start:22.5}),n.cyl(0,0,t-.05,.58,.12,"wood_dark",{sides:8,start:22.5}),n.cyl(0,0,t+.07,.56,.7,"roof_grey",{r2:.08,sides:8,start:22.5}),n.box(-.24,-.82,0,.24,-.7,.95,"wood_dark");for(let i of[1.5,2.4])n.box(-.14,-.66+i*.075,i,.14,-.6+i*.075,i+.36,"glass_warm");let e=[0,-.78,t-.15];n.cylY(-.78,-.4,0,t-.15,.09,"wood_dark",{sides:8});for(let i=0;i<4;i++){let s=i/4*Math.PI*2+.35,r=Math.cos(s),a=Math.sin(s),o=(c,l)=>[e[0]+r*c-a*l,e[2]+a*c+r*l];n.extrude([o(0,-.05),o(2,-.05),o(2,.05),o(0,.05)],"y",e[1]-.06,e[1]-.01,"wood_dark"),n.extrude([o(.4,.06),o(2,.06),o(2,.46),o(.4,.38)],"y",e[1]-.04,e[1]-.02,"sail");for(let c of[.8,1.2,1.6])n.extrude([o(c,.06),o(c+.04,.06),o(c+.04,.44),o(c,.43)],"y",e[1]-.06,e[1]-.03,"wood_dark")}}function jh(n){n.box(-.7,-.4,.3,.7,.4,.38,"wood_light"),n.box(-.66,-.36,.38,.66,.36,.47,"bedding");for(let t of[-1,1]){let e=t*.4,i=t*.7;n.cylX(-.7,.7,e,.9,.031,"wood_light",{sides:8}),n.cylY(-.4,.4,i,.9,.033,"wood_light",{sides:8});for(let s=1;s<10;s++)n.cyl(s*.14-.7,e,.37,.018,.52,"crib",{sides:6});for(let s=1;s<6;s++)n.cyl(i,s*.133-.4,.37,.019,.52,"crib",{sides:6});for(let s of[-.4,.4])n.cyl(i,s,0,.04,.93,"crib",{sides:8}),n.sphere(i,s,.933,.049,"wood_light",{segs:8,rings:4}),n.cyl(i,s,0,.042,.12,"wood_light",{sides:8})}ye(n,[-.6,.39,.8],[-.6,.39,1.48],.022,"wood_dark"),ye(n,[-.6,.39,1.48],[.09,0,1.56],.023,"wood_dark"),n.cylX(-.24,.44,0,1.478,.015,"wood_light",{sides:6}),n.cyl(.09,0,1.48,.01,.08,"wood_dark",{sides:5});for(let[t,e,i]of[[-.21,1.28,"toy_yellow"],[.09,1.17,"teal"],[.413,1.245,"surf_stripe"]]){n.cyl(t,0,e,.005,1.48-e,"wood_dark",{sides:4});let s=[];for(let r=0;r<10;r++){let a=r*Math.PI/5,o=r%2?.048:.105;s.push([t+o*Math.sin(a),e+o*Math.cos(a)])}n.extrude(s,"y",-.022,.022,i)}}function Cr(n){n.box(-.41,-.18,.082,.27,.05,.145,"wood_light");for(let t of[-.33,-.11,.183])for(let e of[-1,1]){let i=-.065+.133*e;n.cylY(i-.027,i+.027,t,.079,.077,"toy_red",{sides:10}),n.cylY(i-.033,i+.033,t,.079,.025,"wood_dark",{sides:7})}n.cylX(-.39,-.13,-.065,.224,.096,"teal",{sides:10}),n.cyl(-.31,-.065,.29,.043,.118,"toy_red",{sides:8,r2:.06}),n.box(-.156,-.167,.145,.04,.037,.365,"toy_yellow"),n.box(-.118,-.174,.211,.004,-.168,.323,"lens"),n.box(-.18,-.193,.365,.067,.063,.406,"toy_red"),n.box(.086,-.152,.145,.26,.022,.315,"toy_blue"),n.box(-.12,.15,0,.069,.338,.186,"toy_red"),n.extrude([[-.136,.186],[.086,.186],[-.025,.304]],"y",.15,.338,"toy_yellow"),n.sphere(.35,.25,.12,.12,"toy_blue",{segs:10,rings:6})}function io(n){for(let e of[-1,1]){let i=.287*e;for(let s of[-.32,.32]){let r=s<0?.107:.142;n.cylY(i-.041,i+.041,s,r,r,"bc_black",{sides:14}),n.cylY(i-.044,i+.044,s,r,r*.66,"cream",{sides:12}),n.cylY(i-.05,i+.05,s,r,r*.28,"metal_dark",{sides:8}),ye(n,[s,i*.82,r],[-s,i*.82,.52],.021,"metal_light")}ye(n,[.12,i,.38],[.55,i,1.046],.022,"metal_dark"),n.cylY(i-.02,i+.02,.258,.58,.055,"gold",{sides:9})}n.cylY(-.316,.316,.55,1.046,.037,"wood_dark",{sides:9}),n.box(-.24,-.19,.19,.24,.19,.27,"bc_black"),n.extrude([[-.35,.36],[.295,.36],[.408,.67],[-.435,.67]],"y",-.246,.246,"teal",{cap:"shop_green"}),n.box(-.43,-.257,.643,.385,.257,.673,"cream"),n.box(-.422,-.25,.618,.341,.25,.642,"wood_light");let t=[[.37,.68]];for(let e=0;e<=10;e++){let i=2.02*e/10;t.push([.068+.339*Math.cos(i),.691+.37*Math.sin(i)])}t.push([.02,.682]),n.extrude(t,"y",-.255,.255,"teal");for(let e of[-.26,.26])for(let i of[4,8,11]){let[s,r]=t[i];ye(n,[.076,e,.677],[s,e,r],.011,"shop_green")}n.cylY(-.27,.27,t[11][0],t[11][1],.021,"cream",{sides:8})}function oa(n){n.sphere(0,0,.32,.22,"guitar",{sy:.35,segs:10,rings:6}),n.sphere(0,0,.6,.17,"guitar",{sy:.35,segs:10,rings:6}),n.box(-.03,-.03,.7,.03,.03,1.2,"wood_dark"),n.cylY(-.09,-.07,0,.42,.06,"black",{sides:10})}function so(n){n.box(-.22,-.15,0,.22,.15,.021,"metal_light"),n.box(-.073,-.14,.021,.073,-.063,.023,"cabinet");for(let t=0;t<3;t++){let e=-.042+t*.049;for(let i=0;i<10;i++){let s=-.19+i*.038;n.box(s,e,.022,s+.032,e+.04,.026,"metal_dark")}}n.extrude([[.125,.02],[.147,.02],[.205,.32],[.183,.32]],"x",-.22,.22,"metal_light"),n.extrude([[.124,.04],[.132,.04],[.181,.306],[.173,.306]],"x",-.202,.202,"lens"),n.extrude([[.148,.19],[.152,.19],[.172,.303],[.169,.303]],"x",-.195,.195,"hull_stripe")}function Yh(n){n.box(-.85,-.32,0,.85,.32,.16,"metal_dark"),n.box(-.78,-.24,.16,.7,.24,.19,"black");for(let t of[-1,1])n.box(.62,t*.28-.03,.16,.68,t*.28+.03,1.15,"metal_light");n.box(.55,-.32,1.05,.8,.32,1.2,"metal_dark"),n.box(.56,-.2,1.2,.62,.2,1.36,"screen")}function Rr(n){for(let t of[-1,1])n.box(t*.48-.03,-.03,0,t*.48+.03,.03,1.7,"wood_dark");n.box(-.55,-.02,.75,.55,.04,1.65,"wood");for(let t=0;t<2;t++)for(let e=0;e<4;e++){let i=-.36+e*.24,s=1.5-t*.42;for(let r of[-1,1])ye(n,[i+r*.056,-.04,s],[i+r*.012,-.047,s-.165],.018,e%2===(r>0?1:0)?"ribbon_red":"ribbon_blue");n.cylY(-.067,-.03,i,s-.166,.026,"gold",{sides:8}),n.cylY(-.07,-.04,i,s-.24,.08,(t+e)%3?"medal_gold":"medal_silver",{sides:14}),n.cylY(-.073,-.07,i,s-.24,.056,(t+e)%3?"book_yellow":"ceramic",{sides:10})}}function Zh(n){n.box(-.75,-.38,.72,.75,.38,.77,"wood_light");for(let[i,s]of[[-.7,-.33],[.7,-.33],[-.7,.33],[.7,.33]])n.box(i-.025,s-.025,0,i+.025,s+.025,.72,"metal_dark");let t=(i,s,r=0)=>[i,-.207+s*.35-r,.804+s*.36+r],e=[0,-Math.SQRT1_2,Math.SQRT1_2];n.extrude([[-.21,.79],[-.172,.772],[.19,1.13],[.15,1.161]],"x",-.37,.337,"bc_black"),n.extrude([[.039,.77],[.218,.77],[.117,1.045]],"x",-.192,.172,"metal_dark"),n.quad(t(-.333,.067),t(.299,.067),t(.299,.93),t(-.333,.93),"screen",e),n.tri(t(-.333,.076,.003),t(-.151,.73,.003),t(.179,.076,.003),"teal",e),n.tri(t(-.103,.076,.006),t(.166,.5,.006),t(.299,.076,.006),"book_green",e);for(let i=0;i<12;i++){let s=r=>t(.17+.06*Math.cos(r*Math.PI/6),.714+.12*Math.sin(r*Math.PI/6),.009);n.tri(t(.17,.714,.009),s(i),s(i+1),"surf",e)}n.box(.42,-.25,.77,.66,.05,.779,"white"),n.at(.55,-.069,.779,{rot:-12},()=>{n.box(-.125,-.15,0,.125,.15,.009,"bedding"),ye(n,[-.086,-.12,.022],[.019,.073,.022],.012,"wood_dark")}),n.cyl(.559,.223,.77,.075,.144,"ceramic",{sides:12});for(let i=0;i<5;i++){let s=2*Math.PI*i/5;ye(n,[.559,.223,.79],[.56+Math.sin(s)*.093,.22+Math.cos(s)*.093,1.106-.024*i],.013,["book_red","toy_yellow","book_blue","wood_dark","book_green"][i])}n.cyl(-.61,.19,.77,.113,.033,"shop_green",{sides:12}),ye(n,[-.61,.19,.79],[-.687,.24,1.219],.019,"shop_green"),ye(n,[-.687,.24,1.219],[-.39,-.055,1.385],.019,"shop_green"),n.sphere(-.687,.24,1.219,.045,"gold",{segs:8,rings:4}),n.cyl(-.39,-.055,1.238,.14,.155,"teal",{r2:.04,sides:12}),n.cyl(-.39,-.055,1.218,.132,.02,"lamp"),n.at(-.18,-.731,0,{rot:-23},()=>{for(let i of[-.178,.178])for(let s of[-.181,.181])ye(n,[i*1.19,s*1.16,0],[i,s,.441],.024,"wood_dark");n.box(-.241,-.222,.42,.241,.222,.475,"wood_light"),n.box(-.219,-.2,.475,.219,.2,.515,"teal");for(let i of[-.192,.192])ye(n,[i,-.21,.47],[i,-.268,.837],.023,"wood_dark");n.box(-.246,-.285,.739,.246,-.239,.856,"wood_light")})}function jp(n,t=1.6,e=2){n.box(-t/2,-e/2,0,t/2,e/2,.32,"wood"),n.box(-t/2+.04,-e/2+.04,.32,t/2-.04,e/2-.04,.48,"bedding"),n.box(-t/2+.06,-e/2+.06,.48,t/2-.06,e*.12,.52,"bedding_blue");for(let i of[-1,1])n.box(i*t*.25-.3,e/2-.5,.48,i*t*.25+.3,e/2-.12,.62,"white");n.box(-t/2,e/2-.08,0,t/2,e/2,.95,"wood_dark")}function Yp(n,t,e,i,s,r,a,o){for(let c=0;c<13;c++){let l=r+c*2.4,u=Math.cos(l),d=Math.sin(l),f=c/12,h=s*(.36-.2*f),g=s*(1-.74*f),x=(w,y,M)=>[t+u*g*w-d*h*y,e+d*g*w+u*h*y,i+s*(M+f*.75)],p=x(0,0,0),m=x(1,0,.39),v=x(.59,0,.29);for(let w of[-1,1])n.quad(p,x(.61,w,.15),m,v,c<5?o:a,bn([-u*.56-w*d*.41,-d*.56+w*u*.41,1]))}}function Jh(n,t=3,e=2.2,i){let a=-e/2;n.box(-t/2,a,0,t/2,e/2,.12,"stone_trim");for(let o of[-1,1]){let c=(t/2-.51)*o;for(let l of[a+.46,e/2-.46])for(let u of[-.218,.218])n.box(c+u-.038,l-.04,.12,c+u+.038,l+.04,.69,"wood_dark");n.box(c-.34,a+.28,.68,c+.34,e/2-.28,.75,"wood_light");for(let l=0;l<6;l++){let u=a+.49+l/5*(e-.98),d=c+(l%2?-.118:.118),f=.15+i()*.042;n.cyl(d,u,.75,.117,.179,l%3?"pot":"pot_white",{r2:.147,sides:9}),n.cyl(d,u,.911,.158,.04,l%3?"pot":"pot_white",{sides:9}),Yp(n,d,u,.946,f,l,l%3?"leaf_light":"petal_shade",l%3?"leaf":"leaf_dark")}n.box(o*t/2-.024,a,.12,o*t/2+.024,e/2,.277,"shop_green");for(let l of[.14,1.034,1.7])n.box(-t/2,o*e/2-.028,l-.026,t/2,o*e/2+.028,l+.026,"white");for(let l of[0,a,-a])ye(n,[o*t/2,l,.154],[o*t/2,l,l===0?1.7+.75:1.7],.027,"white")}n.box(-t/2+.03,a+.03,.12,t/2-.03,-a-.03,1.7,"greenhouse_glass"),n.gable(-t/2,a,t/2,-a,1.7,.75,"greenhouse_glass",{ridge:"x",end:"greenhouse_glass"});for(let o=0;o<=4;o++){let c=-t/2+o*t/4;for(let l of[-1,1])ye(n,[c,l*e/2,1.7],[c,0,1.7+.75],.032,"white"),o!==0&&o!==4&&(o!==2||l>0)&&ye(n,[c,l*e/2,.12],[c,l*e/2,1.7],.023,"white")}n.box(-t/2-.047,-.057,1.7+.75-.02,t/2+.047,.057,1.7+.75+.061,"teal"),n.box(-.373,a-.049,.12,.373,a-.011,1.61,"shop_green"),n.box(-.299,a-.065,.518,.299,a-.044,1.523,"glass"),n.box(-.015,a-.081,.518,.015,a-.064,1.523,"white"),n.box(-.298,a-.081,1.003,.298,a-.064,1.036,"white"),n.cylY(a-.116,a-.046,.305,.769,.043,"gold",{sides:8})}function Kh(n){let t=(e,i)=>[.68*Math.cos(Math.PI*e/12),i,1.105+.68*Math.sin(Math.PI*e/12)];for(let e of[-.14,.14]){for(let i of[-.68,.68])ye(n,[i,e,0],[i,e,1.106],.028,"shop_green");for(let i=0;i<12;i++)ye(n,t(i,e),t(i+1,e),.026,"shop_green")}for(let e=0;e<=12;e++){let[i,s,r]=t(e,0);e%2===0&&ye(n,[i,-.14,r],[i,.14,r],.025,"shop_green"),!(e===7||e===8)&&(n.sphere(i,s,r,.136,"leaf_dark",{sy:1.47,segs:6,rings:4}),wr(n,i,-.15,r+.061,.105,e%2?"flower_pink":"flower_red"))}for(let e=0;e<8;e++){let i=.68+.081*Math.cos(e*1.43),s=.17*Math.sin(e*1.43),r=.17+e*.124;n.sphere(i,s,r,.148,e%2?"leaf":"leaf_dark",{segs:6,rings:4}),e%3===1&&wr(n,i-.06,s-.108,r+.11,.1,"flower_white")}}function bc(n,t=2.4,e=1.1,i){n.box(-t/2,-e/2,0,t/2,e/2,.28,"wood"),n.box(-t/2+.06,-e/2+.06,.28,t/2-.06,e/2-.06,.3,"soil_bed");let s=Math.max(2,Math.round(e/.34));for(let r=0;r<s;r++){let a=-e/2+(r+.5)*e/s,o=r%3;for(let c=-t/2+.22;c<t/2-.15;c+=.3)if(o===0)Yp(n,c,a,.301,.13+i()*.03,c+a,"cabbage","leaf");else if(o===1){let l=.507+i()*.09;n.cyl(c,a,.3,.013,l-.3,"cabbage",{r2:.006,sides:5});for(let u of[-1,1]){let d=a+(i()-.5)*.167;n.quad([c,a,l-.101],[c+u*.046,d-.067,l-.047],[c+u*.138,d,l],[c+u*.046,d+.067,l-.046],"leaf",[0,0,1])}}else n.sphere(c,a,.38,.09,"leaf_dark",{segs:6,rings:4}),i()<.4&&n.sphere(c+.05,a-.06,.34,.04,"fruit_red",{segs:5,rings:3})}}function Zp(n,t,e,i,s="tank_yellow"){n.cyl(t,e,i,.105,.64,s,{sides:10}),n.sphere(t,e,i+.64,.105,s,{sz:.76,segs:10,rings:5});for(let r of[0,.38,.57])n.cyl(t,e,i+r,.112,.042,"bc_black",{sides:10});n.cyl(t,e,i+.7,.035,.084,"metal_light",{sides:8}),n.cylX(t-.046,t+.064,e,i+.76,.022,"metal_dark",{sides:8})}function Jp(n,{big:t=!1}={}){let e=t?2.3:1.4,i=t?.85:.55,s=t?.55:.38,r=[[-1,-.83],[-.94,-1],[.48,-1],[.7,-.86],[.87,-.56],[1,-.12]],a=[...r,...r.map(([c,l])=>[c,-l]).reverse()],o=(c,l,u,d)=>n.extrude(a.map(([f,h])=>[f*e*c,h*i*c]),"z",l,u,d);if(o(.87,0,s*.39,"hull_stripe"),o(.95,s*.32,s*.59,"hull"),o(.986,s*.59,s*.76,"hull_stripe"),o(1,s*.76,s,"hull"),o(.926,s,s+.018,"deck"),n.box(-e-.18,-.18,.08,-e+.06,.18,s+.12,"metal_dark"),n.box(-e-.25,-.16,s+.05,-e+.04,.16,s+.26,"bc_black"),n.box(-e-.26,-.17,s+.11,-e+.04,.17,s+.15,"toy_red"),!t){for(let c of[-.5,.35])n.box(c-.11,-i+.06,s,c+.11,i-.06,s+.09,"wood_light");return}n.box(-.6,-.52,s,.6,.52,s+.47,"hull"),n.extrude([[-.59,s+.45],[.55,s+.45],[.36,s+1.02],[-.59,s+1.02]],"y",-.5,.5,"lens"),n.box(-.645,-.56,s+1.02,.52,.56,s+1.13,"hull"),n.box(-1.95,-.8,s+1.13,.64,.8,s+1.225,"hull_stripe");for(let c of[-1,1]){for(let u of[-1.82,-.62])n.cyl(u,c*.72,s,.032,1.13,"metal_light",{sides:7});for(let u of[-.58,-.025,.5])ye(n,[u,c*.51,s+.44],[u>.4?u-.16:u,c*.51,s+1.03],.027,"hull");for(let u of[-.32,.13])n.cylY(c*.515,c*.545,u,s+.235,.108,"metal_light",{sides:12}),n.cylY(c*.545,c*.554,u,s+.235,.08,"lens",{sides:12});let l;for(let[u,d]of[[.11,.94],[.49,.94],[.71,.78],[.88,.44],[.967,0]]){let f=u*e,h=c*d*i,g=[f,h,s+.32+.12*u];(h||c===1)&&ye(n,[f,h,s],g,.022,"metal_light"),l&&ye(n,l,g,.023,"hull"),l=g}}for(let c=0;c<4;c++)Zp(n,-1.66+c*.255,.56,s+.018,c%2?"metal_light":"tank_yellow");Hh(n,-.615,-.786,s+.605,.277,.09,.054,c=>c%6<2?"hull":"surf_stripe");for(let c of[-.63,-.31])n.cyl(-e-.1,c,.07,.024,s+.18,"metal_light",{sides:6}),ye(n,[-e-.1,c,s+.25],[-e+.12,c,s],.022,"metal_light");for(let c=0;c<3;c++)n.cylY(-.64,-.3,-e-.1,.14+c*.17,.026,"metal_light",{sides:6});n.cyl(-.23,0,s+1.22,.025,.61,"metal_dark",{sides:6}),n.extrude([[-.23,s+1.8],[-.63,s+1.7],[-.23,s+1.6]],"y",-.012,.012,"surf_stripe"),n.sphere(-.23,0,s+1.84,.047,"hull",{segs:6,rings:4})}function wc(n,t=!1){let e=t?.54:.62,i=t?1.52:1.15;for(let s of[-e,e])n.box(s-.04,-.21,0,s+.04,.21,.077,"wood_dark"),n.cyl(s,0,.03,.037,i,"metal_light",{sides:7});if(n.cylX(-e-.055,e+.055,0,i,.038,"wood_dark",{sides:8}),t){n.cyl(0,0,i-.21,.018,.23,"metal_dark",{sides:6});for(let s of[-1,1])ye(n,[0,0,i-.058],[s*.27,0,i-.23],.022,"wood_light"),ye(n,[s*.23,0,1.24],[s*.41,0,.78],.069,"bc_black"),ye(n,[s*.18,-.08,1.26],[s*.275,-.073,1.15],.045,"teal"),ye(n,[s*.086,0,.81],[s*.14,0,.16],.084,"bc_black"),n.box(s*.116-.063,-.092,.33,s*.116+.063,-.082,.49,"metal_dark");n.extrude([[-.245,1.285],[.245,1.285],[.162,.96],[.177,.74],[-.177,.74],[-.162,.96]],"y",-.09,.09,"bc_black"),n.box(-.011,-.098,.9,.011,-.09,1.28,"metal_light"),n.box(-.085,-.092,1.283,.085,.09,1.335,"teal")}else{n.box(-e,-.21,0,e,.21,.16,"wood_dark");for(let s=0;s<4;s++)Zp(n,-.435+.29*s,-.042,.16,s===2?"metal_light":"tank_yellow");Hh(n,e-.04,-.23,.91,.212,.032,.025,"black"),n.cylY(-.292,-.216,e-.066,.71,.061,"bc_black",{sides:8})}for(let s of[-1,1])n.at(s*.13,-.37,0,s*9,()=>{n.extrude([[-.1,-.24],[.1,-.24],[.069,.218],[-.069,.218]],"z",0,.037,t?"surf":"teal"),n.sphere(0,.117,.045,.066,"bc_black",{sy:1.45,sz:.78,segs:8,rings:4})})}function Qh(n,t=2.6){for(let e of[-1,1])n.cyl(e*t/2,0,0,.2,2.5,"banner",{sides:12}),n.cyl(e*t/2,0,0,.26,.18,"banner_blue",{sides:12});n.cylX(-t/2-.2,t/2+.2,0,2.55,.26,"banner",{sides:12}),n.box(-t/2+.25,-.28,2.25,t/2-.25,-.2,2.85,"banner_blue");for(let e=0;e<8;e++){let i=-t/2+.45+e*(t-.9)/7;n.box(i-.06,-.29,2.47,i+.06,-.28,2.63,e%2?"white":"black")}}function Kp(n,t=3.6){n.cyl(0,0,0,.12,t,"steel",{r2:.09,sides:8}),n.box(-.75,-.06,t-.15,.75,.06,t-.03,"steel");for(let e of[-1,1]){let i=e*.62;n.cylX(i-.062,i+.062,0,t+.02,.11,"black",{sides:10}),n.cylX(i-.075,i+.075,0,t+.02,.043,"steel",{sides:8})}}var on=.12/2,Qp=n=>[...n].sort((t,e)=>e.count-t.count),Sc=(n,t)=>!!n?.items?.some(e=>e.kind===t);function tf(n,t,e,i,s,r,a,o,c){let l=Math.max(1,Math.round((r-s)/.95)),u=(s+r)/2,d=e==="front"||e==="back",f={front:0,side:90,back:180,left:-90}[e],h=Array.from({length:l},()=>t()<c?"glass_warm":"glass");n.at(d?u:i,d?i:u,a-.08,f,()=>{n.at(0,-.03,0,()=>n.facade(r-s+.1,.08,o+.14,"office_band",{bays:l,panes:1,back:!1,glass:g=>h[f===180||f===-90?l-1-g:g]}))})}function ro(n,t,e,i,s,r,a,o={}){let c=t.rand("office"),l=_e(e.count),u=o.gh??2.3,d=o.fh??2.05,f=u+(l-1)*d,h=.18,g=i+r,x=s+a,p=i+r/2,m=s+a/2,v=.45,w=i+2.4;n.object(()=>{n.box(i+v,s+v,h,g-v,x-v,h+u,"office_core");let y=i+v+.2,M=g-v-.2,b=Math.max(2,Math.round((M-y)/.95));for(let P=0;P<b;P++){let F=y+P*(M-y)/b,R=y+(P+1)*(M-y)/b;n.box(F+.04,s+v-.04,h+.1,R-.04,s+v+.01,h+u-.3,P%4===1?"glass":"glass_warm"),P&&n.box(F-.04,s+v-.06,h,F+.04,s+v,h+u-.25,"frame_dark")}n.at(w,s+v-.04,h,()=>Sr(n,1.3,Math.min(1.95,u-.08))),n.at(p,x-v,h+.34,180,()=>{n.at(0,-.06,0,()=>n.facade(r-v*2-.4,.12,u-.6,"office_band",{bays:b,panes:1,back:!1}))});for(let P of[i+.9,g-.9])n.cyl(P,s+.24,h,.17,u,"office_band",{sides:12});n.box(i,s,h+u,g,x,h+f,"office");for(let P=1;P<l;P++){let F=h+u+(P-1)*d-.08;n.box(i-.07,s-.07,F,g+.07,x+.07,F+.16,"office_band")}let _=2.7;for(let P=1;P<l;P++){let F=h+u+(P-1)*d+Math.min(.5,d*.3),R=Math.max(.45,d-Math.min(.85,d*.55)),z=P===l-1;tf(n,c,"front",s,i+.5,g-.5-(z&&t.logo?_+.3:0),F,R,.3),tf(n,c,"side",g,s+.5,x-.5,F,R,.25)}let S=t.rand("office-back");for(let P=1;P<l;P++){let F=h+u+(P-1)*d+Math.min(.5,d*.3),R=Math.max(.45,d-Math.min(.85,d*.55));tf(n,S,"back",x,i+.5,g-.5,F,R,.25),tf(n,S,"left",i,s+.5,x-.5,F,R,.25)}if(t.logo&&Sc(e,"logo_sign")&&l>1){let P=d+.45,F=h+u+(l-2)*d+.25,R=g-.7-_/2;n.box(R-_/2,s-.18,F,R+_/2,s-.02,F+P,"white");let z=Math.min(_,P)*.8;n.decal(R-z/2,R+z/2,F+(P-z)/2,F+(P+z)/2,s-.185,t.logo,"logo","white")}let A=h+f;n.box(i-.03,s-.03,A,g+.03,s+.2,A+.5,"office_cap"),n.box(i-.03,x-.2,A,g+.03,x+.03,A+.5,"office_cap"),n.box(i-.03,s+.2,A,i+.2,x-.2,A+.5,"office_cap"),n.box(g-.2,s+.2,A,g+.03,x-.2,A+.5,"office_cap"),n.box(i+.2,s+.2,A,g-.2,x-.2,A+.05,"membrane");let T=p+r*.22,C=m+a*.2;n.box(T-.85,C-.75,A,T+.85,C+.75,A+1.2,"office_cap"),n.at(T,C,A+1.2,()=>n.hipRoof(1.84,1.64,.12,"metal_light",{trim:"office_band"}));for(let P of[i,g])n.box(P-.045,s-.025,A+.43,P+.045,x+.025,A+.49,"frame_white");n.box(T-.35,C-.78,A+.05,T+.35,C-.75,A+1,"frame_dark")}),n.object(()=>n.at(p-r*.18,m+a*.18,h+f+.05,()=>{n.box(-.55,-.55,0,.55,.55,.6,"ac"),n.cyl(0,0,.6,.4,.06,"frame_dark",{sides:12})}));for(let[y,M,b]of[[p-r*.3,m-a*.2,.4],[p-r*.05,m-a*.28,.55]])n.object(()=>n.cyl(y,M,h+f+.05,.12,b,"metal_light",{sides:8}));n.object(()=>n.at(p+r*.32,m-a*.25,h+f+.05,()=>Np(n,1.8))),n.object(()=>n.at(p+r*.02,m-a*.02,h+f+.05,()=>Fp(n)));for(let y of[-1,1])n.object(()=>n.at(w+y*.95,s+v-.4,h,()=>Ye(n,y>0?"snake":"bush",1.4,c)));return f}function oo(n,t,e,i,s,r,a,o={}){let c=t.rand("studio"),l=_e(e.count),u=o.gh??2.25,d=o.fh??1.9,f=u+(l-1)*d,h=.18,g=i+r,x=s+a,p=i+r/2,m=.35;n.object(()=>{n.box(i,s,h,i+m,x,h+u,"brick"),n.box(g-m,s,h,g,x,h+u,"brick"),n.box(i+m,s+2.4,h,g-m,x,h+u,"brick"),n.box(i+m,s,h,g-m,s+2.4,h+.04,"floor_wood"),n.box(i+m,s+2.36,h,g-m,s+2.4,h+u-.1,"wall"),n.box(i-.04,s-.04,h+u-.3,g+.04,s+.3,h+u,"stone_trim");for(let b=0;b<4;b++){let _=i+m+b*(r-2*m)/3;n.box(_-.03,s,h,_+.03,s+.08,h+u-.3,"frame_dark")}n.box(i+m,s,h,g-m,s+.08,h+.12,"frame_dark")}),n.object(()=>n.at(p-.35,s+1.75,h+.04,()=>{Hp(n),Sc(e,"mini_pc")&&n.feature(e.items.find(b=>b.kind==="mini_pc"),"mini_pc",()=>n.at(.45,-.05,.88,()=>Gp(n)),{inside:!0,angle:-43})})),n.object(()=>n.at(g-m-.5,s+2.1,h+.04,()=>eo(n,.8,c))),n.object(()=>{n.cyl(p-.35,s+1.55,h+u-.8,.2,.16,"shop_green",{r2:.05,sides:10}),n.sphere(p-.35,s+1.55,h+u-.8,.07,"lamp",{segs:8,rings:5})}),n.object(()=>n.at(0,s-.02,0,()=>$u(n,i+.1,g-.1,h+u-.32,1,.45,"teal_stripes"))),n.object(()=>{n.box(i+.2,s-.8,h+u+.35,i+.27,s-.05,h+u+1.1,"teal"),n.cylX(i+.27,i+.29,s-.42,h+u+.72,.2,"white")}),n.object(()=>{n.box(i,s,h+u,g,x,h+f,"brick");for(let b=1;b<l;b++)n.box(i-.05,s-.05,h+u+(b-1)*d-.06,g+.05,x+.05,h+u+(b-1)*d+.06,"stone_trim");n.box(i-.12,s-.12,h+f-.05,g+.12,x+.12,h+f+.15,"stone_trim")});let v=Math.min(1.08,d-.42),w=Math.min(.45,(d-v)*.6);for(let b=1;b<l;b++){let _=h+u+(b-1)*d+w;for(let S=0;S<3;S++){let A=-r/2+(S+.5)*r/3,T=c()<.45,C=Sc(e,"tiny_cube")&&b===1&&S===1;n.object(()=>n.at(p+A,s,_,()=>{Je(n,0,0,.82,v,T),(b+S)%3===0&&!C&&qu(n,0,-.02,.8,c)})),C&&n.object(()=>{n.box(p+A-.32,s-.46,_-.08,p+A+.32,s,_-.02,"stone_trim"),n.at(p+A,s-.23,_-.02,{scale:.8},()=>Vp(n))})}for(let S=0;S<3;S++){let A=-a/2+(S+.5)*a/3;n.object(()=>n.at(g,s+a/2+A,_,{rot:90},()=>Je(n,0,0,.82,v,c()<.4)))}}n.object(()=>n.at(g,s+a/2-a/6,h+u+.1,{rot:90},()=>yc(n))),n.object(()=>n.at(g,s+.2,h,{rot:90},()=>Xh(n,f-.1)));let y=t.rand("studio-back");for(let b=1;b<l;b++){let _=h+u+(b-1)*d+w;for(let S=0;S<3;S++)n.object(()=>n.at(p-r/2+(S+.5)*r/3,x,_,{rot:180},()=>Je(n,0,0,.82,v,y()<.4))),n.object(()=>n.at(i,s+(S+.5)*a/3,_,{rot:-90},()=>Je(n,0,0,.82,v,y()<.4)))}n.at(p,x,h,180,()=>{Sr(n,1.04,Math.min(u-.15,1.95),"wood_dark","glass");for(let b of[-1,1])Je(n,b*r*.29,.68,r*.17,Math.min(u-.96,.97),!1)});let M=h+f+.15;n.object(()=>{for(let[b,_,S,A]of[[i,g,s,s+.18],[i,g,x-.18,x],[i,i+.18,s+.18,x-.18],[g-.18,g,s+.18,x-.18]])n.box(b,S,M,_,A,M+.45,"brick"),n.box(b-.03,S-.03,M+.45,_+.03,A+.03,M+.52,"stone_trim");n.box(i+.2,s+.2,M,g-.2,x-.2,M+.06,"deck")});for(let[b,_,S]of[[i+.5,x-.9,"monstera"],[g-.5,x-.9,"bush"],[i+.5,s+1.4,"snake"],[g-.5,s+2.2,"flower"]])n.object(()=>n.at(b,_,M+.06,()=>Ye(n,S,1.3,c)));return n.object(()=>n.at(p+.1,s+a*.42,M+.06,()=>Er(n,c))),n.object(()=>n.at(p,x-.75,M+.06,()=>qh(n))),f}function ao(n,t,e,i,s,r,a,o={}){let c=t.rand("kiosk"),l=_e(e.count),u=o.gh??2.1,d=o.fh??1.85,f=u+(l-1)*d,h=.18,g=i+r,x=s+a,p=i+r/2,m=s+a/2,v=.3;n.object(()=>{n.box(i,s,h,i+v,x,h+u,"pink"),n.box(g-v,s,h,g,x,h+u,"pink"),n.box(i+v,s+1.6,h,g-v,x,h+u,"pink"),n.box(i+v,s,h,g-v,s+1.6,h+.04,"paving_plaza"),n.box(i+v,s+1.56,h,g-v,s+1.6,h+u-.1,"cream"),n.cover(e,()=>{n.box(i-.03,s-.03,h+u-.55,g+.03,s+.27,h+u,"shop_green");for(let b=0;b<3;b++){let _=i+v+b*(r-2*v)/2;n.box(_-.03,s,h,_+.03,s+.08,h+u-.55,"shop_green")}n.box(i+v,s,h,g-v,s+.08,h+.14,"shop_green")})});let w=["product_a","product_b","product_c","product_d","product_e"];for(let b of[-1,1])n.object(()=>{let _=p+b*(r/2-v-.22);n.box(_-.18,s+.35,h,_+.18,s+1.55,h+1.7,"wood");for(let S=0;S<4;S++)for(let A=0;A<4;A++){let T=h+.25+S*.4,C=.18+c()*.1;n.box(_-b*.05-.11,s+.4+A*.27,T,_-b*.05+.11,s+.6+A*.27,T+C,w[Math.floor(c()*w.length)])}});n.object(()=>{n.box(p-.7,s+.98,h,p+.7,s+1.52,h+.95,"shop_green"),n.box(p-.75,s+.94,h+.95,p+.75,s+1.56,h+1,"wood_light")}),Sc(e,"espresso_machine")&&n.feature(e.items.find(b=>b.kind==="espresso_machine"),"espresso_machine",()=>n.object(()=>n.at(p-.22,s+1.22,h+1,{scale:1.27},()=>to(n))),{inside:e.key||!0,angle:-31,elevation:9}),n.cover(e,()=>{n.object(()=>{n.box(p-.65,s-.1,h+u-.5,p+.65,s-.03,h+u-.06,"shop_green"),n.extrude([[-.4,-.05],[.15,-.05],[.15,-.14],[.42,.04],[.15,.22],[.15,.13],[-.4,.13]].map(([b,_])=>[p+b,h+u-.32+_]),"y",s-.13,s-.1,"gold")}),n.object(()=>n.at(0,s-.02,0,()=>$u(n,i+.05,g-.05,h+u-.58,.95,.42,"red_stripes")))}),n.object(()=>{n.box(i,s,h+u,g,x,h+f,"pink"),n.box(i-.05,s-.05,h+u-.02,g+.05,x+.05,h+u+.1,"cream");let b=.44*1.15/a;n.at(p,m,h+f-b,()=>n.gableRoof(r+.44,a+.44,1.15+b,"roof_red",{ridge:"x",end:"pink",trim:"cream"})),n.at(p,x,h,180,()=>{Sr(n,1.02,u-.18,"shop_green","glass");for(let _ of[-1,1])Je(n,_*r*.29,.73,.72,.81,_>0,{frame:"white",sill:"cream"})}),n.box(p+r*.25-.22,m+a*.2-.22,h+f+.2,p+r*.25+.22,m+a*.2+.22,h+f+1.5,"brick"),n.box(p+r*.25-.28,m+a*.2-.28,h+f+1.5,p+r*.25+.28,m+a*.2+.28,h+f+1.58,"stone_trim")});let y=Math.min(1.05,d-.42),M=Math.min(.4,(d-y)*.6);for(let b=1;b<l;b++){let _=h+u+(b-1)*d+M;for(let[S,A]of[[0,-r*.24],[1,r*.24]])n.object(()=>n.at(p+A,s,_,()=>{Je(n,0,0,.85,y,S===0,{frame:"white",sill:"cream"}),qu(n,0,-.02,.85,c);for(let T of[-1,1])n.box(T*.6-.15,-.06,0,T*.6+.15,-.02,y,"shop_green")}));n.object(()=>n.at(g,m,_,{rot:90},()=>Je(n,0,0,.8,Math.min(1,y),!1,{frame:"white",sill:"cream"})));for(let S of[-r*.24,r*.24])n.object(()=>n.at(p+S,x,_,{rot:180},()=>Je(n,0,0,.85,y,!1,{frame:"white",sill:"cream"})));n.object(()=>n.at(i,m,_,{rot:-90},()=>Je(n,0,0,.8,Math.min(1,y),!1,{frame:"white",sill:"cream"})))}return n.object(()=>n.at(g,m+1,h+1,{rot:90},()=>yc(n,.9))),n.object(()=>n.at(g+.55,s-.6,h,{rot:-20},()=>Dp(n))),n.object(()=>n.at(i+.05,x+.45,h,{rot:8},()=>Xu(n,.55))),n.object(()=>n.at(i+.65,x+.5,h,{rot:-12},()=>Xu(n,.48))),f}function iv(n,t,e,i){let{x0:s,x1:r,y0:a,y1:o}=e,c=.18,l=t.rand("street");n.object(()=>n.box(s+on,a+on,0,r-on,o-on,c,"paving"));let u=4,d=a+on;n.object(()=>{n.box(s+on,d,c,r-on,d+u,c+.05,"asphalt");for(let m=0;m<6;m++)n.box(s+1.3+m*.8,d+.6,c+.05,s+1.75+m*.8,d+u-.6,c+.07,"stripe");for(let m=0;m<5;m++)n.box(s+6.05+m*1.9,d+u/2-.07,c+.05,s+7.15+m*1.9,d+u/2+.07,c+.07,"stripe_yellow");n.box(s+on,d+u,c,r-on,d+u+.24,c+.14,"curb")});let f=Qp(i.parts),h=[m=>ro(n,t,m,s+.45,o-8,6.7,7.55),m=>oo(n,t,m,s+7.55,o-7.2,4.1,6.75),m=>ao(n,t,m,s+.6,a+5.5,3.8,3.6)];f.slice(0,3).forEach((m,v)=>{let w=h[v](m);t.report(`\u8857\u89D2 \xB7 ${m.key}\uFF1A${m.count} \u4EF6 \u2192 ${_e(m.count)} \u5C42\uFF08${w.toFixed(1)} \u7C73\uFF09`)});let g=d+u+.55;for(let m of[s+5,r-1.1])n.object(()=>n.at(m,g-.2,c,()=>vs(n,3)));for(let m of[s+6.2,r-2.4])n.object(()=>{n.box(m-.5,g-.15,c,m+.5,g+.85,c+.04,"curb"),n.box(m-.42,g-.07,c,m+.42,g+.77,c+.05,"grass"),n.at(m,g+.35,c+.04,()=>Ai(n,2.2+l()*.3,.95))});n.object(()=>n.at(s+7.9,g+.3,c,()=>Xs(n)));for(let m=0;m<4;m++)n.object(()=>n.at(s+1.4+m*1.3,g-.25,c,()=>Gh(n)));let x=s+7.2,p=a+10.6;n.object(()=>{n.cyl(x,p,c,1.05,.42,"stone_trim",{sides:24}),n.cyl(x,p,c,.9,.44,"grass",{sides:24}),n.at(x,p,c+.44,()=>Ai(n,2.6,1.15))});for(let m of[s+1.6,s+5])n.object(()=>n.at(m,o-8.55,c,()=>Wh(n,l)));n.object(()=>n.at(r-2.6,o-7.75,c,()=>Ms(n))),n.object(()=>n.at(s+6.6,o-8.3,c,()=>Vh(n)))}function ju(n,t,e,i,{fused:s=!1}={}){let{x0:r,x1:a,y0:o,y1:c}=e,l=.18,u=t.rand("room"),d=new Set(i.parts.flatMap(pt=>(pt.items||[]).map(ct=>ct.kind))),f=pt=>d.has(pt),h=new Set,g=(pt,ct)=>{f(pt)&&(h.add(pt),ct())};s||n.object(()=>n.box(r+on,o+on,0,a-on,c-on,l,"deck"));let x=s?3:3.6,p=.3,m=s?7.8:8.6,v=8.4,w=1.35,y=r+on,M=c-on,b=y+p+m,_=M-p-v,S=y+p,A=M-p,T=l;n.object(()=>{n.box(y,_-.05,T-.03,b+.05,M,T+.02,"wood_dark"),n.box(S,A-v,T,S+m,A,T+.07,"floor_wood")}),T+=.07;let C=S+1.6,P=S+5.4,F=P-C;n.object(()=>{let pt=f("window_wall")?[{x:(C+P)/2,z:T,w:F,h:x-.42,glass:"glass"}]:[];if(n.wall(y,b,M-p,M,l,l+x,"wall",pt),n.box(y,_,l,y+p,M-p,l+x,"wall_side"),n.box(y,M-p-.01,l+x,b,M,l+x+.03,"wall_cut"),n.box(y,_,l+x,y+p+.01,M,l+x+.03,"wall_cut"),n.box(S,A-.04,T,C,A,T+.12,"white"),n.box(P,A-.04,T,b,A,T+.12,"white"),n.box(S,_,T,S+.04,A,T+.12,"white"),f("window_wall")){h.add("window_wall");for(let ct=0;ct<4;ct++){let Et=C+ct*F/3;n.box(Et-.04,A-.08,T,Et+.04,A+.02,l+x-.4,"frame_dark")}n.box(C,A-.08,T+2.3,P,A+.02,T+2.38,"frame_dark")}});let R=4.2,z=A-.3-R;g("tall_cabinets",()=>n.object(()=>n.at(S,z+R/2,T,()=>ia(n,R,x-.12,u)))),g("network_cabinet",()=>n.object(()=>n.at(S+.5,z-.75,T,()=>na(n)))),g("curtains",()=>{for(let pt of[C+.45,P-.45])n.object(()=>n.at(pt,A-.22,T+.02,()=>sa(n,.95,x-.55)));n.object(()=>n.box(C-.35,A-.25,l+x-.48,P+.35,A-.19,l+x-.42,"metal_dark"))}),g("ceiling_light",()=>n.object(()=>n.box(S+.3,A-.06,l+x-.2,S+m-.3,A-.02,l+x-.15,"lamp")));let H=P+.25,X=b-.08,ht=.8*w;n.object(()=>{n.box(H,A-ht,T,X,A,T+.95,"cabinet");for(let pt=1;pt<3;pt++)n.box(H+pt*(X-H)/3-.015,A-ht-.01,T+.08,H+pt*(X-H)/3+.015,A-ht,T+.88,"wall_side");n.box(H-.03,A-ht-.05,T+.95,X+.03,A,T+1.02,"counter_top"),n.box(H,A-.02,T+1.02,X,A,T+1.77,"backsplash"),n.box(H+.1,A-.28,T+2.15,X-.1,A,T+2.19,"wood");for(let pt=0;pt<4;pt++)n.cyl(H+.35+pt*.3,A-.14,T+2.19,.08,.25,pt%2?"ceramic":"pot_white",{sides:10})}),g("espresso_machine",()=>n.object(()=>n.at(H+.8,A-ht*.5,T+1.02,{scale:w*1.25},()=>to(n)))),n.object(()=>n.at(X-.45,A-ht*.5,T+1.02,()=>Ye(n,"bush",.85,u,"pot_white")));let q=(C+P)/2,at=A-1.25,J=A-3.2;n.object(()=>n.at(q,at,T,()=>Qo(n,3))),n.object(()=>n.at(q+.2,A-4.35,T,()=>Qr(n,4.8,3.3))),n.object(()=>n.at(q,J,T+.04,()=>{ta(n),n.box(.2,-.05,.47,.6,.25,.52,"book_navy"),n.box(.25,0,.52,.6,.22,.57,"book_cream"),n.cyl(.5,-.2,.47,.06,.11,"ceramic",{sides:8})})),g("camera",()=>n.object(()=>n.at(q-.25,J-.05,T+.51,{rot:-30,scale:1.8},()=>vc(n)))),g("dog",()=>n.object(()=>n.at(q+.9,A-5,T+.07,{rot:-40,scale:1.5},()=>qs(n)))),n.object(()=>n.at(q+2,J+.6,T,{rot:-163},()=>ea(n))),n.object(()=>n.at(q-1.95,at,T,()=>{Up(n),n.at(0,0,.6,()=>Ye(n,"flower",.9,u))})),n.object(()=>n.at(b-.7,_+.9,T,()=>Ye(n,"monstera",1.8,u))),n.object(()=>n.at(S+.45,_+.45,T,()=>Ye(n,"snake",1.5,u,"pot_white")));let ot=[["art_sky","art_green","art_yellow"],["art_cream","art_red","art_blue"]];for(let[pt,[ct,Et,ut]]of[[A-6,1.1,1.35],[A-7.45,.85,1.05]].entries())n.object(()=>n.at(S,ct,T+1.35+(pt?.15:0),{rot:90},()=>$h(n,Et,ut,ot[pt])));if(s){for(let[pt,ct,Et,ut]of[[1.2,o+1.1,"flower",1.4],[7.6,o+1.2,"monstera",1.5],[b-.5,A-1,"snake",1.4]])n.object(()=>n.at(pt,ct,l,()=>Ye(n,Et,ut,u)));n.object(()=>n.at(4.6,o+1,l,{rot:90},()=>Mc(n)))}else{for(let[Et,ut,xt,W]of[[a-1,o+1,"monstera",1.5],[a-1.05,o+6.8,"bush",1.6],[y+2,o+1,"flower",1.4],[a-1.1,A-1.1,"snake",1.5]])n.object(()=>n.at(Et,ut,l,()=>Ye(n,xt,W,u)));n.object(()=>n.at(a-1.7,o+3.8,l,{rot:180},()=>Mc(n)));let pt=o+on+.2,ct=a-on-.2;n.object(()=>{for(let Et=0;Et<=10;Et++){let ut=r+.4+Et*(ct-r-.4)/10;n.box(ut-.03,pt-.03,l,ut+.03,pt+.03,l+.85,"metal_dark")}n.box(r+.35,pt-.035,l+.85,ct+.05,pt+.035,l+.9,"metal_dark");for(let Et=1;Et<=10;Et++){let ut=pt+Et*(c-.4-pt)/10;n.box(ct-.03,ut-.03,l,ct+.03,ut+.03,l+.85,"metal_dark")}n.box(ct-.035,pt,l+.85,ct+.035,c-.35,l+.9,"metal_dark")})}for(let pt of d)h.has(pt)||t.report(`\u5BB6\uFF1A${pt} \u5728\u623F\u95F4\u91CC\u6CA1\u6709\u4F4D\u7F6E\uFF0C\u5148\u4E0D\u6446`);t.report(`\u5BB6\uFF1A\u6446\u4E86 ${[...h].join("\u3001")}`)}function Yu(n,t,e,i,s,r,a,{shelf:o=!0}={}){let c=[[e+s*.62,i+r*.86,a,s*.5],[e+s*.22,i+r*.92,a*.74,s*.38],[e+s*.94,i+r*.66,a*.5,s*.3]],l=0;for(let[h,g,x,p]of c){let m=Math.hypot(n-h,t-g)/p;l=Math.max(l,x*Math.exp(-m*m*2))}let u=1-Math.abs(Bt(n*.55,t*.55,37)*2-1),d=Bt(n*1.6,t*1.6,91)*2-1;if(l=l*(.86+.2*u)+d*.16*Math.min(1,l/2),!o)return Math.max(0,l);let f=Math.max(0,Math.min(1,(t-(i+5.8))/2));return f=f*f*(3-2*f),Math.max(0,l*f)}function sv(n,t,e,i){let{x0:s,x1:r,y0:a,y1:o}=e,c=.18;n.object(()=>n.box(s+on,a+on,0,r-on,o-on,c,"snow"));let l=on+.05,u=r-s-2*l,d=o-a-2*l,f=s+l,h=a+l,g=Qp(i.parts),x=g.find(b=>Sc(b,"ski_mountain"))||g[0],p=5+1*_e(x.count),m=(b,_)=>Yu(b,_,f,h,u,d,p);n.custom.mountain_scene={...Be.mountain,id:"mountain_scene",pat:{...Be.mountain.pat,z0:c,peak:p}},n.object(()=>n.heightfield(f,h,f+u,h+d,64,64,(b,_)=>c+.02+m(b,_),"mountain_scene",{base:c+.02,skirt:"mrock_cut"})),t.report(`\u96EA\u5C71\uFF1A${x.key} ${x.count} \u4EF6 \u2192 \u5C71\u9AD8 ${p} \u7C73`);let v=t.rand("pines"),w=[];for(let b=0,_=0;_<15&&b<2e3;b++){let S=f+.5+v()*(u-1),A=h+6.4+v()*(d-6.8);if(w.some(([P,F])=>Math.hypot(S-P,A-F)<1.3))continue;let T=m(S,A);if(T>p*.55||Math.abs(m(S+.3,A)-T)+Math.abs(m(S,A+.3)-T)>.75)continue;let C=1.3+v()*.9;n.object(()=>n.at(S,A,c+T-.08,()=>ys(n,C))),w.push([S,A]),_++}let y=[{x:f+6.6,y:h+4.4,w:4.2,d:2.8,plaza:!0},{x:f+2.5,y:h+4.2,w:3.7,d:3},{x:f+10,y:h+2.6,w:3.2,d:3.6}];g.flatMap(b=>(b.items||[]).filter(_=>_.kind==="landmark").map(_=>({name:_.name,part:b.key}))).slice(0,3).forEach((b,_)=>{let S=y[_],A=c;S.plaza&&(n.object(()=>n.box(S.x-2.2,S.y-1.7,c,S.x+2.2,S.y+1.5,c+.06,"paving_plaza")),A+=.06),t.placeLandmark(b.name,{...S,z:A},b.part)})}var tm={street:iv,room:ju,snow_mountain:sv};var he=.18,ke=24/2,nm=(n,t,e)=>n<t?t:n>e?e:n,un=(n,t,e)=>{let i=nm((e-n)/(t-n),0,1);return i*i*(3-2*i)},Zu=n=>[...n].sort((t,e)=>e.count-t.count);function rv(n,t,e,i,s,r){let a=s-e,o=r-i,c=a*a+o*o||1,l=nm(((n-e)*a+(t-i)*o)/c,0,1);return[Math.hypot(n-(e+l*a),t-(i+l*o)),l]}function Ec(n,t,e){let i=1/0,s=0;for(let r=0;r+1<e.length;r++){let[a,o]=rv(n,t,e[r][0],e[r][1],e[r+1][0],e[r+1][1]);a<i&&(i=a,s=e[r][2]+(e[r+1][2]-e[r][2])*o)}return[i,s]}function Ju(n,t){let e=[];for(let i=0;i+1<n.length;i++){let[s,r,a]=n[i],[o,c,l]=n[i+1],u=Math.max(1,Math.ceil(Math.hypot(o-s,c-r)/t));for(let d=0;d<u;d++){let f=d/u;e.push([s+(o-s)*f,r+(c-r)*f,a+(l-a)*f])}}return e.push(n[n.length-1]),e}function em(n,t,e,i,s){let r=n.mat(i);for(let a=0;a+1<t.length;a++){let[o,c]=t[a],[l,u]=t[a+1],d=l-o,f=u-c,h=Math.hypot(d,f)||1,g=-f/h*e/2,x=d/h*e/2,p=s(o,c,a),m=s(l,u,a+1);n.quad([o-g,c-x,p],[l-g,u-x,m],[l+g,u+x,m],[o+g,c+x,p],r,[0,0,1])}}function im(n,{logo:t=null,items:e=new Map}={}){let i=xs(n),s=new _s({seed:i}),r=[],a=yr(s,i,{logo:t,items:e},r);vr(s,a);let o=[...n.regions].sort((W,$)=>$.count-W.count).slice(0,3),c=o.find(W=>W.tone==="street")||o[0],l=o.find(W=>W.tone==="room")||o[1],u=o.find(W=>W.tone==="snow_mountain")||o[2];r.push(`\u878D\u5408\uFF1A\u8857\u9547 ${c?.key}\u3001\u5BB6 ${l?.key}\u3001\u5C71 ${u?.key} \u5728\u540C\u4E00\u7247\u5730\u4E0A`);let d=Zu(c.parts),f=[{x0:-11.55,y0:3,w:6.7,d:7.55,build:W=>ro(s,a,W,-11.55,3,6.7,7.55)},{x0:-4.45,y0:3.8,w:4.1,d:6.75,build:W=>oo(s,a,W,-4.45,3.8,4.1,6.75)},{x0:-11.4,y0:-6.5,w:3.8,d:3.6,build:W=>ao(s,a,W,-11.4,-6.5,3.8,3.6)}],h={x0:.06,x1:8.16,y0:-8.76,y1:-.06},g=Zu(u.parts).find(W=>(W.items||[]).some($=>$.kind==="ski_mountain"))||u.parts[0],x=5+_e(g.count),p=[{x:6.2,y:4.6,w:4.2,d:2.8,h:1,plaza:!0},{x:2.3,y:4.3,w:3.5,d:3,h:.55},{x:9.9,y:1,w:2.6,d:3,h:0}],m={x:10.3,y:-1.95,rx:1.3,ry:1,level:-.1},w=[[10.6,9.8],[11,8],[11.3,6],[11.4,4.1],[11.4,2.4],[11.25,.6],[10.9,-1],[10.3,-1.95],[11.1,-3.4],[12,-4.6]].map(([W,$])=>[W,$,0]),y=[[-6,-7.4,0],[-5.6,-1.6,0],[-2.8,.9,0],[-.4,1.7,0],[2,2,0],[5,2.3,0],[8.3,2.4,0]],M=[[-.8,-10,0],[2,-9.95,0],[6,-9.8,0],[8.7,-9.3,0],[8.9,-6,0],[8.65,-3,0],[8.5,-.6,0],[8.3,2.4,0]],b=[Ju(y,.3),Ju(M,.3)],_=(W,$)=>{let Q=0;for(let lt of f)Q=Math.max(Q,(1-un(.25,1,Math.max(lt.x0-W,W-(lt.x0+lt.w),0)))*(1-un(.25,1,Math.max(lt.y0-$,$-(lt.y0+lt.d),0))));return Q=Math.max(Q,(1-un(.2,.9,Math.max(h.x0-W,W-h.x1,0)))*(1-un(.2,.9,Math.max(h.y0-$,$-h.y1,0)))),W<0&&$<10.6&&(Q=Math.max(Q,1-un(-1.2,.2,W))),Q},S=(W,$)=>W<.5?1.3*un(10.6,12,$)*(.65+.7*Bt(W*.45,3.3,i)):0,A=(W,$)=>un(-.8,.8,W)*un(-.6,.8,$),T=(W,$)=>{let Q=Yu(W,$,-.6,.11,11,11.78,x,{shelf:!1})*un(-1.5,1.5,W+.4*$-2);return Q*=.45+.55*un(12,10.4,W),Q=Math.max(Q*un(0,1,A(W,$)+.35*un(6,12,$)),S(W,$)),Q+=(Bt(W*.35,$*.35,i+5)-.5)*.35*(1-un(7,11,$)*.5),Q};{let W=Ju(w,.3),$=W.findIndex(([dt,Pt])=>Math.hypot((dt-m.x)/m.rx,(Pt-m.y)/m.ry)<1),Q=1/0,lt=0;for(let dt=0;dt<W.length;dt++){let Pt=dt>=$&&$>=0?m.level:Math.max(m.level,T(W[dt][0],W[dt][1])-.18);Pt<Q-.35||dt===0?(Q=Pt,lt=0):Pt<Q&&(lt+=Q-Pt,lt>.3&&(Q=Pt,lt=0)),W[dt][2]=dt>=$&&$>=0?m.level-.02*(dt-$)/Math.max(1,W.length-$):Q}w=W}let C=w,P=(W,$)=>{let Q=T(W,$);for(let Dt of p){let Vt=Math.max(Math.abs(W-Dt.x)-Dt.w/2,0),Z=Math.max(Math.abs($-Dt.y)-Dt.d/2,0),yt=Math.hypot(Vt,Z),kt=1-un(.05,.55,yt);Q=Q*(1-kt)+Dt.h*kt}Q*=1-_(W,$);let[lt,dt]=Ec(W,$,w),Pt=un(.25,.75,lt);Q=Math.min(Q,dt-.12+Pt*3);let Ct=Math.hypot((W-m.x)/m.rx,($-m.y)/m.ry);Ct<1.35&&(Q=Math.min(Q,m.level-.3*(1-Math.min(1,Ct*Ct))+un(.85,1.35,Ct)*3-.02));let Gt=Math.min(ke-Math.abs(W),ke-Math.abs($));return Q-=(1-un(0,.5,Gt))*.06,Math.max(-.45,Q)},F=(W,$,Q,lt,dt,Pt)=>{let Ct=Q-he,[Gt]=Ec(W,$,w);if(Math.hypot((W-m.x)/m.rx,($-m.y)/m.ry)<1.12||Gt<.45)return"sand";let Vt=(Bt(W*.8,$*.8,i+9)-.5)*.9;return Ct>1.4+Vt&&A(W,$)>.3?"mountain_scene":Pt<.72?"mrock":Bt(W*.6,$*.6,i+11)>.72?"leaf_light_ground":"grass"};s.custom.mountain_scene={...Be.mountain,id:"mountain_scene",pat:{...Be.mountain.pat,z0:he,peak:x}},s.custom.leaf_light_ground={...Be.grass,id:"leaf_light_ground",c:"#9CCB72"};let R=W=>s.custom[W]||Be[W];s.custom.terrain={id:"terrain",c:"#8CC26A",pat:{t:"terrain",fn:F,lookup:R},ground:!0},s.custom.terrain_cut={id:"terrain_cut",c:"#9A6440",pat:{t:"terrain",fn:(W,$,Q)=>Q>1.3?"mrock_cut":"soil_top",lookup:R}};for(let W of["grass","sand","mrock","mrock_cut","soil_top","leaf_light_ground","mountain_scene"])s.mat(W);let z=96;s.object(()=>s.heightfield(-ke,-ke,ke,ke,z,z,(W,$)=>he+P(W,$),"terrain",{base:0,skirt:"terrain_cut"}));let H=(W,$)=>he+P(W,$);s.object(()=>{em(s,C,.5,"water",(dt,Pt,Ct)=>he+C[Ct][2]+.02);for(let dt=0;dt+1<C.length;dt++){let[Pt,Ct,Gt]=C[dt],[Dt,Vt,Z]=C[dt+1];if(Gt-Z>.12){let yt=Dt-Pt,kt=Vt-Ct,Qt=Math.hypot(yt,kt)||1,rt=-kt/Qt*.26,I=yt/Qt*.26;s.quad([Dt-rt,Vt-I,he+Z],[Dt+rt,Vt+I,he+Z],[Dt+rt,Vt+I,he+Gt+.04],[Dt-rt,Vt-I,he+Gt+.04],"waterfall",[yt/Qt,kt/Qt,.2]);for(let E=0;E<3;E++)s.sphere(Dt+(E-1)*.14,Vt,he+Z+.04,.09,"white",{sz:.5,segs:8,rings:4});for(let E of[-1,1])s.sphere(Dt+rt*1.5*E,Vt+I*1.5*E,he+Gt-.02,.16,"rock_garden",{sz:.7,segs:8,rings:5})}}let W=28,$=[];for(let dt=0;dt<W;dt++){let Pt=dt/W*Math.PI*2;$.push([m.x+Math.cos(Pt)*m.rx*1.08,m.y+Math.sin(Pt)*m.ry*1.08])}s.extrude($,"z",he+m.level-.02,he+m.level+.02,"water");let Q=-4.6,lt=he+m.level-.04;s.box(ke-.05,Q-.42,-24/2*.3,ke+.12,Q+.42,lt,"waterfall"),s.box(ke+.02,Q-.5,-3.6,ke+1.9,Q+.6,-3.58,"water");for(let dt=0;dt<7;dt++)s.sphere(ke+.25+dt%3*.3,Q-.35+dt*.12,-3.55,.13+dt%2*.05,"white",{sz:.55,segs:8,rings:4});for(let[dt,Pt]of[[-.75,.32],[.8,.28]])s.sphere(ke-.1,Q+dt,lt-.05,Pt,"rock_garden",{sx:.9,sz:.7,segs:10,rings:6})}),s.object(()=>{s.box(-ke+.06,-ke+.06,he,-.6,-ke+4.06,he+.05,"asphalt");for(let $=0;$<6;$++)s.box(-ke+1.3+$*.8,-ke+.66,he+.05,-ke+1.75+$*.8,-ke+3.46,he+.07,"stripe");for(let $=0;$<4;$++)s.box(-ke+6.05+$*1.9,-ke+1.99,he+.05,-ke+7.15+$*1.9,-ke+2.13,he+.07,"stripe_yellow");s.box(-ke+.06,-ke+4.06,he,-.6,-ke+4.3,he+.14,"curb");let W=[];for(let $=0;$<=24;$++){let Q=$/24,lt=-11.75+Q*11.2;W.push([lt,10.9+(Bt(lt*.9,1,i)-.5)*.5])}for(let $=0;$<=16;$++){let Q=$/16,lt=10.9-Q*(10.9+7.7);W.push([-.5+(Bt(2,lt*.9,i)-.5)*.7-(lt<-6?0:.2),lt])}W.push([-11.75,-7.7]),s.extrude(W,"z",he-.02,he+.03,"paving")});for(let W of b)s.object(()=>em(s,W,.85,"paving_plaza",($,Q)=>H($,Q)+.03));for(let W of p)s.object(()=>{let $=W.x-W.w/2,Q=W.x+W.w/2,lt=W.y-W.d/2,dt=W.y+W.d/2;W.h>.15&&(s.box($-.1,lt-.12,he-.1,Q+.1,lt+.05,he+W.h+.06,"stone_dark"),s.box($-.12,lt,he-.1,$+.05,dt,he+W.h+.06,"stone_dark"),s.box(Q-.05,lt,he-.1,Q+.12,dt,he+W.h+.06,"stone_dark")),W.h>.1&&s.box($,lt,he+W.h-.02,Q,dt,he+W.h+.04,W.plaza?"paving_plaza":"sand")});for(let[W,$,Q,lt,dt,Pt]of[[2.3,1.95,2.85,0,.55,.9],[6.2,2.25,3.25,0,1,1]])s.object(()=>{let Ct=Math.max(2,Math.round((dt-lt)/.14)),Gt=(Q-$)/Ct;for(let Dt=0;Dt<Ct;Dt++)s.box(W-Pt/2,$+Dt*Gt,he+lt-.05,W+Pt/2,Q,he+lt+(Dt+1)*(dt-lt)/Ct,"stp_steps")});d.slice(0,3).forEach((W,$)=>{let Q=f[$].build(W);r.push(`\u8857\u9547 \xB7 ${W.key}\uFF1A${W.count} \u4EF6 \u2192 ${_e(W.count)} \u5C42\uFF08${Q.toFixed(1)} \u7C73\uFF09`)});let X=a.rand("street"),ht=-ke+4.6;for(let W of[-7,-1.6])s.object(()=>s.at(W,ht-.2,he,()=>vs(s,3)));s.object(()=>s.at(-4.1,ht+.3,he,()=>Xs(s)));for(let W=0;W<4;W++)s.object(()=>s.at(-10.6+W*1.3,ht-.25,he,()=>Gh(s)));s.object(()=>{s.cyl(-4.8,-1.4,he,1.05,.42,"stone_trim",{sides:24}),s.cyl(-4.8,-1.4,he,.9,.44,"grass",{sides:24}),s.at(-4.8,-1.4,he+.44,()=>Ai(s,2.6,1.15))});for(let W of[-10.4,-7])s.object(()=>s.at(W,2.4,he,()=>Wh(s,X)));s.object(()=>s.at(-1.5,3.2,he,()=>Ms(s))),s.object(()=>s.at(-5.2,2.6,he,()=>Vh(s))),ju(s,a,{x0:0,x1:ke,y0:-ke,y1:0},l,{fused:!0});let q=a.rand("pines"),at=[];for(let W=0,$=0;$<13&&W<4e3;W++){let Q=-.5+q()*12.2,lt=5.6+q()*6.2;if(at.some(([Ct,Gt])=>Math.hypot(Q-Ct,lt-Gt)<1.2))continue;let dt=P(Q,lt);if(dt>x*.42||dt<.4||Math.abs(P(Q+.3,lt)-dt)+Math.abs(P(Q,lt+.3)-dt)>.8||Ec(Q,lt,w)[0]<.7)continue;let Pt=1.3+q()*.9;s.object(()=>s.at(Q,lt,he+dt-.08,()=>ys(s,Pt))),at.push([Q,lt]),$++}Zu(u.parts).flatMap(W=>(W.items||[]).filter($=>$.kind==="landmark").map($=>({name:$.name,part:W.key}))).slice(0,3).forEach((W,$)=>{let Q=p[$];a.placeLandmark(W.name,{...Q,z:he+Q.h+(Q.h>.1?.04:P(Q.x,Q.y))},W.part)}),r.push(`\u96EA\u5C71\uFF1A${g.key} ${g.count} \u4EF6 \u2192 \u5C71\u9AD8 ${x} \u7C73\uFF1B\u5730\u6807\u7AD9\u5728\u4E09\u5757\u53F0\u5730\u4E0A`);let ot=(W,$,Q)=>{if(Math.abs(W)>ke-.2||Math.abs($)>ke-.2)return!0;for(let lt of f)if(W>lt.x0-Q&&W<lt.x0+lt.w+Q&&$>lt.y0-Q&&$<lt.y0+lt.d+Q)return!0;if(W>h.x0-Q&&W<h.x1+Q&&$>h.y0-Q&&$<h.y1+Q||W<-.4&&$<10.9&&$>-7.8||$<-7.7&&W<-.5)return!0;for(let lt of p)if(Math.abs(W-lt.x)<lt.w/2+Q&&Math.abs($-lt.y)<lt.d/2+Q||Q>.5&&W>lt.x-lt.w/2-.6&&W<lt.x+lt.w/2+2.8&&$>lt.y-lt.d/2-2.8&&$<lt.y+lt.d/2+.6)return!0;if(Math.hypot((W-m.x)/m.rx,($-m.y)/m.ry)<1.15+Q||Ec(W,$,w)[0]<.45+Q)return!0;for(let lt of b)if(Ec(W,$,lt)[0]<.55+Q)return!0;return!1},pt=a.rand("green"),ct=[];for(let W=0;W<6e3&&ct.length<70;W++){let $=-ke+pt()*24,Q=-ke+pt()*24,lt=pt()<.45,dt=lt?.9:.45;if(ot($,Q,lt?.35:.1)||ct.some(Gt=>Math.hypot(Gt[0]-$,Gt[1]-Q)<(Gt[2]+dt)*.85))continue;let Pt=P($,Q);if(Pt>2.2)continue;let Ct=Math.max(1-un(.4,2.6,Math.abs($)),1-un(.4,2.2,Math.abs(Q+0)*($>0?1:3)),1-un(.6,3,Math.hypot($-m.x,Q-m.y)-1.4),1-un(.2,1.6,Math.min(ke-Math.abs($),ke-Math.abs(Q))),.18);pt()>Ct||ct.push([$,Q,dt,lt,Pt])}let Et=a.rand("trees");for(let[W,$,,Q,lt]of ct)s.object(()=>s.at(W,$,he+lt-.04,()=>{Q?Ai(s,2+Et()*.8,.85+Et()*.3):Pe(s,.28+Et()*.12,4,Et)}));let ut=[[1.4,-11.45,1.2],[5.6,-11.5,1.05],[11.45,-9.4,1.15],[11.5,6.6,.9],[-11.5,-1.4,.95],[-11.35,11.4,1.1]];for(let[W,$,Q]of ut)s.object(()=>s.at(W,$,he+P(W,$)-.04,()=>Ai(s,2.2+Et()*.5,Q)));for(let[W,$]of[[3.2,-11.7],[7.4,-11.75],[9.6,-11.7],[11.75,-7.3],[11.75,-2.6],[11.8,4.4]])s.object(()=>s.at(W,$,he+P(W,$)-.06,()=>Pe(s,.36,4,Et)));s.object(()=>{s.sphere(11.6,-11.4,he-.2,.9,"rock_garden",{sx:1.1,sy:.9,sz:.75,segs:10,rings:7}),s.sphere(12.1,-10.6,he-.5,.6,"rock_garden",{sx:.9,sy:1.2,sz:.8,segs:10,rings:6})}),r.push(`\u690D\u88AB\uFF1A${ct.length} \u4E1B\uFF1B\u65B9\u5757\u524D\u8FB9\u3001\u53F3\u8FB9 ${ut.length} \u68F5\u6811\u548C 6 \u4E1B\u704C\u6728\u63A2\u51FA\u53BB\uFF1B\u6EAA\u4ECE\u65B9\u5757\u53F3\u4FA7\u6CFB\u4E0B`);let xt={min:[...s.min],max:[...s.max]};return Mr(s),{scene:s.finish(),occluders:xt,lines:r}}var Qu=["back","home","hill","water","garden"],Ac={street:["back"],room:["home"],snow_mountain:["hill"],beach:["water"],forest:["hill","back","garden"],meadow:["hill","back","garden"]},Ku={street:"\u8857\u89D2",room:"\u5BA4\u5185\u623F\u95F4",snow_mountain:"\u96EA\u5C71",beach:"\u6D77\u8FB9",forest:"\u68EE\u6797",meadow:"\u8349\u5730"},sm={back:"\u540E\u9762\u7684\u9AD8\u5904",home:"\u5D4C\u5728\u9AD8\u53F0\u91CC\u7684\u623F\u95F4",hill:"\u53F3\u540E\u7684\u5C71",water:"\u53F3\u524D\u7684\u6C34",garden:"\u5DE6\u524D\u7684\u56ED\u5B50"};function rm(n){let t=[...n.regions||[]].sort((l,u)=>u.count-l.count).slice(0,3),e=[],i={},s=[...t].sort((l,u)=>((Ac[l.tone]?.length??9)===1?0:1)-((Ac[u.tone]?.length??9)===1?0:1));for(let l of s){let u=Ac[l.tone];u||(e.push(`\u5927\u4E8B ${l.key}\uFF1A\u6CA1\u6709\u300C${l.tone}\u300D\u8FD9\u79CD\u8C03\u6027\uFF0C\u5148\u6309\u8349\u5730\u653E`),u=Ac.meadow);let d=u.find(h=>!i[h]);if(d){i[d]={...l,tone:Ac[l.tone]?l.tone:"meadow"};continue}let f=i[u[0]];i[u[0]]={...f,parts:[...f.parts||[],...l.parts||[]],count:(f.count||0)+(l.count||0),merged:[...f.merged||[f.key],l.key]},e.push(`\u5927\u4E8B ${l.key}\uFF1A${sm[u[0]]}\u5DF2\u7ECF\u6709 ${f.key} \u4E86\uFF0C\u4E24\u4EF6\u5408\u5728\u4E00\u8D77\u653E`)}let r=!(i.back?.tone==="street"||i.home),a=t[0]?.tone,o=a==="forest"||a==="meadow"?a:null,c={back:`\u9AD8\u53F0\u7684\u53F0\u9762${o?`\u8DDF\u7740 ${t[0].key} \u957F\u6210${Ku[o]}`:"\u662F\u56ED\u5B50"}`,home:"\u9AD8\u53F0\u91CC\u6CA1\u6709\u623F\u95F4",hill:"\u53F3\u540E\u662F\u4E00\u5EA7\u9752\u5C71",water:"\u53F3\u524D\u662F\u6C60\u5858",garden:`\u5DE6\u524D\u662F\u56ED\u5B50${o?`\uFF0C\u8DDF\u7740 ${t[0].key} \u957F\u6210${Ku[o]}`:""}`};return e.unshift(`\u4E00\u4E2A\u5730\u65B9\uFF1A${Qu.filter(l=>i[l]||l!=="home").map(l=>i[l]?`${sm[l]}\u662F ${i[l].key}\uFF08${Ku[i[l].tone]||i[l].tone}\uFF09`:c[l]).join("\uFF0C")}\uFF1B\u540E\u9762\u662F${r?"\u4E00\u9053\u77F3\u5D16":"\u77F3\u780C\u7684\u9AD8\u53F0"}`),{at:i,regions:t,wild:r,ambient:o,lines:e}}var om=(n,t,e)=>n<t?t:n>e?e:n,ae=(n,t,e)=>{let i=om((e-n)/(t-n),0,1);return i*i*(3-2*i)},ve=n=>[...n].sort((t,e)=>e.count-t.count),Xe=(n,t)=>!!n?.items?.some(e=>e.kind===t),t0=(n,t)=>!!n?.parts?.some(e=>Xe(e,t));function aa(n,t,e,i,s,r){let a=s-e,o=r-i,c=a*a+o*o||1,l=om(((n-e)*a+(t-i)*o)/c,0,1);return[Math.hypot(n-(e+l*a),t-(i+l*o)),l]}function Ti(n,t,e){let i=1/0,s=0;for(let r=0;r+1<e.length;r++){let[a,o]=aa(n,t,e[r][0],e[r][1],e[r+1][0],e[r+1][1]);a<i&&(i=a,s=e[r][2]+(e[r+1][2]-e[r][2])*o)}return[i,s]}function Ke(n,t){let e=[];for(let i=0;i+1<n.length;i++){let[s,r,a]=n[i],[o,c,l]=n[i+1],u=Math.max(1,Math.ceil(Math.hypot(o-s,c-r)/t));for(let d=0;d<u;d++){let f=d/u;e.push([s+(o-s)*f,r+(c-r)*f,a+(l-a)*f])}}return e.push(n[n.length-1]),e}function mi(n,t,e,i,s){let r=n.mat(i),a=t.length-1;if(a<1)return;let o=Math.hypot(t[a][0]-t[0][0],t[a][1]-t[0][1])<1e-4,c,l;for(let u=0;u<=a;u++){let[d,f]=t[u],h=t[u>0?u-1:o?a-1:0],g=t[u<a?u+1:o?1:a],x=g[0]-h[0],p=g[1]-h[1],m=.5*e/(Math.hypot(x,p)||1),v=p*m,w=-x*m,y=_=>[d+_*v,f+_*w,s(d+_*v,f+_*w,u)],M=y(1),b=y(-1);u&&n.quad(c,M,b,l,r,[0,0,1]),c=M,l=b}}function am(n,t,e){let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[a,o]=e[s],[c,l]=e[r];o>t!=l>t&&n<(c-a)*(t-o)/(l-o)+a&&(i=!i)}return i}var Fi=24/2;function ov(n){let t=.85+n*.05;return[[-3.4,-12],[-2.9,-9.6],[-2,-7.1],[-.4,-5.5],[1.8,-4.95],[4.2,-4.7],[6.4,-4.1],[8.4,-3.4],[10.4,-2.8],[12,-2.5]].map(([i,s])=>[Fi+(i-Fi)*t,-Fi+(s+Fi)*t])}function ef(n,t=3){let e=ov(t),i=Ke(e.map(([f,h])=>[f,h,0]),.4).map(([f,h],g,x)=>{if(g===0||g===x.length-1)return[f,h];let[p,m]=x[g-1],[v,w]=x[g+1],y=v-p,M=w-m,b=Math.hypot(y,M)||1,_=(Bt(f*.5,h*.5,n+41)-.5)*.9;return[f-M/b*_,h+y/b*_]}),s=.01,r=[[i[0][0],-Fi-s],...i.slice(1,-1),[Fi+s,i[i.length-1][1]],[Fi+s,-Fi-s]],a=(f,h)=>am(f,h,r),o=(f,h)=>{let g=1/0;for(let x=0;x+1<i.length;x++)g=Math.min(g,aa(f,h,i[x][0],i[x][1],i[x+1][0],i[x+1][1])[0]);return g},c=192,l=24/c,u=new Float32Array((c+1)*(c+1));for(let f=0;f<=c;f++)for(let h=0;h<=c;h++){let g=-Fi+h*l,x=-Fi+f*l;u[f*(c+1)+h]=a(g,x)?-o(g,x):o(g,x)}return{pts:i,poly:r,inside:a,dist:o,signed:(f,h)=>{let g=Math.max(0,Math.min(c-1e-6,(f+Fi)/l)),x=Math.max(0,Math.min(c-1e-6,(h+Fi)/l)),p=Math.floor(g),m=Math.floor(x),v=g-p,w=x-m,y=c+1,M=u[m*y+p],b=u[m*y+p+1],_=u[(m+1)*y+p],S=u[(m+1)*y+p+1];return(M*(1-v)+b*v)*(1-w)+(_*(1-v)+S*v)*w},frontX:i[0][0],rightY:i[i.length-1][1]}}var St=.18,Zt=24/2,ge=-.1;var ce=n=>n?.title?n.title.split(/[（(：:，,]/)[0].trim().slice(0,16):n?.key||"";function Yn(n,{logo:t=null,items:e=new Map}={},{sea:i=!1,seaAt:s=null}={}){let r=xs(n),a=new _s({seed:r}),o=[],c=yr(a,r,{logo:t,items:e},o);return vr(a,c,i?{skipTop:!0,skipPebble:(l,u,d)=>d>-en-.1&&(!s||s(l,u))}:{}),{seed:r,b:a,ctx:c,lines:o}}function Zn(n,t){let e={min:[...n.min],max:[...n.max]};return Mr(n),{scene:n.finish(),occluders:e,lines:t}}function Jn(n,{peak:t=0}={}){n.custom.leaf_light_ground={...Be.grass,id:"leaf_light_ground",c:"#9CCB72"},t&&(n.custom.mountain_scene={...Be.mountain,id:"mountain_scene",pat:{...Be.mountain.pat,z0:St,peak:t}})}function Kn(n,{height:t,ground:e,cut:i,base:s=0,mats:r=[],n:a=96}){let o=c=>n.custom[c]||Be[c];n.custom.terrain={id:"terrain",c:"#8CC26A",pat:{t:"terrain",fn:e,lookup:o},ground:!0},n.custom.terrain_cut={id:"terrain_cut",c:"#9A6440",pat:{t:"terrain",fn:Oh(i,St),lookup:o}};for(let c of new Set([...r,"rock","mrock_cut"]))n.mat(c);return n.object(()=>n.heightfield(-Zt,-Zt,Zt,Zt,a,a,(c,l)=>St+t(c,l),"terrain",{base:s,skirt:"terrain_cut"})),(c,l)=>St+t(c,l)}function Nn(n,t,e,i){for(let s of i){let r=Math.max(Math.abs(t-s.x)-s.w/2,0),a=Math.max(Math.abs(e-s.y)-s.d/2,0),o=1-ae(.05,s.edge??.7,Math.hypot(r,a));n=n*(1-o)+s.h*o}return n}function ci(n,t,{level:e=-.12,wet:i=()=>!1}={}){let s=Ke(n.map(([c,l])=>[c,l,0]),.3),r=1/0,a=0,o=!1;for(let c of s){o=o||i(c[0],c[1]);let l=o?e:Math.max(e,t(c[0],c[1])-.15);r===1/0||l<r-.38?(r=l,a=0):l<r&&(a+=r-l,a>.3&&(r=l,a=0)),c[2]=r}return s.map((c,l)=>l===0||l===s.length-1?c:c.map((u,d)=>.6*u+.2*(s[l-1][d]+s[l+1][d])))}function li(n,t,e,i,{inner:s=.22,outer:r=.7,depth:a=.1}={}){if(!i)return n;let[o,c]=Ti(t,e,i);return Math.min(n,c-a+ae(s,r,o)*4)}function e0(n,t,e,i,s,r){let a=t[e-1]||t[e],o=t[e+1]||t[e],c=o[0]-a[0],l=o[1]-a[1],u=Math.hypot(c,l);u>0&&n.custom.brook.stones.push({x:i,y:s,radius:r,dx:c/u,dy:l/u})}function mn(n,t,e=.5,{canal:i=!1,banks:s=null}={}){if(t.length<2)return;let r=n.custom.brook??={id:"brook",c:"#54ABB2",water:!0,ground:!0,opacity:.84,flow:[],stones:[]},a=n.M.length,o,c=0;if(n.object(()=>{for(let l=0;l<t.length;l++){let[u,d,f]=t[l],h=t[l-1]||t[l],g=St+f+.03,x=t[l+1]||t[l],p=x[0]-h[0],m=x[1]-h[1],v=Math.hypot(p,m)||1,w=-m/v,y=p/v,M=e*(i?.5:.62+.06*Math.sin(.67*l)+.04*Math.sin(.31*l)),b=[u-w*M,d-y*M,g],_=[u+w*M,d+y*M,g],S=h[2]-x[2],A=Math.hypot(v,S),T=[y*S/A,-w*S/A,v/A],C=n.mat("brook");if(o){let P=Math.hypot(u-h[0],d-h[1]),F=Math.max(0,h[2]-f),R=Math.hypot(P,F)||1,z=c+R/(1+1.35*F/R);n.tri(o.l,b,_,C,o.n,T,T),n.tri(o.l,_,o.r,C,o.n,T,o.n),r.flow.push(0,c,0,z,1,z,0,c,1,z,1,c),c=z}if(o={l:b,r:_,n:T},!(!s||l<2||l>=t.length-2))for(let P of[-1,1]){if(s()<.61)continue;let F=P*M*(.9+.32*s()),R=u+w*F,z=d+y*F,H=.092+s()*.13;if(e0(n,t,l,R,z,H),n.sphere(R,z,g-.052,H,s.pick(["rock_garden","stone_rim","mrock"]),{sx:1.04+s()*.42,sy:.93,sz:.7+s()*.3,segs:7,rings:4}),!(s()<.55)){n.sphere(R,z,g-.04+H*.46,H*.81,"moss",{sx:1.2,sy:.9,sz:.48,segs:6,rings:3});for(let X=0;X<4;X++){let ht=s()*Math.PI*2,q=Math.cos(ht),at=Math.sin(ht),J=.015+s()*.021,ot=R+w*P*.13+.052*q,pt=z+y*P*.13+.052*at;n.tri([ot-at*J,pt+q*J,g],[ot+at*J,pt-q*J,g],[ot+q*.12,pt+at*.12,g+.12+s()*.19],X%2?"leaf_light":"leaf",[q*.6,at*.6,.8])}}}}}),c>3.5){let[l,u,d]=t[Math.floor(t.length*.43)];n.tag(a,null,i?"canal":"creek",{scenery:!0,focus:[l,u,St+d],angle:-20})}}function hi(n,t,e,i,{w:s=1}={}){let r=t==="front",a=r?s:s*.64,o=i+3.58;n.object(()=>n.at(r?e:Zt,r?-Zt:e,0,r?0:90,()=>{let c=d=>{let f=a*(.5-.045*d),h=.05-d*(1.04-.49*d),g=i-o*d*d,x=Math.atan2(2*o*d,1.04-.98*d),p=[0,-Math.sin(x),Math.cos(x)],m=.12-.07*d;return{l:[-f,h,g],r:[f,h,g],n:p,bl:[-f,h-m*p[1],g-m*p[2]],br:[f,h-m*p[1],g-m*p[2]]}},l=c(0);for(let d=1;d<=10;d++){let f=c(d/10);n.tri(f.l,f.r,l.r,"edge_fall",f.n,f.n,l.n),n.tri(f.l,l.r,l.l,"edge_fall",f.n,l.n,l.n),n.quad(f.r,f.br,l.br,l.r,"edge_fall",[1,0,0]),n.quad(f.bl,f.l,l.l,l.bl,"edge_fall",[-1,0,0]),l=f}let u=[[-.63,-.02],[-.9,-.48],[-.86,-1.26],[-.52,-1.85],[-.12,-2],[.46,-1.87],[.78,-1.38],[.8,-.64],[.63,-.02]];n.extrude(u.map(([d,f])=>[d*s,f]),"z",-3.6,-3.58,"fall_pool");for(let d=0;d<10;d++){let f=a*(d%5*.22-.44+(d<5?0:.06));n.sphere(f,d<5?-.51:-.73,-3.53,.14+d*3%5*.018,"froth",{sz:d<5?.86:.56,segs:7,rings:4})}})),n.actor("spray",{at:r?[e,-Zt-.5,-3.5]:[Zt+.5,e,-3.5],count:22,front:r,width:a,zTop:i})}function bs(n,t,e,i){let s=Math.hypot((t-i.x)/i.rx,(e-i.y)/i.ry);return s<1.3?Math.min(n,i.level-.45*(1-Math.min(1,s*s))+ae(.88,1.3,s)*4-.02):n}function ws(n,t,e,i,{skip:s=()=>!1,koi:r=4,outlet:a=null}={}){let o=n.M.length,c=t.rand(`pond:${e.x}:${e.y}`);n.object(()=>{let l=[];for(let u=0;u<32;u++){let d=u/32*Math.PI*2;l.push([e.x+Math.cos(d)*e.rx*1.04,e.y+Math.sin(d)*e.ry*1.04])}n.extrude(l,"z",St+e.level-.02,St+e.level+.02,"water");for(let u=0;u<8;u++){let d=c()*Math.PI*2,f=.3+c()*.55,h=e.x+Math.cos(d)*e.rx*f,g=e.y+Math.sin(d)*e.ry*f;if(s(h,g))continue;let x=.18+c()*.12,p=St+e.level+.035,m=v=>[h+Math.cos(d+v*.5)*x,g+Math.sin(d+v*.5)*x,p+(.031+.016*Math.cos(2*v+d))];for(let v=0;v<12;v++)n.tri([h,g,p],m(v),m(v+1),"lotus",[0,0,1]);if(u%3===0){for(let v=0;v<9;v++){let w=v*2.4,y=v<6?.081:.042,M=v<6?.047:.079,b=Math.cos(w),_=Math.sin(w);n.quad([h,g,p],[h+b*y-_*.037,g+_*y+b*.037,p+M],[h+b*y*1.7,g+_*y*1.7,p+M*1.95],[h+b*y+_*.037,g+_*y-b*.037,p+M],v<6?"lotus_pink":"blossom_light",[-b*.6,-_*.6,.8])}n.sphere(h,g,p+.09,.035,"flower_yellow",{segs:6,rings:3})}}for(let u=0;u<12;u++){let d=Math.PI*(.55+u*.08)+c()*.05,f=e.x+Math.cos(d)*e.rx*1.02,h=e.y+Math.sin(d)*e.ry*1.02;s(f,h)||n.cyl(f,h,St+e.level-.05,.025,.6+c()*.4,"leaf_dark",{r2:.01,sides:4})}for(let u=0;u<18;u++){let d=u/18*Math.PI*2+c()*.2,f=e.x+Math.cos(d)*e.rx*1.08,h=e.y+Math.sin(d)*e.ry*1.08;s(f,h)||a&&Math.hypot(f-a[0],h-a[1])<.9||n.sphere(f,h,i(f,h)+.05,.16+c()*.14,"rock_garden",{sx:1.3,sz:.6,segs:8,rings:5})}}),n.tag(o,null,"pond",{scenery:!0,angle:-24}),r&&n.actor("koi",{at:[e.x,e.y,St+e.level-.09],rx:e.rx*.55,ry:e.ry*.5,pool:[e.rx,e.ry],count:r})}function n0(n,t,e){n.object(()=>{for(let i of t){let s=i.length-1;if(s<1)continue;let r=Math.hypot(i[0][0]-i[s][0],i[0][1]-i[s][1])<1e-6,a=i.map(([o,c],l)=>{let u=i[l-1]||i[r?s-1:0],d=i[l+1]||i[r?1:s],f=d[0]-u[0],h=d[1]-u[1],g=Math.hypot(f,h)||1,x=p=>[o+h/g*p,c-f/g*p,e+.012];return[x(.12),x(.28)]});for(let o=0;o<s;o++){let[c,l]=a[o],[u,d]=a[o+1];n.quad(c,u,d,l,"foam",[0,0,1])}}})}function Qn(n,t,{coast:e,zAt:i,base:s=-en,avoid:r=()=>!1}){let a=St+ge,o=t.rand("sea");n.object(()=>n.extrude(e.poly,"z",s+.01,a,"sea")),n0(n,e.loops,a);let c=["coral","coral_yellow","coral_purple"];n.object(()=>{let u=0;for(let d=0;d<1600&&u<48;d++){let f=-Zt+.35+o()*(24-.7),h=-Zt+.35+o()*(24-.7);if(e.signed(f,h)>-.8||r(f,h))continue;let g=Math.min(Zt-f,h+Zt);if(o()>.25+.75*(1-Math.min(1,g/3)))continue;let x=i(f,h)-.03,p=o(),m=c[Math.floor(o()*3)];n.at(f,h,x,{rot:o()*360},()=>{if(p<.45)for(let v=0;v<6;v++){let w=v/6*Math.PI*2,y=v?.09+o()*.08:0,M=.22+o()*.3;n.cyl(Math.cos(w)*y,Math.sin(w)*y,0,.035,M,m,{r2:.025,sides:5}),n.sphere(Math.cos(w)*y,Math.sin(w)*y,M,.05,m,{segs:5,rings:3})}else if(p<.65)n.sphere(0,0,.08,.2+o()*.12,m,{sz:.65,segs:9,rings:5});else if(p<.8)n.extrude([[-.02,0],[.02,0],[.24,.3],[.1,.46],[-.12,.44],[-.24,.26]],"y",-.015,.015,m);else for(let v=0;v<3;v++){let w=(o()-.5)*.25,y=(o()-.5)*.25,M=.45+o()*.4;for(let b=0;b<6;b++)n.sphere(w+Math.sin(b*1.3+v)*.03,y,b/6*M,.045,"seaweed",{sx:.7,sz:1.6,segs:5,rings:3})}}),u++}});let l=[];for(let u=0;u<500&&l.length<9;u++){let d=-Zt+1+o()*22,f=-Zt+1+o()*22,h=.5+o()*.9;if(e.signed(d,f)>-(h+.6)||r(d,f))continue;let g=i(d,f);a-g<.45||l.push([d,f,g+.2+o()*(a-g-.45),h])}l.length&&n.actor("fish",{paths:l,count:l.length})}function Tc(n,t,e,i,s,{wob:r=.14,tag:a=61}={}){let o=u=>1+r*(Bt(Math.cos(u)*1.3+3,Math.sin(u)*1.3+3,n+a)-.5)*2,c=(u,d)=>{let f=(u-t)/i,h=(d-e)/s;return Math.hypot(f,h)/o(Math.atan2(h,f))},l=[];for(let u=0;u<=96;u++){let d=u/96*Math.PI*2,f=o(d);l.push([t+i*f*Math.cos(d),e+s*f*Math.sin(d)])}return{d:c,loop:l,cx:t,cy:e,rx:i,ry:s}}function gi(n,t,e,i=()=>!1){for(let s of["front","right","back","left"]){let r=-Zt+.3;for(;r<Zt-.3;){let a=.6+t()*.6,o=r+a/2,c=s==="right"?Zt-.32:s==="left"?-Zt+.32:o,l=s==="front"?-Zt+.32:s==="back"?Zt-.32:o;if(s==="front"||s==="right"?!i(s,o):e(c,l)-St>-.02){let u=e(c,l);n.object(()=>n.at(c,l,u-.15,{rot:(s==="right"||s==="left"?90:0)+(t()-.5)*16},()=>{n.box(-a/2,-.32,0,a/2,.32,.35+t()*.3,"stone_rim"),t()<.55&&Pe(n,.2+t()*.12,3,t)}))}r+=a+.04}}}function He(n,t,e,i,s,r,a=1){n.object(()=>n.at(t,e,i,()=>{if(s==="pine"||s==="snowpine")ys(n,(1.5+r()*1.1)*a,s==="snowpine");else if(s==="palm")n.at(0,0,0,{rot:r()*360},()=>Ar(n,(3+r()*.9)*a,r));else if(s==="willow")kp(n,(3+r()*.6)*a,r);else if(s==="fruit"){Ai(n,(2+r()*.4)*a,.95*a);for(let o=0;o<9;o++){let c=r()*Math.PI*2,l=(.45+r()*.4)*a;n.sphere(Math.cos(c)*l,Math.sin(c)*l,(1.3+r()*.8)*a,.07,o%3?"fruit":"fruit_red",{segs:6,rings:4})}}else Ws(n,s,(2+r()*.8)*a,(.9+r()*.2)*a,r)}))}function Te(n,{n:t,box:e,gap:i=1,ok:s=()=>!0,taken:r=[],tries:a=4e3}){let o=[];for(let c=0;c<a&&o.length<t;c++){let l=e[0]+n()*(e[2]-e[0]),u=e[1]+n()*(e[3]-e[1]);!s(l,u)||r.some(([d,f])=>Math.hypot(l-d,u-f)<i)||(o.push([l,u]),r.push([l,u]))}return o}var we=(n,t,e)=>{let i=1/0;for(let s=0;s+1<e.length;s++)i=Math.min(i,aa(n,t,e[s][0],e[s][1],e[s+1][0],e[s+1][1])[0]);return i};function ti(){let n=[];return{list:n,add(t,e,i,s,r=""){n.push({x0:t-i/2,y0:e-s/2,x1:t+i/2,y1:e+s/2,why:r})},free(t,e,i=0){return!n.some(s=>t>s.x0-i&&t<s.x1+i&&e>s.y0-i&&e<s.y1+i)}}}function In(n,t){let e=ef(n,t);return{...e,loops:[e.pts],seaAt:(i,s)=>i==="front"?s>e.frontX-.6:s<e.rightY+.6}}function Ni(n,t,e,i,s){let r=i.signed(t,e);return r<0?Math.min(n,ge-.22-.95*ae(0,3.4,-r)+(Bt(t*.7,e*.7,s+43)-.5)*.25):Math.min(n,ge+.05+.4*ae(0,2.6,r)+ae(2.2,4.8,r)*4)}function Ui(n,t,e,i){let s=e.signed(n,t);return s<.05?s>-.9?"sea_floor":s>-2.4+(Bt(n*.6,t*.6,i+46)-.5)*.8?"sea_floor_mid":"sea_floor_deep":s<2.3+(Bt(n*.7,t*.7,i+44)-.5)*.9?"sand":null}var Oi=["sea_floor","sea_floor_mid","sea_floor_deep","sand","soil_b"];function xi(n,t,e,i,s=()=>!1){let r=0;for(let[a,o,c]of i)s(a,o)||(He(n,a,o,t(a,o)+.1,c,e),r++);return r}function cm(n,t){let e=Ke(t.map(([c,l])=>[c,l,0]),.4).map(([c,l],u,d)=>u===0||u===d.length-1?[c,l]:[c,l+(Bt(c*.45,2.3,n+71)-.5)*.7]),i=.01,s=[[-Zt-i,-Zt-i],[Zt+i,-Zt-i],[Zt+i,e[e.length-1][1]],...[...e].reverse(),[-Zt-i,e[0][1]]],r=c=>{for(let l=0;l+1<e.length;l++)if(c>=e[l][0]&&c<=e[l+1][0]){let u=(c-e[l][0])/(e[l+1][0]-e[l][0]||1);return e[l][1]+(e[l+1][1]-e[l][1])*u}return c<e[0][0]?e[0][1]:e[e.length-1][1]},a=(c,l)=>{let u=1/0;for(let d=0;d+1<e.length;d++)u=Math.min(u,aa(c,l,e[d][0],e[d][1],e[d+1][0],e[d+1][1])[0]);return u};return{pts:e,poly:s,loops:[e],signed:(c,l)=>l<r(c)?-a(c,l):a(c,l),yAt:r,seaAt:(c,l)=>c==="front"?!0:l<e[e.length-1][1]+.6}}var av=.18,wn=new Set(["window_wall","curtains","tall_cabinets","network_cabinet","ceiling_light","espresso_machine","camera","dog","cat","laptop","guitar","crib","toys","stroller","tripod","bookshelf","drawing_desk","treadmill","medals"]);function nf(n,t,e,i,s,{report:r=!0,roof:a=!1}={}){let o=e.parts.flatMap(A=>(A.items||[]).map(T=>({...T,part:A.key}))),c=new Set(o.map(A=>A.kind)),l=new Set,u=(A,T)=>{let C=o.find(F=>F.kind===A);if(!C)return;l.add(A);let P=A==="curtains"||A==="window_wall";n.feature(C,A,()=>T(C),{inside:e.key,roof:a,angle:P?18:A==="ceiling_light"?-18:-36,elevation:A==="laptop"?48:P?32:A==="ceiling_light"?10:void 0})},{x0:d,x1:f,y0:h,y1:g,zf:x,zc:p}=i;n.object(()=>{n.box(d,h,av,f,g,x,"floor_wood"),n.box(d,g-.12,x,f,g,p,"wall"),n.box(d,h,x,d+.12,g,p,"wall_side"),n.box(f-.12,h+.9,x,f,g,p,"wall_side"),n.box(d+.12,g-.16,x,f,g-.12,x+.1,"white");let A=()=>n.box(d-.05,h-.08,p-.12,f+.05,h+.02,p,"wood_dark");a?n.cover(e,A):A()}),u("window_wall",()=>n.object(()=>{n.box(d+.1,h+1,x+.45,d+.14,g-1,p-.35,"glass_warm");for(let A=0;A<=4;A++){let T=h+1+A*(g-h-2)/4;n.box(d+.1,T-.04,x+.45,d+.18,T+.04,p-.35,"frame_dark")}})),u("curtains",()=>n.object(()=>{let A=(h+g)/2;if(!c.has("window_wall")){n.box(d+.117,A-.97,x+.45,d+.15,A+.97,p-.38,"wood_light");for(let C of[A-.9,A+.023])n.box(d+.15,C,x+.524,d+.164,C+.877,p-.45,"glass")}let T=c.has("window_wall")?(g-h)/2-.78:.91;n.cylY(A-T-.44,A+T+.44,d+.263,p-.34,.027,"wood_dark");for(let C of[-1,1])n.at(d+.263,A+C*T,x,{rot:90},()=>sa(n,.69,p-x-.34))})),u("tall_cabinets",()=>n.object(()=>n.at((d+f)/2-1.2,g-.12,x,{rot:-90},()=>ia(n,3.6,p-x-.1,s)))),u("network_cabinet",()=>n.object(()=>n.at(f-.6,g-.6,x,{rot:-90},()=>na(n)))),u("ceiling_light",()=>{n.object(()=>{let A=(d+f)/2+.26,T=g-1.23;n.box(A-.064,T+.26,p-.084,A+.064,g-.043,p-.018,"wood_light"),n.cyl(A,T,p-.092,.348,.084,"ceramic",{r2:.283,sides:18}),n.cyl(A,T,p-.119,.355,.035,"gold",{sides:18}),n.cyl(A,T,p-.22,.299,.103,"lamp",{r2:.339,sides:18}),n.cyl(A,T,p-.256,.23,.038,"lamp",{r2:.298,sides:18})}),n.light((d+f)/2,(h+g)/2,p-.4,"#FFC890",1.6,6)});let m=f-2.8,v=f-1;n.object(()=>{n.box(m,g-.85,x,v,g-.12,x+.9,"cabinet"),n.box(m-.03,g-.88,x+.9,v+.03,g-.12,x+.96,"counter_top"),n.box(m,g-.14,x+.96,v,g-.12,x+1.6,"backsplash")}),u("espresso_machine",()=>n.object(()=>n.at(m+.6,g-.5,x+.96,{scale:1.5},()=>to(n))));let w=d+2.6,y=h+2.6;n.object(()=>n.at(w,y+.9,x,{rot:0},()=>Qo(n,2.8))),n.object(()=>n.at(w+.5,y-.6,x,()=>Qr(n,4.2,2.6))),n.object(()=>n.at(w+.3,y-.5,x+.04,()=>ta(n))),u("camera",()=>n.object(()=>n.at(w+.15,y-.55,x+.51,{rot:-30,scale:1.8},()=>vc(n)))),u("dog",A=>n.object(()=>n.at(w+1.5,y-1.5,x+.04,{rot:-53,scale:1.32},()=>qs(n,A.coat)))),n.object(()=>n.at(w-1.9,y+.6,x,{rot:-20},()=>ea(n))),n.object(()=>n.at(f-.6,h+.5,x,()=>Ye(n,"monstera",1.5,s))),n.object(()=>n.at(d+.5,g-.5,x,()=>Ye(n,"snake",1.4,s,"pot_white")));let M=[{x:d+4.3,y:h+1.1,size:"big",taken:c.has("dog")},{x:d+2.2,y:h+1.15,size:"big"},{x:d+.96,y:h+.86,size:"small"},{x:f-2.5,y:h+.7,size:"small"},{x:d+3.3,y:h+.6,size:"small"}],b=A=>{let T=M.find(C=>!C.taken&&C.size===A)||M.find(C=>!C.taken);return T&&(T.taken=!0),T};for(let A of o.filter(T=>T.kind==="cat")){let T=M[4].taken?b("small"):M[4];T&&(T.taken=!0,l.add("cat"),n.feature(A,"cat",()=>n.object(()=>n.at(T.x,T.y,x+.033,{rot:-49,scale:1.46},()=>ra(n,A.coat))),{inside:e.key,roof:a,angle:-30,elevation:27}))}let _=[["crib","big",A=>A.at(0,0,0,{scale:1.2},()=>jh(A))],["stroller","small",A=>A.at(0,0,0,{rot:-30,scale:1.25},()=>io(A))],["toys","small",A=>A.at(0,0,.04,{scale:1.5},()=>Cr(A))],["guitar","small",A=>A.at(0,0,0,{rot:-20,scale:1.3},()=>{A.box(-.2,-.2,0,.2,.2,.06,"wood_dark"),oa(A)})],["tripod","small",A=>A.at(0,0,0,{rot:-40,scale:1.2},()=>Tr(A))],["drawing_desk","big",A=>A.at(0,0,0,{rot:0,scale:1.25},()=>Zh(A))],["treadmill","big",A=>A.at(0,0,0,{rot:0,scale:1.2},()=>Yh(A))],["bookshelf","small",A=>A.at(0,.2,0,{scale:1.15},()=>eo(A,.9,t.rand("shelf")))],["medals","small",A=>A.at(0,0,0,{scale:1.1},()=>Rr(A))]];for(let[A,T,C]of _)u(A,()=>{let P=b(T);if(!P){l.delete(A);return}n.object(()=>n.at(P.x,P.y,x,()=>C(n)))});u("laptop",()=>n.object(()=>n.at(w+.7,y-.56,x+.51,{rot:15,scale:1.4},()=>so(n))));let S=o.filter(A=>wn.has(A.kind)&&!l.has(A.kind));return r&&t.report(`\u5BB6\uFF1A\u5256\u9762\u623F\u95F4\u5D4C\u5728\u9AD8\u53F0\u91CC\uFF0C\u6446\u4E86 ${[...l].join("\u3001")||"\uFF08\u5927\u4E8B\u91CC\u6CA1\u6709\u5C4B\u91CC\u7684\u7269\u4EF6\uFF09"}`),{placed:l,left:S}}var Ge={rose_arch:{size:"big",build:n=>Kh(n)},tent:{size:"big",build:n=>Xp(n)},picnic:{size:"big",build:(n,t)=>qp(n,t)},windmill:{size:"tall",build:n=>$p(n)},surfboard:{size:"small",build:n=>n.at(0,0,-.1,{rot:25},()=>Wp(n))},palm:{size:"tall",build:(n,t)=>Ar(n,3.4,t)},mushrooms:{size:"small",build:(n,t)=>no(n,t)},bike:{size:"small",build:n=>Ms(n)},camera:{size:"small",build:n=>Tr(n)},tripod:{size:"small",build:n=>Tr(n)},dog:{size:"small",build:(n,t,e)=>n.at(0,0,.02,{scale:1.3},()=>qs(n,e?.coat))},cat:{size:"small",build:(n,t,e)=>n.at(0,0,.02,{scale:1.2},()=>ra(n,e?.coat))},toys:{size:"small",build:n=>n.at(0,0,0,{scale:1.3},()=>Cr(n))},stroller:{size:"small",build:n=>n.at(0,0,0,{scale:1.2},()=>io(n))},guitar:{size:"small",build:n=>oa(n)},laptop:{size:"small",build:n=>n.at(0,0,0,()=>{n.box(-.35,-.3,0,.35,.3,.5,"wood"),n.at(0,0,.5,{scale:1.3},()=>so(n))})},umbrella:{size:"big",build:(n,t)=>Er(n,t)},lounger:{size:"big",build:n=>Mc(n)},dive_gear:{size:"small",build:n=>n.at(0,0,0,{rot:-20},()=>wc(n))},greenhouse:{size:"big",build:(n,t)=>Jh(n,3,2.2,t)},vegetable_bed:{size:"big",build:(n,t)=>{n.at(0,-.55,0,()=>bc(n,2.2,.9,t)),n.at(0,.6,0,()=>bc(n,2.2,.9,t))}},medals:{size:"small",build:n=>Rr(n)},boat:{size:"water",build:n=>Jp(n,{big:!0})}},i0=new Set(["logo_sign","mini_pc","tiny_cube","espresso_machine"]),Sn={small:["small","big","tall"],big:["big","tall"],tall:["tall"],water:["water"]};function cv(n,t,e,i,s,r,a=[0,-1]){let o=Math.max(2,Math.round(s/.16));for(let c=0;c<o;c++){let l=c/o,u=Math.sin(l*3+t*2)*.05,d=t+a[0]*(.05+l*.06)+u,f=e+a[1]*(.05+l*.06);n.sphere(d,f,i-l*s,.08+r()*.05-l*.03,c%3===0?"leaf_dark":r()<.5?"leaf":"moss",{segs:6,rings:4}),r()<.06&&n.sphere(d+a[0]*.08,f+a[1]*.08,i-l*s,.05,r()<.5?"flower_pink":"flower_white",{segs:5,rings:3})}}function fi(n,t,e,i,s,r,a,{every:o=.45,min:c=.4,max:l=1.8,out:u=[0,-1],skip:d=()=>!1}={}){let f=Math.hypot(i-t,s-e),h=Math.max(1,Math.floor(f/o));for(let g=0;g<=h;g++){let x=(g+a()*.6)/(h+.6),p=t+(i-t)*x,m=e+(s-e)*x;d(p,m)||a()<.3||cv(n,p,m,r,c+a()*(l-c),a,u)}}function Pn(n,t,e,i,s,r,{h:a=.85,every:o=.9,mat:c="wood_dark"}={}){let l=Math.hypot(i-t,s-e),u=Math.max(1,Math.round(l/o));for(let f=0;f<=u;f++){let h=t+(i-t)*f/u,g=e+(s-e)*f/u;n.box(h-.04,g-.04,r,h+.04,g+.04,r+a,c)}Math.abs(i-t)>Math.abs(s-e)?n.box(Math.min(t,i)-.05,e-.05,r+a-.05,Math.max(t,i)+.05,e+.05,r+a+.02,c):n.box(t-.05,Math.min(e,s)-.05,r+a-.05,t+.05,Math.max(e,s)+.05,r+a+.02,c)}function _i(n,t,e,i,s,r,a,o="stp_steps"){let c=Math.max(2,Math.round((r-s)/.18)),l=(i-e)/c;for(let u=0;u<c;u++)n.box(t-a/2,e+u*l,s-.1,t+a/2,i,s+(u+1)*(r-s)/c,o)}function Un(n,t=!0){n.box(-.18,-.18,0,.18,.18,.12,"stp_col"),n.cyl(0,0,.12,.07,.42,"stp_col",{sides:6}),n.box(-.2,-.2,.54,.2,.2,.6,"stp_col"),n.box(-.15,-.15,.6,.15,.15,.86,t?"paper_lamp":"stp_col"),n.pyramid(-.3,-.3,.3,.3,.86,.22,"stp_col"),t&&n.light(0,0,.75,"#FFC07A",.9,2.2)}function ca(n,t){Pe(n,.3,4,t);for(let e=0;e<6;e++){let i=e/6*Math.PI*2+t();n.sphere(Math.cos(i)*.2,Math.sin(i)*.2,.42+t()*.15,.1,e%2?"hydrangea":"hydrangea_pink",{segs:6,rings:4})}}function sf(n,t,{h:e=6.5,spread:i=3.2}={}){n.cyl(0,0,0,.42,e*.45,"trunk",{r2:.3,sides:10});for(let[r,a,o]of[[1,.2,1.8],[-.8,.5,1.6],[.2,-1,1.4],[-.3,.9,1.5]]){let c=e*.42,l=r*o;n.extrude([[0,c],[l*.5,c+.9],[l,c+1.5],[l+.12,c+1.4],[l*.5+.18,c+.7],[.25,c-.1]].map(([u,d])=>[u,d]),"y",-.12,.12,"trunk")}let s=11;for(let r=0;r<s;r++){let a=r/s*Math.PI*2+t()*.4,o=i*(.35+t()*.55);n.sphere(Math.cos(a)*o,Math.sin(a)*o*.9,e*(.72+t()*.22),i*(.32+t()*.14),r%3===0?"leaf_dark":r%3===1?"leaf":"leaf_light",{segs:10,rings:7,sz:.75})}n.sphere(0,0,e*.95,i*.5,"leaf_light",{segs:10,rings:7,sz:.7})}function Ir(n,t,e,i,s,r,a,o="bridge_stone"){let c=[],u=e-t;for(let d=0;d<=10;d++){let f=d/10;c.push([t+f*u,s+a*Math.sin(Math.PI*f)+.16])}for(let d=10;d>=0;d--){let f=d/10;c.push([t+f*u,s+Math.max(0,a*Math.sin(Math.PI*f)-.06)-(d===0||d===10?.08:0)])}n.extrude(c,"y",i-r/2,i+r/2,o);for(let d of[-1,1])for(let f=1;f<10;f+=2){let h=f/10;n.box(t+h*u-.04,i+d*(r/2-.05)-.04,s+a*Math.sin(Math.PI*h)+.16,t+h*u+.04,i+d*(r/2-.05)+.04,s+a*Math.sin(Math.PI*h)+.42,o)}}function gn(n,t,{n:e=5,r:i=.2,palette:s=["flower_pink","flower_yellow","flower_white","hydrangea"]}={}){for(let r=0;r<e;r++){let a=(t()-.5)*i*2,o=(t()-.5)*i*2;wr(n,a,o,.069+r%3*.016,r%2?.072:.09,s[r%s.length])}}function rf(n){for(let t=0;t<7;t++){let e=t/7*Math.PI*2;n.sphere(Math.cos(e)*.32,Math.sin(e)*.32,.06,.09,"rock_garden",{sz:.7,segs:6,rings:4})}for(let t of[0,60,120])n.at(0,0,.06,{rot:t},()=>n.box(-.26,-.04,0,.26,.04,.08,"wood_dark"));n.cyl(0,0,.1,.14,.26,"fire",{r2:0,sides:6}),n.light(0,0,.45,"#FF9A4A",1.2,3.2)}function s0(n,t,e,i,s,r,a,o=()=>!1){let c=Math.hypot(i-t,s-e),l=Math.max(2,Math.round(c/.42));for(let u=0;u<=l;u++){let d=u/l,f=t+(i-t)*d+(a()-.5)*.12,h=e+(s-e)*d+(a()-.5)*.12;if(o(f,h))continue;let g=typeof r=="function"?r(f,h):r,x=.3+a()*.1;n.at(f,h,g,()=>Pe(n,x,4,a))}}function lm(n,t,e,i,s,r,a){let o=[];for(let l=0;l<14;l++){let u=l/14*Math.PI*2,d=s*(.7+a()*.45);o.push([t+Math.cos(u)*d,e+Math.sin(u)*d*.85])}n.extrude(o,"z",i,i+.015,r)}function r0(n,t=0){n.at(0,0,0,{rot:t},()=>{n.cylX(-.42,.42,0,.36,.36,"hay",{sides:14});for(let e of[-1,1])n.cylX(e*.42-.01,e*.42+.01,0,.36,.3,"wood_light",{sides:14})})}var le=.18,Me=24/2,dm=2.6,fe=le+dm,of=1.7,af=1.25,Pr={x0:-6.6,x1:1.6,y0:-.2,y1:4.8},lv={x0:-5.8,x1:1,y0:-4.9,y1:-.2},hv={x:1.6,y:-6.7,rx:3.6,ry:2.2,level:-.12},co=-.1,kr=-7.2,fv=[[10.2,10.4],[9.9,8.6],[9.6,7.4],[9.4,5.6],[9.3,4.4],[8.6,2.4],[8,.6],[7.2,-1.6],[6,-3.6],[4.6,-5],[3,-6.2],[1.6,-6.7],[1.4,-9],[1.35,-11.95]],o0=[{x:7.4,y:7.3,w:3.8,d:2.4,h8:2.4,sy:.05,slot:{w:3.6,d:2.2}},{x:5,y:3.6,w:3.4,d:2.8,h8:1,sy:.1,slot:{w:3.2,d:2.6}}],hm={hill:2,water:1,back:1,garden:1,home:0},uv=["water","garden","back","hill"],dv={snow_mountain:1,forest:1.18,meadow:1.42},pv=new Set(["tent","picnic"]),a0={small:.9,big:2.4,tall:2},mv={snow_mountain:"\u96EA\u5C71",forest:"\u68EE\u6797",meadow:"\u8349\u5730",beach:"\u6D77\u8FB9",street:"\u8857\u89D2",room:"\u5BA4\u5185\u623F\u95F4"};function cf(n,{logo:t=null,items:e=new Map}={}){let i=xs(n),s=new _s({seed:i}),r=[],a=yr(s,i,{logo:t,items:e},r),o=rm(n),c=o.at,l=o.wild,u=o.ambient,d=c.back?.tone==="street"?c.back:null,f=c.home||null,h=c.hill||null,g=h?.tone||u||"none",x=g==="snow_mountain",p=d?"street":c.back?.tone||u||"none",m=c.garden?.tone||u||"none",v=c.water?.tone==="beach"?c.water:null,w=D=>ve(D?.parts||[])[0]||{key:D?.key||"",count:D?.count||0,items:[]},y=D=>D?_e(w(D).count):0,M=v?ef(i,y(v)):null,b=(D,B,nt=0)=>!!M&&M.signed(D,B)<nt;vr(s,a,M?{skipTop:!0,skipPebble:(D,B,nt)=>nt>-en-.1&&(D==="front"?B>M.frontX-.6:B<M.rightY+.6)}:{}),r.push(...o.lines);let _=a.rand("place"),S=f?{...Pr,zf:le+.1,zc:fe-.32}:null,A=S?{...lv,z:le+.16}:null,T=h?ve(h.parts||[]).find(D=>Xe(D,"ski_mountain"))||w(h):null,C=T?_e(T.count):0,P=x?6+C:g==="forest"?3.4+.6*C:g==="meadow"?2.6+.45*C:4.4,F=y(c.back),R=M?null:hv,z=R?R.level:co,H=M?{x:6.6,y:-8.3,r:1.9,h:.75}:null,X=D=>D?ve(D.parts).flatMap(B=>(B.items||[]).filter(nt=>nt.kind==="landmark").map(nt=>({name:nt.name,part:B.key,item:nt}))):[],ht={hill:[],water:[],back:[],garden:[],home:[]},q=[];for(let D of["hill","water","back","garden","home"])for(let B of X(c[D]))(ht[D].length<hm[D]?ht[D]:q).push(B);for(let D of q){let B=uv.find(nt=>ht[nt].length<hm[nt]);B?ht[B].push(D):r.push(`\u5730\u6807 ${D.name}\uFF08${D.part}\uFF09\uFF1A\u653E\u4E0D\u4E0B\u4E86\uFF0C\u5148\u4E0D\u653E`)}let at=[];for(let D of Qu)for(let B of ve(c[D]?.parts||[]))for(let nt of B.items||[]){let K={...nt,part:B.key,station:D};if(K.kind!=="landmark"){if(K.kind==="ski_mountain"){D!=="hill"&&r.push(`${K.part}\uFF1Aski_mountain \u53EA\u5728\u96EA\u5C71\u4E0A\u4E0B\u96EA\uFF0C\u8FD9\u91CC\u6CA1\u6709\u5C71\uFF0C\u5148\u4E0D\u6446`);continue}if(!(D==="back"&&d&&i0.has(K.kind))&&!(D==="home"&&wn.has(K.kind))){if(!Ge[K.kind]){let Nt=wn.has(K.kind)?"\u5C4B\u91CC":i0.has(K.kind)?"\u697C\u91CC":null;r.push(`${K.part}\uFF1A${Nt?`${K.kind} \u53EA\u80FD\u653E\u5728${Nt}\uFF0C\u8FD9\u4EF6\u5927\u4E8B\u6CA1\u6709${Nt==="\u5C4B\u91CC"?"\u623F\u95F4":"\u697C"}`:`\u4E0D\u8BA4\u8BC6 ${K.kind}\uFF08\u7269\u4EF6\u5E93\u91CC\u6CA1\u6709\uFF0C\u4E5F\u4E0D\u662F\u5730\u6807\uFF09`}\uFF0C\u5148\u4E0D\u6446`);continue}at.push(K)}}}let J=ht.hill.map(D=>({mark:D}));for(let D of at)D.station==="hill"&&pv.has(D.kind)&&J.length<o0.length&&(J.push({item:D}),D.onLedge=!0);let ot=J.map((D,B)=>({...o0[B],h:o0[B].h8*(P/8),use:D,stone:x||!!D.mark})),pt={hill:ot.filter(D=>D.use.mark).map(D=>({x:D.x,y:D.y+D.sy,z:le+D.h+.04,...D.slot})),water:[M?{x:H.x,y:H.y+.1,z:le+H.h-.02,w:2.6,d:2.4}:{x:7.4,y:-6.6,w:3,d:3}],back:[d?{x:-1,y:2.3,z:fe+.05,w:2.6,d:2.2}:{x:-5,y:8.4,z:fe+.05,w:4,d:3.6}],garden:[{x:-9,y:-8.4,w:3,d:2.6}]},ct={back:d?[{x:-9.9,y:2.6,z:fe+.05,size:"small"}]:[{x:-9,y:8.8,z:fe+.05,size:"tall"},{x:-3.4,y:8.8,z:fe+.05,size:"big"},{x:-9.8,y:2.6,z:fe+.05,size:"small"},{x:-.4,y:9.6,z:fe+.05,size:"big"}],home:A?[{x:-.3,y:-4,z:A.z,size:"small",rot:-30},{x:-4.6,y:-3.4,z:A.z,size:"small",rot:20},{x:-3,y:-4.2,z:A.z,size:"small"}]:[],hill:[{x:8,y:9.2,size:"tall"},{x:6.2,y:5.8,size:"small"},{x:9.4,y:1.6,size:"small"}],water:R?[{x:5.6,y:-9.6,size:"small"},{x:-.6,y:-10.4,size:"big"}]:xv(M,A),garden:[{x:-8.6,y:-7.4,size:"big"},{x:-4.6,y:-10,size:"big"},{x:-10.6,y:-2.8,size:"tall"},{x:-2.2,y:-6.8,size:"small"}]},Et=[],ut=(D,B,nt,K,Nt)=>Et.push({x0:D-nt/2,y0:B-K/2,x1:D+nt/2,y1:B+K/2,why:Nt}),xt=(D,B,nt=0)=>!Et.some(K=>D>K.x0-nt&&D<K.x1+nt&&B>K.y0-nt&&B<K.y1+nt);for(let D of["water","back","garden"])ht[D].forEach((B,nt)=>{let K=pt[D][nt];ut(K.x,K.y,K.w+.6,K.d+.6,`\u5730\u6807 ${B.name}`)});let W=gv(d),$=new Set(W.map(([,D])=>D));$.has(0)&&ut(-8.3,8.1,6.2,6.2,"\u5199\u5B57\u697C"),$.has(1)&&ut(-3.1,9.15,4.4,4.9,"\u7816\u697C"),$.has(2)&&ut(-9.8,-2,4.2,4,"\u5C0F\u94FA\u5B50");let Q=[],lt=D=>[D,...["garden","back","water","hill"].filter(B=>B!==D&&!c[B]),...["garden","back","water","hill"].filter(B=>B!==D&&c[B])];for(let D of at){if(D.onLedge)continue;let B=Ge[D.kind],nt=null,K=null;for(let Ot of lt(D.station)){for(let Ft of Sn[B.size])if(nt=ct[Ot].find(Jt=>!Jt.used&&Jt.size===Ft&&!b(Jt.x,Jt.y,.8)&&xt(Jt.x,Jt.y,.2)),nt)break;if(nt){K=Ot;break}}if(!nt){r.push(`${D.part}\uFF1A${D.kind} \u6CA1\u6709\u7A7A\u4F4D\u4E86\uFF0C\u5148\u4E0D\u6446`);continue}nt.used=D.kind;let Nt=a0[nt.size];ut(nt.x,nt.y,Nt,Nt,D.kind),Q.push({it:D,spot:nt,where:K})}let dt=[];for(let{spot:D}of Q)D.z===void 0&&dt.push({x:D.x,y:D.y,w:a0[D.size],d:a0[D.size]});ht.garden.length&&dt.push({...pt.garden[0]});let Pt=dv[g]??1.15,Gt=(D,B)=>{let nt=(Nt,Ot,Ft,Jt)=>Ft*Math.exp(-(((D-Nt)**2+(B-Ot)**2)/(Jt*Jt*Pt*Pt))*1.6),K=Math.max(nt(9.4,9.8,P,3),nt(6.6,10.8,P*.62,2.6),nt(10.8,6,P*.32,2.2),nt(4.4,11,P*.42,2.4));return K+=(Bt(D*.7,B*.7,i+3)-.5)*.5*ae(.5,2,K),K*=ae(2.6,5,D)*ae(0,3.6,B),Math.min(K,.9+(Me-D)*2.2)};for(let D of dt)D.h=Gt(D.x,D.y);let Dt=Ke(fv.map(([D,B])=>[D,B,0]),.3);if(M){let D=Dt.findIndex(([B,nt])=>M.signed(B,nt)<0);D>0&&(Dt=Dt.slice(0,D+1))}let Vt=Ke([[9.3,4.4,0],[10.6,3.9,0],[12,3.6,0]],.3);{let D=R?(Ot,Ft)=>Math.hypot((Ot-R.x)/R.rx,(Ft-R.y)/R.ry)<1:(Ot,Ft)=>M.signed(Ot,Ft)<0,B=1/0,nt=0,K=!1;for(let Ot of Dt){K=K||D(Ot[0],Ot[1]);let Ft=K?z:Math.max(z,Gt(Ot[0],Ot[1])-.15);B===1/0||Ft<B-.38?(B=Ft,nt=0):Ft<B&&(nt+=B-Ft,nt>.3&&(B=Ft,nt=0)),Ot[2]=B}let Nt=Dt.reduce((Ot,Ft)=>Math.hypot(Ft[0]-9.3,Ft[1]-4.4)<Math.hypot(Ot[0]-9.3,Ot[1]-4.4)?Ft:Ot,Dt[0]);for(let Ot of Vt)Ot[2]=Nt[2]}let Z=(D,B,nt,K)=>{let Nt=Math.max(Math.abs(B-K.x)-K.w/2,0),Ot=Math.max(Math.abs(nt-K.y)-K.d/2,0),Ft=1-ae(.05,.7,Math.hypot(Nt,Ot));return D*(1-Ft)+K.h*Ft},yt=(D,B)=>{let nt=Gt(D,B);for(let Jt of ot)nt=Z(nt,D,B,Jt);for(let Jt of dt)nt=Z(nt,D,B,Jt);nt+=(Bt(D*.4,B*.4,i+5)-.5)*.25;let[K,Nt]=Ti(D,B,Dt);nt=Math.min(nt,Nt-.1+ae(.22,.7,K)*4);let[Ot,Ft]=Ti(D,B,Vt);if(nt=Math.min(nt,Ft-.1+ae(.18,.6,Ot)*4),R){let Jt=Math.hypot((D-R.x)/R.rx,(B-R.y)/R.ry);Jt<1.3&&(nt=Math.min(nt,R.level-.45*(1-Math.min(1,Jt*Jt))+ae(.88,1.3,Jt)*4-.02))}if(M){let Jt=M.signed(D,B);Jt<0?nt=Math.min(nt,co-.22-.95*ae(0,3.4,-Jt)+(Bt(D*.7,B*.7,i+43)-.5)*.25):nt=Math.min(nt,co+.05+.4*ae(0,2.6,Jt)+ae(2.2,4.8,Jt)*4);let Se=Math.hypot(D-H.x,(B-H.y)*1.15)/H.r;Se<1.25&&(nt=Math.max(nt,co-.6+(H.h-co+.6)*(1-ae(.55,1.15,Se))+(Bt(D*1.3,B*1.3,i+45)-.5)*.3*ae(.5,.9,Se)))}return Math.max(M?-1.2:-.6,nt)},kt=(D,B)=>{let nt=(Bt(D*.3,B*.3,i+31)-.5)*3,K=D+nt,Nt=B-nt;return K>3.4&&Nt>1?g:Nt>-.9&&K<3.4?"none":K<.3?m:"none"},Qt=(D,B)=>H?Math.hypot(D-H.x,(B-H.y)*1.15)/H.r:9,rt=g==="meadow"?Ke([[7.6,-1.6,0],[6.4,.8,0],[6.9,3,0],[8.6,4.6,0],[7.4,6.4,0],[8,8.6,0]],.3):null,I=(D,B,nt,K,Nt,Ot)=>{let Ft=nt-le,[Jt]=Ti(D,B,Dt);if(M){let Ci=M.signed(D,B),as=Qt(D,B);if(as<1.3)return Ft<co+.02?"sea_floor":as<.62&&Ot>.7?"grass":as<.8&&Ot>.6?"sand":"mrock";if(Ci<.05)return Ci>-.9?"sea_floor":Ci>-2.4+(Bt(D*.6,B*.6,i+46)-.5)*.8?"sea_floor_mid":"sea_floor_deep";if(Ci<2.3+(Bt(D*.7,B*.7,i+44)-.5)*.9)return"sand"}let Se=R?Math.hypot((D-R.x)/R.rx,(B-R.y)/R.ry):9;if(Se<1||Jt<.28)return"mrock";if(Se<1.12||Jt<.42)return"sand";if(rt&&Ti(D,B,rt)[0]<.32+(Bt(D*2,B*2,i+15)-.5)*.12)return"path";if(x&&Ft>P*.42+(Bt(D*.8,B*.8,i)-.5)*.9)return"mountain_scene";let cn=kt(D,B);return Ot<(cn==="forest"||cn==="meadow"?.6:.75)?"mrock":cn==="forest"?Bt(D*.55,B*.55,i+12)>.64?"leaf_litter":"forest_floor":cn==="meadow"?Bt(D*.3,B*.3,i+13)>.63?["carpet_yellow","carpet_pink","carpet_blue"][Math.min(2,Math.floor(Bt(D*.12,B*.12,i+14)*3))]:Bt(D*.6,B*.6,i+11)>.62?"leaf_light_ground":"meadow":Bt(D*.6,B*.6,i+11)>.7?"leaf_light_ground":"grass"};x&&(s.custom.mountain_scene={...Be.mountain,id:"mountain_scene",pat:{...Be.mountain.pat,z0:le,peak:P}}),s.custom.leaf_light_ground={...Be.grass,id:"leaf_light_ground",c:"#9CCB72"};let E=D=>s.custom[D]||Be[D];s.custom.terrain={id:"terrain",c:"#8CC26A",pat:{t:"terrain",fn:I,lookup:E},ground:!0};let k=M?(D,B,nt)=>nt>1.2?"mrock_cut":M.signed(D,B)<.3?"sea_floor_mid":nt>-.35?"soil_top":"soil_b":(D,B,nt)=>nt>1.2?"mrock_cut":"soil_top";s.custom.terrain_cut={id:"terrain_cut",c:"#9A6440",pat:{t:"terrain",fn:Oh(k,le),lookup:E}},s.mat("rock"),s.mat("mrock_cut");for(let D of["grass","sand","mrock","mrock_cut","soil_top","leaf_light_ground",...x?["mountain_scene"]:[],"forest_floor","leaf_litter","meadow","carpet_yellow","carpet_pink","carpet_blue","path",...M?["sea_floor","sea_floor_mid","sea_floor_deep","soil_b"]:[]])s.mat(D);s.object(()=>s.heightfield(-Me,-Me,Me,Me,96,96,(D,B)=>le+yt(D,B),"terrain",{base:M?-en:0,skirt:"terrain_cut"}));let V=(D,B)=>le+yt(D,B);for(let D of["water","garden"])for(let B of pt[D])B.z===void 0&&(B.z=V(B.x,B.y));let It=[0,0,0],U=[!1,!1,!1],st=l?"cliff":"stone_wall",mt=S?[[S.x0,-.2],[S.x0,S.y1],[S.x1,S.y1],[S.x1,1.4]]:[[Pr.x1,-.2],[Pr.x1,1.4]],_t=[[-11.9,-.2],...mt,[2.9,1.4],[2.9,3.8],[3.4,6.2],[3.1,11.9],[-11.9,11.9]],N=p==="forest"?"forest_floor":p==="meadow"?"meadow":"grass",L=l?Ke([[kr,-.1,0],[-7,2.2,0],[-4.6,3.9,0],[-1.6,5,0],[.6,6.6,0],[2,7.45,0],[2.95,7.45,0]],.3):null;if(L)for(let[D,B]of L)ut(D,B,1.1,1.1,"\u571F\u8DEF");s.object(()=>{s.extrude(_t,"z",0,fe,st,{side:st,cap:N}),S&&(s.box(S.x0,S.y0,S.zc,S.x1,S.y1,fe,st),s.box(S.x0,S.y0,fe-.01,S.x1,S.y1,fe+.02,N)),l?mi(s,L,1,"path",()=>fe+.03):(s.box(-11.4,3.9,fe,.4,5.1,fe+.05,"paving_plaza"),s.box(-7.8,-.2,fe,-6.6,3.9,fe+.05,"paving_plaza"),s.box(-.8,5.1,fe,.4,7.9,fe+.05,"paving_plaza"),s.box(.4,7,fe,2.9,7.9,fe+.05,"paving_plaza"))});let it=[D=>ro(s,a,D,-11.2,5.2,5.8,5.8,{gh:of,fh:af}),D=>oo(s,a,D,-5.1,6.9,4,4.5,{gh:of,fh:af}),D=>ao(s,a,D,-11.6,-3.8,3.6,3.55,_e(D.count)>2?{fh:1.45}:{})],Tt=[1,1,1];if(d)for(let[D,B]of W){let nt=s.M.length,K=0;B<2?s.at(0,0,dm,()=>{K=it[B](D)}):K=it[B](D),s.tag(nt,D,["office","studio","shop"][B],{angle:-23}),It[B]=K,U[B]=!0,Tt[B]=_e(D.count),r.push(`\u9AD8\u53F0 \xB7 ${D.key}\uFF1A${D.count} \u4EF6 \u2192 ${_e(D.count)} \u5C42\uFF08${K.toFixed(1)} \u7C73\uFF09${B===2?"\uFF0C\u5728\u9AD8\u53F0\u811A\u4E0B":""}`)}let G=l?{h:.55,every:1.3,mat:"wood"}:{};if(s.object(()=>{Pn(s,-11.8,-.12,kr-.6,-.12,fe,G),Pn(s,kr+.55,-.12,Pr.x1,-.12,fe,G),Pn(s,Pr.x1+.05,1.48,2.85,1.48,fe,G),Pn(s,2.85,1.48,2.85,3.7,fe,G)}),s.object(()=>{fi(s,-11.6,-.25,kr-.7,-.25,fe+.05,_,{max:2.2}),fi(s,kr+.7,-.25,Pr.x1,-.25,fe+.05,_,S?{min:.3,max:.9,every:.35}:{max:2.2}),fi(s,1.7,1.35,2.8,1.35,fe+.05,_,{max:1}),fi(s,3,1.6,3,3.6,fe+.05,_,{out:[1,0],max:1.2,skip:(D,B)=>Math.abs(B-2.6)<.7})}),s.object(()=>_i(s,kr,-4.4,-.2,le,fe,1.1)),s.object(()=>{s.box(Pr.x1+.12,-.1,0,2.85,1.35,le+1.3,st),s.box(Pr.x1+.12,-.1,le+1.3,2.85,1.35,le+1.36,"grass"),s.at(2.3,.6,le+1.36,()=>Ws(s,"blossom",2.2,.85,_)),Pe(s,.3,4,_)}),s.object(()=>{let K=le,Nt=2.9,Ot=[];for(let Jt=0;Jt<=10;Jt++){let Se=Math.PI*(Jt/10);Ot.push([2.6+Math.cos(Se)*(1/2+.16),K+1.75-1/2+Math.sin(Se)*(1/2+.16)])}let Ft=Ot.map(([Jt,Se])=>[2.6+(Jt-2.6)*(1/2)/(1/2+.16),K+1.75-1/2+(Se-(K+1.75-1/2))*(1/2)/(1/2+.16)]);s.extrude([[2.6+1/2+.16,K],...Ot,[2.6-1/2-.16,K],[2.6-1/2,K],...[...Ft].reverse(),[2.6+1/2,K]],"x",Nt,Nt+.12,l?"mrock":"stp_col"),s.box(Nt,2.6-1/2,K,Nt+.04,2.6+1/2,K+1.75-1/2,l?"black":"wood_dark"),s.extrude(Ft.slice(0,11),"x",Nt,Nt+.04,l?"black":"wood_dark"),l||(s.box(Nt,2.6-.12,K+1.75+.15,Nt+.2,2.6+.12,K+1.75+.4,"paper_lamp"),s.light(Nt+.4,2.6,K+1.75+.3,"#FFC07A",.8,2.4))}),!l)for(let[D,B]of[[-9,3.6],[-1.4,3.6]])s.object(()=>s.at(D,B,fe,()=>vs(s,2.4)));for(let[D,B,nt,K]of[[-10.4,1.4,2.3,.95],[-4.6,2,2,.85],[1.9,5.4,2.2,.9],[-2.6,.9,1.8,.75]])xt(D,B,.6)&&s.object(()=>s.at(D,B,fe,()=>Ai(s,nt,K)));l||s.object(()=>{for(let[nt,K]of[[-1.1,-.7],[1.1,-.7],[-1.1,.7],[1.1,.7]])s.box(-4.4+nt-.06,1.6+K-.06,fe,-4.4+nt+.06,1.6+K+.06,fe+2.1,"wood_dark");for(let nt=0;nt<5;nt++)s.box(-4.4-1.3,1.6-.75+nt*.37,fe+2.1,-4.4+1.3,1.6-.69+nt*.37,fe+2.18,"wood");for(let nt=0;nt<14;nt++)s.sphere(-4.4-1.2+_()*2.4,1.6-.7+_()*1.4,fe+2.2,.22+_()*.12,nt%2?"leaf":"moss",{segs:7,rings:5,sz:.6});fi(s,-4.4-1.2,1.6-.8,-4.4+1.2,1.6-.8,fe+2.12,_,{every:.3,min:.3,max:1.2})}),xt(-4.4,1.6,.2)&&s.object(()=>s.at(-4.4,1.6,fe,()=>Xs(s))),d&&xt(.5,1.8,.3)&&s.object(()=>s.at(.5,1.8,fe+.02,()=>Er(s,_)));for(let[D,B,nt]of[[-11.2,.4,"bush"],[-8.4,.4,"flower"],[2.4,.4,"monstera"],[-.6,.4,"snake"],[-6,.4,"flower"],[-3.2,.4,"bush"]])l?s.object(()=>s.at(D,B,fe,()=>Pe(s,.3,4,_))):s.object(()=>s.at(D,B,fe,()=>Ye(s,nt,1.2,_)));if(d&&s.object(()=>{U[0]&&fi(s,-11.2,5.1,-5.4,5.1,fe+of+(Tt[0]-1)*af+.5,_,{every:.8,min:.6,max:2.4}),U[1]&&fi(s,-1.05,6.9,-1.05,11.3,fe+of+(Tt[1]-1)*af+.6,_,{every:.7,min:.5,max:2,out:[1,0]})}),ot[0]&&s.object(()=>{let K=fe,Nt=le+ot[0].h+.04;for(let Ot=0;Ot<9;Ot++){let Ft=Ot/9,Jt=(Ot+1)/9;s.box(2.9+(5.6-2.9)*Ft,7.45-.45,K+(Nt-K)*Ft-.08,2.9+(5.6-2.9)*Jt+.02,7.45+.45,K+(Nt-K)*Ft,"wood")}for(let Ot of[-1,1])for(let Ft=0;Ft<=4;Ft++){let Jt=Ft/4,Se=2.9+(5.6-2.9)*Jt,cn=K+(Nt-K)*Jt;s.box(Se-.04,7.45+Ot*.42-.04,cn,Se+.04,7.45+Ot*.42+.04,cn+.7,"wood_dark")}s.cyl((2.9+5.6)/2,7.45,le,.1,(K+Nt)/2-le-.1,"wood_dark",{sides:8})}),s.object(()=>s.at(2.2,10,fe+.05,()=>sf(s,_,{h:6.4,spread:3}))),f){let{left:D}=s.feature(f,"cottage",()=>nf(s,a,f,S,_),{angle:-36});for(let B of D){let nt=Ge[B.kind]&&ct.home.find(K=>!K.used);if(!nt){r.push(`\u5BB6 \xB7 ${B.part}\uFF1A${B.kind} \u5C4B\u91CC\u548C\u95E8\u53E3\u90FD\u6CA1\u6709\u4F4D\u7F6E\u4E86\uFF0C\u5148\u4E0D\u6446`);continue}nt.used=B.kind,s.feature(B,B.kind,()=>s.object(()=>s.at(nt.x,nt.y,nt.z,{rot:nt.rot||0},()=>Ge[B.kind].build(s,a.rand(`out:${B.kind}:${B.part}`),B)))),r.push(`\u5BB6\u95E8\u53E3 \xB7 ${B.part}\uFF1A${B.kind}\uFF08\u5C4B\u91CC\u770B\u5F97\u89C1\u7684\u4F4D\u7F6E\u7528\u5B8C\u4E86\uFF09`)}}if(A){s.object(()=>{s.box(A.x0,A.y0,A.z-.1,A.x1,A.y1,A.z,"deck");for(let[D,B]of[[A.x0+.2,A.y0+.2],[A.x1-.2,A.y0+.2],[(A.x0+A.x1)/2,A.y0+.2],[A.x1-.2,-3]])s.cyl(D,B,le+z-.5,.09,A.z-(le+z-.5),"wood_dark",{sides:8});Pn(s,A.x0+.1,A.y0+.08,A.x1-.1,A.y0+.08,A.z,{h:.6,every:1})}),s.object(()=>s.at(-2.6,-2.8,A.z,()=>{s.box(-.5,-.35,0,.5,.35,.3,"wood"),s.box(-.55,-.4,.3,.55,.4,.34,"wood_light"),s.cyl(.2,.05,.34,.07,.12,"ceramic",{sides:8})})),s.object(()=>s.at(-4.2,-2,A.z,()=>{s.box(-.45,-.45,0,.45,.45,.22,"cushion2"),s.box(-.35,-.3,.22,.35,.35,.36,"cushion")})),s.object(()=>s.at(-1,-2,A.z,()=>{s.box(-.45,-.45,0,.45,.45,.22,"sofa")}));for(let[D,B,nt]of[[.6,-.8,"flower"],[-5.4,-.7,"monstera"],[.5,-4.4,"bush"]])s.object(()=>s.at(D,B,A.z,()=>Ye(s,nt,1.2,_)));s.object(()=>s.at(-5.4,-4.4,A.z,()=>Un(s))),s.object(()=>{for(let[D,B]of[[S.x0+.12,S.x0+1.3],[S.x1-1.3,S.x1-.12]])s.box(D,S.y0+.02,S.zf,B,S.y0+.1,S.zc-.12,"frame_dark"),s.box(D+.08,S.y0-0,S.zf+.1,B-.08,S.y0+.02,S.zc-.22,"glass_warm")})}mn(s,Dt),mn(s,Vt,.4),s.object(()=>{if(R){let nt=[];for(let Ot=0;Ot<32;Ot++){let Ft=Ot/32*Math.PI*2;nt.push([R.x+Math.cos(Ft)*R.rx*1.04,R.y+Math.sin(Ft)*R.ry*1.04])}s.extrude(nt,"z",le+R.level-.02,le+R.level+.02,"water");let K=1.35,Nt=le+R.level;s.box(K-.5,-Me-.12,-3.6,K+.5,-Me+.05,Nt,"waterfall"),s.box(K-.9,-Me-2,-3.6,K+.8,-Me-.02,-3.58,"water");for(let Ot=0;Ot<7;Ot++)s.sphere(K-.45+Ot%4*.3,-Me-.3-(Ot>3?.3:0),-3.55,.14,"white",{sz:.55,segs:8,rings:4})}let D=3.6,B=le+Vt[0][2];s.box(Me-.05,D-.32,-3.6,Me+.12,D+.32,B,"waterfall");for(let nt=0;nt<5;nt++)s.sphere(Me+.25+nt%3*.25,D-.3+nt*.14,-3.55,.12,"white",{sz:.55,segs:8,rings:4});for(let[nt,K,Nt]of[[10,7.7,.5],[10.9,7.4,.42],[9.9,5.6,.5],[8.8,4.9,.46],[10,4.6,.55],[8.6,2.2,.4],[6.8,-1,.35],[5.2,-4.4,.38]])b(nt,K,.4)||s.sphere(nt,K,V(nt,K)+Nt*.3,Nt,"rock_garden",{sx:1.2,sy:.9,sz:.75,segs:10,rings:6})}),R&&(s.object(()=>{let D=a.rand("pond");for(let B=0;B<8;B++){let nt=D()*Math.PI*2,K=.3+D()*.55,Nt=R.x+Math.cos(nt)*R.rx*K,Ot=R.y+Math.sin(nt)*R.ry*K;A&&Ot>-5&&Nt<1.2||(s.cyl(Nt,Ot,le+R.level+.02,.18+D()*.12,.02,"lotus",{sides:10}),B%3===0&&s.sphere(Nt+.08,Ot,le+R.level+.1,.08,"lotus_pink",{segs:6,rings:4}))}for(let B=0;B<14;B++){let nt=Math.PI*(.55+B*.08)+D()*.05,K=R.x+Math.cos(nt)*R.rx*1.02,Nt=R.y+Math.sin(nt)*R.ry*1.02;s.cyl(K,Nt,le+R.level-.05,.025,.6+D()*.4,"leaf_dark",{r2:.01,sides:4})}for(let B=0;B<18;B++){let nt=B/18*Math.PI*2+D()*.2,K=R.x+Math.cos(nt)*R.rx*1.08,Nt=R.y+Math.sin(nt)*R.ry*1.08;A&&Nt>-5.4&&K<1.3||Math.hypot(K-1.4,Nt+9)<.9||s.sphere(K,Nt,V(K,Nt)+.05,.16+D()*.14,"rock_garden",{sx:1.3,sz:.6,segs:8,rings:5})}}),s.actor("koi",{at:[R.x+.6,R.y-.3,le+R.level-.09],rx:R.rx*.6,ry:R.ry*.5,count:4})),M&&_v(s,a,{coast:M,islet:H,zAt:V,spots:ct.water,seaR:v,p0:w(v),marked:ht.water.length>0,lines:r});for(let D of ot)s.object(()=>{let B=D.x-D.w/2,nt=D.x+D.w/2,K=D.y-D.d/2,Nt=D.y+D.d/2;if(D.stone)s.box(B-.1,K-.14,le+D.h-1.2,nt+.1,K+.05,le+D.h+.06,"stone_wall"),s.box(B,K,le+D.h-.02,nt,Nt,le+D.h+.04,"paving_plaza");else for(let Ot=0;Ot<3;Ot++)s.cylX(B+.3+Ot*(D.w-.6)/3,B+.3+(Ot+1)*(D.w-.6)/3-.1,K-.02,le+D.h+.08,.1,"trunk",{sides:7})});s.object(()=>{let[D,B]=ot;B&&_i(s,5,.6,B.y-B.d/2,le,le+B.h,1),D&&B?_i(s,7.3,B.y+B.d/2-.4,D.y-D.d/2,le+B.h,le+D.h,.9):D&&_i(s,7.3,4.4,D.y-D.d/2,V(7.3,4.4)-.05,le+D.h,.9)});let Y=0;for(let D of ot)D.use.mark&&a.placeLandmark(D.use.mark.name,pt.hill[Y++],D.use.mark.part,D.use.mark.item);for(let D of["water","back","garden"])ht[D].forEach((B,nt)=>a.placeLandmark(B.name,pt[D][nt],B.part,B.item));yv(s,a,{hillTone:g,peakH:P,lv:C,heightFn:yt,ledges:ot,creek:Dt,free:xt,spots:ct.hill,path:rt}),s.object(()=>{for(let[D,B,nt]of[[4.3,9.4,.7],[6,5.6,.6],[11.2,8.6,.8],[8.4,9.6,.9]])xt(D,B,nt)&&s.sphere(D,B,V(D,B)+nt*.2,nt,"rock_garden",{sx:1.1,sy:1,sz:.85,segs:10,rings:7})}),ot[0]?.stone&&s.object(()=>fi(s,ot[0].x-ot[0].w/2,ot[0].y-ot[0].d/2-.16,ot[0].x+ot[0].w/2,ot[0].y-ot[0].d/2-.16,le+ot[0].h+.05,_,{max:1.1})),T&&Xe(T,"ski_mountain")&&s.actor("snow",{box:[6.2,6.6,P*.45,12,12.2,P+4.5],count:280}),T?r.push(`\u5C71\uFF1A${T.key} ${T.count} \u4EF6 \u2192 \u5C71\u9AD8 ${+P.toFixed(2)} \u7C73\uFF08${mv[g]||g}\uFF09${ot.length?`\uFF1B\u5C71\u4E0A ${ot.length} \u5C42\u5E73\u53F0`:""}${Xe(T,"ski_mountain")?"\uFF1B\u5C71\u9876\u4E0B\u7740\u96EA\uFF08\u90A3\u4EF6\u5927\u4E8B\u91CC\u6709\u6ED1\u96EA\uFF09":""}`):r.push(`\u5C71\uFF1A\u6CA1\u6709\u5927\u4E8B\u5728\u8FD9\u91CC\uFF0C\u957F\u6210\u4E00\u5EA7 ${P} \u7C73\u7684\u9752\u5C71\uFF0C\u6C34\u4ECE\u5C71\u9876\u53D1\u6E90`),b(6.3,-2.6,.8)||s.object(()=>Ir(s,5,7.6,-2.6,V(6.3,-2.6)-.05,.95,.45));let Mt=Ke([[1.2,-3,0],[3.4,-2.8,0],[5,-2.6,0]],.55).concat(Ke([[7.6,-2.6,0],[8,-1,0],[6.6,.4,0],[5,.6,0]],.55)).concat(Ke([[kr,-4.4,0],[-6.9,-6.6,0],[-4,-7.6,0]],.6)).filter(([D,B])=>!b(D,B,.3)&&xt(D,B,0));s.object(()=>{for(let[D,B]of Mt)s.cyl(D,B,V(D,B)-.02,.24,.06,"stp_col",{sides:8})});let tt=a.rand("garden"),At=m==="none";for(let[D,B]of[[-3,-9.2],[5.6,-9.6],[-9.4,-9.2],[9.8,-3.6],[-2.4,-5.6]])!b(D,B,.8)&&xt(D,B,.4)&&s.object(()=>s.at(D,B,V(D,B)-.04,()=>ca(s,tt)));for(let[D,B]of[[-1.6,-9.4],[5.4,-4.2],[-8.2,-6.2]])!b(D,B,.8)&&xt(D,B,.4)&&s.object(()=>s.at(D,B,V(D,B),()=>Un(s)));let zt=["round","blossom","cypress","round","birch"];[[-10.2,-7.8,1],[-8.6,-10.2,.9],[10.4,-9.6,1.05],[9.8,-.6,.95],[-5.6,-10.6,.85]].forEach(([D,B,nt],K)=>{!b(D,B,1)&&xt(D,B,.6)&&s.object(()=>s.at(D,B,V(D,B)-.04,()=>Ws(s,zt[K%zt.length],2.2+tt()*.5,nt,tt)))});for(let D=0;D<12;D++){let B=-Me+1+tt()*22,nt=-Me+1+tt()*9.5;R&&Math.hypot((B-R.x)/R.rx,(nt-R.y)/R.ry)<1.25||A&&B>A.x0-.3&&B<A.x1+.3&&nt>A.y0-.3||B<-7.8&&nt>-4.2||b(B,nt,2.4)||!xt(B,nt,.3)||s.object(()=>s.at(B,nt,V(B,nt),()=>{for(let K=0;K<5;K++)s.sphere((tt()-.5)*.4,(tt()-.5)*.4,.08,.06,["flower_pink","flower_yellow","flower_white","hydrangea"][K%4],{segs:5,rings:3});D%3===0&&s.sphere(.4,.2,.05,.18,"rock_garden",{sz:.6,segs:7,rings:4})}))}U[2]&&s.object(()=>s.at(-9,-4.6,le,()=>Ms(s))),xt(-6.4,-8.6,.4)&&!b(-6.4,-8.6,1)&&s.object(()=>s.at(-6.4,-8.6,le,{rot:90},()=>Xs(s))),d||um(s,a,{tone:p,area:"terrace",zAt:V,free:xt,lv:F,wild:l});for(let D of ot)if(D.use.item){let B=D.use.item;s.feature(B,B.kind,()=>s.object(()=>s.at(D.x-.4,D.y+.2,le+D.h+.04,{rot:-15},()=>Ge[B.kind].build(s,a.rand(`out:${B.kind}`),B)))),B.kind==="tent"&&fm(s,D.x+1.25,D.y-.45,le+D.h+.04),r.push(`\u5C71 \xB7 ${B.part}\uFF1A${B.kind} \u5728\u5C71\u4E0A\u7684\u6797\u95F4\u7A7A\u5730\u4E0A${B.kind==="tent"?"\uFF0C\u65C1\u8FB9\u4E00\u5806\u8425\u706B":""}`)}let j={back:"\u540E\u9762\u7684\u9AD8\u5904",home:"\u5BB6\u95E8\u53E3",hill:"\u5C71",water:"\u6C34\u8FB9",garden:"\u56ED\u5B50"};for(let{it:D,spot:B,where:nt}of Q){let K=B.z??V(B.x,B.y)-.03;s.feature(D,D.kind,()=>s.object(()=>s.at(B.x,B.y,K,{rot:B.rot||0},()=>Ge[D.kind].build(s,a.rand(`out:${D.kind}:${D.part}`),D)))),D.kind==="tent"&&fm(s,B.x+1.3,B.y-.5,K),r.push(`${j[nt]} \xB7 ${D.part}\uFF1A${D.kind}${nt!==D.station?`\uFF08${j[D.station]}\u653E\u4E0D\u4E0B\uFF0C\u632A\u5230\u8FD9\u91CC\uFF09`:""}`)}let Lt=(D,B)=>Math.abs(D)>Me-.4||Math.abs(B)>Me-.4||B>-.4&&D<3.2||A&&D>A.x0-.2&&D<A.x1+.2&&B>A.y0-.2&&B<A.y1||U[2]&&D<-7.9&&B>-4.2||Math.abs(D-kr)<.8&&B>-4.6||R&&Math.hypot((D-R.x)/R.rx,(B-R.y)/R.ry)<1.08||b(D,B,.6)||Ti(D,B,Dt)[0]<.5||Mt.some(([nt,K])=>Math.hypot(nt-D,K-B)<.4)||ot.some(nt=>Math.abs(D-nt.x)<nt.w/2+.3&&Math.abs(B-nt.y)<nt.d/2+.3)||R&&Math.abs(D-7.4)<1.7&&Math.abs(B+6.6)<1.7||!xt(D,B,0)?!0:yt(D,B)>2.6;At||um(s,a,{tone:m,area:"garden",zAt:V,free:xt,lv:y(c.garden),blocked:Lt});let Rt=0;for(let D=0;D<5e3&&Rt<46;D++){let B=-Me+tt()*24,nt=-Me+tt()*24;if(Lt(B,nt))continue;let K=Math.max(R?1-ae(1,2.4,Math.hypot((B-R.x)/R.rx,(nt-R.y)/R.ry)*2.5-2.5):0,1-ae(.2,1.4,Math.abs(nt+.4)),1-ae(.4,2,Me-Math.abs(nt)),1-ae(.4,2,Me-Math.abs(B)),.15);tt()>K||(s.object(()=>s.at(B,nt,V(B,nt)-.05,()=>Pe(s,.26+tt()*.14,4,tt))),Rt++)}let Xt=(D,B)=>{let nt=-Me+.3;for(;nt<Me-.3;){let K=.6+tt()*.6,Nt=nt+K/2,Ot=B?Math.abs(Nt-3.6)<.7||Nt>2.8:!!R&&Math.abs(Nt-1.35)<.9,Ft=!!M&&(B?Nt<M.rightY+.9:Nt>M.frontX-.9);if(!Ot&&!Ft){let Jt=B?D:Nt,Se=B?Nt:D,cn=V(Jt,Se);s.object(()=>s.at(Jt,Se,cn-.15,{rot:(tt()-.5)*16},()=>{let Ci=.35+tt()*.3;s.box(-K/2,-.32,0,K/2,.32,Ci,"stone_rim"),tt()<.55&&Pe(s,.2+tt()*.12,3,tt)}))}nt+=K+.04}};Xt(-Me+.32,!1),Xt(Me-.32,!0);{let D=a.rand("rim-back");for(let B of[!1,!0]){let nt=-Me+.3;for(;nt<Me-.3;){let K=.6+D()*.6,Nt=nt+K/2,Ot=B?-Me+.32:Nt,Ft=B?Nt:Me-.32;V(Ot,Ft)-le>-.02&&s.object(()=>s.at(Ot,Ft,V(Ot,Ft)-.15,{rot:(B?90:0)+(D()-.5)*16},()=>{s.box(-K/2,-.32,0,K/2,.32,.35+D()*.3,"stone_rim"),D()<.55&&Pe(s,.2+D()*.12,3,D)})),nt+=K+.04}}}[[11.6,-1.8,1,"round"],[-2.6,-11.7,.9,"blossom"],[4.2,-11.6,1,"round"],[11.55,-6.8,.9,"cypress"]].forEach(([D,B,nt,K])=>{b(D,B,.8)||s.object(()=>s.at(D,B,V(D,B)+.15,()=>Ws(s,K,2+tt()*.4,nt,tt)))}),s.actor("leaves",{box:[-11,-11,.6,11,7,6.5],count:60}),R&&s.actor("spray",{at:[1.35,-Me-.5,-3.5],count:26}),s.actor("spray",{at:[Me+.5,3.6,-3.5],count:20}),s.actor("birds",{at:[2,3,15],r:7.5,count:3}),U[2]&&s.actor("smoke",{at:[-8.9,-1.32,le+It[2]+1.6],count:14}),S&&s.actor("motes",{box:[S.x0+.3,S.y0+.3,S.zf+.3,S.x1-.3,S.y1-.3,S.zc-.2],count:36}),r.push(`\u56ED\u5B50\uFF1A${Rt} \u4E1B\u704C\u6728\uFF1B\u5E95\u5EA7\u524D\u6CBF\u3001\u53F3\u6CBF\u4E00\u5708\u77F3\u5757\uFF1B${R?"\u4E24\u9053\u7011\u5E03\u4ECE\u524D\u6CBF\u548C\u53F3\u4FA7\u6CFB\u4E0B":"\u4E00\u9053\u7011\u5E03\u4ECE\u53F3\u4FA7\u6CFB\u4E0B\uFF0C\u6D77\u4ECE\u53F3\u524D\u89D2\u4E00\u76F4\u5256\u5230\u5E95\u5EA7\u7B2C\u4E09\u5C42"}`);let Wt={min:[...s.min],max:[...s.max]};return Mr(s),{scene:s.finish(),occluders:Wt,lines:r}}function gv(n){if(!n)return[];let t=ve(n.parts).slice(0,3),e=new Map,i=[!1,!1,!1];for(let s of t)Xe(s,"logo_sign")&&!i[0]&&(e.set(s,0),i[0]=!0);for(let s of t)!e.has(s)&&Xe(s,"espresso_machine")&&!i[2]&&(e.set(s,2),i[2]=!0);for(let s of t)if(!e.has(s)){let r=i.indexOf(!1);e.set(s,r),i[r]=!0}return t.map(s=>[s,e.get(s)])}function fm(n,t,e,i){n.object(()=>n.at(t,e,i,()=>rf(n))),n.actor("smoke",{at:[t,e,i+.5],count:12})}function xv(n,t){let e=n.pts,i=[];for(let s of[.3,.78,.14,.46,.62,.92]){let r=Math.min(e.length-2,Math.floor(s*(e.length-1))),[a,o]=e[r],[c,l]=e[r+1],u=c-a,d=l-o,f=Math.hypot(u,d)||1,h=a-d/f*1.4,g=o+u/f*1.4;t&&h>t.x0-.6&&h<t.x1+.6&&g>t.y0-.6||i.push({x:h,y:g,size:s===.3||s===.78?"big":"tall",beach:!0})}return i}function _v(n,t,{coast:e,islet:i,zAt:s,spots:r,seaR:a,p0:o,marked:c,lines:l}){let u=le+co,d=t.rand("sea");n.object(()=>n.extrude(e.poly,"z",-en+.01,u,"sea")),n0(n,[e.pts],u);let f=(b,_)=>Math.hypot(b-i.x,(_-i.y)*1.15)/i.r,h=["coral","coral_yellow","coral_purple"];n.object(()=>{let b=0;for(let _=0;_<1500&&b<44;_++){let S=-Me+.35+d()*(24-.7),A=-Me+.35+d()*(24-.7);if(e.signed(S,A)>-.8||f(S,A)<1.2)continue;let C=Math.min(Me-S,A+Me);if(d()>.25+.75*(1-Math.min(1,C/3)))continue;let P=s(S,A)-.03,F=d(),R=h[Math.floor(d()*3)];n.at(S,A,P,{rot:d()*360},()=>{if(F<.45)for(let z=0;z<6;z++){let H=z/6*Math.PI*2,X=z?.09+d()*.08:0,ht=.22+d()*.3;n.cyl(Math.cos(H)*X,Math.sin(H)*X,0,.035,ht,R,{r2:.025,sides:5}),n.sphere(Math.cos(H)*X,Math.sin(H)*X,ht,.05,R,{segs:5,rings:3})}else if(F<.65)n.sphere(0,0,.08,.2+d()*.12,R,{sz:.65,segs:9,rings:5});else if(F<.8)n.extrude([[-.02,0],[.02,0],[.24,.3],[.1,.46],[-.12,.44],[-.24,.26]],"y",-.015,.015,R);else for(let z=0;z<3;z++){let H=(d()-.5)*.25,X=(d()-.5)*.25,ht=.45+d()*.4;for(let q=0;q<6;q++)n.sphere(H+Math.sin(q*1.3+z)*.03,X,q/6*ht,.045,"seaweed",{sx:.7,sz:1.6,segs:5,rings:3})}}),b++}});let g=[];for(let b=0;b<400&&g.length<8;b++){let _=-Me+1+d()*22,S=-Me+1+d()*22,A=.5+d()*.9;if(e.signed(_,S)>-(A+.6)||f(_,S)<1.3+A/i.r)continue;let T=s(_,S),C=T+.2+d()*Math.max(.05,u-T-.45);g.push([_,S,C,A])}n.actor("fish",{paths:g,count:g.length});let x=_e(o.count),p=r.filter(b=>b.size==="tall"&&!b.used),m=Math.min(p.length,1+x);for(let b=0;b<m;b++){let _=p[b];_.used="palm",n.object(()=>n.at(_.x,_.y,s(_.x,_.y)-.05,{rot:200+d()*120},()=>Ar(n,3+d()*.9,d)))}let v=e.frontX-1.3;n.object(()=>n.at(v,-Me+.7,s(v,-Me+.7)-.05,{rot:-95},()=>Ar(n,3.3,d,{lean:1.5})));let[w,y,M]=c?[i.x-1,i.y+.55,150]:[i.x+.9,i.y-.6,-40];n.object(()=>n.at(w,y,s(w,y)-.05,{rot:M},()=>Ar(n,2.6,d,{lean:1}))),n.object(()=>{for(let[b,_,S]of[[-1.2,.6,.45],[1.3,.7,.35],[-.5,-1.4,.4]])n.sphere(i.x+b,i.y+_,s(i.x+b,i.y+_),S,"rock_garden",{sz:.7,segs:9,rings:6})}),l.push(`\u6D77\uFF1A${a.key} \xB7 ${o.key} ${o.count} \u4EF6 \u2192 \u6D77\u6E7E\u5360\u53F3\u524D\u89D2\uFF0C${m+2} \u68F5\u68D5\u6988\uFF0C\u5256\u9762\u91CC\u6709\u73CA\u745A\u3001\u6D77\u8349\u548C\u9C7C`)}function yv(n,t,{hillTone:e,peakH:i,lv:s,heightFn:r,ledges:a,creek:o,free:c,spots:l,path:u}){let d=t.rand("pines"),f=[],h=(w,y,M)=>f.some(([b,_])=>Math.hypot(w-b,y-_)<M),g=(w,y,M)=>a.some(b=>Math.abs(w-b.x)<b.w/2+M&&Math.abs(y-b.y)<b.d/2+M);if(e==="snow_mountain"){for(let w=0,y=0;y<12&&w<4e3;w++){let M=4+d()*7.6,b=4+d()*7.6,_=r(M,b);if(h(M,b,1.1)||_<1.2||_>i*.6||g(M,b,.8)||Ti(M,b,o)[0]<.7)continue;let S=1.2+d()*.8;n.object(()=>n.at(M,b,le+_-.08,()=>ys(n,S))),f.push([M,b]),y++}return}let x=e==="forest"?30+6*s:e==="meadow"?4:10,p=e==="forest"?.95:1.4,m=(w,y,M)=>l.some(b=>b.used&&Math.hypot(w-b.x,y-b.y)<M)||!!u&&Ti(w,y,u)[0]<M*.5;for(let w=0,y=0;y<x&&w<6e3;w++){let M=3.6+d()*8,b=1.6+d()*10,_=r(M,b);if(h(M,b,p)||_<.3||M>Me-.5||b>Me-.5||g(M,b,.6)||m(M,b,1.4)||!c(M,b,.4)||Ti(M,b,o)[0]<.7)continue;let S=d();if(e==="meadow"){let A=S<.5?"round":"birch",T=2+d()*.6;n.object(()=>n.at(M,b,le+_-.06,()=>Ws(n,A,T,.95,d)))}else if(S<(e==="forest"?.45:.6)){let A=1.4+d()*1.2;n.object(()=>n.at(M,b,le+_-.08,()=>ys(n,A,!1)))}else{let A=S<.78?"round":S<.9?"birch":"cypress",T=2.1+d()*.9,C=.9+d()*.25;n.object(()=>n.at(M,b,le+_-.06,()=>Ws(n,A,T,C,d)))}f.push([M,b]),y++}if(e==="meadow"){let w=t.rand("hay");for(let y=0,M=0;M<3+Math.min(2,s)&&y<800;y++){let b=4.2+w()*7,_=2+w()*9,S=r(b,_);if(S<.4||h(b,_,1.3)||g(b,_,.6)||m(b,_,1.6)||Ti(b,_,o)[0]<.9||!c(b,_,.5))continue;let A=[(r(b+.3,_)-r(b-.3,_))/.6,(r(b,_+.3)-r(b,_-.3))/.6];if(Math.hypot(A[0],A[1])>.45)continue;let T=w()*180;n.object(()=>n.at(b,_,le+S+.3,()=>r0(n,T))),f.push([b,_]),M++}}let v=t.rand("hill-floor");n.object(()=>{for(let w=0,y=0;w<1200&&y<(e==="meadow"?60:30);w++){let M=3.8+v()*7.8,b=1.6+v()*10,_=r(M,b);_<.4||g(M,b,.2)||h(M,b,.5)||m(M,b,1)||Ti(M,b,o)[0]<.5||!c(M,b,.2)||(n.at(M,b,le+_-.02,()=>{e==="meadow"?gn(n,v,{n:6,r:.25,palette:["flower_yellow","flower_white","flower_pink","flower_yellow"]}):e==="forest"&&y%4===0?no(n,v):Pe(n,.18+v()*.1,3,v)}),y++)}})}function um(n,t,{tone:e,area:i,zAt:s,free:r,lv:a=0,wild:o=!1,blocked:c=()=>!1}){let l=t.rand(`zone:${i}`),d=i==="garden"?[-11.4,-11.4,-.8,-1]:o||e==="forest"?[-11.4,.5,2.5,11.4]:[-11.4,5.4,2.5,11.4],f=(m,v)=>i==="terrace"?fe+.02:s(m,v)-.05,h=[],g=(m,v,w)=>r(m,v,.35)&&!c(m,v)&&!h.some(([y,M])=>Math.hypot(m-y,v-M)<w),x=()=>[d[0]+l()*(d[2]-d[0]),d[1]+l()*(d[3]-d[1])],p=(m,v,w,y,M)=>n.object(()=>n.at(m,v,f(m,v),()=>w==="pine"?ys(n,y,!1):Ws(n,w,y,M,l)));if(e==="forest"){let m=(i==="garden"?8:16)+3*a;for(let v=0,w=0;w<m&&v<4e3;v++){let[y,M]=x();if(!g(y,M,1.05))continue;let b=l(),_=b<.4?"pine":b<.75?"round":b<.9?"birch":"cypress";p(y,M,_,_==="pine"?1.6+l()*1.2:2.1+l()*.9,.9+l()*.25),h.push([y,M]),w++}}else if(e==="meadow"){let[m,v]=i==="garden"?[-9.6,-9.4]:[-9.6,9.6];for(let w=0;w<4;w++){let y=m+(l()-.5)*2.6,M=v+(l()-.5)*2;g(y,M,1.2)&&(p(y,M,w%2?"round":"birch",2.2+l()*.7,1),h.push([y,M]))}for(let w=0,y=0;y<2&&w<400;w++){let[M,b]=x();g(M,b,3)&&(p(M,b,"round",2.4+l()*.5,1.05),h.push([M,b]),y++)}if(i==="terrace"){let w=["carpet_yellow","carpet_pink","carpet_blue","carpet_yellow","carpet_pink","carpet_yellow"],y=[];n.object(()=>{for(let b of w)for(let _=0;_<40;_++){let[S,A]=x(),T=1.1+l()*.9;if(!(!r(S,A,T*.6)||y.some(([C,P,F])=>Math.hypot(S-C,A-P)<T+F))){lm(n,S,A,fe+.005,T,b,l),y.push([S,A,T]);break}}});let M=(b,_)=>!r(b,_,.25)||h.some(([S,A])=>Math.hypot(b-S,_-A)<.9);n.object(()=>{s0(n,-11.2,6.2,-4.2,6.2,fe,l,M),s0(n,-3.4,7,-3.4,11.2,fe,l,M)})}for(let w=0,y=0;y<2&&w<300;w++){let[M,b]=x();if(!g(M,b,1.4))continue;let _=l()*180;n.object(()=>n.at(M,b,f(M,b)+.32,()=>r0(n,_))),h.push([M,b]),y++}}else for(let m=0,v=0;v<(i==="garden"?0:6)&&m<2e3;m++){let[w,y]=x();g(w,y,1.8)&&(p(w,y,l()<.3?"blossom":"round",2+l()*.7,.9+l()*.15),h.push([w,y]),v++)}n.object(()=>{if(e==="meadow"){["flower_yellow","flower_white","flower_pink","hydrangea","flower_yellow"].forEach(w=>{let y=null;for(let M=0;M<60&&!y;M++){let[b,_]=x();g(b,_,.8)&&(y=[b,_])}if(y)for(let M=0;M<16;M++){let b=l()*Math.PI*2,_=Math.sqrt(l())*1.7,S=y[0]+Math.cos(b)*_,A=y[1]+Math.sin(b)*_*.8;S<d[0]||S>d[2]||A<d[1]||A>d[3]||!g(S,A,.3)||n.at(S,A,f(S,A)+.02,()=>gn(n,l,{n:5,r:.22,palette:[w,w,w,"flower_white"]}))}});for(let w=0,y=0;w<600&&y<40;w++){let[M,b]=x();g(M,b,.35)&&(n.at(M,b,f(M,b),()=>{for(let _=0;_<3;_++)n.cyl((l()-.5)*.2,(l()-.5)*.2,0,.03,.3+l()*.25,_%2?"leaf_light":"leaf",{r2:0,sides:4})}),y++)}return}let m=e==="forest"?34:22;for(let v=0,w=0;v<1500&&w<m;v++){let[y,M]=x();g(y,M,.45)&&(n.at(y,M,f(y,M)+.03,()=>{e==="forest"&&w%3===0?no(n,l):e==="forest"||w%2?Pe(n,.2+l()*.12,3,l):w%4===0?ca(n,l):gn(n,l,{n:5,r:.2})}),h.push([y,M]),w++)}})}function vv(n){return Xe(n,"logo_sign")?"office":["espresso_machine","bike","surfboard","boat","dive_gear"].some(t=>Xe(n,t))?"shop":["laptop","mini_pc"].some(t=>Xe(n,t))?"office":"studio"}var pm={office:[5.2,5],studio:[4,4.4],shop:[3.6,3.6]},Mv={office:"\u5199\u5B57\u697C",studio:"\u7816\u697C",shop:"\u94FA\u5B50"};function ei(n,t,e,i,{gh:s=1.7,fh:r=1.25,lines:a=[]}={}){let c=ve(e.parts||[]).slice(0,3).map(p=>({p,kind:vv(p)})),l=.3,u=p=>p.reduce((m,v)=>m+pm[v.kind][0],0)+l*Math.max(0,p.length-1),d=i.x1-i.x0,f=c,h=Math.min(1,d/u(f));for(;f.length>1&&h<.7;)f=f.slice(0,-1),h=Math.min(1,d/u(f));for(let p of c.slice(f.length))a.push(`${ce(e)} \xB7 ${ce(p.p)}\uFF1A\u697C\u6392\u4E0D\u4E0B\uFF0C\u5148\u4E0D\u753B`);let g=[],x=i.x0;for(let{p,kind:m}of f){let[v,w]=pm[m],y=n.M.length,M=0;n.at(x,i.y0,i.z-St*h,{scale:h},()=>{M=(m==="office"?ro:m==="shop"?ao:oo)(n,t,p,0,0,v,w,m==="shop"?_e(p.count)>2?{fh:1.45}:{}:{gh:s,fh:r})}),n.tag(y,p,m,{angle:-23}),g.push({part:p,x0:x,y0:i.y0,x1:x+v*h,y1:i.y0+w*h,h:M*h,kind:m}),a.push(`${ce(e)} \xB7 ${ce(p)}\uFF1A${p.count} \u4EF6 \u2192 ${_e(p.count)} \u5C42\u7684${Mv[m]}\uFF08${(M*h).toFixed(1)} \u7C73\uFF09`),x+=(v+l)*h}return g.length&&n.object(()=>{n.box(i.x0-.15,i.y0-1.25,i.z-.48,x-l*h+.15,i.y0,i.z-.02,"stone_wall"),n.box(i.x0-.2,i.y0-1.3,i.z-.02,x-l*h+.2,i.y0,i.z+.04,"paving_plaza")}),g}function Bi(n,t,e,i,{roof:s="roof_red",wall:r="cream",stilts:a=null,porch:o=!0,chimney:c=!0}={}){let l=i.w??7.4,u=i.d??4.8,d=t.rand(`cottage:${e.key}`),f=i.x-l/2,h=i.x+l/2,g=i.y-u/2,x=i.y+u/2,p=St+2.45,m=n.M.length,v={placed:new Set,left:[]};return n.at(0,0,i.z-St,()=>{if(a!==null){let w=a-(i.z-St);for(let[y,M]of[[f+.2,g-1.1],[h-.2,g-1.1],[f+.2,x-.2],[h-.2,x-.2],[(f+h)/2,g-1.1],[h-.2,(g+x)/2]])n.object(()=>n.cyl(y,M,w,.11,St-w,"wood_dark",{sides:8}))}v=nf(n,t,e,{x0:f,x1:h,y0:g,y1:x,zf:St+.12,zc:p},d,{report:!1,roof:!0}),n.object(()=>{n.cover(e,()=>{for(let[w,y]of[[f+.12,f+1.2],[h-1.2,h-.12]])n.at((w+y)/2,g+.05,St+.12,()=>n.facade(y-w,.1,p-St-.24,"frame_dark",{bays:1,back:!1,trim:"wood_dark",glass:"glass_warm"}))});for(let w of[-1,1])n.at(w>0?h:f,g+2.3,St+.9,w*90,()=>Je(n,0,0,1.3,1,w>0,{frame:r}));n.at(i.x,x,St+.84,180,()=>{for(let w of[-1,1])Je(n,w*l*.23,0,1.14,1.02,w<0,{frame:r,sill:"wood_dark"})})}),n.cover(e,()=>n.object(()=>{n.box(f-.06,g-.06,p-.05,h+.06,x+.06,p+.12,r);let w=.6*1.45/(u+.3);n.at(i.x,i.y,p+.12-w,()=>n.gableRoof(l+.9,u+.9,1.45+w,s,{ridge:"x",end:r})),c&&(n.box(f+1.2,x-1.5,p+.6,f+1.75,x-.95,p+2.1,"brick"),n.box(f+1.12,x-1.58,p+2.1,f+1.83,x-.87,p+2.2,"stone_trim"))})),o&&n.object(()=>{n.box(f-.1,g-1.25,St+.02,h+.1,g+.02,St+.12,"deck"),Pn(n,f,g-1.15,f+2.2,g-1.15,St+.12,{h:.55,every:.75}),n.at(f+.54,g-.53,St+.12,()=>Ye(n,"flower",1.1,d))}),n.light(i.x,i.y+.5,St+1.9,"#FFC890",1.4,5.5)}),n.tag(m,e,"cottage",{angle:-24}),c&&n.actor("smoke",{cover:e.key,at:[f+1.47,x-1.22,i.z-St+p+2.4],count:12}),{box:{x0:f,y0:g-(o?1.3:0),x1:h,y1:x},...v}}function On(n,t,e,i,s,r,a,{OUTDOOR:o,FIT:c}){let l=bv(n,e,i,s);l&&r.push(`${a} \xB7 \u51B2\u6D6A\u677F\u653E\u5728\u81EA\u884C\u8F66\u7684\u4FA7\u6302\u67B6\u4E0A`);for(let u of e){if(l?.includes(u))continue;let d=o[u.kind];if(!d){r.push(`${a} \xB7 ${u.partLabel||u.part}\uFF1A\u4E0D\u8BA4\u8BC6 ${u.kind}\uFF0C\u5148\u4E0D\u6446`);continue}if(u.kind==="tripod"&&e.some(x=>x.kind==="camera")){r.push(`${a} \xB7 ${u.partLabel||u.part}\uFF1Atripod \u5C31\u662F camera \u811A\u4E0B\u90A3\u4E2A\u4E09\u811A\u67B6\uFF0C\u4E0D\u53E6\u6446`);continue}let f=null;for(let x of c[d.size])if(f=i.find(p=>!p.used&&p.size===x),f)break;if(!f){r.push(`${a} \xB7 ${u.partLabel||u.part}\uFF1A${u.kind} \u6CA1\u6709\u7A7A\u4F4D\u4E86\uFF0C\u5148\u4E0D\u6446`);continue}f.used=u.kind;let h=f.z??s(f.x,f.y)-.03,g=n.M.length;n.object(()=>n.at(f.x,f.y,h,{rot:f.rot||0},()=>d.build(n,t.rand(`out:${u.kind}:${u.part}`),u))),n.tag(g,u,u.kind,{angle:(u.kind==="cat"||u.kind==="dog"?23:-25)+(f.rot||0)}),r.push(`${a} \xB7 ${u.partLabel||u.part}\uFF1A${u.kind}`)}}function bv(n,t,e,i){let s=t.find(o=>o.kind==="bike"&&o.rack&&o.region);if(!s)return;let r=t.find(o=>o.kind==="surfboard"&&o.rack&&o.region===s.region);if(!r)return;let a=e.filter(o=>!o.used&&o.size==="small"&&o.z==null).sort((o,c)=>o.x-c.x);for(let o=0;o<a.length;o++)for(let c=o+1;c<a.length;c++){let l=a[o],u=a[c],d=u.x-l.x,f=u.y-l.y,h=Math.hypot(d,f);if(h<.85||h>2.7)continue;let g=(l.x+u.x)/2,x=(l.y+u.y)/2,p=Math.atan2(f,d)*180/Math.PI,m=y=>i(g+y*d/h,x+y*f/h),v=m(-.54),w=m(.54);if(!(Math.abs(v-w)>.095))return l.used="bike",u.used="surfboard",l.clearance=u.clearance=3.4,n.object(()=>n.at(g,x,(v+w)/2-.016,{rot:p},()=>{n.feature(s,"bike",()=>Ms(n,!0),{angle:p+149,elevation:41,companion:r.key}),n.feature(r,"surfboard",()=>Lp(n),{angle:p-51,elevation:24,companion:s.key})})),[s,r]}}function xn(n){let t=[];for(let e of n?.parts||[])for(let i of e.items||[])i.kind!=="landmark"&&t.push({...i,region:n.key,part:e.key,partLabel:ce(e)});return t}function nn(n){return ve(n?.parts||[]).flatMap(t=>(t.items||[]).filter(e=>e.kind==="landmark").map(e=>({name:e.name,part:ce(t),item:e})))}function Bn(n,t,e,i){let s=o=>n.itemMeta(o.name)?.height??3,r=[...t].sort((o,c)=>s(c)-s(o)||(o.name<c.name?-1:1)),a=r.slice(0,e.length).map((o,c)=>({m:o,slot:e[c]}));for(let o of r.slice(e.length))i.push(`\u5730\u6807 ${o.name}\uFF08${o.part}\uFF09\uFF1A\u653E\u4E0D\u4E0B\u4E86\uFF0C\u5148\u4E0D\u653E`);return a}var kn=-2,wv=.42;function mm(n,t,e){let{main:i,extras:s}=t,{seed:r,b:a,ctx:o,lines:c}=Yn(n,e,{sea:!0});c.push(...t.lines);let l=o.rand("island"),u=_e(ve(i.parts||[])[0]?.count||i.count),d=!!s.snow_mountain,f=!!s.forest,h=!!s.meadow,g=!!s.track,x=s.room||null,p=s.street||null,m=I=>(l()-.5)*I,v=Tc(r,-2.6+m(1.6),3.4+m(1),8.6+m(1),7+m(.8),{wob:.15}),w=Tc(r,6.4+m(1.4),-7.6+m(1),2.1,1.6,{wob:.22,tag:63}),y=[-1.6,8.6],M=(d?5.6:3)+.35*u,b=(I,E)=>Math.min(v.d(I,E),w.d(I,E)),_=(I,E)=>I<1?ge+.22*ae(1,.84,I)+E*ae(.8,.5,I):ge-.3*ae(1,1.08,I)-.85*ae(1.05,1.7,I),S=(I,E)=>M*Math.exp(-(((I-y[0])**2+(E-y[1])**2)/(3.8*3.8))*1.3)*ae(1.02,.7,v.d(I,E)),A=(I,E)=>Math.max(_(v.d(I,E),.85)+S(I,E),_(w.d(I,E),.32)),T=ti(),C=[],P=(I,E,k,V,It={})=>{let U={x:I,y:E,w:k,d:V,h:A(I,E),...It};return C.push(U),U},F=-2.6;for(;F<8&&v.d(F+.2,kn)<.9;)F+=.2;let R={x:-4.2,y:6.4,w:3.6,d:2.6,h:Math.min(A(-4.2,7.2),1.5+.25*u),edge:.6};C.push(R);let z=[...nn(i),...Object.values(s).flatMap(nn)],H=x?P(v.cx-4.4,v.cy-.6,6.6,5.4):null;H&&(T.add(H.x,H.y-.3,6.6,6,"\u5C0F\u5C4B"),T.add(H.x+1.2,H.y-4.8,8.6,3.6,"\u770B\u8FDB\u5C0F\u5C4B\u7684\u90A3\u4E00\u7247"));let X=p?P(v.cx+4,v.cy-1.2,6.8,4.6):null;X&&(T.add(X.x,X.y+.2,6.6,4.8,"\u697C"),T.add(X.x,X.y-3.4,6.6,2,"\u697C\u524D"));let ht=[{x:R.x,y:R.y+.1,z:St+R.h+.04,w:3.4,d:2.4,key:"hill"}];!H&&!X&&ht.push({x:v.cx,y:v.cy-1.8,z:St+.85+ge,w:3.2,d:2.6,key:"mid"}),ht.push({x:w.cx,y:w.cy+.1,z:St+.32+ge,w:3,d:2.2,key:"bar"});let q=Bn(o,z,ht,c);for(let{slot:I}of q)T.add(I.x,I.y,I.w+.6,I.d+.6,"landmark"),I.key==="mid"&&C.push({x:I.x,y:I.y,w:I.w,d:I.d,h:I.z-St});let at=q.some(I=>I.slot.key==="hill"),J=q.some(I=>I.slot.key==="bar"),ot=ci([[y[0]+.6,y[1]+1.4],[1.6,9],[3.4,7.8],[5.2,6.9],[7.4,6.2]],A,{level:ge,wet:(I,E)=>v.d(I,E)>1}),pt=(I,E)=>{let k=Nn(A(I,E),I,E,C),V=ae(1.05,.85,b(I,E));return k+=(Bt(I*.5,E*.5,r+5)-.5)*.22*V,k=li(k,I,E,ot),Math.max(-1.2,k)};Jn(a,{peak:d?M:0});let ut=Kn(a,{height:pt,ground:(I,E,k,V,It,U)=>{let st=k-St,mt=b(I,E);return st<ge+.03?mt<1.12?"sea_floor":mt<1.45+(Bt(I*.6,E*.6,r+46)-.5)*.25?"sea_floor_mid":"sea_floor_deep":we(I,E,ot)<.3?"mrock":d&&st>M*.5+(Bt(I*.8,E*.8,r)-.5)*.7?"mountain_scene":U<.72?"mrock":mt>.8+(Bt(I*.7,E*.7,r+44)-.5)*.08?"sand":h&&Bt(I*.3,E*.3,r+13)>.6?["carpet_yellow","carpet_pink","carpet_blue"][Math.min(2,Math.floor(Bt(I*.12,E*.12,r+14)*3))]:f?Bt(I*.55,E*.55,r+12)>.64?"leaf_litter":"forest_floor":Bt(I*.6,E*.6,r+11)>.7?"leaf_light_ground":"grass"},cut:(I,E,k)=>k>St+1.2?"mrock_cut":k<St+ge+.05?"sea_floor_mid":k>-.35?"soil_top":"soil_b",base:-en,mats:["grass","sand","mrock","mrock_cut","soil_top","soil_b","leaf_light_ground","sea_floor","sea_floor_mid","sea_floor_deep","forest_floor","leaf_litter","carpet_yellow","carpet_pink","carpet_blue",...d?["mountain_scene"]:[]]}),xt={poly:[[-Zt-.01,-Zt-.01],[Zt+.01,-Zt-.01],[Zt+.01,Zt+.01],[-Zt-.01,Zt+.01]],loops:[v.loop,w.loop],signed:(I,E)=>(1-b(I,E))*6};Qn(a,o,{coast:xt,zAt:ut,seed:r,avoid:(I,E)=>Math.abs(E-kn)<1.2&&I>F}),hi(a,"front",-7.8,St+ge,{w:1.6}),mn(a,ot,.45,{banks:o.rand("island:brook")}),a.object(()=>{for(let[I,E,k]of[[3.4,7.2,.45],[5,6.5,.5],[.9,9.6,.5],[6.9,5.6,.4]])a.sphere(I,E,ut(I,E)+k*.3,k,"rock_garden",{sx:1.2,sy:.9,sz:.75,segs:10,rings:6})});let W=St+ge+wv,$=9.6,Q=Zt+1;a.object(()=>{a.box(F,kn-.65,W-.1,$,kn+.65,W,"deck"),a.box($,kn-1.4,W-.1,Q,kn+1.2,W,"deck");for(let I=F+1.2;I<Zt-.3;I+=1.7)for(let E of[-1,1]){let k=I>$?1.3:.6,V=kn+E*k;a.cyl(I,V,ut(I,V)-.1,.09,W-ut(I,V)+.05,"wood_dark",{sides:8})}Pn(a,$+.1,kn+1.12,Q-.1,kn+1.12,W,{h:.6,every:.9});for(let I of[kn-1.345,kn-.897])a.cyl(Q-.147,I,W-.931,.032,1.18,"metal_light",{sides:8}),a.cylX(Q-.39,Q-.146,I,W+.23,.032,"metal_light",{sides:8}),a.cyl(Q-.39,I,W,.032,.259,"metal_light",{sides:8});for(let I=0;I<4;I++)a.box(Q-.227,kn-1.35,W-.25-I*.22,Q-.067,kn-.899,W-.21-I*.22,"wood_dark");a.at($+.3,kn+.95,W,()=>Un(a))}),T.add((F+Q)/2,kn,Q-F,3,"\u6808\u6865");let lt=[];if(H){let I=Bi(a,o,x,{x:H.x,y:H.y+.4,z:St+H.h,w:6.4,d:4.2},{roof:"roof_grey",wall:"white"});c.push(`\u5C0F\u5C4B \xB7 ${ce(x)}\uFF1A\u5C9B\u7684\u5DE6\u8FB9\u4E00\u95F4\u5256\u5F00\u7684\u5C0F\u5C4B\uFF0C\u5C4B\u91CC\u6446\u4E86 ${[...I.placed].join("\u3001")||"\uFF08\u6CA1\u6709\u5C4B\u91CC\u7684\u7269\u4EF6\uFF09"}`),lt.push(...I.left)}X&&ei(a,o,p,{x0:X.x-3.1,x1:X.x+3.3,y0:X.y-1.6,z:St+X.h},{lines:c});for(let{m:I,slot:E}of q)o.placeLandmark(I.name,E,I.part,I.item);at&&a.object(()=>{let I=R.x-R.w/2,E=R.x+R.w/2,k=R.y-R.d/2;a.box(I-.1,k-.14,St+R.h-1.2,E+.1,k+.05,St+R.h+.06,"stone_wall"),a.box(I,k,St+R.h-.02,E,R.y+R.d/2,St+R.h+.04,"paving_plaza"),_i(a,R.x+1.2,k-1.6,k,ut(R.x+1.2,k-1.6)-.05,St+R.h,.9)});let dt=xn(i).find(I=>I.kind==="dive_gear"),Pt=X&&xn(p).find(I=>I.kind==="dive_gear");if(dt){let I=Math.max(F+.75,$-4.16);a.feature(dt,"dive_gear",()=>a.object(()=>a.at(I,kn+.33,W,()=>wc(a,!0))),{angle:-41,elevation:37}),c.push("\u5C9B\u4E0A \xB7 \u6F5C\u6C34\u88C5\u5907\u5728\u6808\u6865\u8FB9")}Pt&&(a.feature(Pt,"dive_gear",()=>a.object(()=>a.at(X.x-2.23,X.y-2.42,St+X.h+.04,{scale:.8},()=>wc(a))),{angle:-27}),c.push("\u5C9B\u4E0A \xB7 \u6C14\u74F6\u67B6\u5728\u5E97\u94FA\u524D"));let Ct=[],Gt=new Set;for(let I of[i,...Object.values(s)])for(let E of xn(I))E.key&&(E.key===dt?.key||E.key===Pt?.key)||I===x&&wn.has(E.kind)||I===p&&["logo_sign","mini_pc","tiny_cube","espresso_machine","laptop"].includes(E.kind)||E.kind==="ski_mountain"||Gt.has(E.kind)||(Gt.add(E.kind),Ct.push(E));for(let I of lt)!Gt.has(I.kind)&&Ge[I.kind]&&(Gt.add(I.kind),Ct.push(I));let Dt=[{x:8.2,y:kn-2.1,z:St+ge-.12,size:"water"},{x:$+1.6,y:kn-.2,z:W,size:"small",rot:-10},...Sv(v,T)];On(a,o,Ct,Dt,ut,c,"\u5C9B\u4E0A",{OUTDOOR:Ge,FIT:Sn});let Vt=o.rand("island-veg"),Z=[],yt=(I,E,k,V)=>{let It=v.d(I,E);return It>k&&It<V},kt=(I,E)=>T.free(I,E,.5)&&we(I,E,ot)>.7&&!Dt.some(k=>k.used&&Math.hypot(k.x-I,k.y-E)<1.4),Qt=Te(Vt,{n:7+2*u,box:[-11.5,-5,6.5,11],gap:1.6,taken:Z,ok:(I,E)=>yt(I,E,.78,.94)&&kt(I,E)&&(E<4||Vt()<.5)});for(let[I,E]of Qt)He(a,I,E,ut(I,E)-.05,"palm",Vt);J?He(a,w.cx-1.3,w.cy+.9,ut(w.cx-1.3,w.cy+.9)-.05,"palm",Vt,.85):He(a,w.cx,w.cy,ut(w.cx,w.cy)-.05,"palm",Vt);let rt=f?26+3*u:d?12:9;for(let[I,E]of Te(Vt,{n:rt,box:[-11,-2,6,11.5],gap:f?1:1.5,taken:Z,ok:(k,V)=>yt(k,V,0,.76)&&kt(k,V)})){let k=ut(I,E)-St,V=Vt(),It=d&&k>M*.35?"snowpine":f?V<.4?"pine":V<.8?"round":"birch":V<.6?"round":V<.8?"blossom":"palm";He(a,I,E,ut(I,E)-.06,It,Vt)}if(a.object(()=>{for(let[I,E]of Te(Vt,{n:30,box:[-11,-4,6,11.5],gap:.6,taken:Z,ok:(k,V)=>yt(k,V,.1,.86)&&kt(k,V)}))a.at(I,E,ut(I,E)-.03,()=>Vt()<.5?Pe(a,.22+Vt()*.12,3,Vt):gn(a,Vt,{n:5,r:.22}));for(let[I,E]of Te(Vt,{n:10,box:[-11.5,-5,7,11],gap:1.2,taken:Z,ok:(k,V)=>yt(k,V,.9,1.04)&&kt(k,V)}))Vt()<.7?a.sphere(I,E,ut(I,E)+.05,.2+Vt()*.25,"rock_garden",{sx:1.3,sz:.6,segs:8,rings:5}):a.at(I,E,ut(I,E)+.06,{rot:Vt()*180},()=>a.cylX(-.55,.55,0,0,.07,"wood_light",{sides:6}))}),g){let I=v.loop.map(([E,k])=>[v.cx+(E-v.cx)*.74,v.cy+(k-v.cy)*.74,0]);a.feature(s.track,"track",()=>a.object(()=>mi(a,I,.9,"track_red",(E,k)=>ut(E,k)+.03))),c.push(`\u8FD0\u52A8\u573A \xB7 ${ce(s.track)}\uFF1A\u6CBF\u5CB8\u4E00\u5708\u8DD1\u9053`)}return d&&ve(s.snow_mountain.parts||[]).some(I=>Xe(I,"ski_mountain"))&&a.actor("snow",{box:[-6,4,M*.3,3,12,M+4],count:220}),a.actor("birds",{at:[0,0,13],r:7,count:4}),a.actor("leaves",{box:[-10,-3,.8,5,10,5],count:24}),c.push(`\u6D77\u5C9B\uFF1A${ce(i)} ${i.count} \u4EF6 \u2192 \u5C9B\u540E\u7684\u5C71\u9AD8 ${M.toFixed(1)} \u7C73\uFF0C${Qt.length+1} \u68F5\u68D5\u6988\uFF1B\u6808\u6865\u63A2\u51FA\u5E95\u5EA7\u53F3\u6CBF\uFF0C\u524D\u6CBF\u4E00\u5904\u6D77\u6C34\u6CFB\u4E0B\u53BB\uFF0C\u5256\u9762\u91CC\u6709\u73CA\u745A\u3001\u6D77\u8349\u548C\u9C7C`),Zn(a,c)}function Sv(n,t){let e=[];for(let[i,s]of[[-1.75,"big"],[-2.1,"small"],[-1.45,"tall"],[-2.45,"big"],[-2.75,"small"],[-1.15,"small"]]){let r=n.cx+Math.cos(i)*n.rx*.86,a=n.cy+Math.sin(i)*n.ry*.86;t.free(r,a,.6)&&n.d(r,a)<.95&&e.push({x:r,y:a,size:s})}return e}function gm(n,t,e){let{main:i,extras:s}=t,r=s.beach?In(0,1):null,{seed:a,b:o,ctx:c,lines:l}=Yn(n,e,s.beach?{sea:!0,seaAt:(E,k)=>r.seaAt(E,k)}:{});l.push(...t.lines);let u=c.rand("lake"),d=_e(ve(i.parts||[])[0]?.count||i.count),f=!!s.snow_mountain,h=!!s.forest,g=!!s.meadow,x=s.room||null,p=s.street||null,m=s.beach?In(a,_e(ve(s.beach.parts||[])[0]?.count||1)):null,v=(E,k,V=0)=>!!m&&m.signed(E,k)<V,w=E=>(u()-.5)*E,y={x:.8+w(1.2),y:.6+w(1),rx:5.8+w(.8),ry:4.3+w(.6),level:-.12},M={rx:y.rx+2,ry:y.ry+1.8},b=(E,k)=>Math.hypot((E-y.x)/M.rx,(k-y.y)/M.ry),_=(E,k=1)=>[y.x+Math.cos(E)*M.rx*k,y.y+Math.sin(E)*M.ry*k],S=[8.4,8.8],A=(f?7.5:4)+.4*d,T=ti(),C=[],P=(E,k)=>A*Math.exp(-(((E-S[0])**2+(k-S[1])**2)/(4.6*4.6))*1.2),F=(E,k)=>{let V=.15+(Bt(E*.18,k*.18,a+2)-.5)*.5+P(E,k);return V=Math.min(V,.32+Math.max(0,b(E,k)-1.1)*9),V},R={x:S[0]-1.8,y:S[1]-1.9,w:3.6,d:2.6,h:Math.min(F(S[0]-1.8,S[1]-1.4),1.6+.2*d),edge:.6},z=p?{x0:-11.2,x1:-2.6,y0:7.6}:null;z&&(C.push({x:-6.9,y:9.6,w:9.2,d:4.6,h:.55}),T.add(-6.9,9.4,9,4.6,"\u697C"));let H=x?{x:-7.4,y:-7.8,w:7,d:4.6}:null;H&&(C.push({x:H.x,y:H.y-.4,w:7.6,d:6,h:.2}),T.add(H.x,H.y-.4,7.4,6.2,"\u5C0F\u5C4B"),T.add(H.x+1.5,H.y-4.4,8,2.6,"\u770B\u8FDB\u5C0F\u5C4B\u7684\u90A3\u4E00\u7247"));let X={x:y.x+.4,y:y.y+y.ry*.5,r:1.55},ht=[{x:R.x,y:R.y+.1,w:3.4,d:2.4,key:"hill"},{x:-9.6,y:-.6,w:3.4,d:2.6,key:"left"},{x:X.x,y:X.y,w:2.6,d:2,key:"islet"}],q=Bn(c,[...nn(i),...Object.values(s).flatMap(nn)],ht,l);for(let{slot:E}of q)T.add(E.x,E.y,E.w+.6,E.d+.6,"landmark"),E.key==="hill"?C.push(R):E.key==="left"&&C.push({x:E.x,y:E.y,w:E.w+.4,d:E.d+.4,h:.25});let at=y.y,J=[y.x-2.2,y.x+2.4],ot=q.some(E=>E.slot.key==="islet"),pt=ci([[y.x+y.rx*.78,y.y-y.ry*.62],[y.x+y.rx+1.4,y.y-M.ry*.95],[10,y.y-M.ry-1],[Zt+.2,y.y-M.ry-1.4]],F,{level:m?ge:y.level,wet:(E,k)=>v(E,k)}),ct=(E,k)=>{let V=Nn(F(E,k),E,k,C);if(V=bs(V,E,k,y),ot){let U=Math.hypot(E-X.x,(k-X.y)*1.2)/X.r;U<1.3&&(V=Math.max(V,y.level-.4+.62*(1-ae(.7,1.25,U))))}return Math.hypot((E-y.x)/y.rx,(k-y.y)/y.ry)<1.15&&Math.abs(k-at)<.6&&!J.some(U=>Math.abs(E-U)<.75)&&(V=Math.max(V,.1+(.6-Math.abs(k-at))*.1)),V=li(V,E,k,pt,{inner:.2,outer:.6}),m&&(V=Ni(V,E,k,m,a)),Math.max(m?-1.2:-.6,V)};Jn(o,{peak:f?A:0});let xt=Kn(o,{height:ct,ground:(E,k,V,It,U,st)=>{let mt=V-St;if(m){let N=Ui(E,k,m,a);if(N)return N}let _t=Math.hypot((E-y.x)/y.rx,(k-y.y)/y.ry);return ot&&Math.hypot(E-X.x,(k-X.y)*1.2)<X.r*1.25?mt>.02?Math.hypot(E-X.x,(k-X.y)*1.2)<X.r*.8?"grass":"sand":"mrock":_t<1&&mt<.05||_t<1.1&&mt<.12?"mrock":_t<1.16||we(E,k,pt)<.4?"sand":f&&mt>A*.45+(Bt(E*.8,k*.8,a)-.5)*.8?"mountain_scene":st<.74?"mrock":g&&b(E,k)<.95&&Bt(E*.35,k*.35,a+13)>.56?["carpet_yellow","carpet_pink","carpet_blue"][Math.min(2,Math.floor(Bt(E*.15,k*.15,a+14)*3))]:h&&(E>4&&k>4||E<-6)?Bt(E*.55,k*.55,a+12)>.64?"leaf_litter":"forest_floor":Bt(E*.6,k*.6,a+11)>.7?"leaf_light_ground":"grass"},cut:m?(E,k,V)=>V>St+1.2?"mrock_cut":m.signed(E,k)<.3?"sea_floor_mid":V>-.35?"soil_top":"soil_b":(E,k,V)=>V>St+1.2?"mrock_cut":"soil_top",base:m?-en:0,mats:["grass","sand","mrock","mrock_cut","soil_top","leaf_light_ground","forest_floor","leaf_litter","carpet_yellow","carpet_pink","carpet_blue",...f?["mountain_scene"]:[],...m?Oi:[]]});ws(o,c,y,xt,{skip:(E,k)=>Math.abs(k-at)<.9||ot&&Math.hypot(E-X.x,k-X.y)<X.r*1.4,koi:5,outlet:pt[0]}),mn(o,pt,.5),m?Qn(o,c,{coast:m,zAt:xt,seed:a}):hi(o,"right",pt[pt.length-1][1],St+pt[pt.length-1][2],{w:1});for(let E of J)o.object(()=>Ir(o,E-.95,E+.95,at,St+y.level,1,.42));let W=120,$=[],Q=o.M.length;for(let E=0;E<=W;E++){let[k,V]=_(E/W*Math.PI*2);$.push([k,V,0])}let lt=(E,k)=>Math.max(xt(E,k),St+.12)+.04;o.object(()=>{mi(o,$,1.15,"track_red",(k,V)=>lt(k,V));for(let k=0;k<W;k+=2){let V=$[k],It=$[k+1],U=It[0]-V[0],st=It[1]-V[1],mt=Math.hypot(U,st)||1;o.quad([V[0]-st/mt*.03,V[1]+U/mt*.03,lt(V[0],V[1])+.008],[It[0]-st/mt*.03,It[1]+U/mt*.03,lt(It[0],It[1])+.008],[It[0]+st/mt*.03,It[1]-U/mt*.03,lt(It[0],It[1])+.008],[V[0]+st/mt*.03,V[1]-U/mt*.03,lt(V[0],V[1])+.008],"lane",[0,0,1])}for(let k=0;k<W;k+=10){let V=k/W*Math.PI*2,[It,U]=_(V,1.09);!T.free(It,U,.2)||we(It,U,pt)<.6||v(It,U,.4)||(o.box(It-.07,U-.07,xt(It,U)-.05,It+.07,U+.07,xt(It,U)+.55,"white"),o.box(It-.08,U-.08,xt(It,U)+.55,It+.08,U+.08,xt(It,U)+.68,"banner"))}let E=$.findIndex(([k,V])=>we(k,V,pt)<.5);if(E>=0){let[k,V]=$[E];o.box(k-.8,V-.8,St+.2,k+.8,V+.8,St+.3,"deck")}});for(let[E,k]of $)T.add(E,k,1.3,1.3,"\u8DD1\u9053");let dt=xn(i),Pt=E=>dt.find(k=>k.kind===E);o.tag(Q,Pt("track")||i,"track");{let[k,V]=_(-.95),It=Math.cos(-.95)/M.rx,U=Math.sin(-.95)/M.ry,st=Math.atan2(U,It)*180/Math.PI;if((_t=>Math.sin(_t*Math.PI/180)*.707+Math.cos(_t*Math.PI/180)*.707)(st)<0&&(st+=180),Pt("finish_arch")&&(o.feature(Pt("finish_arch"),"finish_arch",()=>o.object(()=>o.at(k,V,lt(k,V)-.04,{rot:st},()=>Qh(o,1.9))),{angle:st-45}),l.push(`\u73AF\u6E56 \xB7 ${ce(i)}\uFF1A\u7EC8\u70B9\u62F1\u95E8\u8DE8\u5728\u8DD1\u9053\u4E0A`)),Pt("medals")){let[N,L]=_(-1.2,1.2),it=180+Math.atan2(Math.cos(-1.2)/M.rx,-Math.sin(-1.2)/M.ry)*180/Math.PI;o.feature(Pt("medals"),"medals",()=>o.object(()=>o.at(N,L,xt(N,L)-.03,{rot:it},()=>Rr(o))),{angle:it-53,elevation:26}),T.add(N,L,2.45,2.12,"\u5956\u724C\u5899"),l.push(`\u73AF\u6E56 \xB7 ${ce(i)}\uFF1A\u7EC8\u70B9\u65C1\u8FB9\u4E00\u5757\u5956\u724C\u5899`)}}Pt("track")&&l.push(`\u73AF\u6E56 \xB7 ${ce(i)}\uFF1A\u8DD1\u9053\u5C31\u662F\u7ED5\u6E56\u8FD9\u4E00\u5708`);for(let E of dt)wn.has(E.kind)&&E.kind!=="medals"&&l.push(`\u73AF\u6E56 \xB7 ${E.partLabel}\uFF1A${E.kind} \u662F\u5C4B\u91CC\u7684\u4E1C\u897F\uFF0C\u8FD9\u4EF6\u5927\u4E8B\u6CA1\u6709\u81EA\u5DF1\u7684\u5C4B\u5B50\uFF0C\u5148\u4E0D\u6446`);z&&(o.object(()=>{o.box(-11.5,7.2,0,-2.3,11.9,St+.55,"stone_wall"),o.box(-11.5,7.2,St+.55,-2.3,11.9,St+.6,"paving_plaza")}),ei(o,c,p,{...z,z:St+.6},{lines:l}),o.object(()=>_i(o,-4,6.2,7.2,St+.1,St+.6,1.2)));let Ct=[];if(H){let E=Bi(o,c,x,{...H,z:St+.2},{roof:"roof_red",wall:"cream"});l.push(`\u5C0F\u5C4B \xB7 ${ce(x)}\uFF1A\u5DE6\u524D\u4E00\u95F4\u5256\u5F00\u7684\u5C0F\u5C4B\uFF0C\u5C4B\u91CC\u6446\u4E86 ${[...E.placed].join("\u3001")||"\uFF08\u6CA1\u6709\u5C4B\u91CC\u7684\u7269\u4EF6\uFF09"}`),Ct.push(...E.left)}for(let{m:E,slot:k}of q)c.placeLandmark(E.name,{...k,z:k.key==="hill"?St+R.h+.04:k.key==="islet"?St+y.level+.24:xt(k.x,k.y)},E.part,E.item);q.some(E=>E.slot.key==="hill")&&o.object(()=>{let E=R.x-R.w/2,k=R.x+R.w/2,V=R.y-R.d/2;o.box(E-.1,V-.14,St+R.h-1.4,k+.1,V+.05,St+R.h+.06,"stone_wall"),o.box(E,V,St+R.h-.02,k,R.y+R.d/2,St+R.h+.04,"paving_plaza"),_i(o,E+.7,V-2,V,xt(E+.7,V-2)-.05,St+R.h,.9)});let Gt=[],Dt=new Set(["finish_arch","medals","track"]);for(let E of Object.values(s))for(let k of xn(E))E===x&&wn.has(k.kind)||E===p&&["logo_sign","mini_pc","tiny_cube","espresso_machine","laptop"].includes(k.kind)||k.kind==="ski_mountain"||Dt.has(k.kind)||(Dt.add(k.kind),Gt.push(k));for(let E of dt)!Dt.has(E.kind)&&!wn.has(E.kind)&&(Dt.add(E.kind),Gt.push(E));for(let E of Ct)!Dt.has(E.kind)&&Ge[E.kind]&&(Dt.add(E.kind),Gt.push(E));let Vt=[[-.4,.42],[2.2,.62],[3.6,2.6],[1.2,2.25]].map(([E,k],V)=>{let[It,U]=_(E,k<1?k:1);return{x:It,y:U,size:V%2?"small":"big"}}).filter(E=>T.free(E.x,E.y,.4)&&!v(E.x,E.y,.8));Vt.push({x:5.6,y:9.8,size:"tall"},{x:-9.8,y:3.4,size:"big"},{x:3.2,y:-9.6,size:"small"}),On(o,c,Gt,Vt.filter(E=>T.free(E.x,E.y,.3)&&!v(E.x,E.y,.8)),xt,l,"\u6E56\u8FB9",{OUTDOOR:Ge,FIT:Sn});let Z=c.rand("lake-veg"),yt=[],kt=(E,k,V=.5)=>T.free(E,k,V)&&we(E,k,pt)>.8&&!v(E,k,1)&&Math.hypot((E-y.x)/y.rx,(k-y.y)/y.ry)>1.12;for(let E=0;E<14;E++){let k=E/14*Math.PI*2+.2,[V,It]=_(k,.86);kt(V,It,.1)&&!(V>y.x&&It<y.y-1)&&(He(o,V,It,xt(V,It)-.05,"willow",Z,.9),yt.push([V,It]))}for(let E of[y.x-4.2,y.x-.4,y.x+4.4])He(o,E,at+(E>y.x?.35:-.35),St+.12,"willow",Z,.8);let Qt=f?"snowpine":"pine";for(let[E,k]of Te(Z,{n:h?22:10,box:[4.5,4.5,11.6,11.6],gap:1.1,taken:yt,ok:(V,It)=>kt(V,It)&&xt(V,It)-St>.9&&b(V,It)>1.15}))He(o,E,k,xt(E,k)-.08,Z()<.7?Qt:"round",Z);let rt=Te(Z,{n:h?22:12,box:[-11.6,-11.6,11.6,11.6],gap:1.6,taken:yt,ok:(E,k)=>kt(E,k,.6)&&b(E,k)>1.18&&!(E>4.5&&k>4.5)});for(let[E,k]of rt)He(o,E,k,xt(E,k)-.05,h?Z()<.5?"pine":"round":["round","blossom","cypress","birch"][Math.floor(Z()*4)],Z);o.object(()=>{for(let[E,k]of Te(Z,{n:34,box:[-11.6,-11.6,11.6,11.6],gap:.7,taken:yt,ok:(V,It)=>kt(V,It,.3)&&Math.abs(b(V,It)-1)>.09}))o.at(E,k,xt(E,k)-.03,()=>Z()<.55?Pe(o,.22+Z()*.12,3,Z):gn(o,Z,{n:5,r:.22}))});for(let E of[2.3,4.1,5.5]){let[k,V]=_(E,1.14);kt(k,V,.2)&&o.object(()=>o.at(k,V,xt(k,V),()=>Un(o)))}o.object(()=>{for(let[E,k,V]of[[S[0]+1.2,S[1]-.6,.7],[S[0]-.4,S[1]+1.6,.8]])o.sphere(E,k,xt(E,k)+V*.2,V,"rock_garden",{sx:1.1,sz:.8,segs:10,rings:6})});let I=xi(o,xt,Z,[[11.55,-2.6,"round"],[-3.2,-11.6,"blossom"],[3.8,-11.55,"round"],[-9.4,-11.6,"cypress"]],(E,k)=>!T.free(E,k,.4)||v(E,k,.8)||we(E,k,pt)<1);return gi(o,c.rand("rim"),xt,(E,k)=>E==="right"&&Math.abs(k-pt[pt.length-1][1])<.9||!!m&&m.seaAt(E,k)),f&&ve(s.snow_mountain.parts||[]).some(E=>Xe(E,"ski_mountain"))&&o.actor("snow",{box:[4,4,A*.3,12,12,A+4],count:220}),o.actor("leaves",{box:[-11,-11,.6,11,9,5.5],count:50}),o.actor("birds",{at:[y.x,y.y,13],r:7,count:3}),l.push(`\u73AF\u6E56\uFF1A${ce(i)} ${i.count} \u4EF6 \u2192 \u6E56 ${(y.rx*2).toFixed(0)} \xD7 ${(y.ry*2).toFixed(0)} \u7C73\uFF0C\u8DD1\u9053\u7ED5\u6E56\u4E00\u5708\u7EA6 ${(Math.PI*(3*(M.rx+M.ry)-Math.sqrt((3*M.rx+M.ry)*(M.rx+3*M.ry)))).toFixed(0)} \u7C73\uFF0C\u53F3\u540E\u7684\u5C71\u9AD8 ${A.toFixed(1)} \u7C73\uFF1B\u6E56\u6C34\u4ECE\u53F3\u6CBF\u6CFB\u4E0B\u53BB\uFF0C${I} \u68F5\u6811\u63A2\u51FA\u5E95\u5EA7`),Zn(o,l)}function xm(n,t,e){let{main:i,extras:s}=t,r=s.beach?In(0,1):null,{seed:a,b:o,ctx:c,lines:l}=Yn(n,e,s.beach?{sea:!0,seaAt:(rt,I)=>r.seaAt(rt,I)}:{});l.push(...t.lines);let u=c.rand("mountain"),d=_e(ve(i.parts||[])[0]?.count||i.count),f=ve(i.parts||[]).some(rt=>Xe(rt,"ski_mountain")),h=ve(i.parts||[]).some(rt=>Xe(rt,"ski_lift")),g=s.room||null,x=s.street||null,p=!!s.meadow,m=!!s.forest,v=s.beach?In(a,_e(ve(s.beach.parts||[])[0]?.count||1)):null,w=(rt,I,E=0)=>!!v&&v.signed(rt,I)<E,y=rt=>(u()-.5)*rt,M=[-4.4+y(1.4),7.2+y(1)],b=9+.8*d,_=[5.6+y(1.2),9.4+y(.8)],S=v?null:{x:6.4+y(.8),y:-6.6+y(.6),rx:3.4,ry:2.4,level:-.12},A=ti(),T=[],C=(rt,I)=>{let E=(V,It,U,st,mt)=>U*Math.exp(-(((rt-V)/st)**2+((I-It)/mt)**2)),k=Math.max(E(M[0],M[1],b,6.2,5.4),E(_[0],_[1],b*.58,3.8,3.4),E((M[0]+_[0])/2,(M[1]+_[1])/2+1.2,b*.5,5.5,3));return k*=1+(Bt(rt*.45,I*.45,a+3)-.5)*.35*ae(.5,3,k),Math.min(k,1.2+(Zt-rt)*1.9,1.2+(I+Zt)*1.9)},P=(rt,I)=>.18+(Bt(rt*.2,I*.2,a+2)-.5)*.3+C(rt,I),F=[1.2+y(1),-3],R=[M[0]+2,M[1]-2.2],z=[];if(h)for(let rt=0,I=6;rt<=I;rt++){let E=rt/I;z.push([F[0]+(R[0]-F[0])*E,F[1]+(R[1]-F[1])*E])}let H=f||h?[Ke([[R[0]-.8,R[1]+.6,0],[M[0]-1.6,M[1]-4,0],[M[0]+.2,M[1]-6.8,0],[M[0]-2.4,M[1]-9.2,0],[M[0]-1,-3.4,0]],.4),Ke([[R[0]+1,R[1]+.4,0],[R[0]+3.6,R[1]-2.2,0],[R[0]+2,R[1]-4.8,0],[F[0]+2.2,F[1]+1.2,0]],.4)]:[],X=(rt,I,E=.85)=>H.some(k=>we(rt,I,k)<E),ht=[{x:M[0]-3.6,y:M[1]-4.6,w:3.6,d:2.6,key:"ledgeL"},{x:_[0]-.6,y:_[1]-3.6,w:3.6,d:2.6,key:"ledgeR"}].map(rt=>({...rt,h:Math.max(1.2,P(rt.x,rt.y+.6)*.85),edge:.6})),q=g?{x:-7.6,y:-7.6,w:6.8,d:4.4}:null;q&&(T.push({x:q.x,y:q.y-.4,w:7.4,d:6,h:.22}),A.add(q.x,q.y-.4,7.2,6.2,"\u6728\u5C4B"),A.add(q.x+1.5,q.y-4.4,8,2.6,"\u770B\u8FDB\u6728\u5C4B\u7684\u90A3\u4E00\u7247"));let at=x?{x0:-11.3,x1:-3.6,y0:-3}:null;at&&(T.push({x:-7.45,y:-1,w:8.4,d:5.6,h:.25}),A.add(-7.45,-.9,8,5.4,"\u697C"),A.add(-7.45,-4,8,1.4,"\u697C\u524D"));let J=[{x:-1.2,y:-8.6,w:3.4,d:2.6,key:"base"},{x:9.2,y:-1.6,w:3,d:2.4,key:"side"}].filter(rt=>!w(rt.x,rt.y,1.5)),ot=nn(i),pt=Bn(c,ot,ht,[]),ct=ot.filter(rt=>!pt.some(I=>I.m===rt)),Et=Bn(c,[...ct,...Object.values(s).flatMap(nn)],[...ht.filter(rt=>!pt.some(I=>I.slot===rt)),...J],l),ut=[...pt,...Et];for(let{slot:rt}of ut)A.add(rt.x,rt.y,rt.w+.6,rt.d+.6,"landmark"),T.push(rt.key.startsWith("ledge")?rt:{x:rt.x,y:rt.y,w:rt.w+.4,d:rt.d+.4,h:.22});h&&(A.add(F[0],F[1]-.4,2.6,2.2,"\u7F06\u8F66\u4E0B\u7AD9"),T.push({x:F[0],y:F[1]-.4,w:2.8,d:2.4,h:P(F[0],F[1])}),T.push({x:R[0],y:R[1],w:2.6,d:2.2,h:P(R[0],R[1])}),A.add(R[0],R[1],2.4,2,"\u7F06\u8F66\u4E0A\u7AD9"));let xt=ci([[_[0]-2.8,_[1]-1],[_[0]-1.6,_[1]-5.6],[7.4,.6],[6.8,-3.2],...S?[[S.x,S.y],[S.x-.4,-Zt-.2]]:[[8.2,-6],[9.2,-8.6]]],P,{level:S?S.level:ge,wet:(rt,I)=>S?Math.hypot((rt-S.x)/S.rx,(I-S.y)/S.ry)<1:w(rt,I)}),W=(rt,I)=>{let E=Nn(P(rt,I),rt,I,T);return E+=(Bt(rt*.4,I*.4,a+5)-.5)*.18,E=li(E,rt,I,xt),S&&(E=bs(E,rt,I,S)),v&&(E=Ni(E,rt,I,v,a)),Math.max(v?-1.2:-.6,E)};Jn(o,{peak:b});let $=1.1,dt=Kn(o,{height:W,ground:(rt,I,E,k,V,It)=>{let U=E-St;if(v){let st=Ui(rt,I,v,a);if(st)return st}return S&&Math.hypot((rt-S.x)/S.rx,(I-S.y)/S.ry)<1.1?"sand":we(rt,I,xt)<.32?"mrock":U>$+(Bt(rt*.5,I*.5,a+9)-.5)*.9?X(rt,I)?"ski_run":It<.62?"mrock":"mountain_scene":X(rt,I,.75)?"snow":It<.74?"mrock":Bt(rt*.5,I*.5,a+19)>.68?"snow":p&&Bt(rt*.3,I*.3,a+13)>.6?["carpet_yellow","carpet_pink","carpet_blue"][Math.min(2,Math.floor(Bt(rt*.12,I*.12,a+14)*3))]:Bt(rt*.6,I*.6,a+11)>.7?"leaf_light_ground":"grass"},cut:v?(rt,I,E)=>E>St+1.2?"mrock_cut":v.signed(rt,I)<.3?"sea_floor_mid":E>-.35?"soil_top":"soil_b":(rt,I,E)=>E>St+1.2?"mrock_cut":"soil_top",base:v?-en:0,mats:["grass","sand","mrock","mrock_cut","soil_top","leaf_light_ground","mountain_scene","snow","ski_run","carpet_yellow","carpet_pink","carpet_blue",...v?Oi:[]]});if(mn(o,xt,.45,{banks:c.rand("mountain:brook")}),S&&(ws(o,c,S,dt,{koi:3,outlet:[S.x-.4,S.y-S.ry]}),hi(o,"front",S.x-.4,St+S.level,{w:.9})),v?Qn(o,c,{coast:v,zAt:dt,seed:a}):S||hi(o,"right",xt[xt.length-1][1],St+xt[xt.length-1][2]),h){let rt=o.M.length,I=Math.atan2(R[1]-F[1],R[0]-F[0])*180/Math.PI,E=[];z.forEach(([U,st],mt)=>{let _t=dt(U,st),N=mt===0||mt===z.length-1?2.6:3.4;mt>0&&mt<z.length-1&&o.object(()=>o.at(U,st,_t-.05,{rot:I+90},()=>Kp(o,N))),E.push([U,st,_t+N+.08])});for(let[U,st]of[[F,0],[R,1]])o.object(()=>o.at(U[0],U[1],dt(U[0],U[1]),{rot:I+90+st*180},()=>{let mt=st?"chalet_wood":"cream";o.box(-1.05,-.35,-.22,1.05,1.04,1.47,mt),o.box(-1.16,-.43,1.46,1.16,1.13,1.61,"wood_dark"),o.at(0,1.04,.04,180,()=>Sr(o,.72,1.34));for(let _t of[-1,1]){o.at(_t*1.05,.35,.48,_t*90,()=>Je(o,0,0,.85,.71,!st));let N=_t*1.07;for(let L of[-.27,1.01])o.box(N-.065,L-.065,1.6,N+.065,L+.065,3.09,"chalet_wood");o.box(N-.05,-.26,2.04,N+.05,1,2.13,"wood_dark"),o.box(N-.08,-.36,2.94,N+.08,1.11,3.13,"wood_dark")}o.box(-1.13,1.02,2.04,1.13,1.1,2.13,"wood_dark"),o.cyl(0,0,2.67,.62,.1,"steel",{sides:24}),o.cyl(0,0,2.75,.13,.46,"black",{sides:8}),o.at(0,.4,3.12,()=>o.gableRoof(2.62,1.74,.51,"roof_grey",{end:mt}))}));o.object(()=>{for(let U of[-1,1])for(let st=0;st+1<E.length;st++){let[mt,_t,N]=E[st],[L,it,Tt]=E[st+1],G=L-mt,Y=it-_t,Mt=Math.hypot(G,Y)||1,tt=-Y/Mt*.62*U,At=G/Mt*.62*U;o.quad([mt+tt-.015,_t+At,N],[L+tt-.015,it+At,Tt],[L+tt+.015,it+At,Tt+.03],[mt+tt+.015,_t+At,N+.03],"black",[0,0,1])}});let[k,V,It]=E[2];o.tag(rt,xn(i).filter(U=>U.kind==="ski_lift"),"ski_lift",{focus:[k,V,It-.55],angle:-54,elevation:25}),o.actor("lift",{pts:E,off:.62,count:12,face:rt});for(let[U,st]of z)A.add(U,st,1.6,1.6,"\u7F06\u8F66");l.push(`\u5927\u96EA\u5C71 \xB7 ${ce(i)}\uFF1A\u4E00\u6761\u7F06\u8F66\u4ECE\u5C71\u811A\u62C9\u5230\u534A\u5C71\uFF08${z.length-2} \u6839\u5854\uFF09\uFF0C\u4E24\u6761\u96EA\u9053\u4ECE\u6797\u5B50\u91CC\u4E0B\u6765`)}let Pt=[];if(q){let rt=Bi(o,c,g,{...q,z:St+.22},{roof:"roof_grey",wall:"chalet_wood"});l.push(`\u6728\u5C4B \xB7 ${ce(g)}\uFF1A\u5DE6\u524D\u4E00\u95F4\u5256\u5F00\u7684\u6728\u5C4B\uFF0C\u5C4B\u91CC\u6446\u4E86 ${[...rt.placed].join("\u3001")||"\uFF08\u6CA1\u6709\u5C4B\u91CC\u7684\u7269\u4EF6\uFF09"}`),Pt.push(...rt.left)}at&&ei(o,c,x,{...at,z:St+.25},{lines:l});for(let{m:rt,slot:I}of ut)c.placeLandmark(rt.name,{...I,z:I.key.startsWith("ledge")?St+I.h+.04:St+.22},rt.part,rt.item);for(let{slot:rt}of ut.filter(I=>I.slot.key.startsWith("ledge")))o.object(()=>{let I=rt.x-rt.w/2,E=rt.x+rt.w/2,k=rt.y-rt.d/2;o.box(I-.1,k-.14,St+rt.h-1.4,E+.1,k+.05,St+rt.h+.06,"stone_wall"),o.box(I,k,St+rt.h-.02,E,rt.y+rt.d/2,St+rt.h+.04,"snow")});let Ct=[],Gt=new Set(["ski_mountain","ski_lift"]);for(let rt of[i,...Object.values(s)])for(let I of xn(rt))if(!(rt===g&&wn.has(I.kind))&&!(rt===x&&["logo_sign","mini_pc","tiny_cube","espresso_machine","laptop"].includes(I.kind))){if(rt===i&&wn.has(I.kind)&&!["camera","tripod"].includes(I.kind)){l.push(`\u5927\u96EA\u5C71 \xB7 ${I.partLabel}\uFF1A${I.kind} \u662F\u5C4B\u91CC\u7684\u4E1C\u897F\uFF0C\u8FD9\u4EF6\u5927\u4E8B\u6CA1\u6709\u81EA\u5DF1\u7684\u5C4B\u5B50\uFF0C\u5148\u4E0D\u6446`);continue}Gt.has(I.kind)||(Gt.add(I.kind),Ct.push(I))}for(let rt of Pt)!Gt.has(rt.kind)&&Ge[rt.kind]&&(Gt.add(rt.kind),Ct.push(rt));let Dt=[{x:R[0]-1.6,y:R[1]-1.2,size:"small"},{x:2.6,y:-7.6,size:"big"},{x:-2.8,y:-5.8,size:"small"},{x:9.6,y:1.4,size:"tall"}].filter(rt=>A.free(rt.x,rt.y,.4)&&!w(rt.x,rt.y,.8));On(o,c,Ct,Dt,dt,l,"\u5C71\u811A",{OUTDOOR:Ge,FIT:Sn});for(let rt of Dt)rt.used&&A.add(rt.x,rt.y,1.4,1.4,rt.used);let Vt=c.rand("mtn-veg"),Z=[],yt=(rt,I,E=.5)=>A.free(rt,I,E)&&!X(rt,I,1.2)&&we(rt,I,xt)>.7&&!w(rt,I,1)&&(!S||Math.hypot((rt-S.x)/S.rx,(I-S.y)/S.ry)>1.2)&&(!h||we(rt,I,z.map(([k,V])=>[k,V,0]))>1),kt=(m?70:48)+5*d;for(let[rt,I]of Te(Vt,{n:kt,box:[-11.6,-4,11.6,11.6],gap:m?.8:.95,taken:Z,tries:8e3,ok:(E,k)=>{let V=dt(E,k)-St;return yt(E,k)&&V>.5&&V<b*.7&&Vt()<1.15-V/(b*.8)}}))He(o,rt,I,dt(rt,I)-.08,"snowpine",Vt,.9+Vt()*.5);for(let[rt,I]of Te(Vt,{n:12,box:[-11.6,-11.6,11.6,-2],gap:1.8,taken:Z,ok:(E,k)=>yt(E,k,.7)}))He(o,rt,I,dt(rt,I)-.05,Vt()<.5?"pine":["round","birch"][Math.floor(Vt()*2)],Vt);o.object(()=>{for(let[rt,I]of Te(Vt,{n:26,box:[-11.6,-11.6,11.6,0],gap:.7,taken:Z,ok:(E,k)=>yt(E,k,.3)}))o.at(rt,I,dt(rt,I)-.03,()=>Vt()<.6?Pe(o,.22+Vt()*.12,3,Vt):gn(o,Vt,{n:5,r:.22,palette:["flower_white","flower_yellow","hydrangea"]}));for(let[rt,I,E]of[[M[0]+1.6,M[1]+1.4,.9],[_[0]+.8,_[1]-1,.8],[M[0]-1.8,M[1]-2,.7]])o.sphere(rt,I,dt(rt,I)+E*.2,E,"rock_garden",{sx:1.2,sz:.8,segs:10,rings:6})});for(let[rt,I]of[[-1.6,-6.4],[3.6,-4.4]])yt(rt,I,.2)&&o.object(()=>o.at(rt,I,dt(rt,I),()=>Un(o)));if(s.track){let rt=Ke([[-10.6,-10.6,0],[3,-10.8,0],[4,-4.6,0],[-10.4,-4.4,0],[-10.6,-10.6,0]],.4);o.feature(s.track,"track",()=>o.object(()=>mi(o,rt,.9,"track_red",(I,E)=>dt(I,E)+.04))),l.push(`\u8FD0\u52A8\u573A \xB7 ${ce(s.track)}\uFF1A\u5C71\u811A\u4E00\u5708\u8DD1\u9053`)}let Qt=xi(o,dt,Vt,[[11.55,-4.6,"pine"],[-5.4,-11.6,"snowpine"],[1.8,-11.55,"pine"]],(rt,I)=>!A.free(rt,I,.4)||w(rt,I,.8)||we(rt,I,xt)<1);return gi(o,c.rand("rim"),dt,(rt,I)=>rt==="front"&&S&&Math.abs(I-(S.x-.4))<.9||!!v&&v.seaAt(rt,I)),f&&o.actor("snow",{box:[-11,-9,1.5,11,11.5,b+4],count:420}),o.actor("birds",{at:[0,2,b+4],r:7,count:2}),l.push(`\u5927\u96EA\u5C71\uFF1A${ce(i)} ${i.count} \u4EF6 \u2192 \u5C71\u9AD8 ${b.toFixed(1)} \u7C73${f?"\uFF0C\u6574\u5EA7\u5C71\u5728\u4E0B\u96EA\uFF08\u90A3\u4EF6\u5927\u4E8B\u91CC\u6709\u6ED1\u96EA\uFF09":""}\uFF1B${Qt} \u68F5\u6811\u63A2\u51FA\u5E95\u5EA7\uFF0C${S?"\u6E56\u6C34\u4ECE\u524D\u6CBF\u6CFB\u4E0B\u53BB":"\u6EAA\u6C34\u4ECE\u8FB9\u4E0A\u6CFB\u4E0B\u53BB"}`),Zn(o,l)}var ts=[{y:-5,dh:.55},{y:.6,dh:.75},{y:6.4,dh:.8}],_m=.15;function ym(n,t,e){let{main:i,extras:s}=t,r=s.beach?In(0,1):null,{seed:a,b:o,ctx:c,lines:l}=Yn(n,e,s.beach?{sea:!0,seaAt:(I,E)=>r.seaAt(I,E)}:{});l.push(...t.lines);let u=c.rand("farm"),d=ve(i.parts||[]).slice(0,3),f=_e(d[0]?.count||i.count),h=s.room||null,g=s.street||null,x=!!s.snow_mountain,p=!!s.forest,m=s.beach?In(a,_e(ve(s.beach.parts||[])[0]?.count||1)):null,v=(I,E,k=0)=>!!m&&m.signed(I,E)<k,w=I=>(u()-.5)*I,y=I=>(Bt(I*.16,1.7,a+31)-.5)*1.6,M=(I,E)=>ts[I].y+y(E+I*7),b=(I,E)=>ts.filter((k,V)=>E>M(V,I)).length,_=I=>_m+ts.slice(0,I).reduce((E,k)=>E+k.dh,0),S=I=>-I*.025,A=[-6+w(2),10.2],T=6+.6*_e(ve(s.snow_mountain?.parts||[])[0]?.count||1),C=m?null:{x:7+w(1),y:-8.2+w(.6),rx:3,ry:1.9,level:-.12},P=ti(),F=[],R=(I,E)=>{let k=_m;return ts.forEach((V,It)=>{k+=V.dh*ae(M(It,I)-.16,M(It,I)+.16,E)}),k+=S(I)*ae(-6,-4,E),x&&(k+=T*Math.exp(-(((I-A[0])/5.6)**2+((E-A[1])/3.2)**2))*ae(6.6,8.2,E)),k},z=C?ci([[C.x-.6,C.y-C.ry*.7],[C.x-.6,-Zt-.3]],R,{level:C.level,wet:()=>!0}):null,H={y0:M(1,0)+.9,y1:ts[2].y-1.3},X=d.reduce((I,E)=>I+E.count,0)||1,ht=-11,q=d.map(I=>{let E=(22-.6*(d.length-1))*(I.count/X),k={p:I,x0:ht,x1:ht+E,y0:H.y0,y1:H.y1};return ht+=E+.6,k});for(let I of q)P.add((I.x0+I.x1)/2,(I.y0+I.y1)/2,I.x1-I.x0,I.y1-I.y0,`\u7530 ${ce(I.p)}`);let at={y0:M(0,0)+1,y1:ts[1].y-.9},J=h?{x:-6.8,y:(at.y0+at.y1)/2+.6,w:6.6,d:4.2}:null;J&&(P.add(J.x,J.y-.4,7,5.8,"\u5C0F\u5C4B"),P.add(J.x+1.5,J.y-4.2,8,2.4,"\u770B\u8FDB\u5C0F\u5C4B\u7684\u90A3\u4E00\u7247"));let ot=g?{x0:.8,x1:10.6,y0:at.y0+.3}:null;ot&&P.add(5.7,at.y0+2.5,10,4.6,"\u697C");let pt=x?[{x:A[0]-1,y:A[1]-2.4,w:3.6,d:2.6,key:"ledgeA"},{x:A[0]+4.6,y:A[1]-1.6,w:3.6,d:2.6,key:"ledgeB"}].map(I=>({...I,h:Math.max(_(3)+.9,R(I.x,I.y+.7)*.8),edge:.5})):[],ct=[{x:-1.6,y:9.2,w:3.4,d:2.6,key:"back"},{x:6.8,y:9,w:3.4,d:2.6,key:"back2"}],Et=Bn(c,[...nn(i),...Object.values(s).flatMap(nn)],[...pt,...ct.filter(I=>!x||I.x>A[0]+7)],l);for(let{slot:I}of Et)P.add(I.x,I.y,I.w+.6,I.d+.6,"landmark"),I.key.startsWith("ledge")&&F.push(I);let ut=(I,E)=>{let k=Nn(R(I,E),I,E,F);return k+=(Bt(I*.4,E*.4,a+5)-.5)*.08,C&&(k=bs(k,I,E,C),k=li(k,I,E,z,{inner:.2,outer:.55})),m&&(k=Ni(k,I,E,m,a)),Math.max(m?-1.2:-.6,k)};Jn(o,{peak:x?_(3)+T:0});let xt=-.4+w(1),W=(I,E,k,V,It,U)=>{let st=k-St;if(m){let _t=Ui(I,E,m,a);if(_t)return _t}if(C){let _t=Math.hypot((I-C.x)/C.rx,(E-C.y)/C.ry);if(_t<1)return"mrock";if(_t<1.14)return"sand"}if(z&&we(I,E,z)<.32)return"mrock";if(U<.6)return x&&st>_(3)+.6?"mrock":"stone_wall";if(x&&st>_(3)+T*.35+(Bt(I*.8,E*.8,a)-.5)*.8)return"mountain_scene";for(let _t of q)if(I>_t.x0&&I<_t.x1&&E>_t.y0&&E<_t.y1)return _t.kind==="veg"||_t.kind==="rose"&&Math.abs((E-_t.y0)%.9-.45)<.2?"soil_bed":"meadow";if(Math.abs(I-xt)<.9||ts.some((_t,N)=>Math.abs(E-(M(N,I)+.45))<.32&&b(I,E)===N+1))return"path";let mt=b(I,E);return mt===3&&p?Bt(I*.55,E*.55,a+12)>.64?"leaf_litter":"forest_floor":Bt(I*.3,E*.3,a+13)>.62&&mt!==2?["carpet_yellow","carpet_pink","carpet_blue"][Math.min(2,Math.floor(Bt(I*.12,E*.12,a+14)*3))]:Bt(I*.6,E*.6,a+11)>.62?"leaf_light_ground":"meadow"};for(let I of q)I.kind=Xe(I.p,"greenhouse")?"greenhouse":Xe(I.p,"vegetable_bed")?"veg":"rose";let Q=Kn(o,{height:ut,ground:W,cut:m?(I,E,k)=>k>St+1.2?"mrock_cut":m.signed(I,E)<.3?"sea_floor_mid":k>-.35?"soil_top":"soil_b":(I,E,k)=>k>St+1.2?"mrock_cut":"soil_top",base:m?-en:0,mats:["meadow","sand","mrock","mrock_cut","soil_top","leaf_light_ground","stone_wall","path","soil_bed","forest_floor","leaf_litter","carpet_yellow","carpet_pink","carpet_blue",...x?["mountain_scene"]:[],...m?Oi:[]]}),lt=(I,E)=>St+R(I,E);o.object(()=>{ts.forEach((I,E)=>{let k=M(E,xt);_i(o,xt,k-.9,k+.35,St+_(E)-.02,St+_(E+1),1.2)})}),o.object(()=>{ts.forEach((I,E)=>{for(let k=-11.4;k<11.4;k+=.5)Math.abs(k-xt)<1||u()<.45||v(k,M(E,k),.5)||fi(o,k,M(E,k)-.2,k+.3,M(E,k)-.2,St+_(E+1)+.02,u,{every:.3,min:.2,max:I.dh*.9})})});let dt=c.rand("farm-veg"),Pt=!1,Ct=["flower_pink","flower_red","flower_white","hydrangea_pink"];for(let I of q){let E=(I.x0+I.x1)/2,k=(I.y0+I.y1)/2,V=I.x1-I.x0,It=I.y1-I.y0,U=lt(E,k);o.object(()=>{for(let _t=I.x0+.2;_t<=I.x1-.2;_t+=.6)Math.abs(_t-E)<.6||o.box(_t-.03,I.y0-.03,lt(_t,I.y0),_t+.03,I.y0+.03,lt(_t,I.y0)+.45,"wood_light");o.box(I.x0+.2,I.y0-.02,lt(E,I.y0)+.32,E-.6,I.y0+.02,lt(E,I.y0)+.38,"wood_light"),o.box(E+.6,I.y0-.02,lt(E,I.y0)+.32,I.x1-.2,I.y0+.02,lt(E,I.y0)+.38,"wood_light")});let st=o.M.length;if(I.kind==="greenhouse"){let _t=Math.min(4.2,V-1),N=Math.min(3,It-.9);o.object(()=>o.at(E,k+.2,U,()=>Jh(o,_t,N,dt))),o.object(()=>{for(let L=0;L<8;L++){let it=I.x0+.5+dt()*(V-1),Tt=I.y0+.4+dt()*.5;o.at(it,Tt,lt(it,Tt),()=>Ye(o,"flower",.9,dt))}}),l.push(`\u7530\u56ED \xB7 ${ce(I.p)}\uFF1A${I.p.count} \u4EF6 \u2192 \u4E00\u95F4 ${_t.toFixed(1)} \xD7 ${N.toFixed(1)} \u7C73\u7684\u6E29\u5BA4`)}else if(I.kind==="veg"){let _t=Math.max(2,Math.floor((It-.6)/1.3)),N=Math.max(1,Math.floor((V-.6)/2.6));o.object(()=>{for(let it=0;it<_t;it++)for(let Tt=0;Tt<N;Tt++){let G=I.x0+.3+(Tt+.5)*((V-.6)/N),Y=I.y0+.5+(it+.5)*((It-.8)/_t);o.at(G,Y,lt(G,Y),()=>bc(o,(V-.6)/N-.4,.9,dt))}});let L=o.M.length;Xe(I.p,"mushrooms")&&o.object(()=>o.at(I.x1-.5,I.y1-.4,lt(I.x1-.5,I.y1-.4),()=>{no(o,dt),o.cylX(-.5,.5,.2,.1,.1,"trunk",{sides:7})})),o.tag(L,I.p.items.find(it=>it.kind==="mushrooms"),"mushrooms",{angle:107,elevation:45}),l.push(`\u7530\u56ED \xB7 ${ce(I.p)}\uFF1A${I.p.count} \u4EF6 \u2192 ${_t*N} \u7566\u83DC`)}else{let _t=I.p.items?.find(N=>N.kind==="rose_arch");if(_t&&It>1.9){let N=I.x0+.337;o.feature(_t,"rose_arch",()=>o.object(()=>o.at(N,k,lt(N,k),-90,()=>Kh(o))),{angle:-151,elevation:23}),o.object(()=>{for(let L=0;L<6&&N+L*.38<I.x1;L++){let it=N+L*.38,Tt=k+(L%2?.05:-.05);o.cyl(it,Tt,lt(it,Tt)-.03,.147,.073,"stp_col",{sides:8})}}),Pt=!0}o.object(()=>{for(let N=I.y0+.45;N<I.y1-.3;N+=.9)for(let L=I.x0+.4;L<I.x1-.3;L+=.62){if(_t&&L<I.x0+.72&&Math.abs(N-k)<1.22)continue;let it=Ct[Math.floor(dt()*4)];o.at(L,N,lt(L,N),()=>{Pe(o,.212,3,dt);for(let Tt=0;Tt<4;Tt++){let G=(dt()-.5)*.38,Y=(dt()-.5)*.38;wr(o,G,Y,.328+dt()*.135,.094,it)}})}}),l.push(`\u7530\u56ED \xB7 ${ce(I.p)}\uFF1A${I.p.count} \u4EF6 \u2192 \u4E00\u884C\u884C\u5F00\u82B1\u7684\u704C\u6728`)}let mt=I.kind==="veg"?"vegetable_bed":I.kind;o.tag(st,I.p.items?.find(_t=>_t.kind===mt)||I.p,mt,mt==="rose"?{angle:-114,elevation:48}:{angle:-13,elevation:26})}C&&(ws(o,c,C,Q,{koi:3,outlet:[C.x-.6,C.y-C.ry]}),mn(o,z,.42),hi(o,"front",C.x-.6,St+C.level,{w:.9})),m&&Qn(o,c,{coast:m,zAt:Q,seed:a});let Gt=[];if(J){let I=Bi(o,c,h,{...J,z:lt(J.x,J.y)},{roof:"roof_red",wall:"cream"});l.push(`\u5C0F\u5C4B \xB7 ${ce(h)}\uFF1A\u7B2C\u4E8C\u7EA7\u5DE6\u8FB9\u4E00\u95F4\u5256\u5F00\u7684\u5C0F\u5C4B\uFF0C\u5C4B\u91CC\u6446\u4E86 ${[...I.placed].join("\u3001")||"\uFF08\u6CA1\u6709\u5C4B\u91CC\u7684\u7269\u4EF6\uFF09"}`),Gt.push(...I.left)}ot&&ei(o,c,g,{...ot,z:lt(5,ot.y0+1)},{lines:l});for(let{m:I,slot:E}of Et)c.placeLandmark(I.name,{...E,z:E.key.startsWith("ledge")?St+E.h+.04:lt(E.x,E.y)},I.part,I.item);for(let{slot:I}of Et.filter(E=>E.slot.key.startsWith("ledge")))o.object(()=>{let E=I.x-I.w/2,k=I.x+I.w/2,V=I.y-I.d/2;o.box(E-.1,V-.14,St+I.h-1.4,k+.1,V+.05,St+I.h+.06,"stone_wall"),o.box(E,V,St+I.h-.02,k,I.y+I.d/2,St+I.h+.04,"paving_plaza")});let Dt=[],Vt=new Set(["greenhouse","vegetable_bed","mushrooms"]);Pt&&Vt.add("rose_arch");for(let I of[i,...Object.values(s)])for(let E of xn(I))I===h&&wn.has(E.kind)||I===g&&["logo_sign","mini_pc","tiny_cube","espresso_machine","laptop"].includes(E.kind)||E.kind==="ski_mountain"||Vt.has(E.kind)||(Vt.add(E.kind),Dt.push(E));for(let I of Gt)!Vt.has(I.kind)&&Ge[I.kind]&&(Vt.add(I.kind),Dt.push(I));let Z=[{x:-3,y:-7.4,size:"big"},{x:2.6,y:-9.6,size:"small"},{x:-9.2,y:-8.8,size:"tall"},{x:9.6,y:3,size:"small"},{x:3.2,y:9.4,size:"big"}].filter(I=>P.free(I.x,I.y,.4)&&!v(I.x,I.y,.8)).map(I=>({...I,z:lt(I.x,I.y)}));On(o,c,Dt,Z,Q,l,"\u7530\u56ED",{OUTDOOR:Ge,FIT:Sn});for(let I of Z)I.used&&P.add(I.x,I.y,1.4,1.4,I.used);let yt=[],kt=(I,E,k=.5)=>P.free(I,E,k)&&Math.abs(I-xt)>1.2&&!v(I,E,1)&&(!C||Math.hypot((I-C.x)/C.rx,(E-C.y)/C.ry)>1.25)&&(!z||we(I,E,z)>.7)&&ts.every((V,It)=>Math.abs(E-M(It,I))>.6),Qt=p?null:"fruit";for(let[I,E]of Te(dt,{n:p?18:10,box:[x?A[0]+3.6:-11.2,ts[2].y+.8,11.2,x?9:11.2],gap:p?1.1:1.9,taken:yt,ok:(k,V)=>kt(k,V,.6)}))He(o,I,E,Q(I,E)-.04,Qt||(dt()<.5?"pine":"round"),dt);if(x)for(let[I,E]of Te(dt,{n:14,box:[-11.6,7.5,A[0]+6,11.6],gap:1,taken:yt,ok:(k,V)=>kt(k,V,.4)&&Q(k,V)-St>_(3)+.4}))He(o,I,E,Q(I,E)-.08,"snowpine",dt);for(let[I,E]of Te(dt,{n:7,box:[-11.2,-11.2,11.2,M(0,0)-.5],gap:2.2,taken:yt,ok:(k,V)=>kt(k,V,.6)}))He(o,I,E,Q(I,E)-.04,["round","blossom","birch"][Math.floor(dt()*3)],dt);o.object(()=>{for(let[I,E]of Te(dt,{n:3,box:[-11,-11,4,M(0,0)-.8],gap:1.6,taken:yt,ok:(k,V)=>kt(k,V,.5)})){let k=dt()*180;o.at(I,E,Q(I,E)+.32,{rot:k},()=>{o.cylX(-.42,.42,0,0,.36,"hay",{sides:14});for(let V of[-1,1])o.cylX(V*.42-.01,V*.42+.01,0,0,.3,"wood_light",{sides:14})})}for(let[I,E]of Te(dt,{n:40,box:[-11.4,-11.4,11.4,11.4],gap:.6,taken:yt,ok:(k,V)=>kt(k,V,.3)}))o.at(I,E,Q(I,E)-.03,()=>dt()<.4?Pe(o,.2+dt()*.12,3,dt):gn(o,dt,{n:5,r:.22}))});for(let[I,E]of[[xt+1.2,M(0,xt)-.9],[xt-1.2,M(1,xt)-.9]])P.free(I,E,.2)&&o.object(()=>o.at(I,E,Q(I,E),()=>Un(o)));let rt=xi(o,Q,dt,[[11.55,-2,"fruit"],[-4.6,-11.6,"blossom"],[11.5,4,"round"]],(I,E)=>!P.free(I,E,.4)||v(I,E,.8));return gi(o,c.rand("rim"),Q,(I,E)=>I==="front"&&C&&Math.abs(E-(C.x-.6))<.9||!!m&&m.seaAt(I,E)),x&&ve(s.snow_mountain.parts||[]).some(I=>Xe(I,"ski_mountain"))&&o.actor("snow",{box:[-11,6,_(3),3,12,_(3)+T+4],count:200}),o.actor("leaves",{box:[-11,-11,.6,11,9,5],count:50}),o.actor("birds",{at:[0,0,12],r:7,count:3}),l.push(`\u7530\u56ED\uFF1A${ce(i)} ${i.count} \u4EF6 \u2192 \u56DB\u7EA7\u53F0\u5730\uFF0C\u4E2D\u95F4\u90A3\u7EA7 ${q.length} \u5757\u7530${x?`\uFF0C\u540E\u9762\u4E00\u5EA7 ${T.toFixed(1)} \u7C73\u7684\u96EA\u5C71`:""}\uFF1B${rt} \u68F5\u6811\u63A2\u51FA\u5E95\u5EA7${C?"\uFF0C\u6C60\u6C34\u4ECE\u524D\u6CBF\u6CFB\u4E0B\u53BB":""}`),Zn(o,l)}var c0=["wall","room_blue","room_pink","room_sage"],lo={nursery:"\u5A74\u513F\u623F",studio:"\u753B\u5BA4",kitchen:"\u53A8\u623F",gym:"\u5065\u8EAB\u89D2",living:"\u5BA2\u5385",bedroom:"\u5367\u5BA4"},la=new Set(["crib","toys","stroller","drawing_desk","laptop","bookshelf","espresso_machine","treadmill","medals","cat","dog","camera","tripod","guitar","tall_cabinets","curtains","window_wall","ceiling_light","network_cabinet"]),vm={crib:"nursery",toys:"nursery",stroller:"nursery",drawing_desk:"studio",laptop:"studio",espresso_machine:"kitchen",treadmill:"gym",medals:"gym",tall_cabinets:"living",curtains:"living",window_wall:"living",bookshelf:"living"};function l0({kind:n,room:t},e){return n==="curtains"&&["nursery","bedroom"].includes(t)&&e.includes(t)?t:n==="bookshelf"&&e.includes("studio")?"studio":vm[n]}function h0(n,t){let e=[];for(let i of n){let s=vm[i.kind];s&&!e.includes(s)&&e.push(s)}for(let i of["living","bedroom","kitchen","bedroom"])e.length<t&&!(i!=="bedroom"&&e.includes(i))&&e.push(i);for(;e.length<t;)e.push("bedroom");return e.slice(0,t)}function f0(n,t,e,i,s,r){let{x0:a,x1:o,y0:c,y1:l,zf:u,zc:d}=e,f=t.rand(`room:${a}:${u}`),h=(a+o)/2,g=y=>{let M=s.findIndex(b=>b.kind===y);if(M>=0)return s.splice(M,1)[0]},x=[],p=(y,M)=>{let b=g(y);b&&(n.feature(b,y,()=>M(b),{inside:e.rail||!0,angle:y==="curtains"?-41:-38,elevation:y==="curtains"?3:["crib","drawing_desk"].includes(y)?13:y==="tall_cabinets"?11:19}),x.push(y))};n.object(()=>{n.box(a,c,u-.12,o,l,u,i==="kitchen"?"floor_tile":"floor_wood"),n.box(a,l-.1,u,o,l,d,r),n.box(a,c,u,a+.1,l,d,r),n.box(a+.1,l-.14,u,o,l-.1,u+.1,"white")}),n.light(h,c+1.6,d-.35,"#FFC890",1.25,5),n.object(()=>{n.cyl(h,c+1.6,d-.25,.28,.18,"lamp",{r2:.12,sides:12}),n.cyl(h,c+1.6,d-.07,.02,.07,"metal_dark",{sides:6})}),n.object(()=>n.at(a+.11,c+1.8,u+1.1,{rot:90},()=>$h(n,.9,.7,["toy_yellow","toy_red","toy_blue"])));let m={a:[a+1.6,c+1.6],b:[h+.6,c+1.3],c:[o-1.1,c+1],d:[a+1,c+.7],e:[h-.5,c+.6]},v=([y,M],b,_={})=>n.object(()=>n.at(y,M,u,_,b));if(p("curtains",()=>n.object(()=>n.at(h-.35,l-.171,u+1.14,()=>{let y=d-u-1.65;n.box(-1.09,-.034,0,1.09,.074,y,"wood_light");for(let M of[-.68,.018])n.box(M,-.045,.068,M+.662,-.028,y-.07,"glass");n.cylX(-1.26,1.26,-.139,y,.02,"wood_dark",{sides:8});for(let M of[-.909,.909])n.at(M,-.139,-.061,()=>sa(n,.523,y+.061))}))),i==="nursery")v([h,c+1.4],()=>Qr(n,3,1.8)),p("crib",()=>v(m.a,()=>jh(n),{scale:1.15})),p("toys",()=>v(m.b,()=>Cr(n),{scale:1.5})),p("stroller",()=>v(m.c,()=>io(n),{rot:-30,scale:1.2})),v([o-.7,l-.7],()=>Ye(n,"monstera",1.3,f));else if(i==="studio")p("drawing_desk",()=>v(m.a,()=>Zh(n),{scale:1.2})),p("bookshelf",()=>v([o-1,c+2.2],()=>eo(n,1,f),{scale:1.1})),p("laptop",()=>v(m.b,()=>{n.box(-.4,-.3,0,.4,.3,.55,"wood"),n.at(0,0,.55,{scale:1.3},()=>so(n))})),v([o-.6,c+.6],()=>Ye(n,"snake",1.3,f,"pot_white"));else if(i==="kitchen")n.object(()=>{n.box(a+.1,c+2.2,u,o-.1,c+2.8,u+.9,"cabinet"),n.box(a+.1,c+2.17,u+.9,o-.1,c+2.83,u+.96,"counter_top")}),p("espresso_machine",()=>n.object(()=>n.at(h+.8,c+2.45,u+.96,{scale:1.5},()=>to(n)))),v([h-.6,c+1.1],()=>{n.box(-.8,-.5,.7,.8,.5,.76,"wood");for(let[y,M]of[[-.7,-.4],[.7,-.4],[-.7,.4],[.7,.4]])n.box(y-.03,M-.03,0,y+.03,M+.03,.7,"wood_dark");n.cyl(0,0,.76,.12,.2,"ceramic",{sides:8})});else if(i==="gym")p("treadmill",()=>v(m.a,()=>Yh(n),{scale:1.2})),p("medals",()=>v([o-1,c+2.4],()=>Rr(n),{scale:1.1})),v(m.e,()=>n.box(-.6,-.3,0,.6,.3,.02,"ribbon_blue"));else if(i==="bedroom"){v([h,c+1.6],()=>jp(n,1.7,2));for(let y of[-1,1])v([h+y*1.25,c+2.3],()=>{n.box(-.25,-.2,0,.25,.2,.5,"wood_dark"),n.cyl(0,0,.5,.1,.3,"lamp",{r2:.05,sides:8})})}else v([h-.35,c+2.2],()=>Qo(n,s.some(y=>y.kind==="tall_cabinets")?1.98:2.6)),v([h,c+1.1],()=>Qr(n,3.4,1.8)),v([h,c+1.1],()=>ta(n),{}),p("tall_cabinets",()=>n.object(()=>n.at(o-1.06,c+2.36,u,{rot:-90},()=>ia(n,1.6,d-u-.1,f)))),p("bookshelf",()=>v([a+.85,c+1.9],()=>eo(n,1,f),{scale:1.1,rot:24})),x.includes("bookshelf")||v([a+.5,c+1.4],()=>ea(n),{rot:-20});let w=[[a+1.25,c+.65],[h+1.2,c+.55],[o-.6,c+1.7]];i==="nursery"&&w.shift();for(let y of["cat","dog","camera","tripod","guitar","toys","laptop","network_cabinet"])for(;w.length&&s.some(M=>M.kind===y);){let[M,b]=w.shift();if(p(y,_=>v([M,b],()=>({cat:()=>ra(n,_.coat),dog:()=>qs(n,_.coat),camera:()=>n.at(0,0,0,()=>Tr(n)),tripod:()=>Tr(n),guitar:()=>oa(n),toys:()=>Cr(n),laptop:()=>{n.box(-.35,-.3,0,.35,.3,.5,"wood"),n.at(0,0,.5,{scale:1.3},()=>so(n))},network_cabinet:()=>na(n)})[y](),{scale:y==="dog"?1.2:y==="cat"?1.3:1.1,rot:y==="dog"||y==="cat"?-62:0})),y!=="cat"&&y!=="dog")break}return g("ceiling_light"),g("window_wall"),x}var Mm=n=>(n?.parts||[]).some(t=>["crib","toys","stroller","dog"].some(e=>Xe(t,e)));function bm(n,t,e){let{main:i,extras:s}=t,r=s.beach?In(0,1):null,{seed:a,b:o,ctx:c,lines:l}=Yn(n,e,s.beach?{sea:!0,seaAt:(U,st)=>r.seaAt(U,st)}:{});l.push(...t.lines,"\u5927\u5C4B \xB7 \u5BB6\u91CC\u6709\u5B69\u5B50\u6216\u72D7\uFF1A\u4E00\u680B\u5E26\u9662\u5B50\u7684\u623F\u5B50");let u=c.rand("house"),d=s.street||null,f=!!s.snow_mountain,h=!!s.forest,g=!!s.meadow,x=s.beach?In(a,_e(ve(s.beach.parts||[])[0]?.count||1)):null,p=(U,st,mt=0)=>!!x&&x.signed(U,st)<mt,m=U=>(u()-.5)*U,v=ve(i.parts||[]),w=v,y=Math.max(1,w.length),M=y<=4?Math.min(2,y):3,b=Math.ceil(y/M),_=M===3?4.2:5.6,S=4.8,A=2.55,T=U=>Math.min(M,Math.max(1,w.length-U*M)),C=-10.6+m(1),P=C+_*M,F=1.6+m(.8),R=F+S,z=St+.35,H=ti(),X=[];H.add((C+P)/2,(F+R)/2-.6,P-C+.6,S+1.6,"\u623F\u5B50"),H.add((C+P)/2+1.5,F-3.2,P-C+3,3.2,"\u770B\u8FDB\u5C4B\u91CC\u7684\u90A3\u4E00\u7247");let ht=Ke([[(C+P)/2-1,F-1,0],[(C+P)/2-1.6,-3.6,0],[(C+P)/2+.6,-7.6,0],[(C+P)/2+.2,-Zt,0]],.3),q=U=>ht.reduce((st,mt)=>Math.abs(mt[1]-U)<Math.abs(st[1]-U)?mt:st),at=[-3+m(2),10.4],J=f?7+.5*_e(ve(s.snow_mountain.parts||[])[0]?.count||1):2.4,ot=x?null:{x:7.6+m(.8),y:-7.4+m(.6),rx:2.8,ry:1.9,level:-.12},pt=d?{x0:Math.max(P+1.2,2.4),x1:11.4,y0:2.2}:null;pt&&(H.add((pt.x0+pt.x1)/2,4.6,pt.x1-pt.x0,5,"\u697C"),H.add((pt.x0+pt.x1)/2,1.2,pt.x1-pt.x0,1.6,"\u697C\u524D"));let ct=[...f?[{x:at[0]+2.4,y:at[1]-2.8,w:3.6,d:2.6,key:"ledge"}]:[{x:6.6,y:9.4,w:3.4,d:2.6,key:"back"}],{x:-8.6,y:-7.4,w:3.4,d:2.6,key:"yardL"},...ot?[]:[{x:.6,y:-8.6,w:3.4,d:2.6,key:"yardR"}]].filter(U=>H.free(U.x,U.y,.5)&&!p(U.x,U.y,1.6)),Et=Bn(c,[...nn(i),...Object.values(s).flatMap(nn)],ct,l);for(let{slot:U}of Et)H.add(U.x,U.y,U.w+.6,U.d+.6,"landmark"),X.push(U.key==="ledge"?U:{x:U.x,y:U.y,w:U.w+.4,d:U.d+.4,h:.18});let ut=[{kind:"stroller",y:-4.4,dx:.63,word:"\u63A8\u8F66\u505C\u5728\u9662\u5B50\u7684\u5C0F\u8DEF\u8FB9",opt:{rot:-16,scale:1.25},draw:()=>io(o)},{kind:"toys",y:-6.6,dx:3,word:"\u73A9\u5177\u644A\u5728\u8349\u5730\u4E0A\u7684\u4E00\u5757\u6BEF\u5B50\u4E0A",draw:()=>{o.box(-1,-.75,0,1,.75,.04,"bedding_blue");for(let U=0;U<4;U++)for(let st=0;st<3;st++)(U+st)%2&&o.box(-1+U*.5,-.75+st*.5,.04,-.5+U*.5,-.25+st*.5,.05,"bedding");o.at(.1,0,.05,{scale:1.4},()=>Cr(o))}},{kind:"dog",y:-3.9,dx:-2.2,word:"\u72D7\u5728\u9662\u5B50\u91CC",opt:{rot:-49,scale:1.3},draw:U=>qs(o,U.coat)}],xt=[];for(let U of ut){let st=v.find(L=>Xe(L,U.kind));if(!st)continue;let mt=q(U.y),_t=mt[0]+U.dx,N=mt[1];!H.free(_t,N,.6)||ot&&Math.hypot((_t-ot.x)/ot.rx,(N-ot.y)/ot.ry)<1.4||p(_t,N,1.2)||(H.add(_t,N,2,1.6,U.kind),U.kind!=="dog"&&X.push({x:_t,y:N,w:2.12,d:1.65,h:.16}),xt.push({...U,x:_t,y:N,part:ce(st),item:st.items.find(L=>L.kind===U.kind)}))}let W=(U,st)=>{let mt=J*ae(R-.4,11.6,st)*(.8+Bt(U*.25,st*.25,a+4)*.4);return f&&(mt=Math.max(mt,J*Math.exp(-(((U-at[0])/5.4)**2+((st-at[1])/3.6)**2))*ae(R-1,R+1.4,st))),mt},$=(U,st)=>.16+(Bt(U*.2,st*.2,a+2)-.5)*.16+W(U,st);for(let U of X)U.key==="ledge"&&(U.h=Math.max(1.2,$(U.x,U.y+.7)*.8),U.edge=.5);X.push({x:(C+P)/2,y:(F+R)/2,w:P-C+.8,d:S+.8,h:.2,edge:.9});let Q=ot?ci([[ot.x+ot.rx*.6,ot.y+ot.ry*.5],[10.4,-5.8],[Zt+.2,-5.4]],$,{level:ot.level}):null,lt=(U,st)=>{let mt=Nn($(U,st),U,st,X);return ot&&(mt=bs(mt,U,st,ot),mt=li(mt,U,st,Q,{inner:.2,outer:.55})),x&&(mt=Ni(mt,U,st,x,a)),Math.max(x?-1.2:-.6,mt)};Jn(o,{peak:f?J:0});let Ct=Kn(o,{height:lt,ground:(U,st,mt,_t,N,L)=>{let it=mt-St;if(x){let Tt=Ui(U,st,x,a);if(Tt)return Tt}if(ot){let Tt=Math.hypot((U-ot.x)/ot.rx,(st-ot.y)/ot.ry);if(Tt<1)return"mrock";if(Tt<1.14)return"sand"}return Q&&we(U,st,Q)<.32?"mrock":f&&it>J*.4+(Bt(U*.8,st*.8,a)-.5)*.8?"mountain_scene":L<.72?"mrock":we(U,st,ht)<.45?"path":st>R&&h?Bt(U*.55,st*.55,a+12)>.64?"leaf_litter":"forest_floor":(g||st<F-1.2)&&Bt(U*.3,st*.3,a+13)>(g?.5:.7)?["carpet_yellow","carpet_pink","carpet_blue"][Math.min(2,Math.floor(Bt(U*.12,st*.12,a+14)*3))]:Bt(U*.6,st*.6,a+11)>.7?"leaf_light_ground":"grass"},cut:x?(U,st,mt)=>mt>St+1.2?"mrock_cut":x.signed(U,st)<.3?"sea_floor_mid":mt>-.35?"soil_top":"soil_b":(U,st,mt)=>mt>St+1.2?"mrock_cut":"soil_top",base:x?-en:0,mats:["grass","sand","mrock","mrock_cut","soil_top","leaf_light_ground","path","forest_floor","leaf_litter","carpet_yellow","carpet_pink","carpet_blue",...f?["mountain_scene"]:[],...x?Oi:[]]}),Gt=o.M.length,Dt=v.flatMap(U=>(U.items||[]).filter(st=>la.has(st.kind)&&!xt.some(mt=>mt.kind===st.kind)).map(st=>({...st,part:ce(U)}))),Vt=h0(Dt,w.length),Z=Vt.map(()=>[]);for(let U of Dt){let st=l0(U,Vt),mt=st?Vt.indexOf(st):-1;mt<0&&(mt=st?Vt.indexOf("living"):(Z.findIndex(_t=>_t.length<3)+1||1)-1),Z[Math.max(0,mt)].push(U)}o.object(()=>{o.box(C-.2,F-.5,St,P+.2,R+.2,z-.12,"stone_wall"),o.box(C-.3,F-.6,z-.16,P+.3,R+.3,z-.1,"stone_trim")});let yt=U=>z+(U+1)*A-.2;Vt.forEach((U,st)=>{let mt=Math.floor(st/M),_t=st%M,N=T(mt),L=(P-C)/N,it={rail:mt?i.key+"-rail-"+mt:null,x0:C+_t*L,x1:C+(_t+1)*L,y0:F,y1:R,zf:z+mt*A,zc:z+mt*A+A-.2},Tt=Z[st],G=[...new Set(Tt.map(Mt=>Mt.part))],Y=f0(o,c,it,U,Tt,c0[(st+Math.floor(a%4))%4]);l.push(`\u5927\u5C4B \xB7 ${mt===0?"\u697C\u4E0B":b>2?`${mt+1} \u697C`:"\u697C\u4E0A"}${N===1?"":_t===0?"\u5DE6\u8FB9":_t===N-1?"\u53F3\u8FB9":"\u4E2D\u95F4"}\u662F${lo[U]}${Y.length?`\uFF0C\u6446\u4E86 ${Y.join("\u3001")}\uFF08\u6765\u81EA ${G.join("\u3001")}\uFF09`:""}`);for(let Mt of Tt)l.push(`\u5927\u5C4B \xB7 ${Mt.part}\uFF1A${Mt.kind} \u5728${lo[U]}\u91CC\u6CA1\u6709\u4F4D\u7F6E\uFF0C\u5148\u4E0D\u6446`)}),o.object(()=>{for(let Tt=0;Tt<b;Tt++){let G=yt(Tt);o.box(C-.08,F-.08,G,P+.08,R+.08,G+.32,Tt<b-1?"stone_trim":"cream");let Y=(P-C)/T(Tt);for(let Mt=1;Mt<T(Tt);Mt++)o.box(C+Mt*Y-.08,F,z+Tt*A,C+Mt*Y+.08,R,G,"cream")}for(let Tt=1;Tt<b;Tt++)o.cover({key:i.key+"-rail-"+Tt},()=>Pn(o,C+.2,F+.05,P-.2,F+.05,z+Tt*A,{h:.7,every:.6,mat:"white"}));let U=yt(b-1)+.32;o.box(P,F,z-.12,P+.14,R,U,"cream"),o.box(C-.14,F,z-.12,C,R,U,"cream"),o.box(C-.14,R,z-.12,P+.14,R+.14,U,"cream");let st=P-C,mt=R-F,_t=(C+P)/2,N=(F+R)/2,L=Math.max(2,Math.round(st/2.8));for(let Tt=0;Tt<b;Tt++){let G=z+Tt*A+.8;for(let Y of[-1,1])for(let Mt of[F+1.3,F+3.3])o.at(Y>0?P+.14:C-.14,Mt,G,Y*90,()=>Je(o,0,0,1,1.1,Y>0));for(let Y=0;Y<L;Y++)o.at(C+(Y+.5)*st/L,R+.14,G,180,()=>{Je(o,0,0,1,1.1,(Y+Tt)%3===0),Tt>0&&Y%2===0&&o.at(0,-.18,-.12,()=>o.balcony(1.36,.36,.53,"stone_trim",{rail:"wood_dark",posts:5}))})}let it=.56*1.9/(mt+.55);o.at(_t,N+.025,U-it,()=>o.gableRoof(st+1.16,mt+1.11,1.9+it,"roof_red",{ridge:"x",end:"cream"}));for(let Tt of[-1,1])o.at(Tt>0?P+.44:C-.44,N,U+.38,Tt*90,()=>{o.at(0,-.048,0,()=>o.facade(.92,.096,.62,"cream",{bays:1,back:!1,trim:"wood_dark",transom:!1}))});o.box(P-1.8,F+2.6,U+.6,P-1.2,F+3.2,U+2.4,"brick"),o.box(P-1.88,F+2.52,U+2.4,P-1.12,F+3.28,U+2.5,"stone_trim"),o.at(_t-1,F-.7,St,()=>o.stairs(1.2,.4,z-.24-St,"stp_steps",{levels:2}))}),o.object(()=>fi(o,P+.2,F+.2,P+.2,R-.2,yt(b-1)+.3,u,{out:[1,0],every:.5,min:.8,max:2.6})),o.tag(Gt,i,"house",{angle:-33}),o.actor("smoke",{at:[P-1.5,F+2.9,yt(b-1)+.32+2.8],count:12}),o.actor("motes",{box:[C+.3,F+.3,z+.3,P-.3,F+2.8,z+b*A-.4],count:30}),o.object(()=>{let U=-Zt+1.1;for(let st=-Zt+.5;st<(ot?ot.x-ot.rx-.4:4);st+=.5)Math.abs(st-((C+P)/2+.2))<.8||p(st,U,.5)||(o.box(st-.05,U-.03,Ct(st,U)-.05,st+.05,U+.03,Ct(st,U)+.7,"white"),o.pyramid(st-.05,U-.03,st+.05,U+.03,Ct(st,U)+.7,.08,"white"));for(let st of[.25,.55])o.box(-Zt+.5,U-.02,St+st,(C+P)/2-.6,U+.03,St+st+.06,"white")});let kt=c.rand("house-veg");o.object(()=>{for(let U=0;U<18;U++){let st=U/17,[mt,_t]=ht[Math.floor(st*(ht.length-1))];o.cyl(mt+(kt()-.5)*.2,_t,Ct(mt,_t)-.02,.22,.06,"stp_col",{sides:8})}});for(let U of xt)o.feature(U.item,U.kind,()=>o.object(()=>o.at(U.x,U.y,Ct(U.x,U.y)-.004,U.opt||{},()=>U.draw(U.item))),{angle:U.kind==="stroller"?-32:-18}),l.push(`\u5927\u5C4B \xB7 ${U.part}\uFF1A${U.kind} \u2192 ${U.word}`);ot&&(ws(o,c,ot,Ct,{koi:3,outlet:Q[0]}),mn(o,Q,.4),hi(o,"right",Q[Q.length-1][1],St+Q[Q.length-1][2],{w:.8})),x&&Qn(o,c,{coast:x,zAt:Ct,seed:a}),pt&&ei(o,c,d,{...pt,z:Ct((pt.x0+pt.x1)/2,pt.y0+1)},{lines:l});for(let{m:U,slot:st}of Et)c.placeLandmark(U.name,{...st,z:st.key==="ledge"?St+st.h+.04:St+.18},U.part,U.item);for(let{slot:U}of Et.filter(st=>st.slot.key==="ledge"))o.object(()=>{let st=U.x-U.w/2,mt=U.x+U.w/2,_t=U.y-U.d/2;o.box(st-.1,_t-.14,St+U.h-1.4,mt+.1,_t+.05,St+U.h+.06,"stone_wall"),o.box(st,_t,St+U.h-.02,mt,U.y+U.d/2,St+U.h+.04,"paving_plaza")});let Qt=[],rt=new Set;for(let U of Object.values(s))for(let st of xn(U))U===d&&["logo_sign","mini_pc","tiny_cube","espresso_machine","laptop"].includes(st.kind)||st.kind==="ski_mountain"||rt.has(st.kind)||la.has(st.kind)||(rt.add(st.kind),Qt.push(st));for(let U of v)for(let st of U.items||[])Ge[st.kind]&&!la.has(st.kind)&&!rt.has(st.kind)&&(rt.add(st.kind),Qt.push({...st,part:U.key,partLabel:ce(U)}));let I=[{x:-5,y:-6.2,size:"big"},{x:-9.6,y:-2.6,size:"small"},{x:3.2,y:-3,size:"tall"},{x:1.6,y:-6.4,size:"small"}].filter(U=>H.free(U.x,U.y,.4)&&!p(U.x,U.y,.8));On(o,c,Qt,I,Ct,l,"\u9662\u5B50",{OUTDOOR:Ge,FIT:Sn});for(let U of I)U.used&&H.add(U.x,U.y,1.4,1.4,U.used);let E=(()=>{if(!s.track)return null;let U=Et.some(Y=>Y.slot.key==="yardL")?-6.4:-10.2,st=ot?ot.x-ot.rx-.6:4.4,mt=-Zt+1.8,_t=Math.min(F-1.4,mt+6.4),N=Math.min(2.6,(_t-mt)/2),L=(mt+_t)/2,it=Math.max(.5,(st-U)/2-N),Tt=(U+st)/2,G=[];for(let Y=0;Y<=64;Y++){let Mt=Y/64,tt=Mt*(4*it+2*Math.PI*N),At,zt;if(tt<2*it)At=Tt-it+tt,zt=L-N;else if(tt<2*it+Math.PI*N){let j=-Math.PI/2+(tt-2*it)/N;At=Tt+it+Math.cos(j)*N,zt=L+Math.sin(j)*N}else if(tt<4*it+Math.PI*N)At=Tt+it-(tt-2*it-Math.PI*N),zt=L+N;else{let j=Math.PI/2+(tt-4*it-Math.PI*N)/N;At=Tt-it+Math.cos(j)*N,zt=L+Math.sin(j)*N}G.push([At,zt,0])}return Ke(G,.4)})(),k=[],V=(U,st,mt=.5)=>H.free(U,st,mt)&&(!E||we(U,st,E)>.9)&&we(U,st,ht)>.9&&!p(U,st,1)&&(!ot||Math.hypot((U-ot.x)/ot.rx,(st-ot.y)/ot.ry)>1.25)&&(!Q||we(U,st,Q)>.7);for(let[U,st]of Te(kt,{n:h?22:f?12:9,box:[-11.4,R+.6,11.4,11.4],gap:h?1:1.6,taken:k,ok:(mt,_t)=>V(mt,_t)})){let mt=Ct(U,st)-St;He(o,U,st,Ct(U,st)-.06,f&&mt>J*.3?"snowpine":h?kt()<.45?"pine":"round":["round","birch","cypress"][Math.floor(kt()*3)],kt)}for(let[U,st]of Te(kt,{n:6,box:[-11.4,-11,11.4,F-1],gap:2.4,taken:k,ok:(mt,_t)=>V(mt,_t,.7)}))He(o,U,st,Ct(U,st)-.05,["blossom","round","fruit"][Math.floor(kt()*3)],kt);o.object(()=>{for(let[U,st]of Te(kt,{n:g?60:36,box:[-11.4,-11.4,11.4,11.4],gap:.6,taken:k,ok:(mt,_t)=>V(mt,_t,.3)}))o.at(U,st,Ct(U,st)-.03,()=>kt()<.45?Pe(o,.2+kt()*.12,3,kt):gn(o,kt,{n:5,r:.22}));for(let U of[-1,1])o.at((C+P)/2-1+U*1,F-1.1,Ct((C+P)/2,F-1.1),()=>Ye(o,"flower",1.3,kt))}),o.object(()=>o.at(-9.8,-9.6,Ct(-9.8,-9.6),()=>Un(o))),E&&(o.feature(s.track,"track",()=>o.object(()=>mi(o,E,.9,"track_red",(U,st)=>Ct(U,st)+.04))),l.push(`\u8FD0\u52A8\u573A \xB7 ${ce(s.track)}\uFF1A\u9662\u5B50\u91CC\u4E00\u5708\u8DD1\u9053`));let It=xi(o,Ct,kt,[[11.55,-1.4,"round"],[-1.8,-11.6,"blossom"],[-11,-11.6,"cypress"]],(U,st)=>!H.free(U,st,.4)||p(U,st,.8)||!!Q&&we(U,st,Q)<1);return gi(o,c.rand("rim"),Ct,(U,st)=>U==="right"&&Q&&Math.abs(st-Q[Q.length-1][1])<.9||!!x&&x.seaAt(U,st)),f&&ve(s.snow_mountain.parts||[]).some(U=>Xe(U,"ski_mountain"))&&o.actor("snow",{box:[-9,6,J*.3,4,12,J+4],count:200}),o.actor("leaves",{box:[-11,-11,.6,11,9,6],count:46}),o.actor("birds",{at:[0,0,12],r:7,count:3}),l.push(`\u5927\u5C4B\uFF1A${ce(i)} ${i.count} \u4EF6 \u2192 ${b} \u5C42\u3001${Vt.length} \u95F4\u5C4B\uFF08${Vt.map(U=>lo[U]).join("\u3001")}\uFF0C\u4E00\u5904\u4E00\u95F4\uFF09\uFF1B${It} \u68F5\u6811\u63A2\u51FA\u5E95\u5EA7${ot?"\uFF0C\u6C60\u6C34\u4ECE\u53F3\u6CBF\u6CFB\u4E0B\u53BB":""}`),Zn(o,l)}var lf=1,Lr=.5;function wm(n,t,e){let{main:i,extras:s}=t,r=s.beach?In(0,1):null,{seed:a,b:o,ctx:c,lines:l}=Yn(n,e,s.beach?{sea:!0,seaAt:(G,Y)=>r.seaAt(G,Y)}:{});l.push(...t.lines,"\u57CE\u91CC\u7684\u4E00\u5957 \xB7 \u5BB6\u91CC\u6CA1\u6709\u5B69\u5B50\u4E5F\u6CA1\u6709\u72D7\uFF1A\u4E00\u680B\u516C\u5BD3\u697C\u91CC\u7684\u4E00\u5957");let u=c.rand("flat"),d=ve(i.parts||[]),f=_e(d[0]?.count||i.count),h=s.street||null,g=!!s.snow_mountain,x=!!s.forest,p=!!s.meadow,m=s.beach?In(a,_e(ve(s.beach.parts||[])[0]?.count||1)):null,v=(G,Y,Mt=0)=>!!m&&m.signed(G,Y)<Mt,w=G=>(u()-.5)*G,y=ti(),M=[],b=Ke([[Zt+.3,4.6+w(1),0],[6.8+w(.8),1.2,0],[4.6+w(.6),-3.4,0],[3.4,-7.6,0],[3+w(.6),-Zt-.3,0]],.3),_=2.2,S=m?ge:-.1,A=G=>{let Y=null;for(let Mt of b)(!Y||Math.abs(Mt[1]-G)<Math.abs(Y[1]-G))&&(Y=Mt);return Y[0]},T=1.4,C=(G,Y)=>ae(T-.12,T+.12,Y)*(1-ae(A(Y)-_/2-1.3,A(Y)-_/2-1.1,G)),P=Math.max(1,d.length),F=P<=3?P:P===4?2:3,R=Math.ceil(P/F),z=Math.max(3+Math.min(2,Math.max(0,f-2)),R+2),H=2.4,X=Math.max(8.4,F*4.2),ht=5,q=-8.6+w(1),at=q+X,J=3+w(.4),ot=J+ht,pt=1,ct=G=>G>=pt&&G<pt+R,Et=(G,Y)=>Y===1?"":G===0?"\u5DE6\u8FB9":G===Y-1?"\u53F3\u8FB9":"\u4E2D\u95F4";y.add((q+at)/2,(J+ot)/2-.5,X+.8,ht+1.6,"\u516C\u5BD3\u697C"),y.add((q+at)/2+1.4,J-2.6,X+2,2.4,"\u770B\u8FDB\u5979\u5BB6\u7684\u90A3\u4E00\u7247");let ut=h?{x0:-11.4,x1:Math.min(1.2,A(-4)-_-1.2),y0:-3.6}:null;ut&&(y.add((ut.x0+ut.x1)/2,-1.4,ut.x1-ut.x0,4.4,"\u697C"),y.add((ut.x0+ut.x1)/2,-4.3,ut.x1-ut.x0,1.4,"\u697C\u524D"));let xt=[8,9.4],W=g?7+.5*_e(ve(s.snow_mountain.parts||[])[0]?.count||1):0,$=[{x:7.8,y:8.8,w:3.4,d:2.6,key:"back"},{x:-7.8,y:-8.4,w:3.4,d:2.6,key:"park"},{x:8.6,y:-6.4,w:3,d:2.4,key:"bank"}].filter(G=>y.free(G.x,G.y,.4)&&!v(G.x,G.y,1.5)),Q=Bn(c,[...nn(i),...Object.values(s).flatMap(nn)],$,l);for(let{slot:G}of Q)y.add(G.x,G.y,G.w+.6,G.d+.6,"landmark"),M.push({x:G.x,y:G.y,w:G.w+.4,d:G.d+.4,h:G.key==="back"&&g?1.6:Lr});let lt=(G,Y)=>{let Mt=Lr+(Bt(G*.2,Y*.2,a+2)-.5)*.06+lf*C(G,Y);return g&&(Mt=Math.max(Mt,W*Math.exp(-(((G-xt[0])/4.2)**2+((Y-xt[1])/3.4)**2)))),Mt},dt=(G,Y)=>{let Mt=Nn(lt(G,Y),G,Y,M),tt=we(G,Y,b);return Mt=Math.min(Mt,S-.3+ae(_*.5,_*.5+.08,tt)*4),m&&(Mt=Ni(Mt,G,Y,m,a)),Math.max(m?-1.2:-.9,Mt)};Jn(o,{peak:W});let Pt=Ke([[(q+at)/2-1,J-.6,0],[(q+at)/2-1.4,T+.2,0],[(q+at)/2-1.4,-4.4,0],[-1,-7.4,0],[A(-7.4)-_,-7.6,0]],.3),Dt=Kn(o,{height:dt,ground:(G,Y,Mt,tt,At,zt)=>{let j=Mt-St;if(m){let Rt=Ui(G,Y,m,a);if(Rt)return Rt}let Lt=we(G,Y,b);return Lt<_*.5+.1?j<S+.05?"mrock":"stone_wall":Lt<_*.5+.9?"paving_plaza":g&&j>W*.4?"mountain_scene":zt<.6?"stone_wall":we(G,Y,Pt)<.7?"paving":G>A(Y)&&x?Bt(G*.55,Y*.55,a+12)>.64?"leaf_litter":"forest_floor":(p||Y<-5)&&Bt(G*.3,Y*.3,a+13)>(p?.5:.68)?["carpet_yellow","carpet_pink","carpet_blue"][Math.min(2,Math.floor(Bt(G*.12,Y*.12,a+14)*3))]:Bt(G*.6,Y*.6,a+11)>.7?"leaf_light_ground":"grass"},cut:m?(G,Y,Mt)=>m.signed(G,Y)<.3?"sea_floor_mid":Mt>-.35?"soil_top":"soil_b":(G,Y,Mt)=>Mt>St+1.2?"mrock_cut":"soil_top",base:m?-en:0,mats:["grass","mrock","mrock_cut","soil_top","leaf_light_ground","stone_wall","paving_plaza","paving","forest_floor","leaf_litter","carpet_yellow","carpet_pink","carpet_blue",...g?["mountain_scene"]:[],...m?Oi:[]]});mn(o,b.map(([G,Y])=>[G,Y,S]),_-.05,{canal:!0}),o.object(()=>{for(let G of[-1,1]){let Y=b.map(([Mt,tt],At)=>{let[zt,j]=b[Math.max(0,At-1)],[Lt,Rt]=b[Math.min(b.length-1,At+1)],Xt=Lt-zt,Wt=Rt-j,D=Math.hypot(Xt,Wt)||1;return[Mt-Wt/D*(_/2+.12)*G,tt+Xt/D*(_/2+.12)*G]});for(let Mt=0;Mt<Y.length;Mt+=3){let[tt,At]=Y[Mt];Math.abs(tt)<Zt-.3&&Math.abs(At)<Zt-.3&&!v(tt,At,.3)&&o.box(tt-.05,At-.05,Dt(tt,At),tt+.05,At+.05,Dt(tt,At)+.7,"metal_dark")}for(let Mt=0;Mt+3<Y.length;Mt+=3){let[tt,At]=Y[Mt],[zt,j]=Y[Mt+3];Math.abs(tt)>Zt-.3||Math.abs(j)>Zt-.3||v(tt,At,.3)||o.quad([tt,At,Dt(tt,At)+.64],[zt,j,Dt(zt,j)+.64],[zt,j,Dt(zt,j)+.7],[tt,At,Dt(tt,At)+.7],"metal_dark",[0,0,1])}}});let Vt=-2.8,Z=A(Vt);o.object(()=>Ir(o,Z-_/2-.9,Z+_/2+.9,Vt,St+Lr-.02,1.2,.45)),m?Qn(o,c,{coast:m,zAt:Dt,seed:a}):hi(o,"front",b[b.length-1][0],St+S,{w:_*.9}),o.actor("koi",{at:[A(-5),-5,St+S-.1],rx:.4,ry:1.6,count:2}),o.object(()=>_i(o,(q+at)/2-1.4,T-1.2,T+.1,St+Lr,St+Lr+lf,1.2)),o.object(()=>fi(o,-11.6,T-.2,A(T)-_-1.4,T-.2,St+Lr+lf+.02,u,{every:.45,min:.3,max:.9,skip:G=>Math.abs(G-((q+at)/2-1.4))<1}));let yt=St+Lr+lf,kt=yt+z*H,Qt=o.M.length,rt=d.flatMap(G=>(G.items||[]).filter(Y=>la.has(Y.kind)).map(Y=>({...Y,part:ce(G)}))),I=h0(rt,P),E=I.map(()=>[]),k=()=>E.reduce((G,Y,Mt)=>Y.length<E[G].length?Mt:G,0);for(let G of rt){let Y=l0(G,I),Mt=Y?I.indexOf(Y):-1;Mt<0&&(Mt=Y==="nursery"||Y==="gym"||Y==="kitchen"?-1:I.indexOf("living")),Mt<0&&!Y&&(Mt=k()),Mt>=0?E[Mt].push(G):l.push(`\u57CE\u91CC\u7684\u4E00\u5957 \xB7 ${G.part}\uFF1A${G.kind} \u5728\u8FD9\u5957\u623F\u5B50\u91CC\u6CA1\u6709\u4F4D\u7F6E\uFF0C\u5148\u4E0D\u6446`)}o.object(()=>{o.box(q,J,yt-.1,at,ot,yt+.1,"stone_trim");for(let G=0;G<z;G++){let Y=yt+G*H,Mt=Y+H;ct(G)?(o.box(q,ot-.1,Y,at,ot,Mt,"wall_side"),o.box(at-.14,J,Y,at,ot,Mt,"wall_side"),o.box(q,J,Y,q+.14,ot,Mt,"wall_side")):o.box(q,J,Y,at,ot,Mt,G===0?"cream":"wall_side"),o.box(q-.06,J-.06,Mt-.12,at+.06,ot+.06,Mt+.04,"stone_trim")}for(let[G,Y,Mt,tt]of[[q-.04,J-.04,at+.04,J+.16],[q-.04,ot-.16,at+.04,ot+.04],[q-.04,J+.16,q+.16,ot-.16],[at-.16,J+.16,at+.04,ot-.16]])o.box(G,Y,kt,Mt,tt,kt+.51,"stone_trim"),o.box(G,Y,kt+.51,Mt,tt,kt+.6,"cream");o.box(q,J,kt,at,ot,kt+.05,"membrane")});let V=(q+at)/2-1.4;for(let G=0;G<z;G++){if(ct(G)){for(let tt of[J+1.4,J+3.4])o.at(at,tt,yt+G*H+.6,90,()=>Je(o,0,0,.8,1.1,!1));continue}let Y=yt+G*H,Mt=Math.round(X/2.1);for(let tt=0;tt<Mt;tt++){let At=q+(tt+.5)*(X/Mt),zt=u()<.45;o.object(()=>o.at(At,J,Y+.6,()=>{if(!(G===0&&Math.abs(At-V)<1.05)&&(Je(o,0,0,.9,1.1,zt,{frame:"white",sill:"stone_trim"}),G>0&&tt%2===0&&(o.at(0,-.35,-.1,()=>o.balcony(1.6,.7,.65,"stone_trim",{posts:6,slabHeight:.1})),Ye(o,"flower",.9,u)),G>0&&tt%2===1&&u()<.6&&o.at(.75,-.02,.1,{scale:.8},()=>yc(o)),G>0&&tt===3&&u()<.7))for(let j=0;j<3;j++)o.box(-.5+j*.32,-.72,.65,-.3+j*.32,-.7,1.05,["toy_blue","white","flower_pink"][j])}))}for(let tt of[J+1.4,J+3.4])o.object(()=>o.at(at,tt,Y+.6,{rot:90},()=>Je(o,0,0,.8,1.1,u()<.4,{frame:"white",sill:"stone_trim"})))}let It=c.rand("flat-back");for(let G=0;G<z;G++){let Y=yt+G*H,Mt=Math.round(X/2.1);for(let tt=0;tt<Mt;tt++)o.object(()=>o.at(q+(tt+.5)*(X/Mt),ot,Y+.6,{rot:180},()=>Je(o,0,0,.9,1.1,It()<.4,{frame:"white",sill:"stone_trim"})));for(let tt of[J+1.4,J+3.4])o.object(()=>o.at(q,tt,Y+.6,{rot:-90},()=>Je(o,0,0,.8,1.1,It()<.4,{frame:"white",sill:"stone_trim"})))}o.object(()=>o.at(V,J,yt,()=>{Sr(o,1,2),o.at(0,-.28,2.02,()=>o.hipRoof(1.72,.56,.21,"teal",{trim:"stone_trim"}))})),o.object(()=>o.at(at-.1,J+.3,yt,{rot:90},()=>Xh(o,z*H))),o.object(()=>{o.at(q+1.6,ot-1.4,kt+.05,()=>qh(o));for(let G=0;G<4;G++)o.box(q+3.4+G*.45,J+1.6,kt+.9,q+3.75+G*.45,J+1.64,kt+1.35,["white","toy_yellow","bedding_blue","white"][G]);o.box(q+3.2,J+1.6,kt+1.34,q+5.4,J+1.62,kt+1.36,"metal_dark");for(let G of[at-1,at-1.8])o.at(G,J+.6,kt+.05,()=>Ye(o,"monstera",1.2,u))}),I.forEach((G,Y)=>{let Mt=Math.floor(Y/F),tt=Y%F,At=Math.min(F,I.length-Mt*F),zt=X/At,j=yt+(pt+Mt)*H,Lt={rail:i.key+"-rail-"+Mt,x0:q+.14+tt*zt,x1:q+(tt+1)*zt-(tt===At-1?.14:0),y0:J,y1:ot-.1,zf:j+.12,zc:j+H-.12},Rt=E[Y],Xt=[...new Set(Rt.map(D=>D.part))],Wt=f0(o,c,Lt,G,Rt,c0[(Y+1+a%3)%4]);l.push(`\u57CE\u91CC\u7684\u4E00\u5957 \xB7 ${z} \u5C42\u516C\u5BD3\u697C\u7684\u7B2C ${pt+Mt+1} \u5C42\u5256\u5F00\uFF0C${Et(tt,At)}\u662F${lo[G]}${Wt.length?`\uFF0C\u6446\u4E86 ${Wt.join("\u3001")}\uFF08\u6765\u81EA ${Xt.join("\u3001")}\uFF09`:""}`);for(let D of Rt)l.push(`\u57CE\u91CC\u7684\u4E00\u5957 \xB7 ${D.part}\uFF1A${D.kind} \u5728${lo[G]}\u91CC\u6CA1\u6709\u4F4D\u7F6E\uFF0C\u5148\u4E0D\u6446`);tt&&o.object(()=>o.box(Lt.x0-.07,J,Lt.zf-.12,Lt.x0+.07,ot,Lt.zc+.12,"cream"))});for(let G=0;G<R;G++)o.cover({key:i.key+"-rail-"+G},()=>o.object(()=>Pn(o,q+.2,J+.04,at-.2,J+.04,yt+(pt+G)*H+.12,{h:.6,every:.5,mat:"white"})));o.tag(Qt,i,"flat",{angle:-26}),o.actor("motes",{box:[q+.3,J+.3,yt+pt*H+.4,at-.3,J+2.6,yt+(pt+R)*H-.4],count:24*R}),ut&&ei(o,c,h,{...ut,z:St+Lr},{lines:l});for(let{m:G,slot:Y}of Q)c.placeLandmark(G.name,{...Y,z:Dt(Y.x,Y.y)},G.part,G.item);let U=[],st=new Set;for(let G of[i,...Object.values(s)])for(let Y of xn(G))la.has(Y.kind)||Y.kind==="ski_mountain"||st.has(Y.kind)||G===h&&["logo_sign","mini_pc","tiny_cube"].includes(Y.kind)||(st.add(Y.kind),U.push(Y));let mt=[{x:-4.6,y:-7.2,size:"big"},{x:8.8,y:-1.4,size:"small"},{x:-10.2,y:-5.6,size:"tall"},{x:9.6,y:3,size:"big"}].filter(G=>y.free(G.x,G.y,.4)&&!v(G.x,G.y,.8)&&we(G.x,G.y,b)>2.4);On(o,c,U,mt,Dt,l,"\u57CE\u91CC",{OUTDOOR:Ge,FIT:Sn});for(let G of mt)G.used&&y.add(G.x,G.y,1.4,1.4,G.used);let _t=c.rand("flat-veg"),N=[],L=(G,Y,Mt=.5)=>y.free(G,Y,Mt)&&we(G,Y,b)>_*.5+1.2&&we(G,Y,Pt)>.9&&!v(G,Y,1)&&Math.abs(Y-T)>.7,it=[A(-1)-_-2.6,-1];y.free(it[0],it[1],1)&&(o.object(()=>o.at(it[0],it[1],Dt(...it)-.04,()=>sf(o,_t,{h:5.2,spread:2.4}))),N.push(it),y.add(it[0],it[1],1.6,1.6,"\u6995\u6811"));for(let[G,Y]of Te(_t,{n:x?18:8,box:[3,-11.4,11.4,11.4],gap:x?1.1:1.8,taken:N,ok:(Mt,tt)=>L(Mt,tt)&&Mt>A(tt)}))He(o,G,Y,Dt(G,Y)-.05,x?_t()<.5?"pine":"round":g&&Dt(G,Y)-St>1.5?"snowpine":["round","blossom","palm"][Math.floor(_t()*3)],_t);for(let[G,Y]of Te(_t,{n:6,box:[-11.4,-11.4,1,-4.6],gap:2.2,taken:N,ok:(Mt,tt)=>L(Mt,tt,.7)}))He(o,G,Y,Dt(G,Y)-.05,["round","blossom","cypress"][Math.floor(_t()*3)],_t);for(let[G,Y]of Te(_t,{n:4,box:[-11.4,T+.8,2,11.4],gap:2,taken:N,ok:(Mt,tt)=>L(Mt,tt,.5)}))He(o,G,Y,Dt(G,Y)-.05,["round","fruit"][Math.floor(_t()*2)],_t);o.object(()=>{for(let[G,Y]of Te(_t,{n:p?56:30,box:[-11.4,-11.4,11.4,11.4],gap:.6,taken:N,ok:(Mt,tt)=>L(Mt,tt,.3)}))o.at(G,Y,Dt(G,Y)-.03,()=>_t()<.45?Pe(o,.2+_t()*.12,3,_t):gn(o,_t,{n:5,r:.22}));for(let[G,Y,Mt]of[[-6,-9.6,90],[-2.6,-6.4,0]])y.free(G,Y,.3)&&o.at(G,Y,Dt(G,Y),{rot:Mt},()=>Xs(o))});for(let G of[-6,.8,6]){let Y=A(G)-_/2-.6;y.free(Y,G,.2)&&!v(Y,G,.5)&&o.object(()=>o.at(Y,G,Dt(Y,G),()=>vs(o,2.2)))}o.object(()=>o.at(-9.8,-10,Dt(-9.8,-10),()=>Un(o))),s.track&&(o.feature(s.track,"track",()=>o.object(()=>mi(o,b.map(([G,Y])=>[G+_/2+.55,Y,0]),.7,"track_red",(G,Y)=>Dt(G,Y)+.04))),l.push(`\u8FD0\u52A8\u573A \xB7 ${ce(s.track)}\uFF1A\u6CB3\u8FB9\u4E00\u6761\u8DD1\u9053`));let Tt=xi(o,Dt,_t,[[11.55,-3.4,"round"],[-4,-11.6,"blossom"],[-11,-11.6,"cypress"]],(G,Y)=>!y.free(G,Y,.4)||v(G,Y,.8)||we(G,Y,b)<2);return gi(o,c.rand("rim"),Dt,(G,Y)=>(G==="front"?Math.abs(Y-b[b.length-1][0])<_*.7+.4:Math.abs(Y-b[0][1])<_*.7+.4)||!!m&&m.seaAt(G,Y)),o.actor("leaves",{box:[-11,-11,.6,11,9,6],count:40}),o.actor("birds",{at:[0,0,13],r:7,count:3}),l.push(`\u57CE\u91CC\u7684\u4E00\u5957\uFF1A${ce(i)} ${i.count} \u4EF6 \u2192 ${z} \u5C42\u7684\u516C\u5BD3\u697C\uFF0C${R>1?`\u7B2C ${pt+1}\u2013${pt+R} \u5C42`:`\u7B2C ${pt+1} \u5C42`}\u5256\u5F00\uFF0C\u4E00\u5904\u4E00\u95F4\uFF0C${I.length} \u95F4\u5C4B\uFF08${I.map(G=>lo[G]).join("\u3001")}\uFF09\uFF1B\u6CB3\u4ECE\u524D\u6CBF\u6CFB\u4E0B\u53BB\uFF0C${Tt} \u68F5\u6811\u63A2\u51FA\u5E95\u5EA7`),Zn(o,l)}var zi=.75;function Sm(n,t,e){let{main:i,extras:s}=t,{seed:r,b:a,ctx:o,lines:c}=Yn(n,e,{sea:!0,seaAt:(Z,yt)=>Z==="front"||yt<-3});c.push(...t.lines,"\u6E2F\u53E3\u5C0F\u9547 \xB7 \u6700\u5927\u7684\u662F\u8857\u89D2\u3001\u53E6\u4E00\u4EF6\u662F\u6D77\u8FB9\uFF1A\u697C\u6CBF\u7740\u7801\u5934\u7AD9\u6210\u4E00\u6392\uFF0C\u6B63\u9762\u671D\u6D77");let l=o.rand("harbor"),u=s.beach,d=s.room||null,f=!!s.forest,h=!!s.meadow,g=!!s.snow_mountain,x=_e(ve(u.parts||[])[0]?.count||1),p=Z=>(l()-.5)*Z,m=cm(r,[[-Zt-.3,-4.8+p(.6)],[-5,-4.2],[.6,-3.9+p(.6)],[4.6,-4.8],[8.6,-5.8-.2*x],[Zt+.3,-6.4-.2*x]]),v=1.8+p(1),w=Tc(r,7.2+p(1),-9.4+p(.6),1.9,1.4,{wob:.25,tag:77}),y=ti(),M=[],b=[6.4+p(1),9.6],_=g?7+.5*_e(ve(s.snow_mountain.parts||[])[0]?.count||1):0,S=(Z,yt)=>{let kt=m.signed(Z,yt),Qt=(Z<v?zi+ge:ge+.05+.35*ae(0,2.2,kt))+1.6*ae(1.5,14,kt)+(Bt(Z*.2,yt*.2,r+2)-.5)*.2*ae(3,6,kt);return Qt+=1.6*ae(4,11.5,yt)*(.8+Bt(Z*.25,yt*.25,r+4)*.4),g&&(Qt=Math.max(Qt,_*Math.exp(-(((Z-b[0])/4.6)**2+((yt-b[1])/3.4)**2)))),Math.min(Qt,.9+(Zt-Z)*1.6)},A=(Z,yt)=>ge-.3-.85*ae(0,3.5,-m.signed(Z,yt))+(Bt(Z*.7,yt*.7,r+43)-.5)*.2,T=Z=>m.yAt(Z)+.2,C=Math.max(...[-10,-6,-2].map(Z=>T(Z)))+2.2,P={x0:-11.2,x1:v-.6,y0:C};M.push({x:(P.x0+P.x1)/2,y:C+2.4,w:P.x1-P.x0+.6,d:5.6,h:S(-5,C-1)+.05,edge:.8}),y.add((P.x0+P.x1)/2,C+2.4,P.x1-P.x0,5.4,"\u697C"),y.add((P.x0+P.x1)/2,C-1.1,P.x1-P.x0,2,"\u6B65\u9053");let F=d?{x:5.4+p(1),y:3.4+p(.6),w:6.6,d:4.4}:null;F&&(M.push({x:F.x,y:F.y-.4,w:7.2,d:6,h:S(F.x,F.y)}),y.add(F.x,F.y-.4,7,6,"\u5C0F\u5C4B"),y.add(F.x+1.4,F.y-4.2,8,2.4,"\u770B\u8FDB\u5C0F\u5C4B\u7684\u90A3\u4E00\u7247"));let R=[{x:-6,y:9,w:3.4,d:2.6,key:"hill"},{x:w.cx,y:w.cy+.1,w:2.8,d:2.2,key:"reef"},{x:-.6,y:8.6,w:3.4,d:2.6,key:"hill2"}].filter(Z=>y.free(Z.x,Z.y,.4)),z=Bn(o,[...nn(i),...Object.values(s).flatMap(nn)],R,c);for(let{slot:Z}of z)y.add(Z.x,Z.y,Z.w+.6,Z.d+.6,"landmark"),Z.key!=="reef"&&M.push({x:Z.x,y:Z.y,w:Z.w+.4,d:Z.d+.4,h:S(Z.x,Z.y)});let H=z.some(Z=>Z.slot.key==="reef"),X=ci([[-2.6+p(1),11.4],[-3.4,7.4],[-1.55,6],[v-.45,C+6.25],[v+.12,C+5.2],[v+.13,C+2.75],[v+.1,C+1.2],[v+.4,C-.6],[v+.6,m.yAt(v+.6)-.6]],(Z,yt)=>Nn(S(Z,yt),Z,yt,M),{level:ge,wet:(Z,yt)=>m.signed(Z,yt)<0}),ht=(Z,yt)=>{let kt=m.signed(Z,yt),Qt=kt<0?A(Z,yt):Nn(S(Z,yt),Z,yt,M);Z<v&&kt>=0&&kt<.35&&(Qt=Math.max(Qt,zi+ge));let rt=w.d(Z,yt);return rt<1.3&&(Qt=Math.max(Qt,ge-.5+.85*(1-ae(.55,1.15,rt))+(Bt(Z*1.4,yt*1.4,r+45)-.5)*.25*ae(.4,.9,rt))),Qt=li(Qt,Z,yt,X,{inner:.29,outer:.87}),Math.max(-1.2,Qt)};Jn(a,{peak:_});let J=Kn(a,{height:ht,ground:(Z,yt,kt,Qt,rt,I)=>{let E=kt-St,k=m.signed(Z,yt),V=w.d(Z,yt);return V<1.3?E<ge+.02?"sea_floor_mid":V<.6&&I>.7?"grass":"mrock":E<ge+.03?k>-.9?"sea_floor":k>-2.6+(Bt(Z*.6,yt*.6,r+46)-.5)*.8?"sea_floor_mid":"sea_floor_deep":Z<v&&k<2.4&&yt<C+.2?I<.5?"stone_wall":"paving_plaza":Z>=v&&k<2.6+(Bt(Z*.7,yt*.7,r+44)-.5)*.9?"sand":we(Z,yt,X)<.32?"mrock":g&&E>_*.4?"mountain_scene":I<.72?"mrock":f&&yt>5?Bt(Z*.55,yt*.55,r+12)>.64?"leaf_litter":"forest_floor":h&&Bt(Z*.3,yt*.3,r+13)>.55?["carpet_yellow","carpet_pink","carpet_blue"][Math.min(2,Math.floor(Bt(Z*.12,yt*.12,r+14)*3))]:Bt(Z*.6,yt*.6,r+11)>.7?"leaf_light_ground":"grass"},cut:(Z,yt,kt)=>kt>St+1.2?"mrock_cut":m.signed(Z,yt)<.3?"sea_floor_mid":kt>-.35?"soil_top":"soil_b",base:-en,mats:["grass","sand","mrock","mrock_cut","soil_top","soil_b","leaf_light_ground","stone_wall","paving_plaza","sea_floor","sea_floor_mid","sea_floor_deep","forest_floor","leaf_litter","carpet_yellow","carpet_pink","carpet_blue",...g?["mountain_scene"]:[]]});Qn(a,o,{coast:{...m,loops:[m.pts.filter(([Z])=>Z>=v-.2),w.loop]},zAt:J,seed:r,avoid:(Z,yt)=>w.d(Z,yt)<1.3}),mn(a,X,.52,{banks:o.rand("harbor:brook")}),a.object(()=>{for(let Z=-11.6;Z<v-.3;Z+=.9){let yt=m.yAt(Z)+.25;a.box(Z-.05,yt-.05,St+ge+zi,Z+.05,yt+.05,St+ge+zi+.7,"metal_dark")}for(let Z=-11.6;Z+.9<v-.3;Z+=.9){let yt=m.yAt(Z)+.25,kt=m.yAt(Z+.9)+.25;a.quad([Z,yt,St+ge+zi+.64],[Z+.9,kt,St+ge+zi+.64],[Z+.9,kt,St+ge+zi+.7],[Z,yt,St+ge+zi+.7],"metal_dark",[0,0,1])}});let ot=-4.2+p(1.2),pt=m.yAt(ot)+.2,ct=-Zt+.6;a.object(()=>{a.box(ot-.7,ct,St+ge+zi-.1,ot+.7,pt,St+ge+zi,"deck");for(let Z=pt-1;Z>ct;Z-=1.6)for(let yt of[-1,1])a.cyl(ot+yt*.6,Z,J(ot+yt*.6,Z)-.1,.09,St+ge+zi-J(ot+yt*.6,Z)+.05,"wood_dark",{sides:8});a.at(ot+.4,ct+.5,St+ge+zi,()=>Un(a))}),y.add(ot,(pt+ct)/2,1.8,pt-ct,"\u6808\u6865");let Et=X.find(([,Z])=>Z<C-.5);Et&&a.object(()=>{let[Z,yt]=Et,kt=Z-1.22,Qt=Z+1.06,rt=J(kt,yt)-.075;y.add(Z+.24,yt,3.04,1.1,"\u77F3\u6865"),Ir(a,kt,Qt,yt,rt,1,.28);for(let I of[kt,Qt])a.box(I-.16,yt-.49,J(I,yt)-.16,I+.16,yt+.49,rt+.13,"bridge_stone");for(let I=0;I<3;I++){let E=Qt+.16+I*.22,k=J(E,yt)-.13;a.box(E,yt-.48,k,E+.22,yt+.48,Math.max(k+.09,rt-I*.12),"bridge_stone")}});let ut=ei(a,o,i,{...P,z:J((P.x0+P.x1)/2,C+1)},{lines:c}),xt=ve(i.parts||[]).find(Z=>Xe(Z,"espresso_machine")),W=ut.find(Z=>Z.part===xt);if(xt&&W){let Z=a.M.length;a.cover(xt,()=>a.object(()=>{for(let yt=0;yt<2;yt++){let kt=W.x0+.9+yt*1.8,Qt=C-1.1;a.at(kt,Qt,J(kt,Qt)+.02,()=>Er(a,l))}})),a.tag(Z,xt,"shop",{angle:-23}),c.push(`\u6E2F\u53E3\u5C0F\u9547 \xB7 ${ce(xt)}\uFF1A\u5496\u5561\u9986\u95E8\u53E3\u7684\u6B65\u9053\u4E0A\u6446\u51FA\u684C\u6905\u548C\u906E\u9633\u4F1E`)}let $=[];if(F){let Z=Bi(a,o,d,{...F,z:J(F.x,F.y)},{roof:"roof_grey",wall:"white"});c.push(`\u5C0F\u5C4B \xB7 ${ce(d)}\uFF1A\u5761\u4E0A\u4E00\u95F4\u5256\u5F00\u7684\u5C0F\u5C4B\uFF0C\u5C4B\u91CC\u6446\u4E86 ${[...Z.placed].join("\u3001")||"\uFF08\u6CA1\u6709\u5C4B\u91CC\u7684\u7269\u4EF6\uFF09"}`),$.push(...Z.left)}for(let{m:Z,slot:yt}of z)o.placeLandmark(Z.name,{...yt,z:yt.key==="reef"?St+ge+.33:J(yt.x,yt.y)},Z.part,Z.item);let Q=[],lt=new Set;for(let Z of[i,...Object.values(s)])for(let yt of xn(Z))Z===d&&wn.has(yt.kind)||Z===i&&["logo_sign","mini_pc","tiny_cube","espresso_machine","laptop"].includes(yt.kind)||yt.kind==="ski_mountain"||lt.has(yt.kind)||(lt.add(yt.kind),Q.push(yt));for(let Z of $)!lt.has(Z.kind)&&Ge[Z.kind]&&(lt.add(Z.kind),Q.push(Z));let dt=Z=>v+1.4+Z*(Zt-v-2.4),Pt=[[.15,"small"],[.4,"big"],[.62,"small"],[.85,"tall"],[.28,"small"]].map(([Z,yt])=>{let kt=dt(Z),Qt=m.yAt(kt)+1.3;return{x:kt,y:Qt,size:yt}}).filter(Z=>y.free(Z.x,Z.y,.3));Pt.push({x:ot-1.6,y:ct+1.4,z:St+ge-.12,size:"water"},{x:-9.4,y:6.6,size:"big"}),On(a,o,Q,Pt,J,c,"\u6D77\u8FB9",{OUTDOOR:Ge,FIT:Sn});for(let Z of Pt)Z.used&&y.add(Z.x,Z.y,Z.clearance||1.4,Z.clearance||1.4,Z.used);let Ct=o.rand("harbor-veg"),Gt=[],Dt=(Z,yt,kt=.5)=>y.free(Z,yt,kt)&&m.signed(Z,yt)>1&&we(Z,yt,X)>.8&&w.d(Z,yt)>1.3;for(let[Z,yt]of Te(Ct,{n:3+x,box:[v+.8,-9,11.4,0],gap:1.8,taken:Gt,ok:(kt,Qt)=>Dt(kt,Qt,.4)&&m.signed(kt,Qt)<3.6}))He(a,Z,yt,J(Z,yt)-.05,"palm",Ct);He(a,w.cx+(H?-1.1:0),w.cy+(H?.8:0),J(w.cx+(H?-1.1:0),w.cy+(H?.8:0))-.05,"palm",Ct,.8);for(let[Z,yt]of Te(Ct,{n:f?24:12,box:[-11.4,C+5.4,11.4,11.4],gap:f?1:1.6,taken:Gt,ok:(kt,Qt)=>Dt(kt,Qt)})){let kt=J(Z,yt)-St;He(a,Z,yt,J(Z,yt)-.06,g&&kt>_*.3?"snowpine":f?Ct()<.5?"pine":"round":["round","blossom","cypress","palm"][Math.floor(Ct()*4)],Ct)}a.object(()=>{for(let[Z,yt]of Te(Ct,{n:34,box:[-11.4,-6,11.4,11.4],gap:.6,taken:Gt,ok:(kt,Qt)=>Dt(kt,Qt,.3)}))a.at(Z,yt,J(Z,yt)-.03,()=>Ct()<.5?Pe(a,.2+Ct()*.12,3,Ct):gn(a,Ct,{n:5,r:.22}));for(let[Z,yt]of Te(Ct,{n:8,box:[v,-10,11.4,-2],gap:1,taken:Gt,ok:(kt,Qt)=>y.free(kt,Qt,.3)&&Math.abs(m.signed(kt,Qt))<.8}))a.sphere(Z,yt,J(Z,yt)+.05,.18+Ct()*.2,"rock_garden",{sx:1.3,sz:.6,segs:8,rings:5})});for(let Z of[-9.6,-6.2,-2.8]){let yt=C-1.9,kt=W&&Z>W.x0-.6&&Z<W.x1+.6;a.cover(kt&&xt,()=>a.object(()=>a.at(Z,yt,J(Z,yt),()=>vs(a,2.2))))}let Vt=xi(a,J,Ct,[[11.55,1.6,"palm"],[11.5,7,"round"],[-11,11.5,"cypress"]],(Z,yt)=>!y.free(Z,yt,.4)||m.signed(Z,yt)<.8);return gi(a,o.rand("rim"),J,(Z,yt)=>Z==="front"||yt<m.pts[m.pts.length-1][1]+.9),a.actor("birds",{at:[0,-2,12],r:7,count:4}),a.actor("leaves",{box:[-11,-3,.8,11,10,5],count:30}),c.push(`\u6E2F\u53E3\u5C0F\u9547\uFF1A${ce(i)} ${i.count} \u4EF6 \u2192 ${ut.length} \u680B\u697C\u6CBF\u7801\u5934\u4E00\u6392\uFF1B${ce(u)} ${u.count} \u4EF6 \u2192 \u6D77\u5360\u524D\u9762\u4E09\u5206\u4E4B\u4E00\uFF0C${3+x} \u68F5\u68D5\u6988\uFF1B${Vt} \u68F5\u6811\u63A2\u51FA\u5E95\u5EA7`),Zn(a,c)}function Em(n,t,e){let{main:i,extras:s}=t,{room:r,meadow:a,street:o,beach:c,track:l,snow_mountain:u}=s,d=k=>_e(ve(k?.parts||[])[0]?.count||k?.count||1),f=c&&In(0,d(c)),{b:h,ctx:g,seed:x,lines:p}=Yn(n,e,f?{sea:!0,seaAt:f.seaAt}:{});p.push(...t.lines);let m=g.rand("forest"),v=c&&In(x,d(c)),w=3.8+.48*d(i)+(u?1.4+.44*d(u):0),y={x:3.25,y:-8.28,rx:3.25,ry:2.21,level:-.08},M=(k,V)=>v?v.signed(k,V):(Math.hypot((k-y.x)/y.rx,(V-y.y)/y.ry)-1)*y.ry,b=[],_=ti();function S(k,V,It,U,st,mt=1.16){let _t={x:k,y:V,w:It,d:U,h:st,edge:mt};return b.push(_t),_.add(k,V,It,U),_t}let A=r&&S(-7.1,.67,7.75,6.38,1.23);A&&_.add(-5.4,-3.4,7.94,2.2);let T=o&&S(6.74,6.26,9.98,6.06,2.56),C=S(5.82,v?.81:-.31,6.3,4.58,.86),P=(a||l)&&S(v?-8.02:-6.57,-7.76,v?6.22:l?9.43:8.32,l?6.16:5.65,.35),F=S(.52,-1.15,4.51,1.56,.79,.96),R=[{x:-5.22,y:8.94,h:w*.83,key:"ridge"},{x:6.31,y:T?10.56:8.39,h:T?3.42:w*.59,key:"east"},{x:-9.52,y:6.58,h:2.94,key:"west"}].map(k=>({...k,w:3.4,d:2.6})),z=Bn(g,[i,...Object.values(s)].flatMap(nn),R,p);for(let{slot:k}of z)S(k.x,k.y,k.w+.33,k.d+.32,k.h);let H=k=>9.46+1.08*Math.sin(k*.48+x%7),X=(k,V)=>Math.exp(-k*k-V*V),ht=(k,V)=>{let It=w*X((k+4.62)/8.4,(V-H(k))/4.78)+w*.54*X((k-8)/6.25,(V-9)/4.72),U=Bt(k*.27,V*.28,x+45)-.5,st=(It+.8*U)*ae(0,7,V),mt=.11+ae(-10,7,V)*1.03+.18*U+.68*X((k+10)/5,(V+2)/4);return Nn(mt+st,k,V,b)},q=m()*1.1-.48,at=[[-.8,10.2],[.2,9.4],[1.03,8.33],[.36,6.93],[-1.37,5.5],[-1.32+q,4.2],[-.98,3.05],[.38,1.68],[.58,.62],[.52,-1.5],[-.08,-2.91],[.32,-3.86],[2.1,-5.2],[3.3,-6.87]],J=ci(at,ht,{level:v?ge:y.level,wet:(k,V)=>M(k,V)<.15}),ot=v?null:ci([[y.x,-9.98],[y.x,-Zt]],ht,{level:y.level,wet:()=>!0}),pt=[[[-9.75,-9.78],[-7.84,-5.22],[-5.08,-3.21],[-2.46,-2.37],[-1.52,-1.15],[2.56,-1.15],[4.13,C.y]],[[-2.46,-2.37],[-2.27,1.56],[-3.35,4.28],[-5.88,5.39],[-5.2,7.91]],[[4.14,C.y],[3.46,2.54],[4.4,4.68],[6.18,6.81]]],ct=(k,V)=>Math.min(...pt.map(It=>we(k,V,It))),Et=(k,V)=>Math.min(we(k,V,at),ot?we(k,V,ot):1/0),ut=(k,V)=>{let It=li(ht(k,V),k,V,J,{inner:.54,outer:1.3,depth:.21});return v?Math.max(-1.21,Ni(It,k,V,v,x)):(It=bs(It,k,V,y),Math.max(-.58,li(It,k,V,ot,{inner:.43,outer:1.03})))};Jn(h,{peak:u?w:0});let $=Kn(h,{height:ut,ground:(k,V,It,U,st,mt)=>{let _t=v&&Ui(k,V,v,x);if(_t)return _t;if(Et(k,V)<.68||M(k,V)<.06)return"mrock";if(u&&It>St+w*.48)return"mountain_scene";if(mt<.67)return"mrock";if(ct(k,V)<.4)return"path";let N=Bt(k*.32,V*.33,x+67);return a&&Math.hypot((k-P.x)/4.53,(V-P.y)/3.4)<1?N>.56?"carpet_yellow":N<.38?"carpet_pink":"meadow":!_.free(k,V)||M(k,V)<1.24?N>.5?"meadow":"grass":N<.3?"leaf_litter":N>.58?"grass":"forest_floor"},cut:(k,V,It)=>It>St+1.2?"mrock_cut":v&&v.signed(k,V)<.2?"sea_floor_mid":"soil_top",base:v?-en:0,mats:["mrock","path","grass","meadow","forest_floor","leaf_litter","soil_top","carpet_yellow","carpet_pink",...v?Oi:[],...u?["mountain_scene"]:[]]});mn(h,J,1.26,{banks:g.rand("forest:brook")}),v?Qn(h,g,{coast:v,zAt:$,seed:x}):(ws(h,g,y,$,{koi:4,skip:(k,V)=>Et(k,V)<.65,outlet:[y.x,y.y-y.ry]}),mn(h,ot,1.02),hi(h,"front",y.x,St+y.level+.02,{w:1.06})),h.object(()=>h.at(F.x,F.y,St+F.h,()=>{for(let k of[-1,1])h.box(-1.91,k*.46-.08,-.08,1.91,k*.46+.08,.1,"wood_dark"),Pn(h,-1.78,k*.55,1.78,k*.55,.18,{h:.59,every:.93});for(let k=-6;k<=6;k++)h.box(k*.3-.14,-.68,.09,k*.3+.14,.68,.2,"wood")}));let Q=g.rand("forest:rocks");for(let[k,V]of Ke(pt[1].map(It=>[...It,0]),.54))Et(k,V)>.94&&h.object(()=>h.sphere(k,V,$(k,V),.31,"stone_rim",{sx:1.2,sy:.78,sz:.38,segs:6,rings:4}));for(let k=0;k<J.length;k+=3){let[V,It,U]=J[k],st=Q()<.5?-1:1;if(Math.abs(It-F.y)<.9||M(V,It)<.2)continue;let mt=.16+Q()*.19;e0(h,J,k,V+st*.74,It,mt),h.object(()=>h.sphere(V+st*.74,It,St+U+.07,mt,k%4?"rock_garden":"stone_rim",{sz:.94,segs:7,rings:4}))}for(let{slot:k,m:V}of z)g.placeLandmark(V.name,{...k,z:St+k.h},V.part,V.item);let lt=[];if(A){let k=Bi(h,g,r,{x:A.x,y:1.25,w:6.97,d:4.46,z:St+A.h},{wall:"chalet_wood"});h.object(()=>h.at(-5.83,-2.69,St+A.h-.58,()=>h.stairs(1.86,.92,.7,"wood_dark",{levels:4,trim:"wood"}))),p.push(`\u6797\u8C37 \xB7 ${ce(r)}\uFF1A\u6EAA\u897F\u6728\u5C4B\uFF0C\u5C4B\u91CC\u6709 ${[...k.placed].join("\u3001")||"\u8D77\u5C45\u5BA4"}`),lt.push(...k.left)}if(T&&ei(h,g,o,{x0:1.99,x1:11.47,y0:4.72,z:St+T.h},{lines:p}),l){let k=Array.from({length:65},(V,It)=>{let U=Math.PI*It/32;return[P.x+(P.w/2-.52)*Math.cos(U),P.y+2.51*Math.sin(U),0]});h.feature(s.track,"track",()=>h.object(()=>mi(h,k,.77,"track_red",()=>St+P.h+.034))),t0(l,"finish_arch")&&h.object(()=>h.at(P.x,P.y-2.51,St+P.h,90,()=>Qh(h,1.7))),p.push(`\u6797\u8C37 \xB7 ${ce(l)}\uFF1A\u6797\u95F4\u8DD1\u9053\u6CBF\u7F13\u5761\u7ED5\u4E00\u5708`)}a&&p.push(`\u6797\u8C37 \xB7 ${ce(a)}\uFF1A\u897F\u5357\u5411\u9633\u5904\u7684\u82B1\u5703`);let dt=new Set(["ski_mountain","ski_lift","track","finish_arch"]);for(let k of[i,...Object.values(s)])for(let V of xn(k))k===r&&wn.has(V.kind)||k===o&&["logo_sign","mini_pc","tiny_cube","espresso_machine","laptop"].includes(V.kind)||dt.has(V.kind)||(dt.add(V.kind),lt.push(V));let Pt=k=>k==="tent"?0:k==="picnic"?1:Ge[k]?.size==="big"?2:3;lt.sort((k,V)=>Pt(k.kind)-Pt(V.kind));let Ct=[{x:4.77,y:C.y+.72,size:"big",rot:19},{x:7.27,y:C.y-.86,size:"big",rot:-13},{x:3.43,y:C.y-1.39,size:"small"},{x:6.87,y:C.y+1.24,size:"small"},{x:4.71,y:C.y-1.62,size:"small",rot:35},{x:-2.41,y:-3.45,size:"small"},{x:10.08,y:1.93,size:"tall"},{x:v?5.84:y.x,y:v?-8.42:y.y,z:St+(v?ge:y.level)+.02,size:"water"}];if(a){let k=lt.filter(mt=>mt.kind==="greenhouse"||mt.kind==="vegetable_bed"),It=(l&&k.length<=1?[0]:[-1.43,1.49]).map(mt=>({x:P.x+mt,y:P.y,size:"big",z:St+P.h}));On(h,g,k,It,$,p,"\u6797\u7F18",{OUTDOOR:Ge,FIT:Sn});for(let mt of k)lt.splice(lt.indexOf(mt),1);let U=g.rand("forest:flowers");l||h.object(()=>h.at(P.x,P.y,St+P.h,()=>{let mt=P.w*.43;for(let _t of[-1,1])Pn(h,_t*mt,-1.92,_t*mt,1.93,0,{h:.44,mat:"wood_light"}),Pn(h,_t*mt,-1.92,_t*.7,-1.92,0,{h:.44,mat:"wood_light"});for(let _t of It)if(!_t.used)for(let N of[-.53,.43])for(let L of[-.91,0,.91])h.at(_t.x-P.x+N,L,0,()=>ca(h,U))}));let st=(mt,_t)=>!It.some(N=>N.used&&Math.abs(mt-N.x)<1.69&&Math.abs(_t-N.y)<1.28);for(let[mt,_t]of Te(U,{n:10+d(a)*3,gap:.7,tries:150,box:[P.x-P.w*.46,P.y-2.42,P.x+P.w*.46,P.y+2.42],ok:(N,L)=>st(N,L)&&(!l||Math.hypot((N-P.x)/(P.w/2-.52),(L-P.y)/2.51)<.68)}))h.object(()=>h.at(mt,_t,$(mt,_t),()=>gn(h,U,{n:4,r:.33})))}for(let k of Ct)k.z??=$(k.x,k.y);On(h,g,lt,Ct,$,p,"\u6797\u8C37",{OUTDOOR:Ge,FIT:Sn});for(let k of Ct)if(k.used&&(_.add(k.x,k.y,1.56,1.56),k.used==="tent")){let V=k.x+.8,It=k.y-1.48,U=$(V,It);h.object(()=>h.at(V,It,U,()=>rf(h))),h.actor("smoke",{at:[V,It,U+.43],count:9})}let Gt=g.rand("forest:canopy"),Dt=[],Vt=(k,V,It)=>_.free(k,V,It)&&Et(k,V)>It+.49&&M(k,V)>It+.36&&ct(k,V)>It+.24,Z=(k,V)=>!z.some(({slot:It})=>{let U=It.y-V;return U>0&&U<5.5&&Math.abs(k-It.x-U)<1.92}),yt=82+d(i)*9,kt=(k,V)=>k>-.6&&V<2.8&&V>-5.9&&Math.abs(k+V)<3.26,Qt=(k,V)=>V<C.y&&V>C.y-4.96&&Math.abs(k+V-C.y-5.81)<2.3,rt=Te(Gt,{n:yt,box:[-11.37,-11.25,11.37,11.31],gap:1.29,taken:Dt,ok:(k,V)=>Vt(k,V,.58)&&Z(k,V)&&!kt(k,V)&&!Qt(k,V)&&(!u||$(k,V)-St<w*.84)});for(let[k,V]of rt){let It=$(k,V),U=It-St>2.49,st=u&&U?"snowpine":Gt()<(U?.88:.61)?"pine":Gt()<.53?"birch":Gt()<.82?"round":"blossom",mt=.76+.44*Gt()+.46*ae(-9,6,V)-.24*ae(5,11,k);He(h,k,V,It-.11,st,Gt,mt)}let I=g.rand("forest:understory");if(r)for(let k of[-9.7,-8.94,-8.2,-4.37,-3.74]){let V=-2.86+I()*.21;h.object(()=>h.at(k,V,$(k,V)-.05,()=>ca(h,I)))}for(let[k,V]of Te(I,{n:88,box:[-11.52,-11.34,11.52,11.25],gap:.68,taken:Dt,ok:(It,U)=>Vt(It,U,.14)}))h.object(()=>h.at(k,V,$(k,V)-.06,()=>{I()<.76?Pe(h,.24+I()*.22,3,I):h.sphere(0,0,.12,.29+I()*.34,"rock_garden",{sy:.81,sz:.76,segs:7,rings:4})}));let E=xi(h,$,Gt,[[-11.56,4.15,"round"],[-9.9,-11.5,"birch"],[11.55,.68,"round"]],(k,V)=>M(k,V)<.81);return gi(h,g.rand("rim"),$,(k,V)=>v?v.seaAt(k,V):k==="front"&&Math.abs(V-y.x)<.98),h.actor("leaves",{box:[-11,-10,.62,11,9,7.8],count:62}),h.actor("birds",{at:[0,2.8,w+5.6],r:6.8,count:3}),u&&t0(u,"ski_mountain")&&h.actor("snow",{box:[-11,4,1,11,12,w+4.5],count:200}),p.push(`\u6797\u8C37 \xB7 ${ce(i)}\uFF1A${rt.length+E} \u68F5\u6811\uFF0C\u6EAA\u6C34\u8FC7\u6728\u6865${v?"\u6D41\u5165\u6D77\u6E7E":"\u7A7F\u8FC7\u6C34\u6F6D\uFF0C\u4ECE\u524D\u6CBF\u6CFB\u4E0B"}`),Zn(h,p)}var Am={street:"town",beach:"island",snow_mountain:"mountain",meadow:"farm",room:"house",track:"lake",forest:"forest"},Ev={town:"\u5C71\u57CE",island:"\u6D77\u5C9B",mountain:"\u5927\u96EA\u5C71",farm:"\u7530\u56ED",house:"\u5927\u5C4B",flat:"\u57CE\u91CC\u7684\u4E00\u5957",lake:"\u73AF\u6E56",harbor:"\u6E2F\u53E3\u5C0F\u9547",forest:"\u6797\u8C37"},ho={street:"\u8857\u89D2",room:"\u5BA4\u5185\u623F\u95F4",snow_mountain:"\u96EA\u5C71",beach:"\u6D77\u8FB9",forest:"\u68EE\u6797",meadow:"\u8349\u5730",track:"\u8FD0\u52A8\u573A"},Av={island:mm,lake:gm,mountain:xm,farm:ym,house:bm,flat:wm,harbor:Sm,forest:Em},Tm=(n,t)=>({...n,parts:[...n.parts||[],...t.parts||[]],count:(n.count||0)+(t.count||0),merged:[...n.merged||[n],t]});function Tv(n){let t=[...n.regions||[]].sort((a,o)=>o.count-a.count).slice(0,3),e=[];if(!t.length)return{form:"town",main:null,extras:{},regions:t,lines:e};let i=t[0],s=Am[i.tone]||"town";Am[i.tone]||e.push(`${ce(i)}\uFF1A\u6CA1\u6709\u300C${i.tone}\u300D\u8FD9\u79CD\u8C03\u6027\uFF0C\u5148\u6309\u5C71\u57CE\u653E`);let r={};for(let a of t.slice(1)){if(a.tone===i.tone){i=Tm(i,a),e.push(`${ce(a)} \u548C ${ce(t[0])} \u90FD\u662F${ho[a.tone]||a.tone}\uFF0C\u5E76\u5728\u4E00\u8D77`);continue}let o=ho[a.tone]?a.tone:"meadow";ho[a.tone]||e.push(`${ce(a)}\uFF1A\u6CA1\u6709\u300C${a.tone}\u300D\u8FD9\u79CD\u8C03\u6027\uFF0C\u5148\u6309\u8349\u5730\u653E`),r[o]?(r[o]=Tm(r[o],a),e.push(`${ce(a)} \u548C ${ce(r[o])} \u8C03\u6027\u4E00\u6837\uFF0C\u5E76\u5728\u4E00\u8D77`)):r[o]=a}return i.tone==="street"&&r.beach&&(s="harbor"),s==="house"&&!Mm(i)&&(s="flat"),e.unshift(`\u8FD9\u662F${s==="flat"?"":"\u4E00\u5EA7"}${Ev[s]}\uFF08\u6700\u5927\u7684\u90A3\u4EF6\uFF1A${ce(i)}\uFF0C${ho[i.tone]||i.tone}\uFF0C${i.count} \u4EF6\uFF09${Object.entries(r).map(([a,o])=>`\uFF1B${ce(o)}\uFF08${ho[a]}\uFF0C${o.count} \u4EF6\uFF09\u6539\u5B83\u7684\u4E00\u90E8\u5206`).join("")}`),{form:s,main:i,extras:r,regions:t,lines:e}}function Cm(n,t={}){let e=Tv(n),i=Av[e.form];if(!i){let s=cf(n,t);return s.lines.unshift(...e.lines),e.main&&ho[e.main.tone]&&e.main.tone!=="street"&&s.lines.unshift(`\uFF08${ho[e.main.tone]}\u6700\u5927\u7684\u5730\u5F62\u8FD8\u6CA1\u505A\uFF0C\u5148\u7528\u5C71\u57CE\uFF09`),s}return i(n,e,t)}var Rm={tower:{footprint:[2.6,2.6],height:4.7,color:"brick",draw(n,t){n.tower(2.5,2.5,3.15,t,{levels:3,taper:.36,trim:"stone_trim"}),n.at(0,0,3.15,()=>n.colonnade(1.47,1.47,.76,t,{rows:2,columns:2,trim:"cream"})),n.cyl(0,0,3.15,.33,.62,"glass_warm",{sides:8}),n.at(0,0,3.91,()=>n.hipRoof(1.93,1.93,.61,"roof_grey")),n.sphere(0,0,4.56,.14,"gold",{segs:8,rings:4})}},gate:{footprint:[4,2],height:3.25,color:"column_red",draw(n,t){n.arch(3.54,1,2.38,t,{opening:.48,trim:"stone_trim"});for(let e of[-1,1])n.at(e*1.51,0,0,()=>n.tower(.64,1.4,2.37,t,{levels:1,glass:null})),n.box(e*1.51-.39,-.83,0,e*1.51+.39,.83,.25,"stone_dark");n.at(0,0,2.38,()=>n.sweptRoof(4,2,.87,"roof_grey",{trim:"gold"}))}},temple:{footprint:[4.4,3.6],height:3.4,color:"column_red",draw(n,t){n.box(-2.15,-1.13,0,2.15,1.69,.41,"stone"),n.at(0,-1.46,0,()=>n.stairs(1.8,.66,.41,"stone_trim",{levels:3})),n.at(0,.28,.41,()=>{n.colonnade(3.87,2.56,1.68,t,{columns:4,rows:2,trim:"gold"}),n.box(-1.32,-.62,0,1.32,.77,1.65,t),n.at(0,-.69,0,()=>n.facade(1.85,.15,1.32,t,{bays:3,back:!1,trim:"wood_dark",glass:"glass_warm"})),n.at(0,.83,.51,180,()=>n.facade(2.18,.12,.71,t,{bays:3,back:!1,trim:"wood_dark"}))}),n.at(0,.22,2.09,()=>n.sweptRoof(4.4,3.16,1.31,"roof_grey",{levels:2,trim:t,end:"wood_dark"}))}},bridge:{footprint:[5,2.2],height:1.9,color:"stone",draw(n,t){for(let e of[-1.6,0,1.6])n.at(e,0,0,()=>n.arch(1.6,1.45,1.28,t,{opening:.77,trim:"stone_trim"}));n.box(-2.5,-.91,1.28,2.5,.91,1.42,t);for(let e of[-.84,.84]){n.box(-2.5,e-.07,1.69,2.5,e+.07,1.78,"wood_dark");for(let i=-4;i<=4;i++)n.box(i*.59-.066,e-.08,1.42,i*.59+.066,e+.08,1.87,t),n.cyl(i*.59,e,1.87,.094,.03,"gold",{sides:6})}}},statue:{footprint:[3.2,2.4],height:3.06,color:"teal",draw(n,t){n.tower(1.88,1.88,1.04,"stone",{levels:2,glass:null});for(let e of[-1,1]){n.cyl(e*.14,0,1.04,.058,.49,"metal_dark",{sides:6});for(let i=0;i<3;i++){let s=.2*i-.23,r=1.57-i*.16;n.extrude([[e*.12,1.57],[e*.85,1.93],[e*r,3.06-i*.24],[e*.67,2.31],[e*.16,1.97]],"y",s,s+.15,t)}}n.sphere(0,0,1.7,.39,t,{sy:1.62,segs:10,rings:6}),n.sphere(0,-.43,2.02,.21,t,{sz:1.94,segs:8,rings:6}),n.sphere(0,-.56,2.4,.23,t,{segs:8,rings:5}),n.extrude([[-.7,2.34],[-1.11,2.4],[-.7,2.47]],"x",-.076,.076,"gold")}},hill:{footprint:[4.4,3.8],height:2.68,color:"leaf",draw(n,t){for(let[e,i,s,r]of[[.1,.23,1.47,2.14],[-1.18,-.32,.97,1.35],[1.14,-.48,1,1.08]])n.cyl(e,i,0,s,r*.56,"rock_garden",{r2:s*.73,sides:9}),n.at(e,i,r*.39,()=>n.dome(s*1.72,s*1.64,r*.61,t,{levels:4,sides:12,trim:"moss"}));n.at(.1,.23,2.05,()=>n.colonnade(.71,.67,.4,"wood_dark",{columns:2,rows:2})),n.at(.1,.23,2.45,()=>n.sweptRoof(1,1,.23,"roof_red"))}},building:{footprint:[4.2,3.2],height:3.42,color:"brick",draw(n,t){n.box(-1.82,-1.21,0,1.82,1.21,2.52,t);for(let e=0;e<4;e++)n.at(0,0,0,e*90,()=>{let i=e%2?1.82:1.21,s=e%2?2.14:3.36;for(let r of[.31,1.49])n.at(0,-i-.067,r,()=>n.facade(s*.94,.14,.82,t,{bays:e%2?2:3,back:!1,trim:"stone_trim"}))});n.at(0,-1.41,0,()=>n.facade(1.12,.16,1.32,t,{bays:1,back:!1,trim:"wood_dark",glass:"glass_warm"})),n.at(0,0,2.52,()=>n.hipRoof(4.2,3.2,.9,"roof_grey"))}},ruin:{footprint:[4.4,3.1],height:3.02,color:"stone",draw(n,t){n.box(-2.16,-1.45,0,2.16,1.45,.18,"stone_dark"),n.at(-.56,.68,.18,()=>n.arch(2.82,.78,2.84,t,{levels:2,trim:"stone_trim"})),n.at(-.89,-.89,.18,()=>n.colonnade(2.22,.61,1.95,t,{columns:3}));for(let[e,i,s]of[[1.55,.72,2.14],[1.55,-.82,.88],[.59,-.82,.47]])n.cyl(e,i,.18,.33,.12,"stone_trim",{sides:8}),n.cyl(e,i,.3,.25,s,t,{r2:.21,sides:8});n.at(.53,.04,.18,-24,()=>n.cylX(-.24,.83,0,.2,.21,t,{sides:8}))}}},Cv=Object.keys(Rm),Rv=n=>typeof n=="string"&&(/^#[0-9a-f]{6}$/i.test(n)||Object.hasOwn(Be,n)&&!Be[n].bg);function Im({category:n,color:t}){if(!Cv.includes(n))return null;let e=Rm[n];return{category:n,meta:{footprint:e.footprint,height:e.height},default(i){let s=Rv(t)?t:e.color,r=s.startsWith("#")?s:Be[s].c,a="landmark_"+r.slice(1).toLowerCase();i.custom[a]={id:a,c:r},e.draw(i,a)}}}var Pm=n=>n.regions.flatMap(t=>t.parts.flatMap(e=>(e.items||[]).filter(i=>i.kind==="landmark"))),km=n=>Pm(n).map(t=>t.name);function u0(n,{logo:t=null,items:e=new Map,layout:i="place"}={}){n=zu(n,{report:!0}),e=new Map(e);for(let f of Pm(n)){if(e.has(f.name))continue;let h=Im(f);h&&e.set(f.name,h)}if(i==="place")return Cm(n,{logo:t,items:e});if(i==="town")return cf(n,{logo:t,items:e});if(i==="fused")return im(n,{logo:t,items:e});let s=xs(n),r=new _s({seed:s}),a=[],o=yr(r,s,{logo:t,items:e},a);vr(r,o);let c=[...n.regions].sort((f,h)=>h.count-f.count).slice(0,3),l=24/2,u=c.length===1?[{x0:-l,x1:l,y0:-l,y1:l}]:c.length===2?[{x0:-l,x1:0,y0:-l,y1:l},{x0:0,x1:l,y0:-l,y1:l}]:[{x0:-l,x1:0,y0:-l,y1:l},{x0:0,x1:l,y0:-l,y1:0},{x0:0,x1:l,y0:0,y1:l}];c.forEach((f,h)=>{let g=tm[f.tone];if(!g){a.push(`\u533A\u57DF ${f.key}\uFF1A\u6CA1\u6709 ${f.tone} \u8FD9\u79CD\u8C03\u6027`);return}a.push(`\u533A\u57DF ${f.key}\uFF1A${f.count} \u4EF6\uFF0C\u8C03\u6027 ${f.tone}\uFF0C\u5360 x ${u[h].x0}\u2026${u[h].x1}\u3001y ${u[h].y0}\u2026${u[h].y1}`),g(r,o,u[h],f)});let d={min:[...r.min],max:[...r.max]};return Mr(r),{scene:r.finish(),occluders:d,lines:a}}function Iv(){let n=typeof document<"u"?document.getElementById("fangcun-data"):null;return n?JSON.parse(n.textContent):null}async function Pv(n){let t=URL.createObjectURL(new Blob([n],{type:"text/javascript"}));try{return await import(t)}finally{URL.revokeObjectURL(t)}}async function Lm(n="/data/",{layout:t="place",file:e="world.json",withStories:i=!1}={}){let s=Iv();if(s){let f=new Map,h=[];for(let[p,m]of Object.entries(s.items||{})){let v=Hu(m);if(v.length){h.push(`${p}.js \u6CA1\u901A\u8FC7\u68C0\u67E5\uFF1A${v.join("\uFF1B")}`);continue}f.set(p,await Pv(m))}let g=s.logo?{mask:Gu(s.logo.svg,32,32),hex:s.logo.hex||"888888"}:null,x=u0(s.world,{logo:g,items:f,layout:t});return i&&s.example&&!s.pair&&n==="/examples/"+s.example+"/"?{...x,stories:s.stories,lines:[...h,...x.lines]}:{...x,pair:s.pair,lines:[...h,...x.lines]}}let r=await(await fetch(`${n}${e}`)).json(),a=null,o=r.regions.flatMap(f=>f.parts.flatMap(h=>h.items||[])).find(f=>f.kind==="logo_sign")?.brand;if(o){let f=await fetch(`${n}assets/logos/${o}.svg`);if(f.ok){let h=await fetch(`${n}assets/logos/${o}.json`);a={mask:Gu(await f.text(),32,32),hex:h.ok?(await h.json()).hex:"888888"}}}let c=new Map,l=[];for(let f of km(r)){let h=`${n}user/items/${f}.js`,g=await fetch(h);if(!g.ok)continue;let x=Hu(await g.text());if(x.length){l.push(`${f}.js \u6CA1\u901A\u8FC7\u68C0\u67E5\uFF1A${x.join("\uFF1B")}`);continue}c.set(f,await import(h))}let u=u0(r,{logo:a,items:c,layout:t}),d=null;if(i&&r.source?.fictional===!0&&/^\/examples\/[a-z0-9_-]+\/$/.test(n))try{let f=await fetch(n+"matters.json");f.ok&&(d=Rp(r,await f.json(),{details:!0}))}catch{l.push("\u865A\u6784\u6837\u4F8B\u7684\u8BB0\u5F55\u6CA1\u6709\u8F7D\u5165\u3002")}return{...u,stories:d,lines:[...l,...u.lines]}}var es=6.6;function Dm({count:n,pos:t,mat:e,materials:i,obj:s}){let r=[],a=new Uint32Array(n),o=0;for(let d of s)o=Math.max(o,d);for(let d=0;d<n;d++){a[d]=s[d]||(d>0&&!s[d-1]?a[d-1]:++o);let f=r[a[d]]??={x0:1/0,y0:1/0,z0:1/0,x1:-1/0,y1:-1/0,z1:-1/0,ids:new Set},h=i[e[d]];f.ids.add(h.id),h.sway&&(f.leaves=!0);for(let g=9*d;g<9*d+9;g+=3)f.x0=Math.min(f.x0,t[g]),f.x1=Math.max(f.x1,t[g]),f.y0=Math.min(f.y0,t[g+1]),f.y1=Math.max(f.y1,t[g+1]),f.z0=Math.min(f.z0,t[g+2]),f.z1=Math.max(f.z1,t[g+2])}let c=r.filter(d=>{let{ids:f}=d;return d.x1-d.x0>2.3&&d.y1-d.y0>2&&(f.has("floor_wood")||f.has("office_core")||f.has("membrane")||f.has("shop_green")||f.has("brick")||f.has("greenhouse_glass")||f.has("roof_grey")||f.has("roof_red")||f.has("glass_warm")&&f.has("stone_trim"))}).sort((d,f)=>f.z1-f.z0-(d.z1-d.z0)),l=d=>Math.max(0,Math.min(1,.5+(d.x0+d.x1-d.y0-d.y1)/80)),u=r.map(d=>{let{ids:f,x0:h,x1:g,y0:x,y1:p,z0:m,z1:v}=d,w=(h+g)/2,y=(x+p)/2;if(f.has("terrain")||f.has("soil_a")||v<0&&f.has("rock"))return[0,-3.6,0,0];if(f.has("sea")||f.has("foam"))return[w,-1.26,-y,1];if(f.has("water")||f.has("brook")||f.has("waterfall"))return[w,m,-y,1.5];if(f.has("edge_fall"))return[w,v,-y,2];if(f.has("coral")||f.has("track_red")||d.leaves&&(g-h>12||p-x>12))return[w,m,-y,2.5];let M=c.find(S=>w>=S.x0-.48&&w<=S.x1+.48&&y>=S.y0-.72&&y<=S.y1+.48&&m>=S.z0-.21&&m<Math.max(S.z1,S.z0+4)+.12);if(M)return[(M.x0+M.x1)/2,M.z0,-(M.y0+M.y1)/2,-(2.58+1.1*l(M))];if((g-h>4||p-x>4)&&!f.has("hull")||f.has("paving_plaza")||f.has("stone_wall"))return[w,Math.min(m,0),-y,2.6+1.18*l(d)];if(v-m>3&&!d.leaves)return[w,m,-y,-(2.93+l(d))];let _=.5+.5*Math.sin(1.49*w+.71*y);return[w,m,-y,4.26+1.1*l(d)+.41*_]});return d=>u[a[d]]}function Fm(n,t,e){let i=n.geometry.attributes.position.count,s=new Float32Array(i*4),r=n.userData.def.id==="sea";for(let a=0;a<i;a+=3){let o=e(t[r?0:a/3]);s.set(o,a*4),s.set(o,a*4+4),s.set(o,a*4+8)}if(n.userData.def.id==="fall_pool"||n.userData.def.id==="froth")for(let a=0;a<s.length;a+=4)s[a+1]=-3.6,s[a+3]=2.25;n.geometry.setAttribute("sprout",new Qe(s,4))}var kv=`
  attribute vec4 sprout;
  uniform float growing;
  vec3 rise(vec3 p) {
    if (growing >= ${es.toFixed(1)}) return p;
    float s = sprout.w;
    vec3 root = sprout.xyz;
    float lag = clamp(0.5 + (position.x + position.z) * 0.021, 0., 1.);
    if (s < 0.) {
      float t = growing + s;
      if (t <= 0.) return root;
      p.xz = mix(root.xz, p.xz, smoothstep(0., 0.94, t));
      p.y = mix(root.y - 0.08, p.y, smoothstep(0., 1.42, t));
    } else if (s == 0.) {
      // \u5E95\u5EA7\u5404\u5C42\u5171\u7528\u53D8\u6362\uFF0C\u5C71\u5934\u7A0D\u8FDF\u3002\u4ECE\u80CC\u540E\u5411\u524D\u63A8\uFF0C\u516C\u5171\u8FB9\u4E0D\u88C2\u5F00\u3002
      float base = smoothstep(0., 1.45, growing);
      p.xz *= smoothstep(0., 1.14, growing);
      p.y = mix(root.y, min(p.y, 0.), base) + max(p.y, 0.) * smoothstep(0.46, 1.67 + 0.45 * lag, growing);
    } else if (s < 2.) {
      // \u6D77\u6C34\u4ECE\u6C99\u5E95\u62AC\u9AD8\uFF0C\u6EAA\u6C34\u3001\u6C60\u6C34\u4ECE\u5404\u81EA\u7684\u6CB3\u5E8A\u91CC\u6F2B\u4E0A\u6765\u3002
      if (growing < 1.32) return root;
      float fill = smoothstep(1.32 + 0.43 * lag, 2.42 + 0.49 * lag, growing);
      if (s == 1.) p.y = mix(root.y, p.y, fill);
      else p.y -= (1. - fill) * (0.84 + max(0., p.y - root.y) * 0.46);
    } else if (s == 2.) {
      if (growing < 2.55) return root;
      float fall = smoothstep(2.55, 3.29, growing);
      p.xz = mix(min(p.xz, vec2(${(24/2).toFixed(1)})), p.xz, fall);
      p.y = mix(root.y, p.y, fall * fall);
    } else if (s == 2.25) {
      p = mix(root, p, smoothstep(3.22, 3.57, growing));
    } else if (s == 2.5) {
      if (growing < 4.41) return root;
      float t = smoothstep(4.41 + lag, 5.43 + lag, growing);
      p.y -= (1. - t) * 2.;
    } else if (s < 4.) {
      // \u8DD1\u9053\u3001\u6808\u6865\u3001\u57AB\u53F0\u6CBF\u539F\u6765\u7684\u8F6E\u5ED3\u5347\u8D77\u3002
      if (growing <= s) return root;
      p.y = mix(root.y, p.y, smoothstep(s, s + 1.34, growing));
    } else {
      float t = smoothstep(s, s + 0.8, growing);
      if (t < 1.) p = root + (p - root) * vec3(t, t * (1. + 0.47 * (1. - t)), t);
    }
    return p;
  }
`;function Nm(n,t){let e={value:0},i=(r,a=!1)=>{let o=r.onBeforeCompile,c=r.customProgramCacheKey();r.customProgramCacheKey=()=>c+"-grow",r.onBeforeCompile=(l,u)=>{o.call(r,l,u),l.uniforms.growing=e,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+kv).replace("#include <project_vertex>",`transformed = rise(transformed);
          ${a?"vCaustics.z *= smoothstep(1.52, 2.75, growing);":""}
          #include <project_vertex>`)}},s=new Ho({depthPacking:mu});i(s),t&&i(t);for(let r of n)r.userData.def.bg||(i(r.material,r.userData.caustics),r.castShadow&&(r.customDepthMaterial=s));return r=>{e.value=r}}var Um=Math.PI*2,d0=(n,t)=>(n-t)%n;function p0(n,t,e,i){let s=(e%18+18)%18,r=n.count||3,a=Um*s/18,o=Um*t/r,c=t%2?1:-1,l=o+(a+.17*Math.sin(a*2+o))*c,u=c>0?.73:1.08;i.x=n.rx*u*Math.cos(l),i.z=-n.ry*u*Math.sin(l),i.yaw=Math.atan2(n.ry*Math.cos(l)*c,-n.rx*Math.sin(l)*c);let d=Math.round(s/6),f=t===d0(r,d%3)?Math.max(0,1-Math.abs(s-6*d)/.84):0;return i.rise=f*f*(3-2*f),i.wag=Math.sin(a*26+o),i}function Om(n){let{pts:t,off:e=.62,count:i=12}=n,s=t.length-1,r=[],a=0;for(let g=0;g<s;g++){let x=t[g],p=t[g+1];r.push(Math.hypot(p[0]-x[0],p[1]-x[1],p[2]-x[2])),a+=r[g]}let o=a+Math.PI*e,c=Math.max(1,Math.round(i*.216)),l=t[s][0]-t[0][0],u=t[0][1]-t[s][1],d=Math.atan2(l,u),f=Math.sin(d),h=Math.cos(d);return(g,x,p)=>{let m=((g+x%18/18*c)/i+1)%1,v=m<.5?1:-1,w=m*2%1*o,y=Math.max(0,w-a)/e,M=v>0?Math.min(a,w):Math.max(0,a-w),b=0;for(;b<s-1&&M>r[b];)M-=r[b],b++;let _=t[b],S=t[b+1],A=M/(r[b]||1),T=v*e*Math.cos(y),C=v*e*Math.sin(y);return p.x=_[0]+(S[0]-_[0])*A-h*T+f*C,p.z=-_[1]-(S[1]-_[1])*A+f*T+h*C,p.y=_[2]+(S[2]-_[2])*A,p.yaw=d+y+(v>0?0:Math.PI),p}}var Dr=(n,t,e)=>[n,e,-t],ff=n=>n-Math.floor(n),an=(n,t)=>ff(Math.sin(n*12.9898+t*78.233)*43758.5453),hf=`
  uniform float uTime;
  vec3 seaWave(vec2 p) {
    float phase = mod(uTime, 18.0) * (PI2 / 18.0);
    vec2 a = vec2(0.32, 0.61), b = vec2(-0.78, 0.46), c = vec2(0.42, -0.18);
    vec3 angle = vec3(dot(p, a) + 2.0 * phase, dot(p, b) + 3.0 * phase, dot(p, c) - phase);
    vec3 amp = vec3(0.034, 0.019, 0.012);
    vec3 slope = amp * cos(angle);
    return vec3(dot(amp, sin(angle)), a * slope.x + b * slope.y + c * slope.z);
  }`;function Lv(n){let t=n.length?512:1,e=new Uint8Array(t*t*4),i=t/(2*Zt);function s(a,o){o>0&&(e[a]=Math.max(e[a],Math.round(255*Math.min(1,o))))}for(let{x:a,y:o,radius:c,dx:l,dy:u}of n){let d=(a+Zt)*i,f=(o+Zt)*i,h=c*i,g=3.8*h;for(let x=Math.max(0,Math.floor(f-g));x<Math.min(t,f+g);x++)for(let p=Math.max(0,Math.floor(d-g));p<Math.min(t,d+g);p++){let m=(p+.5-d)/h,v=(x+.5-f)/h,w=m*l+v*u,y=v*l-m*u,M=Math.hypot(y,w),b=(p+x*t)*4,_=1-Math.abs(Math.hypot(y*.9,Math.min(0,w))-1.16+.19*Math.max(0,w))*1.35;s(b+(y<0?0:1),_*Math.max(0,1-.28*Math.max(0,w))),s(b+2,1-2.7*Math.abs(M-1.03)),s(b+3,1-Math.hypot(y,(w-1.37)*.53))}}let r=new ds(e,t,t);return r.magFilter=r.minFilter=ln,r.needsUpdate=!0,r}function Dv(){let n=document.createElement("canvas");n.width=n.height=32;let t=n.getContext("2d"),e=t.createRadialGradient(16,16,2,16,16,15);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.6,"rgba(255,255,255,0.9)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32);let i=new La(n);return i.colorSpace=Cn,i}function Cc(n,t,e,{size:i,opacity:s=1,hd:r,blending:a=ur}){let o=new Float32Array(n*3),c=new Float32Array(n*3);for(let f=0;f<n;f++){o.set(t(f),f*3);let h=new ee(e[f%e.length]);c.set([h.r,h.g,h.b],f*3)}let l=new rn;l.setAttribute("position",new Qe(o,3)),l.setAttribute("color",new Qe(c,3));let u=new Oo({size:i,vertexColors:!0,transparent:!0,opacity:s,depthWrite:!1,blending:a,map:r?Dv():null,alphaTest:r?.05:0}),d=new Pa(l,u);return d.frustumCulled=!1,d.renderOrder=3,d}function Fv(n,t,e){let i=new vt(...Dr(...e.at)),s=n.some(r=>r.userData.def?.id==="sea");for(let r of n){let a=r.userData.def?.id;if(a!=="edge_fall"&&a!=="fall_pool"&&a!=="froth")continue;let o=r.material;a==="edge_fall"&&(r.renderOrder=3),o.customProgramCacheKey=()=>a+(s?"-sea":""),o.onBeforeCompile=c=>{c.uniforms.uTime=t,c.uniforms.uImpact={value:i},c.uniforms.uTop={value:e.zTop},c.uniforms.uAcross={value:new ne(e.front?1:0,e.front?0:-1)},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
          ${hf}
          uniform float uTop;
          uniform vec3 uImpact;
          uniform vec2 uAcross;
          varying vec3 vFall;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vec2 delta = position.xz - uImpact.xz;
          vFall = vec3(delta, uTop - position.y);
          ${a==="edge_fall"&&s?"transformed.y += seaWave(position.xz).x * (1.0 - smoothstep(0.0, 0.6, vFall.z));":""}
          ${a==="froth"?`
            float roll = mod(uTime, 1.125) * (PI2 / 1.125) + dot(delta, vec2(4.3, 6.7));
            transformed.y += 0.054 * sin(roll);
            transformed.xz += vec2(-uAcross.y, uAcross.x) * 0.06 * cos(roll);`:""}`),a!=="froth"&&(c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uTime;
          uniform vec2 uAcross;
          varying vec3 vFall;`).replace("#include <color_fragment>",`#include <color_fragment>
          float cycle = mod(uTime, 2.25) / 2.25;
          ${a==="edge_fall"?`
            float flight = sqrt(max(0.0, vFall.z) + 0.012);
            float x = dot(vFall.xy, uAcross);
            float lane = x * 26.0 + 0.55 * sin(7.0 * x + PI2 * cycle - flight);
            float rush = 9.2 * flight - PI2 * 4.0 * cycle + 2.8 * sin(x * 12.0);
            float silk = 0.5 + 0.5 * cos(lane);
            float streak = smoothstep(0.15, 0.92, cos(rush)) * silk;
            float sheen = 0.22 * silk + 0.74 * streak + 0.22 * (1.0 - smoothstep(0.0, 0.18, vFall.z));
            diffuseColor.a *= 0.77 + 0.36 * sheen;
          `:`
            float age = fract(2.0 * cycle);
            float d = length(vFall.xy);
            float ring = 1.0 - smoothstep(0.01, 0.09, abs(d - 0.26 - age * 1.14));
            float sheen = 0.72 * ring * sin(PI * age) + 0.28 * (1.0 - smoothstep(0.1, 0.66, d));
          `}
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.03, 1.08, 1.10), sheen);
          totalEmissiveRadiance += vec3(0.12, 0.16, 0.18) * sheen;`))}}}function Nv(n,t){let e=Zt*2*4,i=new Uint8Array(e+1);for(let a of n){let o=a.userData.def?.id;if(o!=="terrain"&&o!=="deck"&&o!=="edge_fall")continue;let c=a.geometry.attributes.position;for(let l=0;l<c.count;l++){let u=c.getX(l),d=c.getZ(l);Zt-(t?u:d)>2.5||c.getY(l)<-.78||(i[Math.round((Zt+(t?-d:u))*4)]=1)}}let s=0,r=0;for(let a=0,o=0;a<=e;a++)o=i[a]?0:o+1,o>r&&(r=o,s=a-o+1);return{center:(s+(r-1)/2)/4-Zt,radius:Math.min(4.2,(r-1)/8-.68)}}function Uv(n,t,e,i){let s=[],r=Math.PI*2;for(let d of[!1,!0]){let f=Nv(t,d);if(f.radius<.65)continue;let h=f.radius<1.6?2:4;f.straight=(f.radius-.64)*2,f.half=f.straight+Math.PI*.64;let g=d?["#FFD36C","#FF8157","#FFF1CC"]:["#FF9246","#FFBF4B","#FFF0C2"],x=e[d&&e.length>1?1:0][3]+(d?Math.PI:0);for(let p=0;p<h;p++)for(let m=-1;m<=1;m++){let v=s.length;s.push({right:d,lane:f,offset:x,col:m,lag:p+.32*(m+1)+.18*an(v,22),size:.83+an(v,23)*.35,phase:an(v,24)*r,color:g[(p+m+1)%3]})}}if(!s.length)return;let a=(d,f=16777215)=>{let h=new Wr(d,new Vr({color:f}),s.length);return h.frustumCulled=!1,h.instanceMatrix.setUsage(lc),n.add(h),h},o=a(new Bo(1,8,5).scale(.21,.107,.086)),c=a(new Na(.104,.16,5).rotateZ(-Math.PI/2).translate(-.08,0,0).scale(1,1,.38)),l=a(new Bo(1,5,4).scale(.024,.025,.088).translate(.116,.018,0),4731702),u=new hn;s.forEach((d,f)=>{let h=new ee(d.color);o.setColorAt(f,h),c.setColorAt(f,h.multiplyScalar(.81))}),i.push((d,f,h=1)=>{let g=d%18*r/18;for(let x=0;x<s.length;x++){let p=s[x],{right:m,lane:v,col:w}=p,y=.84+.22*Math.sin(g*2+p.offset),M=g*(v.radius<1.6?2:1)+p.offset,b=ff(M/r-p.lag*y/(2*v.half))*2*v.half,_=b<v.half?1:-1,S=b%v.half,A=Math.max(0,S-v.straight)/.64,T=.64+(.16+.14*y)*w+.026*Math.sin(4*g+p.phase),C=v.center+_*(Math.min(S,v.straight)-v.straight/2+T*Math.sin(A)),P=Zt-1.25+_*T*Math.cos(A),F=-.4-_*Math.cos(A)*.087*w*y+.062*Math.sin(3*g+p.phase),R=A+(_<0?Math.PI:0)+(m?Math.PI/2:0),z=Math.sin(g*29+p.phase);u.position.set(m?P:C,F,m?-C:P),u.rotation.y=R+z*.08,u.scale.setScalar(p.size*h),u.updateMatrix(),o.setMatrixAt(x,u.matrix),l.setMatrixAt(x,u.matrix),u.translateX(-.17*p.size*h),u.rotation.y+=.57*z,u.updateMatrix(),c.setMatrixAt(x,u.matrix)}o.instanceMatrix.needsUpdate=c.instanceMatrix.needsUpdate=l.instanceMatrix.needsUpdate=!0})}function Ov(n,t,e){let i=new vt(...Dr(...t.at)),s=[],r={},a=new Us({vertexColors:!0,roughness:.62,side:Dn}),o=new ee("#FFF2D4"),c=new ee("#FF6827"),l=new ee("#35271D"),u=new rn;u.setAttribute("position",new Fe([0,0,0,-.17,.105,.014,-.11,.003,0,0,0,0,-.11,.003,0,-.15,-.071,-.012],3)),u.computeVertexNormals();let d=new Us({color:"#ED7134",side:Dn});for(let f=0;f<(t.count||3);f++){let h=[],g=[],x=(y,M,b,_)=>{h.push(y,M,b),g.push(_.r,_.g,_.b)},p=(y,M,b)=>{let _=Math.sin(y*Math.PI/13)*(.68+.58*y/13);x(-.237+y*.476/13,Math.sin(M)*.088*_,Math.cos(M)*.101*_,b)};for(let y=0;y<13;y++)for(let M=0;M<12;M++){let b=M*Math.PI/6,_=b+Math.PI/6,S=y>=8&&y<=10&&M<6||y>=4&&y<=5&&M>=1&&M<5+f%2,A=y===11&&(M===0||M===5)?l:S!==!!(f%2)?c:o;y&&(p(y,b,A),p(y+1,b,A),p(y,_,A)),y<12&&(p(y,_,A),p(y+1,b,A),p(y+1,_,A))}for(let y of[-1,1])x(.083,.004,.07*y,o),x(-.049,-.01,.177*y,o),x(-.046,-.009,.071*y,c);let m=new rn;m.setAttribute("position",new Fe(h,3)),m.setAttribute("color",new Fe(g,3)),m.computeVertexNormals();let v=new Ds,w=new yn(u,d);w.position.x=-.216,v.rotation.order="YXZ",v.add(new yn(m,a),w),n.add(v),s.push({g:v,tail:w})}e.push(f=>{for(let h=0;h<s.length;h++){p0(t,h,f,r);let g=s[h];g.g.position.set(i.x+r.x,i.y-.008+.061*r.rise,i.z+r.z),g.g.rotation.set(0,r.yaw+.042*r.wag,.21*r.rise),g.tail.rotation.y=r.wag*.58}})}function Bv(n,t,e){let i=t.count||3,[s,r,a]=Dr(...t.at),o=[],c=16182222,l=7964811,u=4080976,d=new Vr({side:Dn,vertexColors:!0});function f(p){let m=[],v=[],w=new ee;p((b,_,S,A)=>{w.setHex(b),m.push(..._,...S,...A);for(let T=0;T<3;T++)v.push(w.r,w.g,w.b)});let y=new rn;y.setAttribute("position",new Fe(m,3)),y.setAttribute("color",new Fe(v,3)),y.computeVertexNormals();let M=new Wr(y,d,i);return M.frustumCulled=!1,M.instanceMatrix.setUsage(lc),n.add(M),M}let h=f(p=>{let m=[0,.063,-.127],v=[0,-.06,-.036],w=[0,.022,.147];for(let y of[-1,1]){let M=[y*.045,.013,-.158],b=[y*.067,0,.032];p(14190132,M,m,[0,.012,-.23]),p(c,M,m,b),p(c,M,v,b),p(c,b,v,w),p(l,b,m,w),p(u,b,[y*.09,.051,.238],w)}}),g=[-1,1].map(p=>f(m=>{let v=[0,.021,-.088],w=[0,.01,.073],y=[p*.237,.103,-.118],M=[p*.302,.087,.036];m(l,v,y,M),m(l,v,w,M),m(u,y,[p*.504,.018,.084],M),m(u,M,[p*.453,.012,.119],[p*.184,.068,.065])}));for(let p=0;p<i;p++)o.push({offset:p/i*Math.PI*2+an(p,19),r:t.r*(.7+an(p,20)*.4),h:(an(p,21)-.5)*2});let x=new hn;e.push((p,m,v=1)=>{let w=p%18*Math.PI/9;for(let y=0;y<i;y++){let M=o[y],b=w+M.offset,_=w*2+M.offset,S=.19+.13*Math.cos(_),A=.074+.56*Math.sin(w*29+y)*Math.pow(.5+.5*Math.sin(_*2),2);x.position.set(s+Math.cos(b)*M.r,r+M.h+.47*Math.sin(_),a-Math.sin(b)*M.r),x.scale.setScalar(v),x.rotation.set(.13*Math.cos(_),b,S,"YXZ"),x.updateMatrix(),h.setMatrixAt(y,x.matrix);for(let T=0;T<2;T++)x.rotation.z=S+(T?A:-A),x.updateMatrix(),g[T].setMatrixAt(y,x.matrix)}h.instanceMatrix.needsUpdate=g[0].instanceMatrix.needsUpdate=g[1].instanceMatrix.needsUpdate=!0})}function Bm(n,t,e){let[i,,s,r,,a]=t,o=a-s,c=n.geometry.attributes.position,l=c.array.slice(),u=n.geometry.attributes.color,d=new Qe(new Float32Array(4*c.count),4),f=new Float32Array(c.count);for(let h=0;h<c.count;h++){d.setXYZW(h,u.getX(h),u.getY(h),u.getZ(h),1);let g=e?.55+an(h,4)*.35:.25+an(h,8)*.2;f[h]=Math.max(1,Math.round(18*g/o))}return n.geometry.setAttribute("color",d),h=>{let g=h%18/18,x=g*2*Math.PI;for(let p=0;p<c.count;p++){let m=p*3,v=p*1.7,w=ff((l[m+1]-s)/o-g*f[p]+.028*(Math.cos(x*2+p)-Math.cos(p))),y=e?(Math.cos(p)-Math.cos(x*3+p))*.28:.66*Math.sin(x+p)+(Math.cos(v)-Math.cos(x*4+v))*.32,M=e?0:(Math.sin(x*3+p)-Math.sin(p))*.27;c.setXYZ(p,Math.max(i,Math.min(r,l[m]+y)),s+o*w,l[m+2]+M),d.setW(p,Math.min(1,10*w,10*(1-w)))}c.needsUpdate=d.needsUpdate=!0}}function zm(n,t,e,{hd:i=!1,lights:s=[],grow:r=!1,lite:a=!1,normalMaterial:o}={}){let c={value:0},l=[],u=new Map;for(let g of t)if(g.userData.boat){let x=g.userData.boat;u.has(x)||u.set(x,[]),u.get(x).push(g)}for(let[g,x]of u){let{x:p,y:m,z:v}=g,w=new vt(p,m,v),y=new vt,M=new Yi,b=new Pi;l.push(_=>{let S=_%18*Math.PI/9,A=p*.32+v*.61+S*2,T=-p*.78+v*.46+S*3,C=p*.42-v*.18-S,P=.034*Math.sin(A)+.019*Math.sin(T)+.012*Math.sin(C),F=.034*Math.cos(A),R=.019*Math.cos(T),z=.012*Math.cos(C);M.set(-(.61*F+.46*R-.18*z),0,.32*F-.78*R+.42*z),b.setFromEuler(M),y.copy(w).applyQuaternion(b).negate().add(w),y.y+=P;for(let H=0;H<x.length;H++)x[H].position.copy(y),x[H].quaternion.copy(b)})}let d=g=>i?g*2:g,f=g=>a?Math.ceil(g/2):g;for(let g of t){if(!g.userData.def?.sway)continue;let p=g.material;p.onBeforeCompile=m=>{m.uniforms.uTime=c,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float ph = position.x * 0.55 + position.z * 0.4;
          float k = smoothstep(0.3, 7.0, position.y);
          float breeze = mod(uTime, 18.0) * (PI2 / 18.0);
          transformed.x += (sin(breeze * 5.0 + ph) + 0.4 * sin(breeze * 9.0 + ph * 2.3)) * 0.055 * k;
          transformed.z += cos(breeze * 4.0 + ph * 1.2) * 0.033 * k;`)},p.customProgramCacheKey=()=>"sway"}for(let g of t){if(g.userData.def?.id!=="sea")continue;let x=g.material;x.onBeforeCompile=p=>{p.uniforms.uTime=c,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
          ${hf}
          varying float vCrest;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          vec3 wave = seaWave(position.xz);
          float top = step(0.5, normal.y);
          objectNormal.xz -= top * wave.yz;
          vCrest = top * (wave.x + wave.z);
          #ifdef USE_MAP
            float cycle = mod(uTime, 18.0) / 18.0;
            vMapUv += vec2(cycle, 0.07 * sin(PI2 * cycle)) + top * wave.yz;
          #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
          transformed.y += wave.x * smoothstep(-1.2, 0.05, position.y);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vCrest;`).replace("#include <color_fragment>",`#include <color_fragment>
          float glint = smoothstep(0.018, 0.072, vCrest);
          diffuseColor.rgb += vec3(0.11, 0.15, 0.14) * glint;`)},x.customProgramCacheKey=()=>"sea"}for(let g of t){if(!g.userData.caustics)continue;let x=g.material;x.onBeforeCompile=p=>{p.uniforms.uTime=c,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
${hf}
varying vec4 vCaustics;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float depth = ${St+ge} - position.y;
          if (abs(depth) < 0.4) depth += seaWave(position.xz).x;
          vCaustics = vec4(position.xz - position.y * vec2(0.65, 0.75), uv.x, depth);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uTime;
          varying vec4 vCaustics;
          float caustics(vec2 p) {
            // \u4E24\u7EC4\u6CE2\u628A\u7F51\u683C\u6162\u6162\u63C9\u5F2F\uFF0C18 \u79D2\u56DE\u5230\u539F\u4F4D\u3002
            float phase = mod(uTime, 18.0) * (PI2 / 18.0);
            p += 0.22 * vec2(cos(phase), sin(phase));
            p += 0.18 * sin(p.yx * vec2(2.7, 2.3) + vec2(phase, -phase));
            p += 0.07 * sin(p.yx * 5.1 + p * 2.2 - 2.0 * phase);
            // Voronoi\uFF1A\u5230\u6700\u8FD1\u4E24\u70B9\u7684\u8DDD\u79BB\u8D8A\u63A5\u8FD1\uFF0C\u5149\u8D8A\u96C6\u4E2D\u3002
            vec2 cell = floor(p), f = fract(p);
            float d1 = 8.0, d2 = 8.0;
            for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
              vec2 offset = vec2(x, y);
              vec2 jitter = sin(mat2(127.1, 269.5, 311.7, 183.3) * (cell + offset) + phase);
              vec2 delta = offset + 0.5 + 0.31 * jitter - f;
              float d = dot(delta, delta);
              d2 = min(d2, max(d1, d));
              d1 = min(d1, d);
            }
            float edge = 1.0 - smoothstep(0.0, 0.24, sqrt(d2) - sqrt(d1));
            return edge * (0.5 + 0.65 * smoothstep(0.04, 0.42, d1));
          }`).replace("#include <color_fragment>",`#include <color_fragment>
          float strength = vCaustics.z * smoothstep(0.0, 0.1, vCaustics.w);
          if (strength > 0.0) {
            diffuseColor.rgb *= 1.0 + vec3(0.65, 0.57, 0.39) * strength * caustics(vCaustics.xy);
          }`)},x.customProgramCacheKey=()=>"caustics"}for(let g of t){if(g.userData.def?.id!=="foam")continue;let x=g.material;x.onBeforeCompile=p=>{p.uniforms.uTime=c,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
${hf}
varying vec3 vSurf;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          transformed.y += seaWave(position.xz).x;
          vSurf = vec3(position.xz, uv.x);`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime;
varying vec3 vSurf;`).replace("#include <color_fragment>",`#include <color_fragment>
          vec2 p = vSurf.xy;
          if (max(abs(p.x), abs(p.y)) > ${Zt.toFixed(1)}) discard;
          // \u6BCF 18 \u79D2\u4E09\u6B21\u6DA8\u9000\u3002\u6CBF\u5CB8\u9519\u5F00\u76F8\u4F4D\uFF0C\u95ED\u5408\u7684\u5C9B\u5CB8\u5728\u63A5\u7F1D\u5904\u4E5F\u8FDE\u7EED\u3002
          float phase = mod(uTime, 18.0) * (PI2 / 18.0);
          float lag = 1.1 * cos(dot(p, vec2(0.72, 0.41)))
                    + 0.55 * sin(dot(p, vec2(-0.48, 1.05)) - phase);
          float swell = 0.5 - 0.5 * cos(3.0 * phase + lag);
          float ripple = sin(p.x * 3.1 + p.y * 2.3 + phase) * sin(p.y * 4.7 - p.x * 1.9 - phase);
          float crest = mix(0.74, 0.34, swell) + 0.075 * ripple;
          float width = mix(0.14, 0.30, swell);
          float d = vSurf.z - crest;
          // \u6CE1\u6CAB\u8FD1\u5CB8\u4E00\u4FA7\u539A\uFF0C\u5F80\u6D77\u91CC\u6563\u6210\u7EC6\u788E\u7684\u6CE1\u70B9\u3002
          vec2 q = p * 13.0 + 1.4 * sin(p.yx * 6.2 + p * 3.3 + phase);
          float bubbles = sin(q.x + 4.0 * p.y + phase) * sin(q.y - 5.0 * p.x - phase);
          float foam = 1.0 - smoothstep(0.025, width, abs(d) + 0.09 * bubbles);
          float flecks = smoothstep(0.15, 0.85, bubbles) * (1.0 - smoothstep(0.0, 0.2, abs(d - width)));
          float patches = sin(2.6 * p.x - 1.7 * p.y + phase) + sin(3.8 * p.y + p.x - phase);
          float fade = smoothstep(0.0, 0.1, min(vSurf.z, 1.0 - vSurf.z));
          diffuseColor.rgb *= vec3(1.1, 1.12, 1.15);
          diffuseColor.a *= max(foam, 0.58 * flecks) * fade * smoothstep(-1.55, 0.15, patches) * mix(0.55, 0.93, swell);`)},x.customProgramCacheKey=()=>"surf"}for(let g of t){if(g.userData.def?.id!=="brook")continue;let x=g.material,p=e.actors?.find(v=>v.kind==="koi"&&v.pool),m=Lv(g.userData.def.stones);x.roughness=.48,x.onBeforeCompile=v=>{v.uniforms.uTime=c,v.uniforms.uEddy={value:m},v.uniforms.uPond={value:p?new We(p.at[0],-p.at[1],1/p.pool[0],1/p.pool[1]):new We(100,100,1,1)},v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec4 vBrook; varying vec2 vBed; uniform vec4 uPond;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBed = position.xz * vec2(1.,-1.) / `+(2*Zt).toFixed(1)+" + 0.5; vBrook = vec4(uv, 1.0 - normal.y, length((position.xz - uPond.xy) * uPond.zw));"),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vBrook; varying vec2 vBed; uniform sampler2D uEddy; uniform float uTime;`).replace("#include <color_fragment>",`#include <color_fragment>
          float spin = mod(uTime, 18.0) * (6.28318531 / 18.0);
          vec4 wake = texture2D(uEddy, vBed);
          float shore = abs(vBrook.x * 2.0 - 1.0);
          float u = vBrook.x + .104 * (wake.r - wake.g);
          float v = vBrook.y + .073 * wake.a;
          float drift = v * 6.4 - spin * 10.0 + 0.7 * sin(u * 7.0 + v * 2.0 + spin * 3.0);
          float swell = sin(drift) + 0.52 * cos(v * 13.0 - spin * 21.0 - u * 6.2);
          float ridge = smoothstep(0.93, 1.52, swell);
          float jet = sin(v * 9.0 - spin * 17.0 + 0.82 * cos(u * 17.0 + v * 2.0 + spin * 2.0));
          float fan = u + 0.062 * sin(v * 4.0 - spin * 3.0 + u * 6.2);
          float sheet = 0.62 * cos(fan * 43.0 + jet) + 0.38 * sin(fan * 66.0 - 2.0 * jet);
          float threads = smoothstep(0.34, 0.92, sheet) * smoothstep(-0.65, 0.8, jet);
          float edge = smoothstep(0.42, 1.0, shore + 0.14 * sin(drift * 0.5 + u * 3.0));
          float white = 0.34 * ridge + 0.27 * threads + 0.054 * jet + 0.10 * edge;
          white += smoothstep(0.013, 0.38, vBrook.z) * (0.18 + 0.13 * sheet + 0.18 * ridge);
          vec3 tint = mix(vec3(0.037, 0.28, 0.32), vec3(0.19, 0.60, 0.55),
              0.43 + 0.22 * sin(v * 2.1) + 0.14 * swell + 0.12 * cos(u * 14.0 + spin * 2.0));
          float splash = .52 + .28 * sheet + .20 * sin(drift * 2. + u * 23.);
          white += (.67 * wake.b + .36 * max(wake.r, wake.g)) * splash + .36 * wake.a * threads;
          diffuseColor.rgb = tint * (1.0 - edge * 0.17 - wake.a * .23) + vec3(0.72, 0.92, 0.85) * max(white, -0.032);
          diffuseColor.a *= smoothstep(0.91, 1.055, vBrook.w);
          diffuseColor.a *= 1.0 - 0.52 * smoothstep(0.82, 1.0, shore);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
          // \u6797\u836B\u91CC\u4E5F\u80FD\u770B\u89C1\u788E\u6CAB\u3002\u4EAE\u75D5\u8D34\u4F4F\u77F3\u7F18\uFF0C\u7ED5\u8FC7\u53BB\u540E\u5206\u6210\u65AD\u7EED\u7684\u7EC6\u7EBF\u3002
          float turn = max(wake.r, wake.g);
          float flecks = smoothstep(.24, .83, .58 * jet + .42 * sheet);
          float glint = wake.b * (.15 + .29 * splash) + turn * (.09 + .20 * flecks);
          gl_FragColor.rgb += vec3(.69, .9, .83) * glint;`)},x.customProgramCacheKey=()=>"brook"}for(let g of t){let x=g.userData.def;if(!x?.water||x.id==="sea"||!g.material.map)continue;let p=g.material,m=p.map;if(x.id==="water"){let w=e.actors?.find(M=>M.kind==="koi"),y=[0,1,2].map(M=>{if(!w)return new ne(100,100);let b=p0(w,d0(w.count||3,M),M*6,{});return new ne(b.x+.185*Math.cos(b.yaw),b.z-.185*Math.sin(b.yaw))});w&&(p.opacity=.57),p.roughness=.47,p.onBeforeCompile=M=>{M.uniforms.uTime=c,M.uniforms.uExtent={value:new ne(1/(w?.pool?.[0]||100),1/(w?.pool?.[1]||100))},M.uniforms.uTouch={value:y},M.uniforms.uPool={value:new ne(w?.at[0]??0,-(w?.at[1]??0))},M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPond;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPond = position.xz;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPond; uniform vec2 uPool, uTouch[3], uExtent; uniform float uTime;`).replace("#include <color_fragment>",`#include <color_fragment>
            vec2 p = vPond - uPool;
            float t = mod(uTime, 18.0) / 18.0;
            float a = sin(3.7 * p.x + p.y * 2.1 + PI2 * t);
            float b = sin(10.1 * p.y + a + 2.0 * sin(p.x - PI2 * t * 2.0) + PI2 * t * 4.0);
            float c = sin(4.0 * p.x - 5.0 * p.y + b + PI2 * t * 3.0);
            float light = smoothstep(1.71, 2.85, a + b + c);
            float u = fract(3.0 * t);
            vec2 src = uTouch[int(min(2., floor(t * 3.)))];
            float r = length(p - src) - 1.74 * u * (1.4 - 0.4 * u) + 0.011 * c;
            float band = min(abs(r), abs(r + 0.16) + 0.008);
            float rings = (1.0 - smoothstep(0.004, 0.039 + min(0.024, fwidth(r)), band))
              * smoothstep(0.0, 0.054, u) * (1.0 - smoothstep(0.17, 0.96, u));
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.042, 0.39, 0.43), 0.68)
              + vec3(0.62, 0.92, 0.83) * (0.18 * light + 0.32 * rings + 0.032 * c + 0.018 * b);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
            // \u6F6D\u5FC3\u6BD4\u6EAA\u6C34\u6DF1\u4E9B\u3002\u6D45\u5904\u900F\u51FA\u5CB8\u8FB9\u5E95\u8272\uFF0C\u6CE2\u5CF0\u7559\u4E00\u7B14\u5929\u5149\u3002
            float shallows = smoothstep(0.6, 1.03, length(p * uExtent) + .03 * b);
            vec3 sky = mix(vec3(.028,.341,.398), vec3(.18,.51,.481), shallows);
            gl_FragColor.rgb = mix(gl_FragColor.rgb, sky, .39)
              + vec3(.74,.98,.90) * (.30 * rings + .104 * light + .029 * a + .013 * b);
            gl_FragColor.a *= 1. - .19 * shallows;`)},p.customProgramCacheKey=()=>"pond"}let v=x.id==="waterfall";l.push(w=>{let y=w%18/18;m.offset.set(v?0:y,v?y*16:.105*Math.sin(y*2*Math.PI))})}let h=n.children.length;for(let g of e.actors||[])if(g.kind==="snow"){let[x,p,m,v,w,y]=g.box,M=f(g.count||200),b=Cc(M,_=>Dr(x+an(_,1)*(v-x),p+an(_,2)*(w-p),m+an(_,3)*(y-m)),["#FFFFFF","#EEF4FF"],{size:d(2),opacity:.95,hd:i});n.add(b),l.push(Bm(b,g.box,!0))}else if(g.kind==="leaves"){let[x,p,m,v,w,y]=g.box,M=f(g.count||50),b=Cc(M,_=>Dr(x+an(_,5)*(v-x),p+an(_,6)*(w-p),m+an(_,7)*(y-m)),["#F2B3C6","#E8A24A","#A9CF72","#F9D6E0","#D9853B"],{size:d(2),hd:i});n.add(b),l.push(Bm(b,g.box,!1))}else if(g.kind==="spray"||g.kind==="smoke"){let x=g.kind==="smoke",p=f(g.count||20),[m,v,w]=Dr(...g.at),y=x?3:.9;if(g.zTop!=null){Fv(t,c,g);let _=Cc(f(9),()=>[m,v,w],["#ECFAFF"],{size:d(8),opacity:.12,hd:!0});_.renderOrder=4,n.add(_);let S=_.geometry.attributes.position;l.push(A=>{for(let T=0;T<S.count;T++){let C=A%18*(Math.PI*2/1.5)+T*2.4,P=(an(T,31)-.5)*g.width+.12*Math.sin(C),F=.18+.12*Math.cos(C);S.setXYZ(T,m+(g.front?P:F),v+.2+.18*Math.sin(C),w+(g.front?F:P))}S.needsUpdate=!0})}let M=Cc(p,()=>[m,v,w],x?["#D8D4CE","#C9C4BD"]:["#FFFFFF","#E4F4FA"],{size:d(x?3:2),opacity:x?.55:.9,hd:i});g.cover&&(M.userData.cover=g.cover),n.add(M);let b=M.geometry.attributes.position;l.push(_=>{for(let S=0;S<p;S++){let A=_%18/y+an(S,11),T=ff(A),C=Math.floor(A)%(x?6:20),P=(an(S,12+C)-.5)*(x?.4:1),F=(an(S,13+C)-.5)*(x?.4:.8);x?b.setXYZ(S,m+P*T+T*.9,v+T*2.4,w+F*T):b.setXYZ(S,m+P*T,v+Math.sin(T*Math.PI)*(.35+an(S,14)*.35),w+F*T)}b.needsUpdate=!0})}else if(g.kind==="motes"){let[x,p,m,v,w,y]=g.box,M=f(g.count||30),b=Cc(M,A=>Dr(x+an(A,15)*(v-x),p+an(A,16)*(w-p),m+an(A,17)*(y-m)),["#FFE2B0","#FFF1D6"],{size:d(1),opacity:.85,hd:i,blending:ja});n.add(b);let _=b.geometry.attributes.position,S=Float32Array.from(_.array);l.push(A=>{let T=A%18*Math.PI/9;for(let C=0;C<M;C++)_.setXYZ(C,S[C*3]+Math.sin(T+C)*.25,S[C*3+1]+Math.sin(T+C*2)*.2,S[C*3+2]+Math.cos(T+C)*.25);_.needsUpdate=!0})}else if(g.kind==="koi")Ov(n,g,l);else if(g.kind==="fish")g.paths.length&&Uv(n,t,g.paths,l);else if(g.kind==="lift"&&g.pts?.length>1){let M=function(T,C,P,F,R,z,H){v.push({local:new Oe().makeScale(F,R,z).setPosition(T,C,P),color:H})},x=g.count||12,p=Om(g),m={},v=[],w=14239802,y=4340800;M(0,-.78,0,.55,.085,.36,w),M(0,-.59,-.16,.55,.31,.06,w),M(0,-.49,-.19,.54,.048,.029,16770218),M(0,-.04,-.075,.046,.06,.21,y),M(0,-.35,-.18,.04,.61,.04,y);for(let T of[-1,1])M(T*.255,-.59,0,.032,.035,.37,y),M(T*.255,-.69,.14,.032,.18,.035,y);let b=new Wr(new ar,new Us({roughness:.65}),x*v.length),_=new hn,S=new Oe,A=new ee;for(let T=0;T<b.count;T++)b.setColorAt(T,A.setHex(v[T%v.length].color));b.instanceMatrix.setUsage(lc),b.castShadow=!a,b.userData.ownerFace=g.face,b.boundingSphere=new Zi().setFromPoints(g.pts.map(T=>new vt(...Dr(...T)))),b.boundingSphere.radius+=1.7,n.add(b),l.push((T,C,P=1)=>{_.scale.setScalar(P);for(let F=0;F<x;F++){p(F,T,m),_.position.set(m.x,m.y,m.z),_.rotation.y=m.yaw,_.updateMatrix();for(let R=0;R<v.length;R++)b.setMatrixAt(F*v.length+R,S.multiplyMatrices(_.matrix,v[R].local))}b.instanceMatrix.needsUpdate=!0})}else g.kind==="birds"&&Bv(n,g,l);if(s.forEach((g,x)=>{let p=g.intensity;l.push(m=>{let v=m%18*Math.PI/9;g.intensity=p*(1+.06*Math.sin(v*21+x*1.9)*Math.sin(v*8+x))})}),r){let g=Nm(t,o),x=n.children.slice(h),p=x.map(m=>m.isPoints?m.material.opacity:1);return(m,v)=>{g(m),c.value=Math.max(0,m-es);let w=Math.min(1,c.value/.46),y=w*w*(3-2*w);for(let M=0;M<x.length;M++){let b=x[M];b.visible=y>0,b.isPoints?b.material.opacity=p[M]*y:b.isGroup&&b.scale.setScalar(y)}for(let M=0;M<l.length;M++)l[M](c.value,v,y);for(let M=0;M<s.length;M++)s[M].intensity*=y}}return(g,x)=>{c.value=g;for(let p of l)p(g,x)}}var uf=class extends gr{constructor(t,e,i,s=!1){super({name:"Clay",uniforms:{tDiffuse:{value:null},tDepth:{value:null},midY:{value:.5},pixel:{value:new ne},metres:{value:0},rangeZ:{value:t.far-t.near},ground:{value:new ne(t.position.distanceTo(e)-t.near+(e.y+3.6)/i.se,i.ce/i.se)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }`,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        uniform highp sampler2D tDepth;
        uniform vec2 pixel, ground;
        uniform float midY, metres, rangeZ;

        float dz(vec2 offset, float depth) {
          return (depth - texture2D(tDepth, vUv + offset * pixel).r) * rangeZ;
        }
        // \u5728\u8F6E\u5ED3\u4E0A\u9009\u6DF1\u5EA6\u53D8\u5316\u5C0F\u7684\u4E00\u8FB9\u4F30\u6CD5\u7EBF\uFF0C\u5C3D\u91CF\u4E0D\u8BA9\u8EAB\u540E\u7684\u666F\u7269\u628A\u8FB9\u52FE\u9ED1\u3002
        float slope(vec2 axis, float depth) {
          float a = dz(axis, depth), b = dz(-axis, depth);
          return (abs(a) < abs(b) ? a : -b) / metres;
        }
        float sampleLight(vec2 offset, float depth, vec3 n, inout float glow, inout vec4 shadow) {
          vec2 p = floor(offset / metres + 0.5);
          vec3 v = vec3(p * metres, dz(p, depth));
          float d2 = dot(v, v);
          float shade = max(0.0, dot(v, n) * inversesqrt(d2 + 0.0001) - 0.075);
          // \u53EA\u8BA9\u5F88\u4EAE\u7684\u6696\u7A97\u548C\u706F\u5411\u5468\u56F4\u900F\u4E00\u70B9\u5149\uFF0C\u767D\u96EA\u548C\u5929\u7A7A\u4E0D\u6CDB\u5149\u3002
          vec3 c = texture2D(tDiffuse, vUv + p * pixel).rgb;
          // \u53EA\u6DF7\u5408\u80CC\u666F\u677F\u4E0A\u540C\u4E00\u5E73\u9762\u7684\u6295\u5F71\uFF0C\u5E95\u5EA7\u8FB9\u7F18\u548C\u6D45\u6C34\u4FDD\u6301\u6E05\u6670\u3002
          float same = 1.0 - step(0.003, abs(v.z + v.y * ground.y));
          shadow += vec4(c, 1.0) * same * step(0.5, c.r);
          glow += smoothstep(0.94, 1.25, c.r) * smoothstep(0.32, 0.66, c.r - c.b)
                * smoothstep(0.22, 0.52, c.g) / (1.0 + dot(offset, offset) * 8.0);
          return shade * (1.0 - smoothstep(0.05, 1.28, d2));
        }
        void main() {
          float depth = texture2D(tDepth, vUv).r;
          vec3 n = normalize(vec3(-slope(vec2(1, 0), depth), -slope(vec2(0, 1), depth), 1.0));
          float ao = 0.0, glow = 0.0;
          vec4 shadow = vec4(0.0);
          // \u6210\u5BF9\u7684\u87BA\u65CB\u91C7\u6837\uFF0C\u8FD1\u5904\u7167\u987E\u7EC6\u7F1D\uFF0C\u8FDC\u5904\u7167\u987E\u5C4B\u6A90\u548C\u6811\u51A0\u3002
          vec2 dir = vec2(0.96, 0.28);
          // \u624B\u673A\u53EA\u91C7\u4E09\u5BF9\uFF0C\u628A\u91C7\u6837\u70B9\u62C9\u5F00\uFF0C\u4FDD\u6301\u5927\u81F4\u76F8\u540C\u7684\u534A\u5F84\u548C\u660E\u6697\u3002
          for (int i = 0; i < ${s?3:6}; i++) {
            vec2 offset = dir * (0.072 + ${s?"0.09":"0.018"} * float(i * i));
            ao += sampleLight(offset, depth, n, glow, shadow);
            ao += sampleLight(-offset, depth, n, glow, shadow);
            dir = mat2(0.362, 0.932, -0.932, 0.362) * dir;
          }
          ${s?"ao *= 2.0; glow *= 2.0; shadow *= 2.0;":""}
          vec4 base = texture2D(tDiffuse, vUv);
          float groundDepth = ground.x + (vUv.y - midY) * metres / pixel.y * ground.y;
          if (abs(groundDepth - depth * rangeZ) < 0.003 && base.r > 0.5) {
            base.rgb = (shadow.rgb + 1.5 * base.rgb) / (shadow.a + 1.5);
          }
          vec2 border = min(vUv, 1.0 - vUv) * metres / pixel;
          ao *= smoothstep(0.0, 0.55, min(border.x, border.y));
          vec3 c = base.rgb * (1.0 - min(0.48, ao * 0.165) * vec3(1.0, 0.96, 0.85));
          c += vec3(1.0, 0.52, 0.21) * (glow * 0.022);
          // \u6536\u4F4F\u8FC7\u4EAE\u7684\u706F\u5FC3\uFF0C\u4FDD\u7559\u6696\u8272\u3002\u53EF\u9009\u7684 AgX \u548C\u8F93\u51FA\u989C\u8272\u7A7A\u95F4\u4ECD\u7531\u6E32\u67D3\u5668\u51B3\u5B9A\u3002
          vec3 high = max(c - 0.88, vec3(0.0));
          c -= high * high / (high + 0.24);
          gl_FragColor = vec4(c, base.a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),this.span=t.right-t.left}pose(t,e,i){this.span=i.right-i.left,this.uniforms.midY.value=.5+.5*i.projectionMatrix.elements[13],this.uniforms.metres.value=this.span*this.uniforms.pixel.value.x/i.zoom,this.uniforms.ground.value.set(150-i.near+(t.y+3.6)/Math.sin(e),1/Math.tan(e))}setSize(t,e){this.uniforms.pixel.value.set(1/t,1/e),this.uniforms.metres.value=this.span/t}render(t,e,i){this.uniforms.tDepth.value=i.depthTexture,super.render(t,e,i)}};function Hm(){let n=new Uint8Array(131072);for(let e=0,i=625341585;e<n.length;e++)i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),n[e]=(i^i>>>15)&255;let t=new Do(n,32,32,32);return t.format=Si,t.minFilter=t.magFilter=ln,t.wrapS=t.wrapT=t.wrapR=rr,t.unpackAlignment=1,t.needsUpdate=!0,t}var m0=`
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y); }`,Gm=`
${m0}
uniform vec3 uLight;
uniform float uCss;
#define CSS uCss
const float uHatchSpacing = 5.5, uHatch = 0.55;
float toneOf(vec3 n){
  float d = dot(n, uLight);
  return d > 0.75 ? 1.0 : (d > 0.35 ? 0.9 : (d > -0.1 ? 0.79 : (d > -0.42 ? 0.71 : 0.66)));
}
vec3 shade(vec3 c, float s){
  return c * s * mix(vec3(1.0), vec3(0.93, 0.92, 1.06), (1.0 - s) * 3.0);
}
float hatchLayer(vec2 p, vec2 dir, float seed){
  float lod = log2(max(CSS, 1.0) / 32.0);
  float o = floor(lod), fr = lod - o, scr = exp2(fr);
  vec2 q = p * (32.0 * exp2(o) / uHatchSpacing);
  float hv = dot(q, vec2(-dir.y, dir.x)) + (mix(n2(q * 0.16 + seed), n2(q * 0.32 + seed), fr) - 0.5) * 1.1 / scr;
  float ha = dot(q, dir);
  float d = abs(fract(hv) - 0.5);
  float stroke = 1.0 - smoothstep(0.14 / scr, 0.36 / scr, d);
  float between = (1.0 - smoothstep(0.14 / scr, 0.36 / scr, 0.5 - d)) * smoothstep(0.1, 0.9, fr);
  float lifted = mix(n2(vec2(hv * 0.9 + seed, ha * 0.2)), n2(vec2(hv * 1.8 + seed, ha * 0.4)), fr);
  return max(stroke, between) * smoothstep(0.3, 0.62, lifted);
}
vec3 graphite(vec3 col, vec3 n, vec3 vW, vec2 vId, float s) {
  vec2 tang = normalize(vec2(-n.z, n.x) + vec2(0.00001, 0.0));
  bool flatish = abs(n.y) > 0.7;
  vec2 hp = flatish ? vW.xz : vec2(dot(vW.xz, tang), vW.y);
  float ang = (flatish ? 0.35 : 0.95) + (h1(vId * 91.7) - 0.5) * 0.4;
  vec2 hd = vec2(cos(ang), sin(ang));
  float depth = s > 0.95 ? 0.22 : (s > 0.85 ? 0.5 : (s > 0.75 ? 0.8 : 1.0));
  float amount = hatchLayer(hp, hd, 0.0) * depth;
  if (s < 0.75) {
    amount = max(amount, hatchLayer(hp / 1.3, vec2(-hd.y, hd.x), 9.0) * 0.6);
  }
  col *= 1.0 - uHatch * amount * 0.17;
  return col;
}`,Vm=`
${m0}
uniform float uTime;
uniform float uCss;
float waveMarks(vec2 p, vec2 r, float C, float j, float seed, float lenA, float lenB, float taper,
                float wFreq, float wAmp, float wSpeed, float lifeSpeed, float keep, float w, float fw){
  vec2 id = floor(p / C);
  float rr = h1(id + seed);
  if (rr < keep) return 0.0;
  vec2 d = p - (id + 0.5) * C - (vec2(h1(id + seed + 1.7), h1(id + seed + 5.3)) - 0.5) * 2.0 * j;
  vec2 lp = vec2(dot(d, r), dot(d, vec2(-r.y, r.x)));
  float len = lenA + rr * lenB;
  float phase = mod(uTime, 18.0) * (PI2 / 18.0);
  float wav = sin(lp.x * wFreq + rr * 6.0 + phase * wSpeed) * wAmp;
  float life = 0.5 + 0.5 * sin(phase * lifeSpeed + rr * 40.0);
  return (1.0 - smoothstep(w - fw, w + fw, abs(lp.y - wav))) * (1.0 - smoothstep(len - taper, len, abs(lp.x))) * smoothstep(0.25, 0.7, life);
}
vec3 watercolour(vec3 vW, vec3 n, vec3 base, float crest) {
  vec2 r2 = normalize(vec2(viewMatrix[0][0], viewMatrix[2][0]));
  float fwq = fwidth(dot(vW.xz, vec2(-r2.y, r2.x))) * 1.2;
  float face = step(0.5, n.y), close = smoothstep(24., 61., uCss);
  vec2 drift = 0.19 * vec2(cos(mod(uTime, 18.) * PI2 / 18.), sin(mod(uTime, 18.) * PI2 / 18.));
  float marks = 0.0;
  if (close > 0.0) marks += close * 0.85 * waveMarks(vW.xz - drift, r2, 0.55, 0.1, 0.0, 0.11, 0.08, 0.05, 26.0, 0.014, 4., 2., 0.45, 0.011, fwq);
  if (close < 1.0) marks += (1.0 - close) * 0.7 * waveMarks(vW.xz - drift * 1.7, r2, 1.9, 0.12, 31.0, 0.4, 0.4, 0.2, 5.5, 0.05, 3., 1., 0.34, max(0.03, 0.75 / uCss), fwq);
  vec3 sea = mix(vec3(.238,.468,.745), vec3(.373,.628,.871), face);
  return mix(sea * .85 + base * .15 + crest * .35, vec3(.98), marks * face);
}`,Wm=`
varying vec2 vUv;
uniform sampler2D tColor, tId;
uniform highp sampler2D tDepth;
uniform highp sampler3D tNoise;
uniform vec2 uOut;
uniform vec3 uEye, uRight, uUp, uForward, uWeights;
uniform float uNear, uDepthRange, uCss, uPR, uThick, uInner;
const float uDepthT = .07, uWobble = 1.0;
const vec3 uInk = vec3(58.,47.,42.) / 255.;
const vec3 sheet = vec3(247.,239.,219.) / 255.;
${m0}
vec3 toLinear(vec3 c){ return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c)); }
vec3 toSrgb(vec3 c){ c = max(c, vec3(0.0)); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c)); }
vec4 n3(vec3 p){
  vec3 i = floor(p), f = p - i;
  return texture(tNoise, (i + f * f * (3.0 - 2.0 * f) + 0.5) / 32.0);
}

vec4 penAt(vec2 uv, float t){
  vec2 r = 2.0 * uPR / uOut;
  float d = texture(tDepth, uv).x;
  d = min(d, min(texture(tDepth, uv + vec2(r.x, 0.0)).x, texture(tDepth, uv - vec2(r.x, 0.0)).x));
  d = min(d, min(texture(tDepth, uv + vec2(0.0, r.y)).x, texture(tDepth, uv - vec2(0.0, r.y)).x));

  vec2 ndc = uv * 2.0 - 1.0;
  vec3 p = uEye + uRight * ndc.x + uUp * ndc.y + uForward * (uNear + d * uDepthRange) + t;
  float lod = log2(max(uCss, 1e-3));

  float o = floor(lod), fr = lod - o, s = exp2(o);
  vec2 slow = mix(n3(p * s * 0.04 + 41.0).zw, n3(p * s * 0.08 + 41.0).zw, fr);
  vec2 wob = mix(n3(p * s * 0.21).xy, n3(p * s * 0.42).xy, fr);
  return vec4(wob - 0.5, slow);

}

vec3 decN(vec4 s){ vec2 xy = s.xy * 2.0 - 1.0; return vec3(xy, sqrt(max(0.0, 1.0 - dot(xy, xy)))); }

float surfaceEdgeAt(vec2 uv, vec2 px){
  vec4 s0 = texture(tId, uv);
  vec3 n0 = decN(s0);
  vec2 ox = vec2(px.x * uInner, 0.0), oy = vec2(0.0, px.y * uInner);
  vec4 sa = texture(tId, uv + ox), sb = texture(tId, uv - ox), sc = texture(tId, uv + oy), sd = texture(tId, uv - oy);
  float eId = step(0.5 / 255.0, abs(sa.z - s0.z) + abs(sa.w - s0.w));
  eId = max(eId, step(0.5 / 255.0, abs(sb.z - s0.z) + abs(sb.w - s0.w)));
  eId = max(eId, step(0.5 / 255.0, abs(sc.z - s0.z) + abs(sc.w - s0.w)));
  eId = max(eId, step(0.5 / 255.0, abs(sd.z - s0.z) + abs(sd.w - s0.w)));
  float turn = min(min(dot(n0, decN(sa)), dot(n0, decN(sb))), min(dot(n0, decN(sc)), dot(n0, decN(sd))));
  float eN = 1.0 - smoothstep(0.8, 0.9, turn);
  return max(eId * uWeights.y, eN * uWeights.z);
}

float depthEdgeAt(vec2 uv, vec2 px){
  ivec2 size = textureSize(tDepth, 0);
  ivec2 o = min(max(ivec2(1), ivec2(px * vec2(size) + 0.5)), (size - 1) / 2);
  ivec2 c = clamp(ivec2(floor(uv * vec2(size))), o, size - 1 - o);
  float dm = texelFetch(tDepth, c, 0).x;
  float da = texelFetch(tDepth, c + ivec2(o.x, 0), 0).x, db = texelFetch(tDepth, c - ivec2(o.x, 0), 0).x;
  float dc = texelFetch(tDepth, c + ivec2(0, o.y), 0).x, dd = texelFetch(tDepth, c - ivec2(0, o.y), 0).x;
  float jump = max(abs(da + db - 2.0 * dm), abs(dc + dd - 2.0 * dm)) * uDepthRange;

  vec4 s0 = texture(tId, uv);
  float drawn = step(0.5 / 255.0, s0.z + s0.w) * (1.0 - step(0.999, s0.w));
  return smoothstep(uDepthT, uDepthT * 2.0, jump) * drawn * uWeights.x;
}

float edge(vec2 uv, float thick){
  vec2 px = thick * uPR * 0.5 / uOut;
  vec2 q = 0.5 / uOut;
  vec2 t1 = vec2(q.x, 0.5 * q.y), t2 = vec2(-0.5 * q.x, q.y), t3 = vec2(-q.x, -0.5 * q.y), t4 = vec2(0.5 * q.x, -q.y);
#ifdef FINE_DEPTH
  return 0.25 * (max(surfaceEdgeAt(uv + t1, px), depthEdgeAt(uv + t1, px)) + max(surfaceEdgeAt(uv + t2, px), depthEdgeAt(uv + t2, px))
               + max(surfaceEdgeAt(uv + t3, px), depthEdgeAt(uv + t3, px)) + max(surfaceEdgeAt(uv + t4, px), depthEdgeAt(uv + t4, px)));
#else
  float surf = 0.25 * (surfaceEdgeAt(uv + t1, px) + surfaceEdgeAt(uv + t2, px) + surfaceEdgeAt(uv + t3, px) + surfaceEdgeAt(uv + t4, px));
  float depth = 0.5 * (depthEdgeAt(uv + t1, px) + depthEdgeAt(uv + t3, px));
  return max(surf, depth);
#endif
}
void main() {
  vec2 fc = gl_FragCoord.xy / uPR;
  float steady = min(uWobble, 1.0);
  vec4 pen = penAt(vUv, 0.0);
  float thick = uThick;
  float weight = mix(1.0, 0.72 + 0.56 * pen.z, steady);
  float e = edge(vUv + pen.xy * uWobble * uPR / uOut, thick * weight);
  vec4 c0 = texture(tColor, vUv);
  vec4 sid = texture(tId, vUv);
  float bg = 1.0 - step(0.5 / 255.0, sid.z + sid.w);
  vec3 g = toSrgb(c0.rgb + toLinear(sheet) * (1.0 - c0.a));
  g = mix(g, sheet, .11 * (1.0 - bg));
  float dens = mix(1.0, 0.8 + 0.2 * pen.w, steady);
  g = mix(g, uInk, clamp(e * 1.07, 0.0, 1.0) * dens);

  float speck = h1(floor(fc)) - 0.5;
  float fibre = n2(vec2(fc.x * 0.08 + fc.y * 0.03, fc.y * 0.9 - fc.x * 0.25)) - 0.5;
  float mott = (n2(fc * 0.011) - 0.5) + 0.6 * (n2(fc * 0.032 + 5.0) - 0.5);
  float fleck = step(0.9965, h1(floor(fc * 0.5) + 3.1));
  float grain = speck * 0.05 + fibre * 0.04 + mott * 0.05 - fleck * 0.06;
  g += grain * mix(0.36, 1.0, bg);
  gl_FragColor = vec4(g, 1.0);
}`;function Xm(n,t){let e=Math.max(yi.inkFarPx+1,yi.inkNearPx),i=Math.min(1,Math.max(0,(t-yi.inkFarPx)/(e-yi.inkFarPx))),s=Math.min(1,Math.max(.3,t/Math.max(1,yi.inkFarPx))),r=(yi.inkDetailFar+(1-yi.inkDetailFar)*i)*s,a=(yi.inkWidthFar+(yi.inkWidth-yi.inkWidthFar)*i)*Math.max(.7,s),o=Math.min(1,Math.max(0,(i-.25)/.6)),c=a+(Math.min(a,yi.inkWidthInner)-a)*o*o*(3-2*o);n.uThick.value=a,n.uInner.value=c/Math.max(.001,a),n.uWeights.value.set(yi.inkSilhouette,yi.inkSeam*r,yi.inkCrease*r)}var yi={inkWidth:1.5,inkWidthInner:.85,inkWidthFar:.95,inkNearPx:110,inkFarPx:18,inkSilhouette:1,inkSeam:.95,inkCrease:.8,inkDetailFar:.6};function zv(n,t,e){let i=n.userData.faces,s=new Uint8Array(i.length*6);for(let r=0;r<i.length;r++){let a=i[r],o=t.obj[a]*t.materials.length+t.mat[a],c=e.get(o);c||(c=1+e.size%65279,e.set(o,c));let l=r*6;s[l]=s[l+2]=s[l+4]=c&255,s[l+1]=s[l+3]=s[l+5]=c>>>8}n.geometry.setAttribute("inkId",new Qe(s,2,!0))}var qm={roof_red:"#e47a66",roof_grey:"#6d8ccf",teal:"#7cbf9b",shop_green:"#69a58e",brick:"#e89b7b",grass:"#b9dc94",rock:"#b8ab9e",forest_floor:"#92b46b",sand:"#f0e2b6",leaf:"#a2cc72",leaf_light:"#b9dc86",leaf_dark:"#80b35d",pine:"#609961",cypress:"#77a265",crown:"#a3cf80",crown_light:"#bbdb88",crown_shade:"#77ac64",pine_tip:"#9fc576",soil_top:"#dbb183",soil_a:"#cd9d72",soil_b:"#e2be96",soil_c:"#b78863",wood_dark:"#ad7650"};function Hv(n,t){let e=n.material,i=n.userData.def,s=i?.id==="sea",r=!!i&&!e.transparent,a=new vt(1,1,1);if(qm[i?.id]){let f=new ee(i.c),h=new ee(qm[i.id]);a.set(h.r/f.r,h.g/f.g,h.b/f.b)}let o=e.onBeforeCompile,c=e.customProgramCacheKey(),l=i?.water&&i.id!=="greenhouse_glass",u=c+(r?"-pencil":s?"-waves":l?"-water":e.transparent?"-wash":"-prop"),d;return e.customProgramCacheKey=()=>d?u:c,e.onBeforeCompile=(f,h)=>{if(o.call(e,f,h),(r||s)&&(f.uniforms.uCss=t.uCss),r&&(f.uniforms.uLight=t.uLight,f.uniforms.uDye={value:a}),!d)return;let g="",x="",p="vec4(0.)";if(r||s){g="varying vec3 vWorldInk;",x=g;let m="vWorldInk = (modelMatrix * vec4(transformed, 1.)).xyz;",v;s?(x+=Vm,p="vec4(.5, .5, step(.5, up.y), 1.)",v=`
          vec3 up = inverseTransformDirection(normal, viewMatrix);
          gl_FragColor.rgb = watercolour(vWorldInk, up, gl_FragColor.rgb, vCrest);
          gl_FragColor.a = mix(.73, .78, step(.5, up.y));`):(g+="attribute vec2 inkId; varying vec2 vInk;",m+="vInk = inkId;",x+="uniform vec3 uDye; varying vec2 vInk;"+Gm,p="vec4(normalize(normal).xy * .5 + .5, vInk)",v=`
          vec3 nInk = inverseTransformDirection(normal, viewMatrix);
          float level = toneOf(nInk);
          vec3 dry = diffuseColor.rgb * uDye;
          // \u4FDD\u7559\u7A97\u706F\u3001\u6295\u5F71\u3001\u5730\u8868\u82B1\u7EB9\u548C\u6C34\u4E0B\u5149\u7EB9\u3002\u6392\u7EBF\u56FA\u5B9A\u5728\u7269\u4F53\u5750\u6807\u4E0A\u3002
          float lit = dot(outgoingLight / (diffuseColor.rgb + .035), vec3(.25, .58, .17));
          float sInk = level * mix(.85, 1., smoothstep(.34, .82, lit));
          vec3 wash = mix(shade(dry, sInk), outgoingLight, .21);
          gl_FragColor.rgb = graphite(wash, nInk, vWorldInk, vInk, sInk) + totalEmissiveRadiance * .79;`),f.vertexShader=g+`
`+f.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+m),f.fragmentShader=f.fragmentShader.replace("#include <tonemapping_fragment>",v+`
#include <tonemapping_fragment>`)}else l?f.fragmentShader=f.fragmentShader.replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = .72 * gl_FragColor.rgb + vec3(.076, .165, .25);
#include <tonemapping_fragment>`):e.transparent||(p="vec4(.5, .5, 1., .75)");f.fragmentShader=`layout(location = 1) out vec4 fcInk;
`+f.fragmentShader.replace("#include <common>",`#include <common>
`+x+`
`).replace(/}\s*$/,`
  fcInk = `+p+`;
}`)},f=>{d=f,e.needsUpdate=!0}}var df=class extends gr{constructor(t,e,i,s){super({name:"FangcunLittleCity",uniforms:{tColor:{value:null},tId:{value:null},tDepth:{value:null},tNoise:{value:null},uOut:{value:new ne},uPR:{value:1},uCss:{value:24},uEye:{value:new vt},uRight:{value:new vt},uUp:{value:new vt},uForward:{value:new vt},uNear:{value:e.near},uDepthRange:{value:e.far-e.near},uThick:{value:1},uInner:{value:1},uWeights:{value:new vt}},vertexShader:`varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:Wm},"tColor"),this.camera=e,this.sun=i,this.scene=t,this.clear=new ee,this.page=new sn(1,1,{count:2,minFilter:Ve,magFilter:Ve,depthTexture:new ri(1,1)}),this.page.texture.minFilter=this.page.texture.magFilter=ln,this.uniforms.tId.value=this.page.textures[1],this.uniforms.tDepth.value=this.page.depthTexture,this.uniforms.tNoise.value=Hm(),this.light=new vt,this.brushes=[];let r=new Map,a=new Set,o={uLight:{value:this.light},uCss:this.uniforms.uCss};t.traverse(c=>{let l=c.material;!l||a.has(l)||(c.userData.def&&!l.transparent&&zv(c,s,r),this.brushes.push(Hv(c,o)),a.add(l))})}switchStyle(t){this.enabled=t;for(let e of this.brushes)e(t)}setSize(t,e){this.uniforms.uOut.value.set(Math.floor(t),Math.floor(e));let i=t*e<=15e5?2:1;this.page.setSize(Math.floor(t)*i,Math.floor(e)*i),this.material.defines.FINE_DEPTH!==i>1&&(this.material.defines.FINE_DEPTH=i>1,this.material.needsUpdate=!0)}render(t,e){let{scene:i,camera:s,sun:r,page:a,uniforms:o}=this,c=s.matrixWorld,l=s.projectionMatrix.elements,u=1/l[0],d=1/l[5],f=t.getPixelRatio();o.uPR.value=f,o.uCss.value=o.uOut.value.x/(2*u*f),Xm(o,o.uCss.value),this.light.subVectors(r.position,r.target.position).normalize(),o.uRight.value.setFromMatrixColumn(c,0).multiplyScalar(u),o.uUp.value.setFromMatrixColumn(c,1).multiplyScalar(d),o.uForward.value.setFromMatrixColumn(c,2).negate(),o.uEye.value.copy(s.position).addScaledVector(o.uRight.value,-l[12]).addScaledVector(o.uUp.value,-l[13]);let h=i.background,g=t.getClearAlpha();t.getClearColor(this.clear);try{i.background=null,t.setClearColor(0,0),t.setRenderTarget(a),t.render(i,s)}finally{t.setClearColor(this.clear,g),i.background=h}super.render(t,e,a)}dispose(){this.page.dispose(),this.uniforms.tNoise.value.dispose(),super.dispose()}};var Gv={carpet_yellow:2,carpet_pink:3,carpet_blue:4};function $m(n){return n.pat?.t==="grass"?Gv[n.id]||1:n.id==="sand"?-1:n.pat?.t==="rock"||n.pat?.t==="strata"?-2:0}var ns=n=>`vec3(${new ee(Be[n].c).toArray().map(t=>t.toFixed(5)).join(",")})`,Vv=`
  varying vec4 vGround;
  float speck(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.11369, 0.13787));
    q += dot(q, q.yzx + 19.19);
    return fract((q.x + q.y) * q.z);
  }`,Wv=`
  vec2 p = vGround.xy;
  float kind = vGround.w;
  float fleck = (speck(floor(p * 18.0)) - 0.5) * (1.0 - smoothstep(0.045, 0.15, length(fwidth(p))));
  if (kind > 0.55) {
    float tufts = sin(p.x * 2.3 + sin(p.y * 2.5)) * cos(p.y * 1.8 - p.x * 0.64);
    diffuseColor.rgb *= 1.0 + tufts * 0.08 + fleck * 0.09;
    // \u6BCF\u4E2A\u683C\u5B50\u91CC\u7684\u82B1\u90FD\u9519\u5F00\u4E00\u70B9\uFF0C\u82B1\u6BEF\u6BD4\u91CE\u8349\u5BC6\uFF0C\u8FB9\u7F18\u7559\u51FA\u65AD\u7EED\u7684\u8349\u8272\u3002
    vec2 cell = floor(p * 5.0);
    float seed = speck(cell + 4.5);
    if (seed < mix(0.011, 0.37, smoothstep(1.1, 1.9, kind)) * (1.0 + tufts * 0.65)) {
      vec2 q = fract(p * 5.0) - 0.32 - 0.36 * vec2(speck(cell), speck(cell.yx + 7.2));
      float d = length(q);
      float flower = 1.0 - smoothstep(0.16, 0.35, d);
      float hue = kind > 1.5 ? kind : 1.5 + 2.0 * speck(cell.yx + 1.4);
      vec3 petal = hue < 2.5 ? ${ns("flower_yellow")} : hue < 3.5 ? ${ns("flower_pink")} : ${ns("hydrangea")};
      if (speck(cell + 7.8) > 0.72) petal = ${ns("flower_white")};
      diffuseColor.rgb = mix(diffuseColor.rgb, petal, 0.86 * flower);
    }
  } else if (abs(kind + 1.0) < 0.34) {
    float crest = sin(4.0 * p.x + 19.0 * p.y + 2.8 * sin(p.x * 1.42 + p.y) + 0.46 * sin(p.x * 4.0));
    diffuseColor.rgb *= 1.0 + 0.061 * crest + 0.073 * fleck;
  } else if (kind < -1.45) {
    float vein = 18.0 * vGround.z + 3.8 * sin(p.x * 0.74 - p.y * 0.46);
    diffuseColor.rgb *= 1.0 + 0.066 * sin(vein) + 0.12 * fleck;
  }`,Xv=`
  vec2 p = vec2(vGround.x + vGround.y, vGround.z);
  float bend = 0.088 * sin(p.x * 0.83 + p.y) + 0.035 * sin(1.66 * p.x - 2.0 * p.y) + 0.013 * sin(p.x * 5.3);
  float h = p.y + bend;
  // \u8BA9\u76F8\u90BB\u7684\u571F\u8272\u8DE8\u8FC7\u5E95\u5EA7\u7684\u6C34\u5E73\u5206\u754C\uFF0C\u5D4C\u5728\u4FA7\u9762\u7684\u7ACB\u4F53\u77F3\u5B50\u4FDD\u7559\u539F\u8272\u3002
  if (vGround.w > 0.995) {
    vec3 earth = mix(${ns("rock")}, ${ns("soil_c")}, smoothstep(-2.93, -2.79, h));
    earth = mix(earth, ${ns("soil_a")}, smoothstep(-2.02, -1.89, h));
    earth = mix(earth, ${ns("soil_b")}, smoothstep(-1.32, -1.19, h));
    earth = mix(earth, ${ns("soil_top")}, smoothstep(-0.42, -0.29, h));
    diffuseColor.rgb = mix(diffuseColor.rgb, earth, 0.79);
  }
  float line = sin(21.0 * h + 0.64 * sin(p.x * 3.6));
  diffuseColor.rgb *= 1.0 + 0.089 * line + 0.078 * sin(7.4 * h) + 0.099 * (speck(floor(p * 19.0)) - 0.5);
  vec2 q = vec2(p.x * 3.3, h * 5.7), cell = floor(q);
  float k = speck(cell);
  if (k > 0.79 + 0.1 * sin(p.x * 1.2 + h * 5.1)) {
    vec2 dp = fract(q) - 0.29 - vec2(speck(cell + 19.0), speck(cell + 0.2)) * 0.42;
    dp.y += dp.x * (speck(cell - 1.5) - 0.5);
    float stone = 1.0 - smoothstep(0.09, 0.21 + 0.13 * speck(cell + 5.7), length(dp));
    diffuseColor.rgb = mix(diffuseColor.rgb, k > 0.90 ? ${ns("stone_rim")} : ${ns("soil_c")}, 0.35 * stone);
  }`;function jm(n){for(let t of n){let e=t.userData.def?.id,i=e==="terrain",s=["soil_top","soil_a","soil_b","soil_c","rock"].includes(e);if(!i&&e!=="terrain_cut"&&!s)continue;let r=t.material,a=r.onBeforeCompile,o=r.customProgramCacheKey();r.customProgramCacheKey=()=>o+(i?"-lawn":s?"-base":"-cut"),r.onBeforeCompile=(c,l)=>{a.call(r,c,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec4 vGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vGround = vec4(position.x, -position.z, position.y, ${i?"uv.y":"0.0"});
          ${s?`if (abs(normal.y) < 0.001 && abs(max(abs(position.x),abs(position.z)) - ${(24/2).toFixed(1)}) < 0.021) vGround.w = 1.0;`:""}`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+Vv).replace("#include <color_fragment>",`#include <color_fragment>
`+(i?Wv:Xv))}}}function Ym(n=[],{seed:t=1}={}){let e=new Set(n.map(x=>x.kind)),i={water:e.has("spray")||e.has("koi"),sea:e.has("fish"),birds:e.has("birds"),snow:e.has("snow")},s=null,r=null,a=null,o=!1,c=!0,l=x=>{let p=Di(t+(x==="brown"?7:3)),m=s.sampleRate*4,v=s.createBuffer(1,m,s.sampleRate),w=v.getChannelData(0),y=0;for(let b=0;b<m;b++){let _=p()*2-1;x==="brown"?(y=(y+.02*_)/1.02,w[b]=y*3.5):w[b]=_}let M=s.createBufferSource();return M.buffer=v,M.loop=!0,M.start(),M},u=(x,p,m=.7)=>{let v=s.createBiquadFilter();return v.type=x,v.frequency.value=p,v.Q.value=m,v},d=x=>{let p=s.createGain();return p.gain.value=x,p},f=(x,p,m,v)=>{let w=s.createOscillator(),y=d(m);w.frequency.value=1/v,w.connect(y),y.connect(x.gain),x.gain.value=p,w.start()};function h(){s=new(window.AudioContext||window.webkitAudioContext),r=d(0),r.connect(s.destination);let x=d(0);if(l("brown").connect(u("lowpass",i.snow?620:420)).connect(x).connect(r),f(x,i.snow?.16:.09,i.snow?.07:.04,13),i.water){let p=d(.035),m=d(.05),v=l("white");v.connect(u("bandpass",2400,.9)).connect(p).connect(r),v.connect(u("bandpass",900,.6)).connect(m).connect(r),f(p,.035,.012,2.3)}if(i.sea){let p=d(0);l("brown").connect(u("lowpass",900)).connect(p).connect(r),f(p,.16,.13,8)}if(i.birds){let p=Di(t+11),m=s.currentTime+1.5,v=(y,M)=>{let b=s.createOscillator(),_=d(0);b.type="sine",b.frequency.setValueAtTime(M,y),b.frequency.exponentialRampToValueAtTime(M*1.35,y+.07),b.frequency.exponentialRampToValueAtTime(M*.9,y+.12),_.gain.setValueAtTime(0,y),_.gain.linearRampToValueAtTime(.05,y+.012),_.gain.exponentialRampToValueAtTime(5e-4,y+.14),b.connect(_).connect(r),b.start(y),b.stop(y+.16)},w=()=>{for(;m<s.currentTime+1.2;){let y=2800+p()*1600,M=2+Math.floor(p()*3);for(let b=0;b<M;b++)v(m+b*(.16+p()*.08),y*(1+(p()-.5)*.12));m+=3+p()*5}};w(),a=setInterval(w,400)}}function g(){if(!s)return;let x=s.currentTime;r.gain.cancelScheduledValues(x),r.gain.setValueAtTime(c?r.gain.value:0,x),c&&r.gain.linearRampToValueAtTime(o?.7:0,x+(o?1.2:.4))}return{get on(){return o},setReady(x){c!==x&&(c=x,g())},toggle(){return s||h(),o=!o,g(),o&&s.state==="suspended"&&s.resume(),o},stop(){a&&clearInterval(a),s&&s.close(),s=null,o=!1}}}function Zm(n,t){let{count:e,materials:i,mat:s,pos:r}=n,a=new Array(e);if(t)for(let l of n.covers||[])a.fill(l.key,l.start,l.end);for(let l of n.features||[])if(l.kind==="boat"){let{center:u,min:d}=Jm(r,l.start,l.end);a.fill({x:u[0],y:d[2]+.12,z:-u[1]},l.start,l.end)}let o=i.map(()=>new Map);for(let l=0;l<e;l++){let u=o[s[l]],d=a[l],f=u.get(d);f||u.set(d,f=[]),f.push(l)}let c=[];return o.forEach((l,u)=>{for(let[d,f]of l){let h={def:i[u],tris:f};typeof d=="string"?h.cover=d:d&&(h.boat=d),c.push(h)}}),c}function Jm(n,t,e){let i=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0];for(let r=t*9;r<e*9;r+=3)for(let a=0;a<3;a++){let o=n[r+a];o<i[a]&&(i[a]=o),o>s[a]&&(s[a]=o)}return{min:i,center:i.map((r,a)=>(r+s[a])/2),size:s.map((r,a)=>r-i[a])}}var qv={cat:"\u732B",dog:"\u72D7",bike:"\u81EA\u884C\u8F66",surfboard:"\u51B2\u6D6A\u677F",boat:"\u8239",dive_gear:"\u6F5C\u6C34\u88C5\u5907",camera:"\u76F8\u673A",tripod:"\u4E09\u811A\u67B6",laptop:"\u7B14\u8BB0\u672C\u7535\u8111",guitar:"\u5409\u4ED6",bookshelf:"\u4E66\u67B6",drawing_desk:"\u753B\u684C",espresso_machine:"\u5496\u5561\u673A",crib:"\u5A74\u513F\u5E8A",toys:"\u73A9\u5177",stroller:"\u5A74\u513F\u8F66",curtains:"\u7A97\u5E18",window_wall:"\u7A97\u6237",tall_cabinets:"\u6536\u7EB3\u67DC",ceiling_light:"\u5438\u9876\u706F",network_cabinet:"\u673A\u67DC",medals:"\u5956\u724C",finish_arch:"\u7EC8\u70B9\u62F1\u95E8",track:"\u8DD1\u9053",ski_lift:"\u7F06\u8F66",treadmill:"\u8DD1\u6B65\u673A",tent:"\u5E10\u7BF7",picnic:"\u91CE\u9910\u57AB",greenhouse:"\u6E29\u5BA4",vegetable_bed:"\u83DC\u7566",mushrooms:"\u8611\u83C7",rose:"\u82B1\u5703",rose_arch:"\u6708\u5B63\u62F1\u95E8",windmill:"\u98CE\u8F66",palm:"\u68D5\u6988\u6811",umbrella:"\u906E\u9633\u4F1E",lounger:"\u8EBA\u6905",shop:"\u8857\u8FB9\u5C0F\u5E97",studio:"\u8857\u89D2\u5C0F\u697C",cottage:"\u5C0F\u5C4B",flat:"\u516C\u5BD3",house:"\u5BB6",office:"\u529E\u516C\u697C",landmark:"\u5730\u6807",logo_sign:"\u6807\u5FD7",tiny_cube:"\u5C0F\u65B9\u5BF8",mini_pc:"\u4E3B\u673A",creek:"\u6EAA\u6D41",pond:"\u6C60\u5858",canal:"\u6CB3\u9053"},$v={cat:"Cat",dog:"Dog",bike:"Bicycle",surfboard:"Surfboard",boat:"Boat",dive_gear:"Dive gear",camera:"Camera",tripod:"Tripod",laptop:"Laptop",guitar:"Guitar",bookshelf:"Bookshelf",drawing_desk:"Drawing table",espresso_machine:"Espresso machine",crib:"Crib",toys:"Toys",stroller:"Stroller",curtains:"Curtains",window_wall:"Window",tall_cabinets:"Cupboards",ceiling_light:"Ceiling light",network_cabinet:"Network cabinet",medals:"Medals",finish_arch:"Finish line",track:"Running track",ski_lift:"Chairlift",treadmill:"Treadmill",tent:"Tent",picnic:"Picnic blanket",greenhouse:"Greenhouse",vegetable_bed:"Vegetable bed",mushrooms:"Mushrooms",rose:"Flower bed",rose_arch:"Rose arch",windmill:"Windmill",palm:"Palm tree",umbrella:"Parasol",lounger:"Sun lounger",shop:"Shop",studio:"Studio",cottage:"Cottage",flat:"Flat",house:"House",office:"Office",landmark:"Landmark",logo_sign:"Sign",tiny_cube:"Miniature",mini_pc:"Computer",creek:"Stream",pond:"Pond",canal:"Canal"};function g0(n,t=!1){let e=t?$v:qv,i=[],s=new Map,r=new Int32Array(n.count).fill(-1),a=[...n.features||[]].sort((o,c)=>c.end-c.start-(o.end-o.start));for(let o of a){let c=o.kind+"/"+(o.keys.length?o.keys.join("/"):o.start);if(!s.has(c)){let{center:l,size:u}=Jm(n.pos,o.start,o.end);s.set(c,i.length);let d=e[o.kind]||(t?"Object":"\u7269\u4EF6"),f=o.kind!=="camera"?d:t?o.inside?"Camera indoors":"Camera on a tripod":o.inside?"\u5C4B\u91CC\u7684\u76F8\u673A":"\u811A\u67B6\u4E0A\u7684\u76F8\u673A";i.push({...o,center:o.focus||l,size:u,word:d,caption:f,id:i.length})}r.fill(s.get(c),o.start,o.end)}return{entries:i,face:r}}function fo(n,t){let e=[],i="";for(let r of n.keys){let a=t?.[r];if(a){!i&&a.label&&(i=a.label);for(let o of a.records)e.some(c=>c.title===o.title&&c.summary===o.summary)||e.push(o)}}return{title:i||n.caption||n.word,records:e}}function Km(n,t,e){let{title:i,records:s}=t,r=o=>o&&o.toLowerCase().includes(e),a=s[0];if(!e||r(i)||r(n.word))return{line:a?.title!==i?a?.title:a?.summary};for(let o of s){if(r(o.title))return{line:o.title};if(r(o.summary)){let c=Math.max(0,o.summary.toLowerCase().indexOf(e)-7);return{line:(c?"\u2026":"")+o.summary.slice(c)}}}return null}var uo=Math.PI/180,jv=n=>Math.atan2(Math.sin(n),Math.cos(n)),$s=(n,t,e)=>Math.max(t,Math.min(e,n));function Qm({camera:n,target:t,frame:e,sun:i,sunlight:s,renderer:r,angle:a,still:o,onChange:c}){let l=new vt(0,1,0),u=t.clone(),d={x:t.x,y:t.y,z:t.z,az:0,tilt:Math.asin(e.se),zoom:1},f={...d,az:a*uo},h={},g={},x=matchMedia("(prefers-reduced-motion: reduce)"),p=0,m=0,v=0,w=n.right-n.left,y=(n.top-n.bottom)/w,M=0,b=0,_=0,S=0,A=0,T,C,P,F,R,z,H=1;function X(ut,xt,W,$,Q){ut===M&&xt===b&&W===F&&$===R&&Q===z||(T=_,C=S,P=A,F=W,R=$,z=Q,H=!M||ut!==M||xt!==b||o||x.matches?1:0,M=ut,b=xt,H===1&&(_=W,S=$,A=Q,ht()))}function ht(ut=!1){let xt=Math.cos(f.tilt)*Math.SQRT1_2;u.set(f.x,f.y,f.z),n.position.set(xt,Math.sin(f.tilt),xt).applyAxisAngle(l,f.az).multiplyScalar(150).add(u),n.lookAt(u),n.zoom=f.zoom,M&&!ut?(n.right=w*M*.5/A,n.left=-n.right,n.top=w*b*.5/A,n.bottom=-n.top,n.setViewOffset(M,b,M/2-_,b/2-S,M,b)):(n.right=w/2,n.left=-n.right,n.top=w*y/2,n.bottom=-n.top,n.clearViewOffset()),n.updateMatrixWorld(),i.position.copy(s).applyAxisAngle(l,f.az).multiplyScalar(60).add(t),r.shadowMap.needsUpdate=!0,c?.(u,f.tilt,ut)}function q(){p=v=0}function at(ut,xt=!1){Object.assign(f,ut),ht(xt)}function J(ut,xt=.62){if(q(),o||x.matches||!xt){at(ut);return}Object.assign(h,f),Object.assign(g,ut),g.az=f.az+jv(ut.az-f.az),p=xt,m=0}function ot(ut){let xt=H<1;if(xt){H=Math.min(1,H+ut/.49);let W=H*H*(3-2*H);_=T+(F-T)*W,S=C+(R-C)*W,A=P+(z-P)*W}if(p){m+=ut;let W=Math.min(1,m/p),$=W*W*(3-2*W);f.x=h.x+(g.x-h.x)*$,f.y=h.y+(g.y-h.y)*$,f.z=h.z+(g.z-h.z)*$,f.az=h.az+(g.az-h.az)*$,f.tilt=h.tilt+(g.tilt-h.tilt)*$;let Q=Math.min(1.7,Math.hypot(h.x-g.x,h.y-g.y,h.z-g.z)*.14);f.zoom=h.zoom*(g.zoom/h.zoom)**$/(1+Q*$s(Math.min(h.zoom,g.zoom)-1,0,1)*4*$*(1-$)),W===1&&(p=0)}else if(Math.abs(v)>.001)f.az+=v*ut,v*=Math.exp(-ut*5);else if(!xt)return;ht()}function pt(ut,xt=0){q(),f.az+=ut,f.tilt=$s(f.tilt+xt,3*uo,74*uo),ht()}function ct(ut,xt,W){q();let $=$s(f.zoom*ut,.9,21);if(A&&xt!=null&&W!=null){let Q=n.matrixWorld.elements,lt=w/A*(1/Math.max(1,f.zoom)-1/Math.max(1,$)),dt=(xt-_)*lt,Pt=(S-W)*lt,Ct=Math.min(16,Math.max(0,$-1)*14);f.x=$s(f.x+Q[0]*dt+Q[4]*Pt,d.x-Ct,d.x+Ct),f.y=$s(f.y+Q[1]*dt+Q[5]*Pt,d.y-Ct,d.y+Ct),f.z=$s(f.z+Q[2]*dt+Q[6]*Pt,d.z-Ct,d.z+Ct)}f.zoom=$,ht()}function Et(ut){let[xt,W,$]=ut.center,[Q,lt,dt]=ut.size,Pt=ut.elevation,Ct=Math.max(Math.hypot(Q,lt)*.88,dt+lt*Math.sin(uo*Pt)),Gt=ut.kind==="pond"?34:21,Dt=ut.focus?4.3:ut.companion?8.6:$s(Gt/Math.max(Ct,.4),1.13,12.6);J({x:xt,y:$,z:-W,az:ut.angle*uo,tilt:Pt*uo,zoom:Dt})}return ht(),{front:d,pose:f,go:J,frameAt:at,compose:X,focus:Et,tick:ot,orbit:pt,zoom:ct,stop:q,step(ut){q(),f.az=ut*uo,ht()},release(ut){!o&&!x.matches&&(v=$s(ut,-3,3))}}}function pf(n,t,{pick:e,hover:i,leave:s,home:r,close:a,changed:o,stage:c=n,anchored:l}){let u=w=>w.target===n||w.target===c||w.target.classList?.contains("fc-pin"),d=(w,y,M)=>l?.()?t.zoom(w,y,M):t.zoom(w),f=new Map,h=!1,g=0,x=0,p=0;function m(){let w;for(let y of f.values()){if(w)return Math.hypot(w.x-y.x,w.y-y.y);w=y}return 0}n.style.touchAction="none",c.addEventListener("pointerdown",w=>{w.button!==0||!u(w)||(s(),t.stop(),f.set(w.pointerId,{x:w.clientX,y:w.clientY,node:w.target}),h=f.size>1,g=0,x=w.timeStamp,p=m(),c.setPointerCapture(w.pointerId),n.style.cursor="grabbing")}),c.addEventListener("pointermove",w=>{let y=f.get(w.pointerId);if(!y){!f.size&&w.pointerType==="mouse"&&w.target===n&&i(w);return}let M=w.clientX-y.x,b=w.clientY-y.y;if(!(!h&&M*M+b*b<25)){if(h=!0,y.x=w.clientX,y.y=w.clientY,f.size>1){let _=m();if(_>5&&p>5){for(let S of f.values())if(S!==y){d(_/p,(S.x+y.x)/2,(S.y+y.y)/2);break}}p=_,g=0}else{let _=-M*.006;t.orbit(_,b*.004),g=_/Math.max(.008,(w.timeStamp-x)/1e3),x=w.timeStamp}o()}});function v(w){let y=f.get(w.pointerId);if(y){if(f.delete(w.pointerId),f.size){p=m();return}n.style.cursor="grab",w.type==="pointerup"&&(!h&&Math.hypot(w.clientX-y.x,w.clientY-y.y)<5?e(w,y.node):w.timeStamp-x<80&&t.release(g))}}for(let w of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(w,v);c.addEventListener("pointerleave",s),c.addEventListener("wheel",w=>{u(w)&&(w.preventDefault(),s(),d(Math.exp(-$s(w.deltaY*(w.deltaMode===1?.033:.0016),-.4,.4)),w.clientX,w.clientY),o())},{passive:!1}),c.addEventListener("dblclick",w=>{u(w)&&r()}),addEventListener("keydown",w=>{if(!(w.metaKey||w.ctrlKey||w.altKey||w.target.closest?.("input,select,textarea"))){if(w.key==="Escape"){a();return}if(w.key==="ArrowLeft"||w.key==="ArrowRight")t.orbit(w.key==="ArrowLeft"?.19:-.19);else if(w.key==="+"||w.key==="=")t.zoom(1.22);else if(w.key==="-")t.zoom(1/1.22);else if(w.key==="0"){r();return}else return;s(),o(),w.preventDefault()}})}var mf=Math.PI/180,Rc=784;function gf(n){let{count:t,pos:e,mat:i,materials:s}=n,r=new Array(t),a=new Uint8Array(t);for(let c of n.covers||[])r.fill(c.key,c.start,c.end);for(let c=0;c<t;c++){let l=s[i[c]];!l.bg&&!l.water&&l.id!=="foam"&&(a[c]=1)}let o=[];for(let c=0;c<t;c+=48){let l=Math.min(t,c+48),u=1/0,d=-1/0,f=1/0,h=-1/0,g=1/0,x=-1/0;for(let p=c*9;p<l*9;p+=3){let m=e[p],v=e[p+1],w=e[p+2];m<u&&(u=m),m>d&&(d=m),v<f&&(f=v),v>h&&(h=v),w<g&&(g=w),w>x&&(x=w)}o.push({a:c,b:l,x:(u+d)/2,y:(f+h)/2,z:(g+x)/2,dx:(d-u)/2,dy:(h-f)/2,dz:(x-g)/2,r:Math.hypot(d-u,h-f,x-g)/2})}return{chunks:o,visible:a,cover:r}}function tg(n,{chunks:t,visible:e,cover:i}=gf(n)){let{pos:s}=n,r=new Map,a=new Float32Array(Rc),o=new Float32Array(Rc),c=new Float32Array(3),l=new Float32Array(3),u=new Float32Array(3),d=new Float32Array(Rc);for(let h=0;h<Rc;h++){let g=h%28-13.5,x=Math.floor(h/28)-13.5;d[h]=1/(1+(g*g+x*x)*.016)}function f(h,g,x){let[p,m,v]=h.center,w=h.focus?4:Math.max(.5,...h.size)*1.13,y=Math.sin((g+45)*mf),M=Math.cos((g+45)*mf),b=Math.cos(x*mf),_=Math.sin(x*mf),S=28/w;a.fill(-1/0),o.fill(-1/0);for(let C of t){let P=C.x-p,F=C.y-m,R=C.z-v,z=P*y-F*M,H=w/2+C.r;if(!(Math.abs(P*M+F*y)>H||Math.abs(R*b-z*_)>H||z*b+R*_<-H))for(let X=C.a;X<C.b;X++){let ht=X>=h.start&&X<h.end;if(!ht&&(!e[X]||h.inside&&i[X]===h.inside))continue;for(let $=0,Q=X*9;$<3;$++,Q+=3){let lt=s[Q]-p,dt=s[Q+1]-m,Pt=s[Q+2]-v,Ct=lt*y-dt*M;c[$]=13.5+S*(lt*M+dt*y),l[$]=13.5+S*(Pt*b-Ct*_),u[$]=Ct*b+Pt*_}let q=Math.max(0,Math.ceil(Math.min(c[0],c[1],c[2]))),at=Math.min(27,Math.floor(Math.max(c[0],c[1],c[2])));if(q>at)continue;let J=Math.max(0,Math.ceil(Math.min(l[0],l[1],l[2]))),ot=Math.min(27,Math.floor(Math.max(l[0],l[1],l[2])));if(J>ot)continue;let pt=c[1]-c[0],ct=l[1]-l[0],Et=c[2]-c[0],ut=l[2]-l[0],xt=pt*ut-ct*Et;if(Math.abs(xt)<1e-6)continue;let W=ht?a:o;for(let $=J;$<=ot;$++)for(let Q=q;Q<=at;Q++){let lt=((Q-c[0])*ut-($-l[0])*Et)/xt,dt=(($-l[0])*pt-(Q-c[0])*ct)/xt;if(lt<0||dt<0||lt+dt>1)continue;let Pt=$*28+Q,Ct=u[0]+lt*(u[1]-u[0])+dt*(u[2]-u[0]);Ct>W[Pt]&&(W[Pt]=Ct)}}}let A=0,T=0;for(let C=0;C<Rc;C++)a[C]!==-1/0&&(A+=d[C],a[C]+.005>=o[C]&&(T+=d[C]));return{fraction:T/Math.max(1,A),clear:T}}return h=>{if(r.has(h))return r.get(h);let g=h.angle??-18,x=h.elevation??(h.scenery?46:h.inside?h.roof?29:19:27),p={...h,angle:g,elevation:x},m=f(h,g,x);if(m.fraction<.9&&!h.companion){let v=h.inside?h.roof?[[-23,37],[-47,32],[-9,54],[-65,43],[0,28],[-40,62]]:[[-40,12],[-53,18],[-30,22],[-58,27],[-28,13]]:[[g-29,33],[g+29,31],[g,49],[g+63,44],[g-65,51],[g+135,42],[g-139,49],[g+12,66]],w=M=>M.fraction*Math.min(1,M.clear/18)+Math.min(.22,M.clear/900),y=w(m)+.075;for(let M=0;M<v.length;M++){let[b,_]=v[M],S=w(f(h,b,_))-M*.025;if(S>y&&(y=S,p.angle=b,p.elevation=_),y>1.05)break}}return r.set(h,p),p}}var Yv=["cottage","shop","flat","house","boat","ski_lift","greenhouse","tent","rose_arch","stroller","medals","finish_arch","landmark","bike","surfboard","dog","cat","rose","pond","track","studio","office"],Ic=[0,-.06,.14,-.18,-.15,-.18,0,.16,.22,.08,-.22,.08,0,-.33,.32,-.08,-.32,-.08,.08,.32],Zv=["cottage","shop","flat","house","studio","office"];function eg(n){let t=n.map(e=>({f:e,parent:null,children:0,room:typeof e.inside=="string"?e.inside:null,x:0,y:0,matches:!0,rank:Yv.indexOf(e.kind)}));for(let e of t){if(!e.f.inside)continue;let i=e.f;for(let s of t)e===s||!Zv.includes(s.f.kind)||s.f.start>i.start||s.f.end<i.end||(!e.parent||e.parent.f.end-e.parent.f.start>s.f.end-s.f.start)&&(e.parent=s);e.parent&&(e.parent.children++,e.room&&(e.parent.room??=e.room))}return t}function x0(n,t,{chunks:e,visible:i,cover:s}){let{pos:r}=n,a=new Float32Array(e.length*5),o,c,l,u,d,f,h,g,x,p,m,v,w;function y(_,S,A,T){let C=_.matrixWorld.elements,P=_.projectionMatrix.elements;if(v=P[0]*S*.5,p=(1+P[12])*S*.5-v*(C[12]*C[0]+C[13]*C[1]+C[14]*C[2]),m=(1-P[13])*A*.5+v*(C[12]*C[4]+C[13]*C[5]+C[14]*C[6]),w=T,!(h===C[8]&&g===-C[10]&&x===C[9])){o=C[0],c=-C[2],l=C[1],u=-C[4],d=C[6],f=-C[5],h=C[8],g=-C[10],x=C[9];for(let F=0;F<e.length;F++){let R=e[F],z=F*5;a[z]=R.x*o+R.y*c+R.z*l,a[z+1]=R.x*u+R.y*d+R.z*f,a[z+2]=Math.abs(o)*R.dx+Math.abs(c)*R.dy+Math.abs(l)*R.dz+1e-4,a[z+3]=Math.abs(u)*R.dx+Math.abs(d)*R.dy+Math.abs(f)*R.dz+1e-4,a[z+4]=R.x*h+R.y*g+R.z*x+R.r}}}function M(_,S,A){let T=-1/0,C=-1;for(let P=0,F=0;P<e.length;P++,F+=5){if(a[F+4]<T||Math.abs(_-a[F])>a[F+2]||Math.abs(S-a[F+1])>a[F+3])continue;let R=e[P];for(let z=R.a,H=z*9;z<R.b;z++,H+=9){if(!i[z]&&t[z]!==A||w&&s[z]===w)continue;let X=r[H],ht=r[H+1],q=r[H+2],at=_-o*X-c*ht-l*q,J=S-u*X-d*ht-f*q,ot=r[H+3]-X,pt=r[H+4]-ht,ct=r[H+5]-q,Et=r[H+6]-X,ut=r[H+7]-ht,xt=r[H+8]-q,W=o*ot+c*pt+l*ct,$=o*Et+c*ut+l*xt;if(at<Math.min(0,W,$)||at>Math.max(0,W,$))continue;let Q=u*ot+d*pt+f*ct,lt=u*Et+d*ut+f*xt,dt=W*lt-Q*$;if(Math.abs(dt)<1e-10)continue;let Pt=(at*lt-J*$)/dt,Ct=(J*W-at*Q)/dt;if(Pt<0||Ct<0||Pt+Ct>1)continue;let Gt=h*(X+Pt*ot+Ct*Et)+g*(ht+Pt*pt+Ct*ut)+x*(q+Pt*ct+Ct*xt);Gt>T&&(T=Gt,C=t[z])}}return C}function b(_,S,A){let T=_.f,C=T.center,P=T.size,F=o*C[0]+c*C[1]+l*C[2],R=u*C[0]+d*C[1]+f*C[2],z=Math.abs(o)*P[0]+Math.abs(c)*P[1]+Math.abs(l)*P[2],H=Math.abs(u)*P[0]+Math.abs(d)*P[1]+Math.abs(f)*P[2];for(let X=S?-2:0;X<Ic.length+(S?48:12);X+=2){let ht,q;if(X>=Ic.length){let ot=(X-Ic.length)/2,pt=T.start+Math.floor((T.end-T.start)*((.37+ot*.61803)%1));if(t[pt]!==T.id)continue;let ct=pt*9,Et=(r[ct]+r[ct+3]+r[ct+6])/3,ut=(r[ct+1]+r[ct+4]+r[ct+7])/3,xt=(r[ct+2]+r[ct+5]+r[ct+8])/3;ht=o*Et+c*ut+l*xt,q=u*Et+d*ut+f*xt}else ht=F+z*(X<0?A?-.16:.19:Ic[X]),q=R+H*(X<0?-.13:Ic[X+1]);let at=Math.round(p+ht*v),J=Math.round(m+q*v);if(M((at-p)/v,(J-m)/v,T.id)===T.id)return _.x=at,_.y=J,!0}return!1}return{frame:y,locate:b}}var ng={immerse:"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5",restore:"M4 9h5V4m11 5h-5V4M4 15h5v5m11-5h-5v5",back:"M14 5l-7 7 7 7",next:"M10 5l7 7-7 7",down:"M5 9l7 7 7-7",close:"M6 6l12 12M6 18L18 6",plus:"M5 12h14M12 5v14",minus:"M5 12h14",reset:"M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5M9 12a3 3 0 1 1 6 0 3 3 0 1 1-6 0",compass:"M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0M7 17l3-7 7-3-3 7-7 3zM10 10l4 4",muted:"M3 9h4l5-4v14l-5-4H3zM16 10l5 5m-5 0 5-5",sound:"M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12",save:"M12 3v12m-5-5 5 5 5-5M4 15v3q0 2 2 2h12q2 0 2-2v-3",file:"M4 20V4q0-1 1-1h9l5 5v12q0 1-1 1H5zM13 3v6h6M8 12h7m-7 4h5",search:"M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM15.5 15.5 21 21",home:"M2 11l10-8 10 8M5 10v10h14V10m-9 10v-6h4v6",pet:"M6 17c0-2 4-7 6-7s6 5 6 7c0 4-4 2-6 2s-6 2-6-2ZM3 9a1.6 2 0 1 1 0 3 1.6 2 0 0 1 0-3M19 9a1.6 2 0 1 1 0 3 1.6 2 0 0 1 0-3M8 4a1.6 2 0 1 1 0 3 1.6 2 0 0 1 0-3M14 4a1.6 2 0 1 1 0 3 1.6 2 0 0 1 0-3",camera:"M4 7h4l1-3h6l1 3h4q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M8 13a4 4 0 1 1 8 0 4 4 0 1 1-8 0",water:"M2 7q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 17q2 2 5 0t5 0 5 0 5 0",leaf:"M21 3C8 3 1 7 6 17c11 5 15-3 15-14ZM3 21l12-12",coffee:"M3 9h14v4q0 6-7 6t-7-6zM17 10h2c5 0 3 6-2 5M2 21h17M7 3v2m4-3v3",boat:"M4 18l-2-5 10-3 10 3-2 5M6 11V6h12v5M12 6V3M3 21q2-2 5-1t4 0 4 0 5 1",bike:"M1 16a4 4 0 1 1 8 0 4 4 0 1 1-8 0m14 0a4 4 0 1 1 8 0 4 4 0 1 1-8 0M5 16l4-7h7l-4 7H5M8 6l4 10M6 6h4m3-2h2l4 12",peak:"M2 19 9 6l4 6 3-5 6 12ZM7 10l2 2 2-2",star:"M12 3q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9z"},Jv={home:"house cottage flat shop office studio",pet:"cat dog",camera:"camera tripod",water:"canal pond creek surfboard",leaf:"rose greenhouse mushrooms vegetable_bed palm",coffee:"espresso_machine",boat:"boat dive_gear",bike:"bike",peak:"tent picnic ski_lift landmark"},ig={};for(let[n,t]of Object.entries(Jv))for(let e of t.split(" "))ig[e]=n;function Ss(n){let t="http://www.w3.org/2000/svg",e=document.createElementNS(t,"svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true");function i(s,r){let a=document.createElementNS(t,"path");a.setAttribute("d",s),r&&a.setAttribute("fill",r),e.append(a)}return n==="logo"?(e.classList.add("fc-logo"),i("M1 7l11-5 11 5v10l-11 6-11-6Z","#a45338"),i("M1 7l11-5 11 5v5l-11 6-11-6Z","#21685a"),i("M1 7l11-6 11 6-11 6Z","#78a584"),i("M5 7l5-3 3 2 3-1 4 2-8 4Z","#ffebaf")):i(ng[ig[n]||n]||ng.star),e}function sg(n,t,e){let i="http://www.w3.org/2000/svg",s=document.createElementNS(i,"svg"),r=document.createElementNS(i,"path"),a=document.createElementNS(i,"path"),o=document.createElementNS(i,"circle");s.setAttribute("class","fc-leader"),s.setAttribute("aria-hidden","true"),s.style.display="none",s.append(r,a,o),n.append(s);let c,l,u,d,f,h,g,x,p;function m(){s.style.display||(s.style.display="none")}function v(y,M){if(x=p=void 0,d=n.clientWidth,f=n.clientHeight,!d||!f)return;h=d/2,g=f/2;let b=Math.min(1170,d*1.06,f*1.15);if(c=!1,y||m(),M){let _=t.getBoundingClientRect();if(y){let S=t.querySelector("h2");if(!S)return;let A=S.getBoundingClientRect();c=getComputedStyle(t).getPropertyValue("--portrait").trim()==="1",l=_.left-(c?10:17),u=Math.round(Math.min(A.top+Math.min(22,A.height/2),_.bottom-26)),c?(h=d*.455,g=(_.bottom+f-44)/2,b=Math.min(d*1.11,(f-_.bottom-44)*1.33),n.style.setProperty("--end",_.bottom+"px")):(h=_.left*.475,g=f*.508,b=Math.min(_.left*1.02,f*1.21))}else _.left<2?(g=_.top*.5+16,b=Math.min(d*1.06,(_.top-48)*1.13)):(h=_.left/2,b=Math.min(1130,(_.left-10)*1.04,f*1.1))}else d<f&&(b=Math.min(d*1.105,(f-112)*1.16),g-=Math.min(20,f*.024));e(d,f,h,g,Math.max(100,b))}function w(y,M){if(Math.abs(h-y)>d*.38||Math.abs(g-M)>f*.31||!c&&y>l-24||c&&M<u+36){m();return}if(s.style.display&&(s.style.display=""),x===y&&p===M)return;x=y,p=M;let b=d<740,_=b?14:28,S=c?`M${l},${u}h-${_}V${M-Math.min(M-u-4,Math.abs(y-l+_)*.7)}L${y},${M}`:`M${l},${u}H${Math.max(y+12,l-Math.max(_,(l-y)*.63))}L${y},${M}`;r.setAttribute("d",S),a.setAttribute("d",S),o.setAttribute("cx",y),o.setAttribute("cy",M),o.setAttribute("r",b?4:5)}return{measure:v,trace:w,hide:m}}var rg=`
body.fc { --ink: #243e38; --warm: #b44b2c; --soft: #716c62; --line: #77694527; --milk: #fffcf5;
  --gap: clamp(12px,2vw,28px); --aside: clamp(304px,28vw,374px); --note:clamp(272px,24vw,382px); --edge:clamp(34px,5vw,116px); --paper:#efe9e1;
  font: 14px/1.55 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif; color: var(--ink);
  overflow:hidden; display:block; background:#efe9e1; }
.fc.fc-paper { --paper:#faf3e1; background-color:var(--paper) }
.fc.fc-paper .fc-modes button[aria-pressed="true"] { background:#f6dfb7; color:#723e2c }
.fc * { box-sizing:border-box }
.fc [hidden] { display:none !important }
.fc #fc-stage { position:fixed; inset:0; overflow:hidden }
.fc #fc-stage canvas { display:block; width:100%!important; height:100%!important; max-width:none!important; max-height:none!important;
  cursor:grab; image-rendering:auto; touch-action:none; user-select:none }
.fc #fc-stage::after,.fc #fc-stage::before { content:""; position:absolute; inset:0; pointer-events:none; opacity:0; transition:opacity .35s; }
.fc #fc-stage::before { z-index:1; background:radial-gradient(ellipse 410px 129px at 55px 20px,var(--paper) 5%,color-mix(in srgb,var(--paper) 85%,transparent) 43%,transparent); }
.fc #fc-stage::after { background:linear-gradient(to left, var(--paper) 0 calc(var(--edge) + var(--note) - 4px),
   color-mix(in srgb,var(--paper) 91%,transparent) calc(var(--edge) + var(--note) + 26px),transparent calc(var(--edge) + var(--note) + 23vw)); }
.fc.closeup #fc-stage::after,.fc.closeup #fc-stage::before { opacity:1 }
.fc svg.fc-leader { position:fixed; inset:0; z-index:1; width:100%; height:100%; pointer-events:none; color:#ad5638; stroke-width:1.3; }
.fc .fc-leader path:first-child { stroke:#fffcf2c7; stroke-width:3.3 }
.fc .fc-leader circle { fill:#d95732; stroke:#fff9ea; stroke-width:2 }
.fc .fc-ui { -webkit-tap-highlight-color:transparent; z-index:2; }
.fc button, .fc select { color:inherit; font:inherit; background:none; padding:0; border:0; cursor:pointer; letter-spacing:inherit }
.fc button { display:inline-flex; align-items:center; justify-content:center; gap:7px; border-radius:100px; font-weight:550; }
.fc button:hover:not(:disabled) { background:#30645010 }
.fc button:disabled { opacity:0.4; cursor:default; }
.fc button:focus-visible, .fc select:focus-visible, .fc [tabindex]:focus-visible { outline:3px solid #b26a32; outline-offset:3px }
.fc svg { flex:none; width:19px; height:19px; stroke:currentColor; stroke-width:1.7; fill:none; stroke-linecap:round; stroke-linejoin:round }
.fc .fc-float { background:#fffcf5eb; border:1px solid #79613c20; box-shadow:0 6px 26px #65532a0a,0 2px 4px #65532a0d; backdrop-filter:blur(14px); }
.fc .fc-top { position:fixed; top:max(var(--gap),env(safe-area-inset-top)); left:var(--gap); right:var(--gap); display:flex; align-items:center; justify-content:space-between; pointer-events:none; gap:8px; }
.fc .fc-top>* { pointer-events:auto }
.fc .fc-brand { display:flex; align-items:center; gap:9px; min-width:0; padding:4px 0; }
.fc .fc-logo { width:29px; height:29px; stroke:none }
.fc .fc-brand strong { font-size:21px; font-weight:800; letter-spacing:1px; line-height:1.1 }
.fc .fc-brand small { color:var(--soft); font-size:11px; font-weight:500; letter-spacing:.02em }
.fc .fc-brand .fc-file { background:#e2eee6; color:#225444; padding:0 10px; height:35px; font-size:13px; white-space:nowrap; }
.fc.open:not(.closeup) .fc-brand .fc-file { display:none }
.fc .fc-brand .fc-file:hover { background:#d3e6d9; }
.fc .fc-samples { display:flex; flex-direction:column; line-height:1.2; border-left:1px solid #71614542; padding-left:14px; margin-left:5px; gap:3px; }
.fc .fc-select { display:flex; align-items:center; position:relative; font-size:14px; font-weight:650; gap:5px; cursor:pointer }
.fc .fc-select select { position:absolute; inset:0; width:100%; opacity:0 }
.fc .fc-select:focus-within { outline:2px solid currentColor; outline-offset:4px; }
.fc .fc-select svg { width:14px; height:14px }
.fc .fc-tools,.fc .fc-buttons,.fc .fc-modes { display:flex; align-items:center; border-radius:30px; gap:2px; padding:4px }
.fc .fc-tools { gap:10px; padding:0 }
.fc .fc-tools button,.fc .fc-buttons button { height:36px; min-width:36px; padding:0 8px; font-size:13px; }
.fc .fc-modes button { padding:0 13px; }
.fc .fc-modes button[aria-pressed="true"],.fc .fc-modes button[aria-pressed="true"]:hover { background:#e0ecdf; color:#164c3f }
.fc .fc-bottom { position:absolute; bottom:max(var(--gap),env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%);
  display:flex; flex-direction:column; align-items:center; gap:10px; width:max-content; max-width:98%; }
.fc .fc-bottom>div { display:flex; align-items:center; gap:10px }
.fc .fc-hint { font-size:12px; color:#615f54; letter-spacing:.02em; text-shadow:0 0 4px #fffcf5; user-select:none }
.fc .fc-primary { background:#214c40; min-height:46px; padding:0 21px; color:#fff9eb; box-shadow:0 4px 12px #1b422726; font-weight:650; }
.fc .fc-primary:hover:not(:disabled) { background:#316453 }
.fc .fc-primary svg { color:#ffda80; width:21px; height:21px; }
.fc .fc-pin { position:absolute; z-index:1; left:0; top:0; width:32px; height:32px; margin:-16px; background:none!important;
  touch-action:none; -webkit-tap-highlight-color:transparent; }
.fc .fc-pin::before { content:""; width:8px; height:8px; background:#de5b3e; border-radius:50%; border:2px solid #fffaf0f2;
  box-shadow:0 1px 4px #5b311651,0 0 0 4px #fff9e639; transition:transform .16s,box-shadow .16s; }
.fc .fc-pin:hover::before,.fc .fc-pin:focus-visible::before { transform:scale(1.32); box-shadow:0 2px 6px #51291b61,0 0 0 5px #fff8e65e; }
.fc .fc-pin:focus-visible { outline-offset:0 }
.fc .fc-immerse svg { width:17px; height:17px; }
.fc.immersed #fc-stage::after,.fc.immersed #fc-stage::before { opacity:0; }
.fc.immersed .fc-brand,.fc.immersed #fc-panel,.fc.immersed .fc-bottom,.fc.immersed .fc-tools .fc-modes,
.fc.immersed .fc-tools button:not(.fc-immerse),.fc.immersed .fc-tip,.fc.immersed .fc-leader { display:none }
.fc.immersed .fc-top { justify-content:flex-end; }
.fc.immersed .fc-buttons { opacity:.42; transition:opacity .2s; }
.fc.immersed .fc-buttons:hover,.fc.immersed .fc-buttons:has(:focus-visible) { opacity:1; }
@media(pointer:coarse) { .fc .fc-pin { width:42px; height:42px; margin:-21px } }
@media(max-width:740px) {
  .fc .fc-tools .fc-buttons button span { display:none }
}
@media(max-width:359px) {
  .fc .fc-brand .fc-logo { display:none }
  .fc .fc-tools .fc-buttons button { min-width:29px; padding:0 4px; }
  .fc .fc-tools .fc-modes button { min-width:31px; padding:0 4px; }
  .fc .fc-brand .fc-file { height:32px; padding:0 3px; }
}
.fc .fc-tip, .fc .fc-toast { position:fixed; z-index:9; width:max-content; max-width:min(280px,88vw); border-radius:13px;
   background:#fffdf6f7; box-shadow:0 8px 26px #3d311e24; border:1px solid #79613c28; padding:10px 14px; pointer-events:none; overflow-wrap:anywhere }
.fc .fc-tip b { display:block; font-size:14px; }
.fc .fc-tip small { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; color:#706657; margin-top:3px; font-size:12px; }
.fc .fc-tip span { font-size:13px; color:#675e51; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden }
.fc .fc-toast { top:80px; left:50%; transform:translateX(-50%); color:#fff; background:#20463e; }
.fc #fc-panel { position:fixed; right:var(--gap); top:calc(72px + var(--gap)); bottom:var(--gap); width:var(--aside);
  background:var(--milk); border-radius:24px; border:1px solid #68431d24; box-shadow:0 10px 40px #6147280b; overflow:hidden;
  display:flex; flex-direction:column; }
.fc #fc-panel.focused { --portrait:0; left:auto; right:var(--edge); top:50%; bottom:auto; transform:translateY(-50%);
  width:var(--note); max-height:calc(100dvh - 136px - var(--gap)); height:auto; border:none; background:none; box-shadow:none; border-radius:0; }
.fc #fc-panel.focused .fc-head { padding:0 0 12px; color:#655e50; }
.fc #fc-panel.focused .fc-head button:first-child { padding-left:0; gap:3px; }
.fc #fc-panel.focused .fc-head button:last-child { padding-right:0; }
.fc #fc-panel.focused .fc-scroll { padding:0 6px 16px 0; }
.fc #fc-panel.focused .fc-kicker { font-size:12px; letter-spacing:.12em; margin:0 0 10px; }
.fc #fc-panel.focused h2 { font-size:clamp(26px,2.25vw,36px); margin:0 0 16px; }
.fc #fc-panel.focused .fc-record { border-top:0; padding:0; margin-top:14px; }
.fc #fc-panel.focused .fc-record + .fc-record { padding-top:16px; border-top:1px solid var(--line); }
.fc #fc-panel.focused .fc-nav { padding:10px 0 0; gap:0; color:#446357; }
.fc #fc-panel.focused .fc-nav button:first-child { padding-left:0 }
.fc #fc-panel.focused .fc-nav button:last-child { padding-right:0 }
.fc #fc-panel.focused .fc-scroll:focus-visible { outline-offset:-3px }
.fc #fc-panel.focused .fc-scroll.more { mask-image:linear-gradient(to top,transparent 0,#000 19px); }
.fc #fc-panel.focused .fc-more { font-size:11px; color:#985230; margin-left:auto; min-height:30px; padding:0 4px; }
.fc #fc-panel.focused .fc-head .fc-more:not([hidden]) + button { margin-left:6px }
.fc .fc-head,.fc .fc-nav { display:flex; justify-content:space-between; align-items:center; flex:none; padding:14px 18px 0; }
.fc .fc-head { gap:4px }
.fc .fc-head button,.fc .fc-nav button { min-height:36px; padding:0 8px; font-size:13px; }
.fc .fc-head button:first-child { padding-left:3px }
.fc .fc-head button:last-child { margin-left:auto; }
.fc .fc-head .fc-kicker { margin:0 auto 0 7px; }
.fc .fc-nav { border-top:1px solid var(--line); padding:11px 14px; gap:6px }
.fc .fc-nav .fc-pager { color:var(--soft); font-variant-numeric:tabular-nums; font-size:12px }
.fc .fc-scroll { padding:8px 24px 22px; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:#c6bca9 transparent }
.fc .fc-scroll h2 { font:700 26px/1.3 'Songti SC','Noto Serif CJK SC',serif; margin:4px 0 10px; text-wrap:balance; overflow-wrap:anywhere }
.fc .fc-scroll h2:focus { outline:0 }
.fc .fc-scroll p { margin:0 0 12px; color:var(--soft); font-size:13px; line-height:1.7; overflow-wrap:anywhere }
.fc .fc-kicker { font-size:12px; letter-spacing:.07em; color:var(--warm); font-weight:700; margin:3px 0 7px; }
.fc .fc-search { display:flex; align-items:center; gap:8px; background:#efeae082; color:var(--soft); border:1px solid var(--line);
  padding:0 11px; min-height:42px; margin:14px 0 8px; border-radius:13px; }
.fc .fc-search:focus-within { border-color:#32786b; box-shadow:0 0 0 2px #32786b26 }
.fc .fc-search svg { width:17px; height:17px; }
.fc .fc-search input { flex:1; min-width:0; color:var(--ink); background:none; border:0; padding:7px 0; font:inherit; outline:0; }
.fc .fc-search input::placeholder { color:#736c60; }
.fc .fc-scroll p.fc-results { margin:12px 0 2px; }
@media (pointer:coarse) { .fc .fc-search input { font-size:16px } }
.fc .fc-scroll .fc-index { list-style:none; margin:8px -9px 0; padding:0 }
.fc .fc-index li+li { border-top:1px solid var(--line); }
.fc .fc-index button { display:flex; gap:12px; border-radius:12px; padding:12px 8px; width:100%; text-align:left; justify-content:flex-start }
.fc .fc-index button b { font-size:15px; font-weight:650; display:block; overflow-wrap:anywhere; }
.fc .fc-index button span { flex:1; min-width:0 }
.fc .fc-index button small { display:block; font-size:12px; color:var(--soft); line-height:1.5; font-weight:400; text-overflow:ellipsis; white-space:nowrap; overflow:hidden; margin-top:2px }
.fc .fc-index i { display:grid; place-items:center; flex:none; height:36px; width:36px; border-radius:50%; color:#8e4d2d; background:#f9ecd9 }
.fc .fc-index i.cool { background:#e2eee6; color:#286455 }
.fc .fc-index button>svg { height:16px; width:16px; color:#8d897c }
.fc .fc-record { padding:16px 0 1px; margin-top:16px; border-top:1px solid var(--line); }
.fc .fc-record h3 { font-size:16px; line-height:1.6; font-weight:600; margin:0 0 7px; text-wrap:pretty; overflow-wrap:anywhere }
.fc .fc-record p { font-size:15px; line-height:1.82; color:#574e42; margin:0 0 4px; white-space:pre-line }
.fc .fc-scroll .fc-link,.fc .fc-source .fc-link { min-height:36px; padding:0 11px; margin:12px 0 0; font-size:13px; background:#e5eee4; color:#225444; }
.fc .fc-source { margin-top:18px; padding:10px 13px; border-radius:14px; background:#f5efe3; color:#554831; }
.fc .fc-source p { margin:4px 0; font-size:12px }
.fc .fc-source button { font-size:13px; min-height:36px; color:#225444; }
@media(max-width:1000px) {
  body.fc { --note:clamp(224px,29vw,287px); --edge:clamp(18px,3.6vw,36px); }
  .fc #fc-panel.focused .fc-record h3 { font-size:15px }
  .fc #fc-panel.focused .fc-record p { font-size:14px; line-height:1.65 }
}
@media (max-aspect-ratio: 10/11), (max-width: 640px) and (min-height: 521px) {
  .fc #fc-stage::after { background:linear-gradient(to bottom, var(--paper) 0 calc(var(--end,40vh) - 22px),
    color-mix(in srgb,var(--paper) 88%,transparent) calc(var(--end,40vh) + 8px),transparent calc(var(--end,40vh) + 15vh)); }
  .fc #fc-panel:not(.focused) { top:auto; bottom:0; left:0; width:100%; height:min(43dvh,432px); border-radius:22px 22px 0 0;
    padding-bottom:env(safe-area-inset-bottom); }
  .fc #fc-panel.focused { --portrait:1; right:clamp(18px,6vw,64px); width:min(72vw,404px); transform:none;
    max-height:calc(45dvh - 64px); top:clamp(74px,10dvh,124px); }
  .fc #fc-panel.focused .fc-head { padding-bottom:5px; }
  .fc #fc-panel.focused .fc-nav { padding-top:4px; }
  .fc #fc-panel.focused .fc-scroll { padding-bottom:8px; }
  .fc #fc-panel.focused .fc-kicker { font-size:11px; margin:0 0 4px; }
  .fc #fc-panel.focused h2 { font-size:clamp(21px,5.8vw,28px); margin-bottom:8px }
  .fc #fc-panel.focused .fc-record { margin-top:6px }
  .fc #fc-panel.focused .fc-record + .fc-record { margin-top:10px; padding-top:8px; }
  .fc #fc-panel.focused .fc-record h3 { margin-bottom:2px; font-size:14px; line-height:1.45; }
  .fc #fc-panel.focused .fc-record p { font-size:13px; line-height:1.55; }
  .fc .fc-scroll { padding:2px 21px 14px; }
  .fc .fc-head { padding:6px 12px 0; }
  .fc .fc-nav { padding:5px 12px; }
  .fc .fc-scroll h2 { font-size:23px; margin:3px 0 6px; }
  .fc .fc-record { padding-top:10px; margin-top:9px; }
  .fc .fc-scroll .fc-index { margin:4px -6px 0; }
  .fc.open .fc-bottom { left:auto; right:8px; bottom:7px; transform:none; }
  .fc.open .fc-bottom .fc-buttons { padding:2px }
  .fc.open .fc-bottom .fc-buttons button { min-width:33px; height:32px; }
}
@media(max-width:600px) {
  .fc .fc-top { gap:4px; }
  .fc .fc-tools,.fc .fc-brand { gap:5px }
  .fc .fc-brand strong { display:none }
  .fc .fc-brand .fc-file { font-size:12px; padding:0 7px; gap:4px }
  .fc .fc-brand .fc-file svg { width:15px }
  .fc .fc-logo { width:24px; height:24px }
  .fc .fc-tools button,.fc .fc-modes button { min-width:32px; min-height:33px; height:33px; padding:0 6px; font-size:12px }
  .fc .fc-tools .fc-buttons,.fc .fc-tools .fc-modes { padding:3px; gap:0 }
  .fc .fc-samples { padding-left:0; margin:0; border:0; gap:2px }
  .fc .fc-select { font-size:13px; gap:2px }
  .fc .fc-tools .fc-buttons button span { display:none }
  .fc .fc-hint { font-size:11px }
  .fc .fc-primary { padding:0 14px }
}
@media(max-height:520px) and (orientation:landscape) {
  body.fc { --note:min(37vw,270px); --edge:3vw; --aside:min(42vw,320px) }
  .fc #fc-panel:not(.focused) { top:58px; bottom:5px; left:auto; right:6px; width:var(--aside); height:auto; max-height:none; transform:none; border-radius:16px; }
  .fc #fc-panel.focused { top:56px; bottom:auto; max-height:calc(100dvh - 62px); transform:none; }
  .fc #fc-panel.focused .fc-head,.fc #fc-panel.focused .fc-nav { padding:0 }
  .fc #fc-panel.focused h2 { font-size:21px; margin-bottom:8px }
  .fc #fc-panel.focused .fc-kicker { font-size:11px; margin:0 0 4px }
  .fc #fc-panel.focused .fc-record { margin-top:6px }
  .fc #fc-panel.focused .fc-record h3 { margin-bottom:2px; font-size:14px; line-height:1.45; }
  .fc #fc-panel.focused .fc-record p { font-size:13px; line-height:1.55; }
  .fc .fc-top { top:6px; }
  .fc .fc-head { padding:4px 10px 0 }
  .fc .fc-bottom { bottom:5px; }
  .fc.open .fc-bottom { left:var(--gap); transform:none; }
  .fc .fc-nav { padding:2px 8px }
  .fc .fc-hint { display:none }
}
@media(max-height:670px) and (orientation:portrait) {
  .fc #fc-panel.focused { top:61px; max-height:calc(50dvh - 60px); }
  .fc #fc-panel.focused .fc-head { padding:0; }
  .fc #fc-panel.focused .fc-nav { padding:0; }
}
@media(max-width:400px) and (min-height:521px) {
  .fc #fc-panel.focused { width:75vw; right:5vw; }
  .fc #fc-panel.focused .fc-head button,.fc #fc-panel.focused .fc-nav button { min-height:32px; font-size:12px; gap:3px }
}
@media(min-width:375px) {
  .fc .fc-tools .fc-buttons .fc-immerse span { display:inline }
}
.fc.immersed .fc-tools .fc-buttons .fc-immerse span { display:inline }
html:lang(en) .fc .fc-brand strong { font-size:19px; letter-spacing:-.04em; }
@media(max-width:870px) {
  html:lang(en) .fc .fc-tools .fc-buttons button span { display:none }
  html:lang(en) .fc .fc-brand strong { display:none }
}
@media(max-width:520px) {
  html:lang(en) .fc .fc-hint { font-size:10px; letter-spacing:0 }
  html:lang(en) .fc .fc-samples small { font-size:10px }
  html:lang(en) .fc .fc-select { font-size:12px }
  html:lang(en) .fc .fc-head button,html:lang(en) .fc .fc-nav button { font-size:12px; padding-inline:3px; gap:2px }
  html:lang(en) .fc .fc-head button:first-child span { max-width:29vw; overflow:hidden; white-space:nowrap; text-overflow:ellipsis }
}
@media(prefers-reduced-motion:reduce) { .fc * { transition:none!important } }
`;function ue(n,t,e){let i=document.createElement(n);return t&&(i.className=t),e&&(i.textContent=e),i}function _n(n,t,e,i=!1,s=""){let r=ue("button",s);return r.type="button",r.title=n,r.setAttribute("aria-label",n),t&&r.append(Ss(t)),i&&r.append(ue("span","",n)),r.onclick=e,r}var Kv={cafe:"\u6D77\u8FB9\u5496\u5561\u9986",diver:"\u6F5C\u6C34\u5C0F\u5C9B",ranger:"\u68EE\u6797\u90AE\u7AD9",illustrator:"\u6CB3\u7554\u753B\u5BA4",gardener:"\u82B1\u56ED\u5C0F\u9662",newmom:"\u6709\u5B9D\u5B9D\u7684\u5BB6",skier:"\u96EA\u5C71\u7F06\u8F66",runner:"\u8DD1\u9053\u65C1"},Qv={cafe:"Caf\xE9",diver:"Island",ranger:"Forest",illustrator:"Studio",gardener:"Garden",newmom:"Home",skier:"Mountain",runner:"Lake"},xf=["cat","dog","bike","surfboard","boat","dive_gear","crib","ski_lift","medals","rose_arch","rose","greenhouse","drawing_desk","shop","camera","track","vegetable_bed","espresso_machine","tent","cottage","landmark"],og=n=>xf.includes(n.kind)?xf.indexOf(n.kind):n.scenery?xf.length+1:xf.length;function ag(n,t,e,i){let{entries:s,face:r}=g0(n),a=x0(n,r,gf(n)),o=new Map,c=new Map;for(let l of s){let u=(c.get(l.kind)||0)+1;c.set(l.kind,u),l.inside||o.set(u===1?l.kind:l.kind+"."+u,{f:l})}return l=>{let u=o.get(l);return!u||(a.frame(t,e,i,null),!a.locate(u,!1,!1))?null:{x:u.x/e,y:u.y/i}}}function cg({canvas:n,camera:t,world:e,meshes:i,moving:s,visit:r,orbit:a,compose:o,reveal:c,sound:l,card:u,who:d,pair:f,stories:h,redraw:g,art:x,english:p=!1}){let m=(Ut,te)=>p?te:Ut;p&&(document.documentElement.lang="en",document.title==="\u65B9\u5BF8"&&(document.title="OpenWorld"));let v=!!h&&!f,{entries:w,face:y}=g0(e,p),M=gf(e),b=tg(e,M),_=x0(e,y,M),S=eg(w),A=[...w].sort((Ut,te)=>og(Ut)-og(te)),T=m(Kv,Qv),C=Object.hasOwn(T,d)&&v?T[d]:"",P=null,F=!1,R=null,z=!0,H=0,X,ht="",q=!1,at,J,ot=0;document.head.append(ue("style","",rg)),document.body.classList.add("fc");let pt=ue("main"),ct=ue("div","fc-ui fc-top"),Et=ue("div","fc-brand");if(pt.id="fc-stage",pt.setAttribute("aria-label",m("\u65B9\u5BF8 \xB7 \u65CB\u8F6C\u548C\u7F29\u653E\u5C0F\u4E16\u754C","OpenWorld \xB7 Rotate and zoom")),pt.append(n),n.setAttribute("aria-label",m("\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\u3002\u4E5F\u53EF\u7528\u8D70\u8FD1\u770B\u770B\u9009\u62E9\u7269\u4EF6\u3002","Drag to rotate, scroll or pinch to zoom, or choose Explore to find an object.")),Et.append(Ss("logo"),ue("strong","",m("\u65B9\u5BF8","OpenWorld"))),C){let Ut=ue("div","fc-samples"),te=ue("label","fc-select",C),jt=ue("select");jt.setAttribute("aria-label",m("\u5207\u6362\u865A\u6784\u6837\u4F8B","Switch fictional worlds"));for(let[oe,Ae]of Object.entries(T))jt.add(new Option(Ae,oe,!1,oe===d));jt.onchange=()=>{let oe=new URL(location.href);oe.search="?world="+jt.value,p&&oe.searchParams.set("lang","en"),x?.paper()&&oe.searchParams.set("style","paper"),location.href=oe.href},te.append(Ss("down"),jt),Ut.append(ue("small","",m("\u865A\u6784\u6837\u4F8B","Fictional story")),te),Et.append(Ut)}let ut=ue("div","fc-tools"),xt=ue("div","fc-buttons fc-float");if(x){let oe=function(Ae){Ae!==x.paper()&&x.change(Ae),te.setAttribute("aria-pressed",!Ae),jt.setAttribute("aria-pressed",Ae),document.body.classList.toggle("fc-paper",Ae)},Ut=ue("div","fc-modes fc-float"),te=_n(m("\u9ECF\u571F","Clay"),"",()=>oe(!1),!0),jt=_n(m("\u624B\u7ED8","Ink"),"",()=>oe(!0),!0);jt.title=m("\u624B\u7ED8 \xB7 \u91C7\u7528 Little City \u7684\u58A8\u7EBF\u4E0E\u7EB8\u7EB9","Ink \xB7 Outlines and paper grain adapted from Little City"),oe(x.paper()),Ut.append(te,jt),ut.append(Ut)}let W=_n(m("\u5F00\u58F0\u97F3","Sound on"),"muted",()=>{let Ut=l.toggle(),te=Ut?m("\u5173\u58F0\u97F3","Sound off"):m("\u5F00\u58F0\u97F3","Sound on");W.replaceChildren(Ss(Ut?"sound":"muted"),ue("span","",te)),W.title=te,W.setAttribute("aria-label",te),W.setAttribute("aria-pressed",Ut)},!0),$=_n(m("\u5B58\u56FE","Save"),"save",async()=>{$.disabled=!0;try{for(let Ut of[2,3]){let te=await(await fetch(u(Ut))).blob(),jt=ue("a");jt.href=URL.createObjectURL(te),jt.download=`fangcun@${Ut}x.png`,document.body.append(jt),jt.click(),jt.remove(),setTimeout(()=>URL.revokeObjectURL(jt.href),4e3)}}catch{mt(m("\u5B58\u56FE\u6CA1\u6709\u5B8C\u6210\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684\u4E0B\u8F7D\u8BBE\u7F6E\u3002","Check your browser\u2019s download settings and try again."))}finally{$.disabled=!1}},!0);$.title=m("\u4FDD\u5B58\u5B8C\u6574\u6B63\u9762\u56FE\uFF0C\u4E24\u500D\u548C\u4E09\u500D\u5927\u5C0F\uFF0C\u4E0D\u542B\u6587\u5B57","Save two front views at 2\xD7 and 3\xD7, without text");let Q=_n(m("\u6C89\u6D78","Hide UI"),"immerse",It,!0,"fc-immerse");Q.setAttribute("aria-label",m("\u6C89\u6D78\u9884\u89C8","Hide controls and markers")),Q.setAttribute("aria-pressed","false"),Q.title=m("\u6C89\u6D78\u9884\u89C8\uFF0C\u9690\u85CF\u5706\u70B9\u548C\u6587\u5B57","Hide controls, markers and captions"),xt.append(Q,W,$),ut.append(xt),ct.append(Et,ut);let lt=ue("div","fc-ui fc-bottom"),dt=ue("div"),Pt=ue("div","fc-buttons fc-float"),Ct=navigator.maxTouchPoints>0||matchMedia("(pointer: coarse)").matches,Gt=ue("div","fc-hint",Ct?m("\u8F7B\u70B9\u5706\u70B9\u8D70\u8FD1 \xB7 \u53CC\u6307\u7F29\u653E","Tap a dot to explore \xB7 Pinch to zoom"):m("\u60AC\u505C\u770B\u63D0\u793A \xB7 \u70B9\u51FB\u8D70\u8FD1 \xB7 \u62D6\u52A8\u65CB\u8F6C","Hover to preview \xB7 Click to explore \xB7 Drag to rotate")),Dt=_n(m("\u8D70\u8FD1\u770B\u770B","Explore"),"compass",()=>Nr(!0),!0,"fc-primary");Dt.setAttribute("aria-controls","fc-panel");let Vt=_n(m("\u7F29\u5C0F","Zoom out"),"minus",()=>{a.zoom(1/1.3),g()}),Z=_n(m("\u653E\u5927","Zoom in"),"plus",()=>{a.zoom(1.3),g()}),yt=_n(m("\u56DE\u5230\u5168\u666F","Reset view"),"reset",fa);Pt.append(Vt,Z,yt),dt.append(Dt,Pt),lt.append(Gt,dt);let kt=ue("aside","fc-ui"),Qt=ue("div","fc-head"),rt=ue("div","fc-scroll"),I=ue("div","fc-nav");kt.id="fc-panel",kt.hidden=!0,kt.setAttribute("aria-labelledby","fc-title"),rt.tabIndex=0,kt.append(Qt,rt,I);let E=ue("div","fc-tip"),k=ue("div","fc-toast");E.hidden=k.hidden=!0,k.setAttribute("role","status"),E.setAttribute("role","tooltip"),pt.append(lt),document.body.append(pt,ct,kt,E,k);let V=sg(pt,kt,o);function It(){q=!q,_t(),k.hidden=!0,document.body.classList.toggle("immersed",q),Q.setAttribute("aria-pressed",String(q));let Ut=q?m("\u9000\u51FA\u6C89\u6D78","Show UI"):m("\u6C89\u6D78\u9884\u89C8","Hide controls and markers");Q.setAttribute("aria-label",Ut),Q.title=q?m("\u9000\u51FA\u6C89\u6D78\uFF08Esc\uFF09","Show controls (Esc)"):m("\u6C89\u6D78\u9884\u89C8\uFF0C\u9690\u85CF\u5706\u70B9\u548C\u6587\u5B57","Hide controls, markers and captions"),Q.replaceChildren(Ss(q?"restore":"immerse"),ue("span","",q?Ut:m("\u6C89\u6D78","Hide UI"))),Ot(),g()}let U=_n(m("\u7EE7\u7EED\u9605\u8BFB","More"),"",()=>{rt.scrollBy({top:Math.max(40,rt.clientHeight-34),behavior:"auto"})},!0,"fc-more");function st(){let Ut=!!P&&rt.scrollTop+rt.clientHeight<rt.scrollHeight-2;U.hidden=!Ut,rt.classList.toggle("more",Ut)}rt.onscroll=st;function mt(Ut){clearTimeout(at),k.textContent=Ut,k.hidden=!1,at=setTimeout(()=>{k.hidden=!0,k.textContent=""},4300)}function _t(){zt=null,clearTimeout(J),E.hidden=!0,E.replaceChildren(),n.style.cursor="grab"}function N(Ut,te,jt){let{title:oe,records:Ae}=fo(Ut,h),Ne=Ae[0];E.replaceChildren(ue("b","",oe)),Ne?.title&&Ne.title!==oe&&E.append(ue("span","",Ne.title)),Ne?.summary&&E.append(ue("small","",Ne.summary)),E.hidden=!1,E.style.left=Math.max(10,Math.min(te+16,innerWidth-E.offsetWidth-12))+"px",E.style.top=Math.max(10,Math.min(jt-E.offsetHeight-12,innerHeight-E.offsetHeight-12))+"px"}let L=new $a,it=new ne,Tt=[],G=i.filter(Ut=>Ut.userData.faces).concat(s);function Y(Ut,te){if(!z||q)return;let jt=n.getBoundingClientRect();it.set((Ut-jt.left)/jt.width*2-1,1-(te-jt.top)/jt.height*2),L.setFromCamera(it,t),Tt.length=0,L.intersectObjects(G,!1,Tt);for(let oe of Tt){if(!oe.object.visible)continue;let Ae=oe.object.userData,Ne=w[y[Ae.ownerFace??Ae.faces[oe.faceIndex]]];if(Ne||!Ae.def?.water)return Ne}}function Mt(Ut){if(_t(),!z||q)return;let{clientX:te,clientY:jt}=Ut;J=setTimeout(()=>{let oe=Y(te,jt);oe&&oe!==P&&(n.style.cursor="pointer",N(oe,te,jt))},170)}let tt=A.map(Ut=>S[Ut.id]),At=[...tt].sort((Ut,te)=>(Ut.rank<0?50:Ut.rank)-(te.rank<0?50:te.rank)),zt;for(let Ut of tt){let te=Ut.f,jt=Ut.pin=_n(te.word,"",()=>vi(te),!1,"fc-pin");jt.removeAttribute("title"),jt.hidden=!0,jt.dataset.kind=te.kind,jt.dataset.id=te.id,Ut.parent&&(jt.dataset.parent=Ut.parent.f.id),jt.setAttribute("aria-label",fo(te,h).title);let oe=()=>{jt.hidden||q||!z||(_t(),zt=Ut,N(te,Ut.x,Ut.y))};jt.onpointerenter=Ae=>{Ae.pointerType==="mouse"&&!Ae.buttons&&oe()},jt.onfocus=()=>{jt.matches(":focus-visible")&&oe()},jt.onpointerleave=jt.onblur=_t,pt.append(jt)}let j=[],Lt=new vt,Rt,Xt,Wt,D,B,nt,K,Nt=null;function Ot(){if(Rt=pt.clientWidth,Xt=pt.clientHeight,st(),Wt=Rt-22,B=Xt-80,D=Xt<530?54:78,nt=!1,F&&!q){let Ut=kt.getBoundingClientRect();nt=!!P&&getComputedStyle(kt).getPropertyValue("--portrait").trim()==="1",nt?D=Ut.bottom+26:Ut.left<2?B=Ut.top-30:Wt=Ut.left-(P?Rt*.085:22)}V.measure(q?null:P,!q&&F),Jt()}function Ft(){if(P){let jt=S[P.id];return jt.parent||(jt.children?jt:null)}if(t.zoom<1.62||F)return null;let Ut=null,te=.29;for(let jt=0;jt<S.length;jt++){let oe=S[jt];if(!oe.children)continue;let Ae=oe.f.center;Lt.set(Ae[0],Ae[2],-Ae[1]).project(t);let Ne=(Lt.x*Lt.x+Lt.y*Lt.y)*(oe===K?.72:1);Ne<te&&(te=Ne,Ut=oe)}return Ut}function Jt(){if(!Rt)return;K=Ft();let Ut=P&&S[P.id],te=t.zoom>1.08,jt=te&&(Ut?.room||K?.room)||null;if(Nt!==jt&&(Nt=jt,c(jt)),!z||q){for(let wt=0;wt<tt.length;wt++)tt[wt].pin.hidden=!0;V.hide();return}_.frame(t,Rt,Xt,jt),Ut&&(_.locate(Ut,!0,nt)?V.trace(Ut.x,Ut.y):V.hide());let oe=0,Ae=Rt<700,Ne=t.zoom>1.44,Hn=P?4:F||Ne?Ae?5:7:Ae?4:5,O=Ae?46:Ne||F?51:83,et=K||P||F?tt:At;for(let wt=0;wt<et.length;wt++){let ft=et[wt],bt=ft.f,Ht=oe<Hn&&ft!==Ut;if(Ht&&F&&!P?Ht=ft.matches&&!bt.inside:Ht&&K?Ht=te&&ft.parent===K:Ht&&P?Ht=!!P.companion&&bt.keys.includes(P.companion):Ht&&(Ht=!bt.inside&&(Ne||ft.rank>=0)),Ht){let $t=bt.center;Lt.set($t[0],$t[2],-$t[1]).project(t),Ht=Math.abs(Lt.x)<1.15&&Math.abs(Lt.y)<1.15&&_.locate(ft,!1,nt)}Ht&&(Ht=ft.x>=21&&ft.x<=Wt&&ft.y>=D&&ft.y<=B,Ht&&Ut&&(Ht=Math.hypot(ft.x-Ut.x,ft.y-Ut.y)>=O*.76));for(let $t=0;Ht&&$t<oe;$t++){let qt=j[$t].x-ft.x,Yt=j[$t].y-ft.y;qt*qt+Yt*Yt<O*O&&(Ht=!1)}if(ft.pin.hidden===Ht&&(ft.pin.hidden=!Ht),!Ht){zt===ft&&_t();continue}j[oe++]=ft,(ft.x!==ft.lastX||ft.y!==ft.lastY)&&(ft.lastX=ft.x,ft.lastY=ft.y,ft.pin.style.transform="translate("+ft.x+"px,"+ft.y+"px)")}}function Se(Ut,te=null){_t(),F=Ut,P=te,document.body.classList.toggle("open",F),document.body.classList.toggle("closeup",!!te),kt.hidden=!F,kt.classList.toggle("focused",!!te),Dt.hidden=Gt.hidden=F||!w.length,Dt.setAttribute("aria-expanded",F),rt.replaceChildren(),Qt.replaceChildren(),I.replaceChildren(),I.hidden=!te;for(let jt of tt)jt.pin.hidden=!0;V.hide()}function cn(Ut,te){te&&rt.append(ue("div","fc-kicker",te));let jt=ue("h2","",Ut);jt.id="fc-title",jt.tabIndex=-1,rt.append(jt),jt.focus({preventScroll:!0})}let Ci=_n(m("\u6536\u8D77\uFF0C\u56DE\u5230\u5168\u666F","Close and return to the overview"),"close",Zs);function as(Ut){F||(X=document.activeElement,H=0),!P&&F&&(H=rt.scrollTop),R||(R={...a.pose}),Se(!0,Ut)}function Zs(){F&&(ot++,ht="",Se(!1),Ot(),R&&a.go(R),R=null,g(),(X?.isConnected&&X!==document.body?X:Dt).focus({preventScroll:!0}))}function fa(){Zs(),_t(),a.go(a.front),g()}function Nr(Ut=!1){if(!z||!w.length)return;Ut&&(ht="");let te=!!P;as(null),te&&a.go(R),Qt.append(ue("span","fc-kicker",v?m("\u865A\u6784\u6837\u4F8B","Fictional story"):h?m("\u672C\u673A\u8BB0\u5F55","Local notes"):m("\u63A2\u7D22\u65B9\u5BF8","Explore OpenWorld")),Ci),cn(h?m("\u85CF\u5728\u8FD9\u91CC\u7684\u4E8B","Stories in this world"):m("\u60F3\u53BB\u54EA\u91CC\u770B\u770B\uFF1F","Where to next?"));let jt=ue("label","fc-search"),oe=ue("input");oe.type="search",oe.value=ht,oe.autocomplete="off",oe.spellcheck=!1,oe.maxLength=96,oe.enterKeyHint="search",oe.placeholder=h?m("\u641C\u7269\u4EF6\u6216\u4F60\u8BB0\u5F97\u7684\u4E8B","Search objects and stories"):m("\u641C\u7269\u4EF6\u6216\u5730\u70B9","Search objects and places"),oe.setAttribute("aria-label",oe.placeholder),jt.append(Ss("search"),oe);let Ae=ue("p","fc-results"),Ne=ue("ul","fc-index");Ae.setAttribute("role","status"),f&&da(),rt.append(jt,Ae,Ne);let Hn=tt.map(et=>{let{f:wt,pin:ft}=et,bt=fo(wt,h);ft.setAttribute("aria-label",bt.title);let Ht=ue("li"),$t=_n(bt.title,"",()=>vi(wt));$t.dataset.kind=wt.kind,$t.dataset.id=wt.id;let qt=ue("i",wt.inside||wt.scenery?"cool":"");qt.append(Ss(wt.kind));let Yt=ue("span"),ie=ue("small");return Yt.append(ue("b","",bt.title),ie),$t.removeAttribute("aria-label"),$t.append(qt,Yt,Ss("next")),Ht.append($t),Ne.append(Ht),{p:et,info:bt,item:Ht,snippet:ie}});function O(){ht=oe.value;let et=ht.trim().toLowerCase(),wt=0;for(let{p:ft,info:bt,item:Ht,snippet:$t}of Hn){let qt=Km(ft.f,bt,et);ft.matches=!!qt,Ht.hidden=!qt,qt&&(wt++,$t.textContent=qt.line||(ft.f.scenery?m("\u770B\u98CE\u666F","Scenery"):""),$t.hidden=!$t.textContent)}Ae.hidden=!et,Ae.textContent=wt?m(`\u627E\u5230 ${wt} \u5904`,wt===1?"1 match":`${wt} matches`):m("\u6CA1\u627E\u5230\uFF0C\u8BD5\u8BD5\u66F4\u77ED\u7684\u8BCD\u3002","No matches. Try a shorter phrase."),Jt()}oe.oninput=O,oe.onkeydown=et=>{if(!et.isComposing){if(et.key==="Enter"){let wt=tt.find(ft=>ft.matches);wt&&vi(wt.f)}et.key==="Escape"&&(et.preventDefault(),ht?(oe.value="",O()):Zs())}},O(),rt.scrollTop=Ut?0:H,Ot(),g()}function cs(Ut){rt.replaceChildren();let{title:te,records:jt}=fo(Ut,h),oe=Ut.scenery?m("\u770B\u98CE\u666F","Scenery"):jt.length?v?m("\u865A\u6784\u6837\u4F8B","Fictional story"):m("\u672C\u673A\u8BB0\u5F55","Local notes"):m("\u8D70\u8FD1\u770B\u770B","Explore");cn(te,te===Ut.word?oe:oe+"  \xB7  "+Ut.word);for(let Ne of jt){let Hn=ue("section","fc-record");(Ne.title!==te||!Ne.summary)&&Hn.append(ue("h3","",Ne.title)),Ne.summary&&Hn.append(ue("p","",Ne.summary)),rt.append(Hn)}!jt.length&&!Ut.scenery&&(f&&!h?da():h&&rt.append(ue("p","",m("\u8FD9\u5904\u6CA1\u6709\u914D\u5957\u7684\u8BB0\u5F55\u3002","No story for this spot yet."))));let Ae=Ut.companion&&w.find(Ne=>Ne.keys.includes(Ut.companion));Ae&&rt.append(_n(m("\u8F6C\u8FC7\u53BB\u770B","Find ")+fo(Ae,h).title,"compass",()=>vi(Ae),!0,"fc-link"))}function vi(Ut){if(!z||q||P===Ut)return;let te=S[Ut.id].parent?.f,jt=!ht.trim()&&te&&(te===P||te===K?.f);as(Ut);let oe=b(Ut);S[Ut.id].children&&(Ut.kind==="cottage"?oe={...Ut,angle:-32,elevation:44,center:[Ut.center[0],Ut.center[1],Ut.center[2]-1.15]}:oe={...Ut,angle:-38,elevation:Ut.kind==="shop"?10:14}),a.focus(oe);let Ae=jt?_n(m("\u8FD4\u56DE","Back to ")+te.word,"back",()=>vi(te),!0):_n(ht.trim()?m("\u67E5\u627E\u7ED3\u679C","Results"):m("\u5168\u90E8\u5730\u70B9","All places"),"back",()=>Nr(),!0);Qt.append(Ae,U,Ci),cs(Ut);let Ne=A.indexOf(Ut),Hn=A.length,O=_n(m("\u4E0A\u4E00\u5904","Previous"),"back",()=>vi(A[(Ne+Hn-1)%Hn]),!0),et=_n(m("\u4E0B\u4E00\u5904","Next"),"",()=>vi(A[(Ne+1)%Hn]),!0);et.append(Ss("next")),I.append(O,ue("span","fc-pager",`${Ne+1} / ${Hn}`),et),I.hidden=Hn<2,rt.scrollTop=0,Ot(),g()}let Vi=ue("input");Vi.type="file",Vi.accept=".json,application/json",Vi.hidden=!0;function ua(){return h?_n(m("\u79FB\u9664\u8BB0\u5F55","Remove notes"),"close",Oc,!0,"fc-file"):_n(m("\u8F7D\u5165\u8BB0\u5F55","Load notes"),"file",()=>Vi.click(),!0,"fc-file")}function Ts(){Et.querySelector(".fc-file")?.remove(),f&&Et.append(ua())}function Oc(){ot++,h=null,ht="",_t(),Ts();for(let Ut of tt)Ut.pin.setAttribute("aria-label",Ut.f.word);F?Nr(!0):Dt.focus({preventScroll:!0}),mt(m("\u5DF2\u4ECE\u672C\u9875\u79FB\u9664\u8BB0\u5F55\u3002\u539F\u6587\u4EF6\u4ECD\u4FDD\u5B58\u5728\u672C\u673A\u3002","Notes removed from this page. Your file is still on your device."))}f&&(document.body.append(Vi),Ts()),Vi.onchange=async()=>{let Ut=Vi.files?.[0],te=++ot;if(Vi.value="",!!Ut)try{let jt=Ip(JSON.parse(await Ut.text()),f);if(te!==ot)return;h=jt,Ts();for(let oe of tt)oe.pin.setAttribute("aria-label",fo(oe.f,h).title);ht="",P?(_t(),cs(P),Ot()):Nr(!0),mt(m("\u8BB0\u5F55\u5DF2\u8F7D\u5165\uFF0C\u4EC5\u5728\u6B64\u9875\u67E5\u770B\u3002","Notes loaded for this page only."))}catch(jt){te===ot&&mt(m(jt instanceof SyntaxError?"\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u9009\u62E9\u914D\u5957\u7684 .local.json \u6587\u4EF6\u3002":jt.message,"Choose the matching .local.json file."))}};function da(){let Ut=ue("div","fc-source");Ut.append(ua()),h||Ut.append(ue("p","",m("\u9009\u62E9\u4E00\u8D77\u751F\u6210\u7684 .local.json\u3002\u6587\u4EF6\u53EA\u5728\u672C\u9875\u8BFB\u53D6\uFF0C\u8BF7\u52FF\u8F6C\u53D1\u3002","Choose the .local.json file made with this page. Keep that file private."))),rt.append(Ut)}f&&addEventListener("pagehide",()=>{ot++,h=null,ht="",_t(),Zs(),Ts();for(let Ut of tt)Ut.pin.setAttribute("aria-label",Ut.f.word)}),pf(n,a,{pick(Ut,te){let jt=te?.classList.contains("fc-pin")?w[te.dataset.id]:Y(Ut.clientX,Ut.clientY);jt&&vi(jt)},hover:Mt,leave:_t,home:fa,close(){q?It():Zs()},changed:g,stage:pt,anchored:()=>!F});let Js=new ResizeObserver(Ot);if(Js.observe(pt),Js.observe(kt),addEventListener("resize",Ot),Dt.hidden=Gt.hidden=!w.length,Ot(),C&&r){let Ut=/^([a-z_]+)(?:\.([1-9]\d?))?$/.exec(r),te=Ut&&A.filter(jt=>jt.kind===Ut[1])[Number(Ut[2]||1)-1];te&&vi(te)}return{project:Jt,ready(Ut){z!==Ut&&(z=Ut,Dt.disabled=!Ut,Ut||Zs(),Jt())}}}var En=new URLSearchParams(location.search),Lc=En.get("ui")!=="0",ug=En.get("style")==="paper",Es=En.get("grow")==="1",dg=navigator.maxTouchPoints>0||window.devicePixelRatio>2||matchMedia("(pointer: coarse), (max-width: 720px)").matches,As=En.has("lite")?En.get("lite")==="1":dg,is=480,ss=En.get("sq")==="1"?480:400,Pc=12,zn=2,js=(n,t,e)=>[n,e,-t],_0=n=>Math.max(0,Math.min(255,Math.round(n))),tM=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4;function eM(n,t){let e=n.pat;if(!e||["mask","mountain","terrain","glass"].includes(e.t))return null;let i=4,s=4;["tiles","bricks","blocks"].includes(e.t)&&(i=e.w*4,s=e.h*4),e.t==="planks"&&(i=e.w*2,s=e.h*8),e.t==="rows"&&(i=e.h*1.7*4,s=e.h*4),e.t==="stripes"&&(i=e.w*2,s=1),e.t==="bands"&&(i=1,s=e.h*4);let r=24,a=Math.max(8,Math.min(512,Math.round(i*r))),o=Math.max(8,Math.min(512,Math.round(s*r))),c=n.ground||e.t==="rows"||e.along==="y",l=_r(n.id)%9973,u=Nh(),d=new Uint32Array(a*o),f=new Array(a*o),h=xr(n.c);for(let p=0;p<o;p++)for(let m=0;m<a;m++){let v=(m+.5)/a*i,w=(1-(p+.5)/o)*s;c?Jr(e,l,v,w,0,0,0,1,u):Jr(e,l,v,0,w,0,-1,0,u);let y=u.alt?xr(t.get(u.alt).c):h,M=1+.12*u.off;d[p*a+m]=u.cell,f[p*a+m]=[y[0]*M,y[1]*M,y[2]*M,u.grout]}let g=new Uint8Array(a*o*4);for(let p=0;p<o;p++)for(let m=0;m<a;m++){let v=p*a+m,w=d[v],[y,M,b,_]=f[v];w&&(m>0&&d[v-1]&&d[v-1]!==w||p>0&&d[v-a]&&d[v-a]!==w)&&(_?[y,M,b]=xr(t.get(_).c):(y*=.72,M*=.72,b*=.76)),g.set([_0(y),_0(M),_0(b),255],v*4)}let x=new ds(g,a,o);return x.colorSpace=Cn,x.wrapS=x.wrapT=rr,x.magFilter=Ve,x.minFilter=Ki,x.generateMipmaps=!0,x.needsUpdate=!0,{tex:x,Lu:i,Lv:s,rows:e.t==="rows",horizontal:c}}function nM(n,t){let{mask:e,alt:i}=n.pat,s=xr(t.get(i).c),r=xr(n.c),a=new Uint8Array(e.w*e.h*4);for(let c=0;c<e.h;c++)for(let l=0;l<e.w;l++){let u=e.data[(e.h-1-c)*e.w+l]?s:r;a.set([u[0],u[1],u[2],255],(c*e.w+l)*4)}let o=new ds(a,e.w,e.h);return o.colorSpace=Cn,o.magFilter=o.minFilter=Ve,o.needsUpdate=!0,o}var iM=[5,2,1,5,1,0];function sM(n){let{pos:t,nrm:e,materials:i}=n,s=Es&&Dm(n),r=new Map(Object.entries(Be));for(let c of i)r.set(c.id,c);let a=[],o=Nh();return Zm(n,Lc).forEach(({def:c,tris:l,cover:u,boat:d})=>{let f=new Float32Array(l.length*9),h=new Float32Array(l.length*9),g=new Float32Array(l.length*6),x=new Float32Array(l.length*9),p=c.pat?.t==="mask"?null:eM(c,r),m=c.pat?.t==="mask",v=c.pat?.t==="mountain"||c.pat?.t==="terrain",w=c.id==="foam",y=!1;l.forEach((S,A)=>{let T=[0,1,2],C=T.map(pt=>(S*3+pt)*3),P=js(t[C[0]],t[C[0]+1],t[C[0]+2]),F=js(t[C[1]],t[C[1]+1],t[C[1]+2]),R=js(t[C[2]],t[C[2]+1],t[C[2]+2]),z=[F[0]-P[0],F[1]-P[1],F[2]-P[2]],H=[R[0]-P[0],R[1]-P[1],R[2]-P[2]],X=[z[1]*H[2]-z[2]*H[1],z[2]*H[0]-z[0]*H[2],z[0]*H[1]-z[1]*H[0]],ht=js(e[C[0]]+e[C[1]]+e[C[2]],e[C[0]+1]+e[C[1]+1]+e[C[2]+1],e[C[0]+2]+e[C[1]+2]+e[C[2]+2]);X[0]*ht[0]+X[1]*ht[1]+X[2]*ht[2]<0&&(T=[0,2,1]);let q=[e[C[0]]+e[C[1]]+e[C[2]],e[C[0]+1]+e[C[1]+1]+e[C[2]+1],e[C[0]+2]+e[C[1]+2]+e[C[2]+2]],at=Math.abs(q[0]),J=Math.abs(q[1]),ot=Math.abs(q[2]);T.forEach((pt,ct)=>{let Et=(S*3+pt)*3,ut=t[Et],xt=t[Et+1],W=t[Et+2],$=js(ut,xt,W),Q=js(e[Et],e[Et+1],e[Et+2]),lt=0,dt=0;if(c.flow){let Pt=(A*3+pt)*2;lt=c.flow[Pt],dt=c.flow[Pt+1]}if(w){let Pt=A%2*3+pt,Ct=iM[Pt],Gt=Et+(Ct-Pt)*3;lt=Pt<Ct?0:1,$[0]+=(ut-t[Gt])*2.5,$[2]-=(xt-t[Gt+1])*2.5,$[1]+=(1-lt)*.045}if(f.set($,(A*3+ct)*3),h.set(Q,(A*3+ct)*3),m){let Pt=c.pat;lt=((ut-Pt.o[0])*Pt.U[0]+(xt-Pt.o[1])*Pt.U[1])/Pt.lu,dt=(W-Pt.o[2])/Pt.lv}else if(p)if(p.rows){let Pt=at>J?ut:xt;lt=(at>J?xt:ut)/p.Lu,dt=Pt/p.Lv}else ot>=at&&ot>=J?([lt,dt]=c.pat?.along==="y"?[xt,ut]:[ut,xt],lt/=p.Lu,dt/=p.Lv):at>=J?(lt=xt/p.Lu,dt=W/p.Lv):(lt=ut/p.Lu,dt=W/p.Lv);if(v){Jr(c.pat,_r(c.id)%9973,ut,xt,W,e[Et],e[Et+1],e[Et+2],o);let Pt=o.grass||r.get(o.alt)||c.pat.lookup?.(o.alt)||c;dt=$m(Pt),Pt.caustics&&(lt=Pt.caustics,y=!0);let Ct=xr(Pt.c),Gt=1+.1*o.off;x.set([Ct[0],Ct[1],Ct[2]].map(Dt=>tM(Math.min(1,Dt/255*Gt))),(A*3+ct)*3)}g.set([lt,dt],(A*3+ct)*2)})});let M=new rn;M.setAttribute("position",new Qe(f,3)),M.setAttribute("normal",new Qe(h,3)),M.setAttribute("uv",new Qe(g,2)),v&&M.setAttribute("color",new Qe(x,3));let b;c.bg?b=new Oa({color:5325668,opacity:.18}):(b=new Us({color:p||m||v?16777215:new ee(c.c),roughness:.9,metalness:0}),p&&(b.map=p.tex),m&&(b.map=nM(c,r)),v&&(b.vertexColors=!0),c.emissive&&(b.emissive=new ee(c.c),b.emissiveIntensity=1.08,b.color=new ee(c.c).multiplyScalar(.4)),c.water&&(b.transparent=!0,b.opacity=c.opacity??(c.id==="waterfall"?.82:.72),b.depthWrite=!1,b.roughness=.25),b.shadowSide=Dn,w?(b.transparent=!0,b.depthWrite=!1):c.water||(b.side=Dn));let _=new yn(c.id==="sea"?new Lh(1.4,16).modify(M):M,b);_.userData.def=c,(Lc||ug||A0)&&!c.bg&&!w&&c.id!=="sea"&&(_.userData.faces=Uint32Array.from(l)),u&&(_.userData.cover=u),d&&(_.userData.boat=d),s&&Fm(_,l,s),y&&(_.userData.caustics=!0),_.castShadow=!c.bg&&!c.water&&!w,_.receiveShadow=!0,c.water&&(_.renderOrder=2),w&&(_.renderOrder=3),a.push(_)}),a}var lg=performance.now(),A0=document.getElementById("fangcun-data")?.dataset.example,kc=A0||En.get("world"),rM=kc&&/^[a-z0-9_-]+$/.test(kc)?`/examples/${kc}/`:"/data/",oM=!kc&&En.get("auto")==="1"?"world.auto.json":"world.json",{scene:rs,occluders:aM,lines:cM,stories:lM,pair:hM}=await Lm(rM,{layout:En.get("layout")||"place",file:oM,withStories:Lc}),hg=performance.now(),T0=Tp(rs,aM,is,ss,Pc),qe=new Ah({antialias:!1,preserveDrawingBuffer:!0});qe.setPixelRatio(1);qe.setSize(is*zn,ss*zn);qe.shadowMap.enabled=!0;qe.shadowMap.type=Xr;qe.shadowMap.autoUpdate=!As;qe.toneMapping=En.get("tone")==="agx"?$r:ki;document.body.appendChild(qe.domElement);var Gi=new Ta;Gi.background=new ee(Dh);Gi.fog=new Aa(15984601,148,236);var Mf=sM(rs);for(let n of Mf)Gi.add(n);var C0=new vt(...js(...T0.target)),os=new Xa(16767404,Number(En.get("sun")||2.65));os.target.position.copy(C0);os.castShadow=!0;var y0=As?2048:4096;os.shadow.mapSize.set(y0,y0);Object.assign(os.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:140});os.shadow.bias=-35e-5;os.shadow.normalBias=.036;os.shadow.radius=4.5*y0/4096;Gi.add(os,os.target);Gi.add(new Ha(14149119,12165792,Number(En.get("sky")||1.65)));var pg=[];for(let n of rs.lights||[]){let t=new Wa(n.color,n.intensity*Number(En.get("lamps")||2.5),n.distance,1.6);t.position.set(...js(...n.p)),Gi.add(t),pg.push(t)}var Ys=new Os(-is/(2*Pc),is/(2*Pc),ss/(2*Pc),-ss/(2*Pc),.1,400);Ys.up.set(0,1,0);var Dc=En.get("still")==="1",Fc,Uc,Hi=Qm({camera:Ys,target:C0,frame:T0,renderer:qe,sun:os,sunlight:new vt(...js(...Bu.sun)),angle:Number(En.get("az"))||0,still:Dc,onChange(n,t,e){Uc?.pose?.(n,t,Ys),e||Fc?.project()}}),Fr=En.get("px")!=="1";Fr&&(qe.setPixelRatio(Math.min(As?1:2,window.devicePixelRatio||1)),qe.setSize(is*zn,ss*zn));(dg||As)&&Object.assign(qe.domElement.style,{width:"auto",height:"auto",maxWidth:"100vw",maxHeight:"100vh",imageRendering:Fr?"auto":"pixelated"});var po=qe.getPixelRatio(),ha=qe.getContext(),mg=!As||qe.extensions.has("EXT_color_buffer_float")||qe.extensions.has("EXT_color_buffer_half_float"),fg=n=>ha.getInternalformatParameter(ha.RENDERBUFFER,n,ha.SAMPLES)?.includes(2),fM=As?fg(mg?ha.RGBA16F:ha.RGBA8)&&fg(ha.DEPTH_COMPONENT24)?2:0:4,ni=Fr?new gc(qe,new sn(is*zn*po,ss*zn*po,{samples:fM,type:mg?Rn:qn,depthTexture:new ri(is*zn*po,ss*zn*po)})):new gc(qe);ni.setPixelRatio(po);ni.setSize(is*zn,ss*zn);var R0=Fr?new Ph(Gi,Ys):new kh(zn,Gi,Ys,{normalEdgeStrength:.3,depthEdgeStrength:.4});ni.addPass(R0);Uc=Fr?new uf(Ys,C0,T0,As):new Ih;ni.addPass(Uc);var _f;function gg(n){n&&!_f&&(_f=new df(Gi,Ys,os,rs),ni.addPass(_f)),R0.enabled=Uc.enabled=!n,_f?.switchStyle(n)}var v0=is*zn,M0=ss*zn,b0=po;function w0(n,t,e){qe.getPixelRatio()!==e&&(qe.setPixelRatio(e),ni.setPixelRatio(e)),qe.setSize(n,t,!1),ni.setSize(n,t)}function uM(n,t,e,i,s){(n!==v0||t!==M0)&&(v0=n,M0=t,b0=Math.min(po,Math.sqrt((As?125e4:33e5)/(n*t))),w0(n,t,b0)),Hi.compose(n,t,e,i,s),Dc&&ni.render()}var S0=Fr?{paper:()=>!Uc.enabled,change(n){gg(n),ni.render()}}:null,I0=Ym(rs.actors||[],{seed:_r((rs.actors||[]).map(n=>n.kind).join(","))}),xg=zm(Gi,Mf,rs,{hd:Fr,lights:pg,grow:Es,lite:As,normalMaterial:R0._normalMaterial});jm(Mf);Fr&&ug&&gg(!0);var yf=Gi.children.filter(n=>n.userData.cover),Nc=0,vf=null;function E0(n){vf=n;for(let t of yf)t.visible=t.userData.cover!==n&&(!t.isPoints||!Es||Nc>es);qe.shadowMap.needsUpdate=!0}function bf(n,t){if(Es&&(As&&(n<es||Nc<es)&&(qe.shadowMap.needsUpdate=!0),I0.setReady(n>=es)),Nc=n,xg(n,t),Es&&vf)for(let e=0;e<yf.length;e++)yf[e].userData.cover===vf&&(yf[e].visible=!1);Es&&Fc&&Fc.ready(n>=es)}var wf=Number(En.get("t")||0);bf(wf,0);ni.render();qe.getContext().finish();if(!Dc){let n=performance.now(),t=n,e=i=>{let s=Math.min(.05,(i-t)/1e3);t=i,bf(wf+(i-n)/1e3,s),Hi.tick(s),ni.render(),requestAnimationFrame(e)};requestAnimationFrame(e)}var _g=(n=2)=>{let t={...Hi.pose},e=vf;try{return w0(is*zn,ss*zn,n),E0(null),Hi.frameAt(Hi.front,!0),xg(Es?es+.5:wf,0),ni.render(),qe.domElement.toDataURL("image/png")}finally{w0(v0,M0,b0),E0(e),Hi.frameAt(t),bf(Nc,0),ni.render()}},dM=()=>{let n=2166136261,t=new Uint8Array(Float32Array.from(rs.pos).buffer);for(let e=0;e<t.length;e++)n^=t[e],n=Math.imul(n,16777619)>>>0;return n.toString(16)};if(Lc)Fc=cg({canvas:qe.domElement,camera:Ys,world:rs,meshes:Mf,orbit:Hi,compose:uM,reveal:E0,sound:I0,card:_g,who:kc,pair:hM,stories:lM,art:S0,moving:Gi.children.filter(n=>n.userData.ownerFace!=null),visit:!Es&&En.get("visit"),english:En.get("lang")==="en",redraw(){Dc&&ni.render()}}),Fc.ready(!Es||Nc>=es);else{let n=()=>{},t=()=>{Dc&&ni.render()};pf(qe.domElement,Hi,{pick:n,hover:n,leave:n,close:n,changed:t,home(){Hi.go(Hi.front),t()}})}var yg=n=>{Hi.step(n),ni.render()},pM=(n,t,e=1/30)=>{bf(Es?n:wf+n,e),yg(t)};window.__fcB={ready:!0,ms:{build:hg-lg,render:performance.now()-hg,total:performance.now()-lg},triangles:rs.count,lines:cM,gl:qe.getContext().getParameter(qe.getContext().VERSION),card:_g,hash:dM,view:yg,step:pM,sound:I0,az:()=>Hi.pose.az*180/Math.PI};!Lc&&A0&&S0&&(window.__fcB.setPaper=S0.change,window.__fcB.pin=ag(rs,Ys,is*zn,ss*zn));
/*!
Adapted from Little City, https://github.com/yaoderek/littlecity.io
Revision 687cfec8f49414cb1d8a67d303015a98129e5aed
src/render/shaders/{composite,surface}.ts, src/render/index.ts, src/style/{look,palette}.ts
Orthographic ink, surface shading, water strokes, paper grain and pen noise.
Modified for Fangcun's scene data, animation loop and camera.

MIT License

Copyright (c) 2026 Derek Yao and contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
