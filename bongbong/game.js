/* Three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

fflate
Copyright (c) 2020 Arjun Barrett
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
(()=>{/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var Zn=Uint8Array,Lr=Uint16Array,qp=Int32Array,bf=new Zn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Mf=new Zn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Yp=new Zn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),wf=function(i,t){for(var e=new Lr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new qp(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Sf=wf(bf,2),Tf=Sf.b,Zp=Sf.r;Tf[28]=258,Zp[258]=28;var Af=wf(Mf,0),Jp=Af.b,Ey=Af.r,oh=new Lr(32768);for(_e=0;_e<32768;++_e)Hi=(_e&43690)>>1|(_e&21845)<<1,Hi=(Hi&52428)>>2|(Hi&13107)<<2,Hi=(Hi&61680)>>4|(Hi&3855)<<4,oh[_e]=((Hi&65280)>>8|(Hi&255)<<8)>>1;var Hi,_e,Lo=(function(i,t,e){for(var n=i.length,s=0,r=new Lr(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new Lr(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Lr(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var h=s<<4|i[s],c=t-i[s],u=o[i[s]-1]++<<c,d=u|(1<<c)-1;u<=d;++u)a[oh[u]>>l]=h}else for(a=new Lr(n),s=0;s<n;++s)i[s]&&(a[s]=oh[o[i[s]-1]++]>>15-i[s]);return a}),Do=new Zn(288);for(_e=0;_e<144;++_e)Do[_e]=8;var _e;for(_e=144;_e<256;++_e)Do[_e]=9;var _e;for(_e=256;_e<280;++_e)Do[_e]=7;var _e;for(_e=280;_e<288;++_e)Do[_e]=8;var _e,Ef=new Zn(32);for(_e=0;_e<32;++_e)Ef[_e]=5;var _e;var $p=Lo(Do,9,1);var Kp=Lo(Ef,5,1),sh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},bi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},rh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},jp=function(i){return(i+7)/8|0},Qp=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Zn(i.subarray(t,e))};var tm=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Mi=function(i,t,e){var n=new Error(t||tm[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Mi),!e)throw n;return n},em=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new Zn(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new Zn(s*3));var h=function(pt){var Ft=e.length;if(pt>Ft){var Pt=new Zn(Math.max(Ft*2,pt));Pt.set(e),e=Pt}},c=t.f||0,u=t.p||0,d=t.b||0,f=t.l,g=t.d,x=t.m,m=t.n,p=s*8;do{if(!f){c=bi(i,u,1);var b=bi(i,u+1,3);if(u+=3,b)if(b==1)f=$p,g=Kp,x=9,m=5;else if(b==2){var T=bi(i,u,31)+257,S=bi(i,u+10,15)+4,E=T+bi(i,u+5,31)+1;u+=14;for(var y=new Zn(E),M=new Zn(19),R=0;R<S;++R)M[Yp[R]]=bi(i,u+R*3,7);u+=S*3;for(var L=sh(M),N=(1<<L)-1,U=Lo(M,L,1),R=0;R<E;){var X=U[bi(i,u,N)];u+=X&15;var _=X>>4;if(_<16)y[R++]=_;else{var P=0,k=0;for(_==16?(k=3+bi(i,u,3),u+=2,P=y[R-1]):_==17?(k=3+bi(i,u,7),u+=3):_==18&&(k=11+bi(i,u,127),u+=7);k--;)y[R++]=P}}var z=y.subarray(0,T),$=y.subarray(T);x=sh(z),m=sh($),f=Lo(z,x,1),g=Lo($,m,1)}else Mi(1);else{var _=jp(u)+4,v=i[_-4]|i[_-3]<<8,w=_+v;if(w>s){l&&Mi(0);break}a&&h(d+v),e.set(i.subarray(_,w),d),t.b=d+=v,t.p=u=w*8,t.f=c;continue}if(u>p){l&&Mi(0);break}}a&&h(d+131072);for(var st=(1<<x)-1,lt=(1<<m)-1,ht=u;;ht=u){var P=f[rh(i,u)&st],yt=P>>4;if(u+=P&15,u>p){l&&Mi(0);break}if(P||Mi(2),yt<256)e[d++]=yt;else if(yt==256){ht=u,f=null;break}else{var Y=yt-254;if(yt>264){var R=yt-257,B=bf[R];Y=bi(i,u,(1<<B)-1)+Tf[R],u+=B}var J=g[rh(i,u)&lt],Q=J>>4;J||Mi(3),u+=J&15;var $=Jp[Q];if(Q>3){var B=Mf[Q];$+=rh(i,u)&(1<<B)-1,u+=B}if(u>p){l&&Mi(0);break}a&&h(d+131072);var K=d+Y;if(d<$){var tt=r-$,at=Math.min($,K);for(tt+d<0&&Mi(3);d<at;++d)e[d]=n[tt+d]}for(;d<K;++d)e[d]=e[d-$]}}t.l=f,t.p=ht,t.b=d,t.f=c,f&&(c=1,t.m=x,t.d=g,t.n=m)}while(!c);return d!=e.length&&o?Qp(e,0,d):e.subarray(0,d)};var nm=new Zn(0);var im=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Mi(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},sm=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Cf(i,t){var e=im(i);return e+8>i.length&&Mi(6,"invalid gzip data"),em(i.subarray(e,-8),{i:2},t&&t.out||new Zn(sm(i)),t&&t.dictionary)}var rm=typeof TextDecoder<"u"&&new TextDecoder,om=0;try{rm.decode(nm,{stream:!0}),om=1}catch{}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Qf=0,Gh=1,t0=2;var Hh=1,e0=2,Bi=3,$i=0,zn=1,He=2,is=0,tr=1,Wh=2,Xh=3,qh=4,n0=5,Cs=100,i0=101,s0=102,r0=103,o0=104,a0=200,l0=201,c0=202,h0=203,ll=204,cl=205,u0=206,f0=207,d0=208,p0=209,m0=210,g0=211,v0=212,x0=213,y0=214,zl=0,Bl=1,Ol=2,er=3,kl=4,Vl=5,Gl=6,Hl=7,Yh=0,_0=1,b0=2,ss=0,M0=1,w0=2,S0=3,T0=4,A0=5,E0=6,C0=7;var Zh=300,cr=301,hr=302,Wl=303,Xl=304,aa=306,kn=1e3,As=1001,hl=1002,sn=1003,R0=1004;var la=1005;var gn=1006,ql=1007;var hi=1008;var ui=1009,Jh=1010,$h=1011,oo=1012,Yl=1013,Oi=1014,Ei=1015,ao=1016,Zl=1017,Jl=1018,ur=1020,Kh=35902,jh=1021,Qh=1022,Vn=1023,tu=1024,eu=1025,Qs=1026,nr=1027,lo=1028,$l=1029,nu=1030,Kl=1031;var jl=1033,ca=33776,ha=33777,ua=33778,fa=33779,Ql=35840,tc=35841,ec=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37808,ac=37809,lc=37810,cc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,vc=37819,xc=37820,yc=37821,da=36492,_c=36494,bc=36495,iu=36283,Mc=36284,wc=36285,Sc=36286;var Go=2300,ul=2301,al=2302,Dh=2400,Uh=2401,Fh=2402;var P0=3200,I0=3201;var su=0,L0=1,rs="",Kn="srgb",ir="srgb-linear",Ho="linear",Se="srgb";var js=7680;var Nh=519,D0=512,U0=513,F0=514,ru=515,N0=516,z0=517,B0=518,O0=519,fl=35044,Ds=35048;var ou="300 es",Di=2e3,Wo=2001;var Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ah=Math.PI/180,dl=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function am(i,t){return(i%t+t)%t}function lh(i,t,e){return(1-e)*i+e*t}function Li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Te(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var St=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],b=s[1],_=s[4],v=s[7],w=s[2],T=s[5],S=s[8];return r[0]=o*x+a*b+l*w,r[3]=o*m+a*_+l*T,r[6]=o*p+a*v+l*S,r[1]=h*x+c*b+u*w,r[4]=h*m+c*_+u*T,r[7]=h*p+c*v+u*S,r[2]=d*x+f*b+g*w,r[5]=d*m+f*_+g*T,r[8]=d*p+f*v+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*h-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ch.makeScale(t,e)),this}rotate(t){return this.premultiply(ch.makeRotation(-t)),this}translate(t,e){return this.premultiply(ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ch=new ie;function au(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function k0(){let i=Yr("canvas");return i.style.display="block",i}var Rf={};function Us(i){i in Rf||(Rf[i]=!0,console.warn(i))}function V0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function G0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function H0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Pf=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lm(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?Ho:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:t,whitePoint:n,transfer:Ho,toXYZ:Pf,fromXYZ:If,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Pf,fromXYZ:If,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),i}var ve=lm();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dr,pl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Dr===void 0&&(Dr=Yr("canvas")),Dr.width=t.width,Dr.height=t.height;let n=Dr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Dr}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cm=0,Zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hh(s[o].image)):r.push(hh(s[o]))}else r=hh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hm=0,En=class i extends Ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=As,s=As,r=gn,o=hi,a=Vn,l=ui,h=i.DEFAULT_ANISOTROPY,c=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Es(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kn:t.x=t.x-Math.floor(t.x);break;case As:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kn:t.y=t.y-Math.floor(t.y);break;case As:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Zh;En.DEFAULT_ANISOTROPY=1;var re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(f+1)/2,w=(p+1)/2,T=(c+d)/4,S=(u+x)/4,E=(g+m)/4;return _>v&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=S/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=S/r,s=E/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(d-c)/b,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends Ki{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new En(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||h!==f||c!==g){let m=1-a,p=l*d+h*f+c*g+u*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let w=Math.sqrt(_),T=Math.atan2(w,p*b);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let v=a*b;if(l=l*m+d*v,h=h*m+f*v,c=c*m+g*v,u=u*m+x*v,m===1-a){let w=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=w,h*=w,c*=w,u*=w}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+c*u+l*f-h*d,t[e+1]=l*g+c*d+h*u-a*f,t[e+2]=h*g+c*f+a*d-l*u,t[e+3]=c*g-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*h+o*u-a*c,this.y=n+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uh.copy(this).projectOnVector(t),this.sub(uh)}reflect(t){return this.sub(uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new F,Lf=new ji,Rn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(t.matrixWorld),this.union(Va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uo),Ga.subVectors(this.max,Uo),Ur.subVectors(t.a,Uo),Fr.subVectors(t.b,Uo),Nr.subVectors(t.c,Uo),ys.subVectors(Fr,Ur),_s.subVectors(Nr,Fr),Zs.subVectors(Ur,Nr);let e=[0,-ys.z,ys.y,0,-_s.z,_s.y,0,-Zs.z,Zs.y,ys.z,0,-ys.x,_s.z,0,-_s.x,Zs.z,0,-Zs.x,-ys.y,ys.x,0,-_s.y,_s.x,0,-Zs.y,Zs.x,0];return!fh(e,Ur,Fr,Nr,Ga)||(e=[1,0,0,0,1,0,0,0,1],!fh(e,Ur,Fr,Nr,Ga))?!1:(Ha.crossVectors(ys,_s),e=[Ha.x,Ha.y,Ha.z],fh(e,Ur,Fr,Nr,Ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wi=[new F,new F,new F,new F,new F,new F,new F,new F],wi=new F,Va=new Rn,Ur=new F,Fr=new F,Nr=new F,ys=new F,_s=new F,Zs=new F,Uo=new F,Ga=new F,Ha=new F,Js=new F;function fh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Js.fromArray(i,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=t.dot(Js),h=e.dot(Js),c=n.dot(Js);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var um=new Rn,Fo=new F,dh=new F,Ui=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):um.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fo.subVectors(t,this.center);let e=Fo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fo.copy(t.center).add(dh)),this.expandByPoint(Fo.copy(t.center).sub(dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new F,ph=new F,Wa=new F,bs=new F,mh=new F,Xa=new F,gh=new F,qo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ph.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),bs.copy(this.origin).sub(ph);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wa),a=bs.dot(this.direction),l=-bs.dot(Wa),h=bs.lengthSq(),c=Math.abs(1-o*o),u,d,f,g;if(c>0)if(u=o*l-a,d=o*a-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let x=1/c;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ph).addScaledVector(Wa,d),f}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){mh.subVectors(e,t),Xa.subVectors(n,t),gh.crossVectors(mh,Xa);let o=this.direction.dot(gh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,t);let l=a*this.direction.dot(Xa.crossVectors(bs,Xa));if(l<0)return null;let h=a*this.direction.dot(mh.cross(bs));if(h<0||l+h>o)return null;let c=-a*bs.dot(gh);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,l,h,c,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,h,c,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),o=1/zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=d-x*h,e[9]=-a*l,e[2]=x-d*h,e[6]=g+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,g=h*c,x=h*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,g=h*c,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*c,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,g=a*c,x=a*u;e[0]=l*c,e[4]=g*h-f,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=f*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*h,g=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=o*c,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fm,t,dm)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ms.crossVectors(n,Jn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ms.crossVectors(n,Jn)),Ms.normalize(),qa.crossVectors(Jn,Ms),s[0]=Ms.x,s[4]=qa.x,s[8]=Jn.x,s[1]=Ms.y,s[5]=qa.y,s[9]=Jn.y,s[2]=Ms.z,s[6]=qa.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],_=n[7],v=n[11],w=n[15],T=s[0],S=s[4],E=s[8],y=s[12],M=s[1],R=s[5],L=s[9],N=s[13],U=s[2],X=s[6],P=s[10],k=s[14],z=s[3],$=s[7],st=s[11],lt=s[15];return r[0]=o*T+a*M+l*U+h*z,r[4]=o*S+a*R+l*X+h*$,r[8]=o*E+a*L+l*P+h*st,r[12]=o*y+a*N+l*k+h*lt,r[1]=c*T+u*M+d*U+f*z,r[5]=c*S+u*R+d*X+f*$,r[9]=c*E+u*L+d*P+f*st,r[13]=c*y+u*N+d*k+f*lt,r[2]=g*T+x*M+m*U+p*z,r[6]=g*S+x*R+m*X+p*$,r[10]=g*E+x*L+m*P+p*st,r[14]=g*y+x*N+m*k+p*lt,r[3]=b*T+_*M+v*U+w*z,r[7]=b*S+_*R+v*X+w*$,r[11]=b*E+_*L+v*P+w*st,r[15]=b*y+_*N+v*k+w*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*h*u-r*a*d+n*h*d+s*a*f-n*l*f)+x*(+e*l*f-e*h*d+r*o*d-s*o*f+s*h*c-r*l*c)+m*(+e*h*u-e*a*f-r*o*u+n*o*f+r*a*c-n*h*c)+p*(-s*a*c-e*l*u+e*a*d+s*o*u-n*o*d+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=u*m*h-x*d*h+x*l*f-a*m*f-u*l*p+a*d*p,_=g*d*h-c*m*h-g*l*f+o*m*f+c*l*p-o*d*p,v=c*x*h-g*u*h+g*a*f-o*x*f-c*a*p+o*u*p,w=g*u*l-c*x*l-g*a*d+o*x*d+c*a*m-o*u*m,T=e*b+n*_+s*v+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return t[0]=b*S,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*S,t[2]=(a*m*r-x*l*r+x*s*h-n*m*h-a*s*p+n*l*p)*S,t[3]=(u*l*r-a*d*r-u*s*h+n*d*h+a*s*f-n*l*f)*S,t[4]=_*S,t[5]=(c*m*r-g*d*r+g*s*f-e*m*f-c*s*p+e*d*p)*S,t[6]=(g*l*r-o*m*r-g*s*h+e*m*h+o*s*p-e*l*p)*S,t[7]=(o*d*r-c*l*r+c*s*h-e*d*h-o*s*f+e*l*f)*S,t[8]=v*S,t[9]=(g*u*r-c*x*r-g*n*f+e*x*f+c*n*p-e*u*p)*S,t[10]=(o*x*r-g*a*r+g*n*h-e*x*h-o*n*p+e*a*p)*S,t[11]=(c*a*r-o*u*r-c*n*h+e*u*h+o*n*f-e*a*f)*S,t[12]=w*S,t[13]=(c*x*s-g*u*s+g*n*d-e*x*d-c*n*m+e*u*m)*S,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*S,t[15]=(o*u*s-c*a*s+c*n*l-e*u*l-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,g=r*u,x=o*c,m=o*u,p=a*u,b=l*h,_=l*c,v=l*u,w=n.x,T=n.y,S=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+v)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(g+_)*S,s[9]=(m-b)*S,s[10]=(1-(d+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),a=zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Si.copy(this);let h=1/r,c=1/o,u=1/a;return Si.elements[0]*=h,Si.elements[1]*=h,Si.elements[2]*=h,Si.elements[4]*=c,Si.elements[5]*=c,Si.elements[6]*=c,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,e.setFromRotationMatrix(Si),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Di){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===Di)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Wo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Di){let l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(o-r),d=(e+t)*h,f=(n+s)*c,g,x;if(a===Di)g=(o+r)*u,x=-2*u;else if(a===Wo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zr=new F,Si=new ge,fm=new F(0,0,0),dm=new F(1,1,1),Ms=new F,qa=new F,Jn=new F,Df=new ge,Uf=new ji,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pm=0,Ff=new F,Br=new ji,qi=new ge,Ya=new F,No=new F,mm=new F,gm=new ji,Nf=new F(1,0,0),zf=new F(0,1,0),Bf=new F(0,0,1),Of={type:"added"},vm={type:"removed"},Or={type:"childadded",child:null},vh={type:"childremoved",child:null},qe=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Fn,n=new ji,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ie}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(zf,t)}rotateZ(t){return this.rotateOnAxis(Bf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(zf,t)}translateZ(t){return this.translateOnAxis(Bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ya.copy(t):Ya.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(No,Ya,this.up):qi.lookAt(Ya,No,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(qi),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),Or.child=t,this.dispatchEvent(Or),Or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vm),vh.child=t,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new F(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new F,Yi=new F,xh=new F,Zi=new F,kr=new F,Vr=new F,kf=new F,yh=new F,_h=new F,bh=new F,Mh=new re,wh=new re,Sh=new re,Ts=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ti.subVectors(s,e),Yi.subVectors(n,e),xh.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(Yi),l=Ti.dot(xh),h=Yi.dot(Yi),c=Yi.dot(xh),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,g=(o*c-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Mh.setScalar(0),wh.setScalar(0),Sh.setScalar(0),Mh.fromBufferAttribute(t,e),wh.fromBufferAttribute(t,n),Sh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Mh,r.x),o.addScaledVector(wh,r.y),o.addScaledVector(Sh,r.z),o}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),Yi.subVectors(t,e),Ti.cross(Yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Ti.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,n),Vr.subVectors(r,n),yh.subVectors(t,n);let l=kr.dot(yh),h=Vr.dot(yh);if(l<=0&&h<=0)return e.copy(n);_h.subVectors(t,s);let c=kr.dot(_h),u=Vr.dot(_h);if(c>=0&&u<=c)return e.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(kr,o);bh.subVectors(t,r);let f=kr.dot(bh),g=Vr.dot(bh);if(g>=0&&f<=g)return e.copy(r);let x=f*h-l*g;if(x<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Vr,a);let m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return kf.subVectors(r,s),a=(u-c)/(u-c+(f-g)),e.copy(s).addScaledVector(kf,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(kr,o).addScaledVector(Vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Za={h:0,s:0,l:0};function Th(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=am(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Th(o,r,t+1/3),this.g=Th(o,r,t),this.b=Th(o,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=Kn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Kn){let n=W0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Kn){return ve.fromWorkingColorSpace(Tn.copy(this),t),Math.round(fe(Tn.r*255,0,255))*65536+Math.round(fe(Tn.g*255,0,255))*256+Math.round(fe(Tn.b*255,0,255))}getHexString(t=Kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(Tn.copy(this),e);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Kn){ve.fromWorkingColorSpace(Tn.copy(this),t);let e=Tn.r,n=Tn.g,s=Tn.b;return t!==Kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(Za);let n=lh(ws.h,Za.h,e),s=lh(ws.s,Za.s,e),r=lh(ws.l,Za.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new se;se.NAMES=W0;var xm=0,Rs=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=tr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==$i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ll&&(n.blendSrc=this.blendSrc),this.blendDst!==cl&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Yo=class extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new F,Ja=new St,ym=0,Fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fl&&(t.usage=this.usage),t}};var Zo=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jo=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=0,ai=new ge,Ah=new qe,Gr=new F,$n=new Rn,zo=new Rn,mn=new F,be=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(au(t)?Jo:Zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors($n.min,zo.min),$n.expandByPoint(mn),mn.addVectors($n.max,zo.max),$n.expandByPoint(mn)):($n.expandByPoint(zo.min),$n.expandByPoint(zo.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)mn.fromBufferAttribute(a,h),l&&(Gr.fromBufferAttribute(t,h),mn.add(Gr)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new F,l[E]=new F;let h=new F,c=new F,u=new F,d=new St,f=new St,g=new St,x=new F,m=new F;function p(E,y,M){h.fromBufferAttribute(n,E),c.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),c.sub(h),u.sub(h),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(R),a[E].add(x),a[y].add(x),a[M].add(x),l[E].add(m),l[y].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,y=b.length;E<y;++E){let M=b[E],R=M.start,L=M.count;for(let N=R,U=R+L;N<U;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new F,v=new F,w=new F,T=new F;function S(E){w.fromBufferAttribute(s,E),T.copy(w);let y=a[E];_.copy(y),_.sub(w.multiplyScalar(w.dot(y))).normalize(),v.crossVectors(T,y);let R=v.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,R)}for(let E=0,y=b.length;E<y;++E){let M=b[E],R=M.start,L=M.count;for(let N=R,U=R+L;N<U;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,h=new F,c=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),a.add(c),l.add(c),h.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new Fe(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vf=new ge,$s=new qo,$a=new Ui,Gf=new F,Ka=new F,ja=new F,Qa=new F,Eh=new F,tl=new F,Hf=new F,el=new F,te=class extends qe{constructor(t=new be,e=new Yo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){tl.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(Eh.fromBufferAttribute(u,t),o?tl.addScaledVector(Eh,c):tl.addScaledVector(Eh.sub(e),c))}e.add(tl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),$s.copy(t.ray).recast(t.near),!($a.containsPoint($s.origin)===!1&&($s.intersectSphere($a,Gf)===null||$s.origin.distanceToSquared(Gf)>(t.far-t.near)**2))&&(Vf.copy(r).invert(),$s.copy(t.ray).applyMatrix4(Vf),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,w=_;v<w;v+=3){let T=a.getX(v),S=a.getX(v+1),E=a.getX(v+2);s=nl(this,p,t,n,h,c,u,T,S,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=nl(this,o,t,n,h,c,u,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,w=_;v<w;v+=3){let T=v,S=v+1,E=v+2;s=nl(this,p,t,n,h,c,u,T,S,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,_=m+1,v=m+2;s=nl(this,o,t,n,h,c,u,b,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bm(i,t,e,n,s,r,o,a){let l;if(t.side===zn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===$i,a),l===null)return null;el.copy(a),el.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(el);return h<e.near||h>e.far?null:{distance:h,point:el.clone(),object:i}}function nl(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,Ka),i.getVertexPosition(l,ja),i.getVertexPosition(h,Qa);let c=bm(i,t,e,n,Ka,ja,Qa,Hf);if(c){let u=new F;Ts.getBarycoord(Hf,Ka,ja,Qa,u),s&&(c.uv=Ts.getInterpolatedAttribute(s,a,l,h,u,new St)),r&&(c.uv1=Ts.getInterpolatedAttribute(r,a,l,h,u,new St)),o&&(c.normal=Ts.getInterpolatedAttribute(o,a,l,h,u,new F),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new F,materialIndex:0};Ts.getNormal(Ka,ja,Qa,d.normal),c.face=d,c.barycoord=u}return c}var Fi=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(u,2));function g(x,m,p,b,_,v,w,T,S,E,y){let M=v/S,R=w/E,L=v/2,N=w/2,U=T/2,X=S+1,P=E+1,k=0,z=0,$=new F;for(let st=0;st<P;st++){let lt=st*R-N;for(let ht=0;ht<X;ht++){let yt=ht*M-L;$[x]=yt*b,$[m]=lt*_,$[p]=U,h.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=T>0?1:-1,c.push($.x,$.y,$.z),u.push(ht/S),u.push(1-st/E),k+=1}}for(let st=0;st<E;st++)for(let lt=0;lt<S;lt++){let ht=d+lt+X*st,yt=d+lt+X*(st+1),Y=d+(lt+1)+X*(st+1),B=d+(lt+1)+X*st;l.push(ht,yt,B),l.push(yt,Y,B),z+=6}a.addGroup(f,z,y),f+=z,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function Mm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var X0={clone:fr,merge:Pn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,le=class extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=Mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$o=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new F,Wf=new St,Xf=new St,An=class extends $o{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ah*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dl*2*Math.atan(Math.tan(ah*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Wf,Xf),e.subVectors(Xf,Wf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ah*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hr=-90,Wr=1,gl=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Hr,Wr,t,e);s.layers=this.layers,this.add(s);let r=new An(Hr,Wr,t,e);r.layers=this.layers,this.add(r);let o=new An(Hr,Wr,t,e);o.layers=this.layers,this.add(o);let a=new An(Hr,Wr,t,e);a.layers=this.layers,this.add(a);let l=new An(Hr,Wr,t,e);l.layers=this.layers,this.add(l);let h=new An(Hr,Wr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ko=class extends En{constructor(t,e,n,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:cr,super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vl=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ko(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new le({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:is});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=gn),new gl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Pe=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tm={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Qi=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new F,Nn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Li(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ps=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,l,h=sn,c=sn,u,d){super(null,o,a,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new ge,qf=new ge,il=[],Yf=new Rn,Am=new ge,Bo=new te,Oo=new Ui,ts=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Am)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Yf.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Oo.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),t.ray.intersectsSphere(Oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),qf.multiplyMatrices(n,Xr),Bo.matrixWorld=qf,Bo.raycast(t,il);for(let o=0,a=il.length;o<a;o++){let l=il[o];l.instanceId=r,l.object=this,e.push(l)}il.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ps(new Float32Array(s*this.count),s,this.count,lo,Ei));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ch=new F,Em=new F,Cm=new ie,Ii=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ch.subVectors(n,e).cross(Em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ch),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cm.getNormalMatrix(t),s=this.coplanarPoint(Ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new Ui,sl=new F,Qr=class{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],b=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,d-h,m-f,v-p).normalize(),n[1].setComponents(l+r,d+h,m+f,v+p).normalize(),n[2].setComponents(l+o,d+c,m+g,v+b).normalize(),n[3].setComponents(l-o,d-c,m-g,v-b).normalize(),n[4].setComponents(l-a,d-u,m-x,v-_).normalize(),e===Di)n[5].setComponents(l+a,d+u,m+x,v+_).normalize();else if(e===Wo)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){return Ks.center.set(0,0,0),Ks.radius=.7071067811865476,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sr=class extends En{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},rr=class extends En{constructor(t,e,n,s,r,o,a,l,h,c=Qs){if(c!==Qs&&c!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Qs&&(n=Oi),n===void 0&&c===nr&&(n=ur),super(null,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let c=n[s],d=n[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new ge;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(fe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(fe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},jo=class extends li{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xl=class extends jo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var rl=new F,Rh=new cu,Ph=new cu,Ih=new cu,to=class extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(rl.subVectors(s[0],s[1]).add(s[0]),h=rl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(rl.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=rl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Rh.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,x,m),Ph.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,x,m),Ih.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Ph.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Ih.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return n.set(Rh.calc(l),Ph.calc(l),Ih.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Rm(i,t){let e=1-i;return e*e*t}function Pm(i,t){return 2*(1-i)*i*t}function Im(i,t){return i*i*t}function ko(i,t,e,n){return Rm(i,t)+Pm(i,e)+Im(i,n)}function Lm(i,t){let e=1-i;return e*e*e*t}function Dm(i,t){let e=1-i;return 3*e*e*i*t}function Um(i,t){return 3*(1-i)*i*i*t}function Fm(i,t){return i*i*i*t}function Vo(i,t,e,n,s){return Lm(i,t)+Dm(i,e)+Um(i,n)+Fm(i,s)}var yl=class extends li{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends li{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y),Vo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_l=class extends li{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends li{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends li{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends li{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(t,s.x,r.x,o.x),ko(t,s.y,r.y,o.y),ko(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Zf(a,l.x,h.x,c.x,u.x),Zf(a,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Nm=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:to,CubicBezierCurve:yl,CubicBezierCurve3:eo,EllipseCurve:jo,LineCurve:_l,LineCurve3:bl,QuadraticBezierCurve:Ml,QuadraticBezierCurve3:Qo,SplineCurve:wl});var es=class i extends be{constructor(t=[new St(0,-.5),new St(.5,0),new St(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,u=new F,d=new St,f=new F,g=new F,x=new F,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let b=0;b<=e;b++){let _=n+b*c*s,v=Math.sin(_),w=Math.cos(_);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*w,o.push(u.x,u.y,u.z),d.x=b/e,d.y=T/(t.length-1),a.push(d.x,d.y);let S=l[3*T+0]*v,E=l[3*T+1],y=l[3*T+0]*w;h.push(S,E,y)}}for(let b=0;b<e;b++)for(let _=0;_<t.length-1;_++){let v=_+b*t.length,w=v,T=v+t.length,S=v+t.length+1,E=v+1;r.push(w,T,E),r.push(S,E,T)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var no=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new F,c=new St;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[d]/t+1)/2,c.y=(o[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zi=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;b(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function b(){let v=new F,w=new F,T=0,S=(e-t)/n;for(let E=0;E<=r;E++){let y=[],M=E/r,R=M*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,U=N*l+a,X=Math.sin(U),P=Math.cos(U);w.x=R*X,w.y=-M*n+m,w.z=R*P,u.push(w.x,w.y,w.z),v.set(X,S,P).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-M),y.push(g++)}x.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){let M=x[y][E],R=x[y+1][E],L=x[y+1][E+1],N=x[y][E+1];(t>0||y!==0)&&(c.push(M,R,N),T+=3),(e>0||y!==r-1)&&(c.push(R,L,N),T+=3)}h.addGroup(p,T,0),p+=T}function _(v){let w=g,T=new St,S=new F,E=0,y=v===!0?t:e,M=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let U=L/s*l+a,X=Math.cos(U),P=Math.sin(U);S.x=y*P,S.y=m*M,S.z=y*X,u.push(S.x,S.y,S.z),d.push(0,M,0),T.x=X*.5+.5,T.y=P*.5*M+.5,f.push(T.x,T.y),g++}for(let L=0;L<s;L++){let N=w+L,U=R+L;v===!0?c.push(U,U+1,N):c.push(U+1,U,N),E+=3}h.addGroup(p,E,v===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sl=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new F,v=new F,w=new F;for(let T=0;T<e.length;T+=3)f(e[T+0],_),f(e[T+1],v),f(e[T+2],w),l(_,v,w,b)}function l(b,_,v,w){let T=w+1,S=[];for(let E=0;E<=T;E++){S[E]=[];let y=b.clone().lerp(v,E/T),M=_.clone().lerp(v,E/T),R=T-E;for(let L=0;L<=R;L++)L===0&&E===T?S[E][L]=y:S[E][L]=y.clone().lerp(M,L/R)}for(let E=0;E<T;E++)for(let y=0;y<2*(T-E)-1;y++){let M=Math.floor(y/2);y%2===0?(d(S[E][M+1]),d(S[E+1][M]),d(S[E][M])):(d(S[E][M+1]),d(S[E+1][M+1]),d(S[E+1][M]))}}function h(b){let _=new F;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(b),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function c(){let b=new F;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let v=m(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;o.push(v,1-w)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let _=o[b+0],v=o[b+2],w=o[b+4],T=Math.max(_,v,w),S=Math.min(_,v,w);T>.9&&S<.1&&(_<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,_){let v=b*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let b=new F,_=new F,v=new F,w=new F,T=new St,S=new St,E=new St;for(let y=0,M=0;y<r.length;y+=9,M+=6){b.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),T.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),w.copy(b).add(_).add(v).divideScalar(3);let R=m(w);x(T,M+0,b,R),x(S,M+2,_,R),x(E,M+4,v,R)}}function x(b,_,v,w){w<0&&b.x===1&&(o[_]=b.x-1),v.x===0&&v.z===0&&(o[_]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var or=class i extends Sl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var _n=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let b=p*d-o;for(let _=0;_<h;_++){let v=_*u-r;g.push(v,-b,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let _=b+h*p,v=b+h*(p+1),w=b+1+h*(p+1),T=b+1+h*p;f.push(_,v,T),f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ai=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new F,d=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let T=w/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+v,1-_),b.push(h++)}c.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let _=c[p][b+1],v=c[p][b],w=c[p+1][b],T=c[p+1][b+1];(p!==0||o>0)&&f.push(_,v,T),(p!==n-1||l<Math.PI)&&f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ar=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(g/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ta=class i extends be{constructor(t=new Qo(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,h=new St,c=new F,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(f,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),b(),p()}function m(_){c=t.getPointAt(_/e,c);let v=o.normals[_],w=o.binormals[_];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,E=Math.sin(S),y=-Math.cos(S);l.x=y*v.x+E*w.x,l.y=y*v.y+E*w.y,l.z=y*v.z+E*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+n*l.x,a.y=c.y+n*l.y,a.z=c.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),S=(s+1)*_+v,E=(s+1)*(_-1)+v;g.push(w,T,E),g.push(T,S,E)}}function b(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)h.x=_/e,h.y=v/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Nm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var jn=class extends Rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=su,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Tl=class extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Al=class extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ol(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var lr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},El=class extends lr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,a=2*e-n;break;case Fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:o=t,l=2*n-e;break;case Fh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let w=0;w!==a;++w)r[w]=p*o[c+w]+b*o[h+w]+_*o[l+w]+v*o[u+w];return r}},Cl=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},Rl=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ol(e,this.TimeBufferType),this.values=ol(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ol(t.times,Array),values:ol(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case al:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&zm(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===al,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=ul;var Is=class extends ci{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Go;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends ci{};Pl.prototype.ValueTypeName="color";var Il=class extends ci{};Il.prototype.ValueTypeName="number";var Ll=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)ji.slerpFlat(r,0,o,h-a,o,h,l);return r}},ea=class extends ci{InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends ci{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Go;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends ci{};Dl.prototype.ValueTypeName="vector";var zh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ul=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},q0=new Ul,io=class{constructor(t){this.manager=t!==void 0?t:q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fl=class extends io{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=zh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Yr("img");function l(){c(),zh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(u){c(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var na=class extends io{constructor(t){super(t)}load(t,e,n,s){let r=new En,o=new Fl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ia=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},sa=class extends ia{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lh=new ge,Jf=new F,$f=new F,Bh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jf),$f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($f),e.updateMatrixWorld(),Lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ns=class extends $o{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oh=class extends Bh{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var so=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Nl=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var hu="\\[\\]\\.:\\/",Bm=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",Om="[^"+hu.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",uu),Vm=/(WCOD+)?/.source.replace("WCOD",Om),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Wm=new RegExp("^"+km+Vm+Gm+Hm+"$"),Xm=["material","materials","bones","map"],kh=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=kh;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);var ro=class extends Ni{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Kf=new ge,oa=class{constructor(t,e,n=0,s=1/0){this.ray=new qo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kf),this}intersectObject(t,e=!0,n=[]){return Vh(t,this,n,e),n.sort(jf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vh(t[s],this,n,e);return n.sort(jf),n}};function jf(i,t){return i.distance-t.distance}function Vh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Vh(r[o],t,e,!0)}}function fu(i,t,e,n){let s=qm(n);switch(e){case jh:return i*t;case tu:return i*t;case eu:return i*t*2;case lo:return i*t/s.components*s.byteLength;case $l:return i*t/s.components*s.byteLength;case nu:return i*t*2/s.components*s.byteLength;case Kl:return i*t*2/s.components*s.byteLength;case Qh:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case jl:return i*t*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:case nc:return Math.max(i,16)*Math.max(t,8)/4;case Ql:case ec:return Math.max(i,8)*Math.max(t,8)/2;case ic:case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case da:case _c:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case iu:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(i){switch(i){case ui:case Jh:return{byteLength:1,components:1};case oo:case $h:case ao:return{byteLength:2,components:1};case Zl:case Jl:return{byteLength:2,components:4};case Oi:case Yl:case Ei:return{byteLength:4,components:1};case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Km(i){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),a.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,t1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s1=`#ifdef USE_AOMAP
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
#endif`,r1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,a1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u1=`#ifdef USE_IRIDESCENCE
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
#endif`,f1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,b1=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,M1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w1=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C1="gl_FragColor = linearToOutputTexel( gl_FragColor );",R1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,F1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,k1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H1=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,W1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,X1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,$1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,K1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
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
#endif`,fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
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
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ng=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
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
}`,t2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`#include <common>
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
}`,s2=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,r2=`#define DISTANCE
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
}`,o2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,a2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`uniform float scale;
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
}`,h2=`uniform vec3 diffuse;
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
}`,u2=`#include <common>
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
}`,f2=`uniform vec3 diffuse;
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
}`,d2=`#define LAMBERT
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
}`,p2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,m2=`#define MATCAP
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
}`,g2=`#define MATCAP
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
}`,v2=`#define NORMAL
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
}`,x2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,y2=`#define PHONG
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
}`,_2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,b2=`#define STANDARD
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
}`,M2=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,w2=`#define TOON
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
}`,S2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,T2=`uniform float size;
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
}`,A2=`uniform vec3 diffuse;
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
}`,E2=`#include <common>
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
}`,C2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,R2=`uniform float rotation;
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
}`,P2=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:jm,alphahash_pars_fragment:Qm,alphamap_fragment:t1,alphamap_pars_fragment:e1,alphatest_fragment:n1,alphatest_pars_fragment:i1,aomap_fragment:s1,aomap_pars_fragment:r1,batching_pars_vertex:o1,batching_vertex:a1,begin_vertex:l1,beginnormal_vertex:c1,bsdfs:h1,iridescence_fragment:u1,bumpmap_pars_fragment:f1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:p1,clipping_planes_pars_vertex:m1,clipping_planes_vertex:g1,color_fragment:v1,color_pars_fragment:x1,color_pars_vertex:y1,color_vertex:_1,common:b1,cube_uv_reflection_fragment:M1,defaultnormal_vertex:w1,displacementmap_pars_vertex:S1,displacementmap_vertex:T1,emissivemap_fragment:A1,emissivemap_pars_fragment:E1,colorspace_fragment:C1,colorspace_pars_fragment:R1,envmap_fragment:P1,envmap_common_pars_fragment:I1,envmap_pars_fragment:L1,envmap_pars_vertex:D1,envmap_physical_pars_fragment:W1,envmap_vertex:U1,fog_vertex:F1,fog_pars_vertex:N1,fog_fragment:z1,fog_pars_fragment:B1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:k1,lights_lambert_fragment:V1,lights_lambert_pars_fragment:G1,lights_pars_begin:H1,lights_toon_fragment:X1,lights_toon_pars_fragment:q1,lights_phong_fragment:Y1,lights_phong_pars_fragment:Z1,lights_physical_fragment:J1,lights_physical_pars_fragment:$1,lights_fragment_begin:K1,lights_fragment_maps:j1,lights_fragment_end:Q1,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:og,map_particle_pars_fragment:ag,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:hg,morphcolor_vertex:ug,morphnormal_vertex:fg,morphtarget_pars_vertex:dg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:vg,normal_pars_vertex:xg,normal_vertex:yg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Sg,opaque_fragment:Tg,packing:Ag,premultiplied_alpha_fragment:Eg,project_vertex:Cg,dithering_fragment:Rg,dithering_pars_fragment:Pg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Ng,skinbase_vertex:zg,skinning_pars_vertex:Bg,skinning_vertex:Og,skinnormal_vertex:kg,specularmap_fragment:Vg,specularmap_pars_fragment:Gg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:qg,uv_pars_fragment:Yg,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:$g,background_vert:Kg,background_frag:jg,backgroundCube_vert:Qg,backgroundCube_frag:t2,cube_vert:e2,cube_frag:n2,depth_vert:i2,depth_frag:s2,distanceRGBA_vert:r2,distanceRGBA_frag:o2,equirect_vert:a2,equirect_frag:l2,linedashed_vert:c2,linedashed_frag:h2,meshbasic_vert:u2,meshbasic_frag:f2,meshlambert_vert:d2,meshlambert_frag:p2,meshmatcap_vert:m2,meshmatcap_frag:g2,meshnormal_vert:v2,meshnormal_frag:x2,meshphong_vert:y2,meshphong_frag:_2,meshphysical_vert:b2,meshphysical_frag:M2,meshtoon_vert:w2,meshtoon_frag:S2,points_vert:T2,points_frag:A2,shadow_vert:E2,shadow_frag:C2,sprite_vert:R2,sprite_frag:P2},Tt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},ki={basic:{uniforms:Pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Pn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Pn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Pn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new se(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Pn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Pn([Tt.points,Tt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Pn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Pn([Tt.common,Tt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Pn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Pn([Tt.sprite,Tt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Pn([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Pn([Tt.lights,Tt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ki.physical={uniforms:Pn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Tc={r:0,b:0,g:0},dr=new Fn,I2=new ge;function L2(i,t,e,n,s,r,o){let a=new se(0),l=r===!0?0:1,h,c,u=null,d=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,w=g(_);w===null?p(a,l):w&&w.isColor&&(p(w,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===aa)?(c===void 0&&(c=new te(new Fi(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:fr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),dr.copy(v.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I2.makeRotationFromEuler(dr)),c.material.toneMapped=ve.getTransfer(w.colorSpace)!==Se,(u!==w||d!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new te(new _n(2,2),new le({name:"BackgroundMaterial",uniforms:fr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=ve.getTransfer(w.colorSpace)!==Se,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function p(_,v){_.getRGB(Tc,lu(i)),n.buffers.color.setClear(Tc.r,Tc.g,Tc.b,v,o)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m,dispose:b}}function D2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,R,L,N,U){let X=!1,P=u(N,L,R);r!==P&&(r=P,h(r.object)),X=f(M,N,L,U),X&&g(M,N,L,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(M,R,L,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function u(M,R,L){let N=L.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let X=U[R.id];X===void 0&&(X={},U[R.id]=X);let P=X[N];return P===void 0&&(P=d(l()),X[N]=P),P}function d(M){let R=[],L=[],N=[];for(let U=0;U<e;U++)R[U]=0,L[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,R,L,N){let U=r.attributes,X=R.attributes,P=0,k=L.getAttributes();for(let z in k)if(k[z].location>=0){let st=U[z],lt=X[z];if(lt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),st===void 0||st.attribute!==lt||lt&&st.data!==lt.data)return!0;P++}return r.attributesNum!==P||r.index!==N}function g(M,R,L,N){let U={},X=R.attributes,P=0,k=L.getAttributes();for(let z in k)if(k[z].location>=0){let st=X[z];st===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(st=M.instanceColor));let lt={};lt.attribute=st,st&&st.data&&(lt.data=st.data),U[z]=lt,P++}r.attributes=U,r.attributesNum=P,r.index=N}function x(){let M=r.newAttributes;for(let R=0,L=M.length;R<L;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let L=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;L[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),U[M]!==R&&(i.vertexAttribDivisor(M,R),U[M]=R)}function b(){let M=r.newAttributes,R=r.enabledAttributes;for(let L=0,N=R.length;L<N;L++)R[L]!==M[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function _(M,R,L,N,U,X,P){P===!0?i.vertexAttribIPointer(M,R,L,U,X):i.vertexAttribPointer(M,R,L,N,U,X)}function v(M,R,L,N){x();let U=N.attributes,X=L.getAttributes(),P=R.defaultAttributeValues;for(let k in X){let z=X[k];if(z.location>=0){let $=U[k];if($===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let st=$.normalized,lt=$.itemSize,ht=t.get($);if(ht===void 0)continue;let yt=ht.buffer,Y=ht.type,B=ht.bytesPerElement,J=Y===i.INT||Y===i.UNSIGNED_INT||$.gpuType===Yl;if($.isInterleavedBufferAttribute){let Q=$.data,K=Q.stride,tt=$.offset;if(Q.isInstancedInterleavedBuffer){for(let at=0;at<z.locationSize;at++)p(z.location+at,Q.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let at=0;at<z.locationSize;at++)m(z.location+at);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let at=0;at<z.locationSize;at++)_(z.location+at,lt/z.locationSize,Y,st,K*B,(tt+lt/z.locationSize*at)*B,J)}else{if($.isInstancedBufferAttribute){for(let Q=0;Q<z.locationSize;Q++)p(z.location+Q,$.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Q=0;Q<z.locationSize;Q++)m(z.location+Q);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let Q=0;Q<z.locationSize;Q++)_(z.location+Q,lt/z.locationSize,Y,st,lt*B,lt/z.locationSize*Q*B,J)}}else if(P!==void 0){let st=P[k];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(z.location,st);break;case 3:i.vertexAttrib3fv(z.location,st);break;case 4:i.vertexAttrib4fv(z.location,st);break;default:i.vertexAttrib1fv(z.location,st)}}}}b()}function w(){E();for(let M in n){let R=n[M];for(let L in R){let N=R[L];for(let U in N)c(N[U].object),delete N[U];delete R[L]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let L in R){let N=R[L];for(let U in N)c(N[U].object),delete N[U];delete R[L]}delete n[M.id]}function S(M){for(let R in n){let L=n[R];if(L[M.id]===void 0)continue;let N=L[M.id];for(let U in N)c(N[U].object),delete N[U];delete L[M.id]}}function E(){y(),o=!0,r!==s&&(r=s,h(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function U2(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,n,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)o(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function F2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Vn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ui&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ei&&!E)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:w,maxSamples:T}}function N2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ii,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let b=r?0:n,_=b*4,v=p.clippingState||null;l.value=v,v=c(g,d,_,f);for(let w=0;w!==_;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function z2(i){let t=new WeakMap;function e(o,a){return a===Wl?o.mapping=cr:a===Xl&&(o.mapping=hr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wl||a===Xl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new vl(l.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ho=4,Y0=[.125,.215,.35,.446,.526,.582],gr=20,du=new ns,Z0=new se,pu=null,mu=0,gu=0,vu=!1,mr=(1+Math.sqrt(5))/2,co=1/mr,J0=[new F(-mr,co,0),new F(mr,co,0),new F(-co,0,mr),new F(co,0,mr),new F(0,mr,-co),new F(0,mr,co),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],B2=new F,Cc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=B2}=r;pu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),gu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pu,mu,gu),this._renderer.xr.enabled=vu,t.scissorTest=!1,Ac(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),gu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:ao,format:Vn,colorSpace:ir,depthBuffer:!1},s=$0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O2(r)),this._blurMaterial=k2(r,t,e)}return s}_compileMaterial(t){let e=new te(this._lodPlanes[0],t);this._renderer.compile(e,du)}_sceneToCubeUV(t,e,n,s,r){let l=new An(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Z0),u.toneMapping=ss,u.autoClear=!1;let g=new Yo({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),x=new te(new Fi,g),m=!1,p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Z0),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,h[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+c[b],r.y,r.z)):_===1?(l.up.set(0,0,h[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+c[b],r.z)):(l.up.set(0,h[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+c[b]));let v=this._cubeSize;Ac(s,_*v,b>2?v:0,v,v),u.setRenderTarget(s),m&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===cr||t.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=K0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ac(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,du)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=J0[(s-r-1)%J0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new te(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gr-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):gr;m>gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gr}`);let p=[],b=0;for(let S=0;S<gr;++S){let E=S/x,y=Math.exp(-E*E/2);p.push(y),S===0?b+=y:S<m&&(b+=2*y)}for(let S=0;S<p.length;S++)p[S]=p[S]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let v=this._sizeLods[s],w=3*v*(s>_-ho?s-_+ho:0),T=4*(this._cubeSize-v);Ac(e,w,T,3*v,2*v),l.setRenderTarget(e),l.render(u,du)}};function O2(i){let t=[],e=[],n=[],s=i,r=i-ho+1+Y0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ho?l=Y0[o-i+ho-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){let S=T%3*2/3-1,E=T>2?0:-1,y=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];b.set(y,x*g*T),_.set(d,m*g*T);let M=[T,T,T,T,T,T];v.set(M,p*g*T)}let w=new be;w.setAttribute("position",new Fe(b,x)),w.setAttribute("uv",new Fe(_,m)),w.setAttribute("faceIndex",new Fe(v,p)),t.push(w),s>ho&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $0(i,t,e){let n=new Cn(i,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ac(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function k2(i,t,e){let n=new Float32Array(gr),s=new F(0,1,0);return new le({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function K0(){return new le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function j0(){return new le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function Eu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function V2(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===Wl||l===Xl,c=l===cr||l===hr;if(h||c){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Cc(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new Cc(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function G2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function H2(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function h(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let _=0,v=b.length;_<v;_+=3){let w=b[_+0],T=b[_+1],S=b[_+2];d.push(w,T,T,S,S,w)}}else if(g!==void 0){let b=g.array;x=g.version;for(let _=0,v=b.length/3-1;_<v;_+=3){let w=_+0,T=_+1,S=_+2;d.push(w,T,T,S,S,w)}}else return;let m=new(au(d)?Jo:Zo)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function c(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function W2(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function h(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function X2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q2(i,t,e){let n=new WeakMap,s=new re;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*w*4*u),S=new Xo(T,v,w,u);S.type=Ei,S.needsUpdate=!0;let E=_*4;for(let M=0;M<u;M++){let R=m[M],L=p[M],N=b[M],U=v*w*4*M;for(let X=0;X<R.count;X++){let P=X*E;f===!0&&(s.fromBufferAttribute(R,X),T[U+P+0]=s.x,T[U+P+1]=s.y,T[U+P+2]=s.z,T[U+P+3]=0),g===!0&&(s.fromBufferAttribute(L,X),T[U+P+4]=s.x,T[U+P+5]=s.y,T[U+P+6]=s.z,T[U+P+7]=0),x===!0&&(s.fromBufferAttribute(N,X),T[U+P+8]=s.x,T[U+P+9]=s.y,T[U+P+10]=s.z,T[U+P+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new St(v,w)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Y2(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var vd=new En,Q0=new rr(1,1),xd=new Xo,yd=new Jr,_d=new Ko,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function fo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pc(i,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Z2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function J2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function $2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function K2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function j2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),un(e,n)}}function Q2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),un(e,n)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),un(e,n)}}function ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Q0.compareFunction=ru,r=Q0):r=vd,e.setTexture2D(t||r,s)}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yd,s)}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_d,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xd,s)}function dv(i){switch(i){case 5126:return Z2;case 35664:return J2;case 35665:return $2;case 35666:return K2;case 35674:return j2;case 35675:return Q2;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return ov;case 36295:return av;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}function pv(i,t){i.uniform1fv(this.addr,t)}function mv(i,t){let e=fo(t,this.size,2);i.uniform2fv(this.addr,e)}function gv(i,t){let e=fo(t,this.size,3);i.uniform3fv(this.addr,e)}function vv(i,t){let e=fo(t,this.size,4);i.uniform4fv(this.addr,e)}function xv(i,t){let e=fo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yv(i,t){let e=fo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _v(i,t){let e=fo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bv(i,t){i.uniform1iv(this.addr,t)}function Mv(i,t){i.uniform2iv(this.addr,t)}function wv(i,t){i.uniform3iv(this.addr,t)}function Sv(i,t){i.uniform4iv(this.addr,t)}function Tv(i,t){i.uniform1uiv(this.addr,t)}function Av(i,t){i.uniform2uiv(this.addr,t)}function Ev(i,t){i.uniform3uiv(this.addr,t)}function Cv(i,t){i.uniform4uiv(this.addr,t)}function Rv(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vd,r[o])}function Pv(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yd,r[o])}function Iv(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_d,r[o])}function Lv(i,t,e){let n=this.cache,s=t.length,r=Pc(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xd,r[o])}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return vv;case 35674:return xv;case 35675:return yv;case 35676:return _v;case 5124:case 35670:return bv;case 35667:case 35671:return Mv;case 35668:case 35672:return wv;case 35669:case 35673:return Sv;case 5125:return Tv;case 36294:return Av;case 36295:return Ev;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Lv}}var yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dv(e.type)}},_u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function rd(i,t){i.seq.push(t),i.map[t.id]=t}function Uv(i,t,e){let n=i.name,s=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),o=xu.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){rd(e,h===void 0?new yu(a,i,t):new _u(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new bu(a),rd(e,u)),e=u}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Uv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fv=37297,Nv=0;function zv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ad=new ie;function Bv(i){ve._getMatrix(ad,ve.workingColorSpace,i);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Ho:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zv(i.getShaderSource(t),o)}else return s}function Ov(i,t){let e=Bv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kv(i,t){let e;switch(t){case M0:e="Linear";break;case w0:e="Reinhard";break;case S0:e="Cineon";break;case T0:e="ACESFilmic";break;case E0:e="AgX";break;case C0:e="Neutral";break;case A0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ec=new F;function Vv(){ve.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function Hv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function pa(i){return i!==""}function cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(Xv,Yv)}var qv=new Map;function Yv(i,t){let e=ce[t];if(e===void 0){let n=qv.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mu(e)}var Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(Zv,Jv)}function Jv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $v(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===e0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Kv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case hr:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hr:t="ENVMAP_MODE_REFRACTION";break}return t}function Qv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yh:t="ENVMAP_BLENDING_MULTIPLY";break;case _0:t="ENVMAP_BLENDING_MIX";break;case b0:t="ENVMAP_BLENDING_ADD";break}return t}function tx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ex(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$v(e),h=Kv(e),c=jv(e),u=Qv(e),d=tx(e),f=Gv(e),g=Hv(r),x=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pa).join(`
`),p.length>0&&(p+=`
`)):(m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),p=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ss?"#define TONE_MAPPING":"",e.toneMapping!==ss?ce.tonemapping_pars_fragment:"",e.toneMapping!==ss?kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Ov("linearToOutputTexel",e.outputColorSpace),Vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pa).join(`
`)),o=Mu(o),o=cd(o,e),o=hd(o,e),a=Mu(a),a=cd(a,e),a=hd(a,e),o=ud(o),a=ud(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+m+o,v=b+p+a,w=od(s,s.VERTEX_SHADER,_),T=od(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(w).trim(),U=s.getShaderInfoLog(T).trim(),X=!0,P=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{let k=ld(s,w,"vertex"),z=ld(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+k+`
`+z)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||U==="")&&(P=!1);P&&(R.diagnostics={runnable:X,programLog:L,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(w),s.deleteShader(T),E=new uo(s,x),y=Wv(s,x)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Fv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var nx=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Su(t),e.set(t,n)),n}},Su=class{constructor(t){this.id=nx++,this.code=t,this.usedTimes=0}};function ix(i,t,e,n,s,r,o){let a=new $r,l=new wu,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return h.add(y),y===0?"uv":`uv${y}`}function m(y,M,R,L,N){let U=L.fog,X=N.geometry,P=y.isMeshStandardMaterial?L.environment:null,k=(y.isMeshStandardMaterial?e:t).get(y.envMap||P),z=k&&k.mapping===aa?k.image.height:null,$=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let st=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,lt=st!==void 0?st.length:0,ht=0;X.morphAttributes.position!==void 0&&(ht=1),X.morphAttributes.normal!==void 0&&(ht=2),X.morphAttributes.color!==void 0&&(ht=3);let yt,Y,B,J;if($){let me=ki[$];yt=me.vertexShader,Y=me.fragmentShader}else yt=y.vertexShader,Y=y.fragmentShader,l.update(y),B=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);let Q=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),tt=N.isInstancedMesh===!0,at=N.isBatchedMesh===!0,pt=!!y.map,Ft=!!y.matcap,Pt=!!k,D=!!y.aoMap,$t=!!y.lightMap,Ot=!!y.bumpMap,Nt=!!y.normalMap,Et=!!y.displacementMap,Zt=!!y.emissiveMap,gt=!!y.metalnessMap,I=!!y.roughnessMap,A=y.anisotropy>0,q=y.clearcoat>0,it=y.dispersion>0,ct=y.iridescence>0,nt=y.sheen>0,Dt=y.transmission>0,ft=A&&!!y.anisotropyMap,mt=q&&!!y.clearcoatMap,oe=q&&!!y.clearcoatNormalMap,dt=q&&!!y.clearcoatRoughnessMap,Ct=ct&&!!y.iridescenceMap,At=ct&&!!y.iridescenceThicknessMap,Gt=nt&&!!y.sheenColorMap,wt=nt&&!!y.sheenRoughnessMap,Ht=!!y.specularMap,Bt=!!y.specularColorMap,ae=!!y.specularIntensityMap,O=Dt&&!!y.transmissionMap,xt=Dt&&!!y.thicknessMap,et=!!y.gradientMap,ot=!!y.alphaMap,_t=y.alphaTest>0,bt=!!y.alphaHash,kt=!!y.extensions,Ae=ss;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let ke={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:yt,fragmentShader:Y,defines:y.defines,customVertexShaderID:B,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:at,batchingColor:at&&N._colorsTexture!==null,instancing:tt,instancingColor:tt&&N.instanceColor!==null,instancingMorph:tt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ir,alphaToCoverage:!!y.alphaToCoverage,map:pt,matcap:Ft,envMap:Pt,envMapMode:Pt&&k.mapping,envMapCubeUVHeight:z,aoMap:D,lightMap:$t,bumpMap:Ot,normalMap:Nt,displacementMap:d&&Et,emissiveMap:Zt,normalMapObjectSpace:Nt&&y.normalMapType===L0,normalMapTangentSpace:Nt&&y.normalMapType===su,metalnessMap:gt,roughnessMap:I,anisotropy:A,anisotropyMap:ft,clearcoat:q,clearcoatMap:mt,clearcoatNormalMap:oe,clearcoatRoughnessMap:dt,dispersion:it,iridescence:ct,iridescenceMap:Ct,iridescenceThicknessMap:At,sheen:nt,sheenColorMap:Gt,sheenRoughnessMap:wt,specularMap:Ht,specularColorMap:Bt,specularIntensityMap:ae,transmission:Dt,transmissionMap:O,thicknessMap:xt,gradientMap:et,opaque:y.transparent===!1&&y.blending===tr&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:_t,alphaHash:bt,combine:y.combine,mapUv:pt&&x(y.map.channel),aoMapUv:D&&x(y.aoMap.channel),lightMapUv:$t&&x(y.lightMap.channel),bumpMapUv:Ot&&x(y.bumpMap.channel),normalMapUv:Nt&&x(y.normalMap.channel),displacementMapUv:Et&&x(y.displacementMap.channel),emissiveMapUv:Zt&&x(y.emissiveMap.channel),metalnessMapUv:gt&&x(y.metalnessMap.channel),roughnessMapUv:I&&x(y.roughnessMap.channel),anisotropyMapUv:ft&&x(y.anisotropyMap.channel),clearcoatMapUv:mt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:At&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(y.sheenRoughnessMap.channel),specularMapUv:Ht&&x(y.specularMap.channel),specularColorMapUv:Bt&&x(y.specularColorMap.channel),specularIntensityMapUv:ae&&x(y.specularIntensityMap.channel),transmissionMapUv:O&&x(y.transmissionMap.channel),thicknessMapUv:xt&&x(y.thicknessMap.channel),alphaMapUv:ot&&x(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Nt||A),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(pt||ot),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:K,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ht,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:pt&&y.map.isVideoTexture===!0&&ve.getTransfer(y.map.colorSpace)===Se,decodeVideoTextureEmissive:Zt&&y.emissiveMap.isVideoTexture===!0&&ve.getTransfer(y.emissiveMap.colorSpace)===Se,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===He,flipSided:y.side===zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:kt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&y.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ke.vertexUv1s=h.has(1),ke.vertexUv2s=h.has(2),ke.vertexUv3s=h.has(3),h.clear(),ke}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(b(M,y),_(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function b(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let M=g[y.type],R;if(M){let L=ki[M];R=X0.clone(L.uniforms)}else R=y.uniforms;return R}function w(y,M){let R;for(let L=0,N=c.length;L<N;L++){let U=c[L];if(U.cacheKey===M){R=U,++R.usedTimes;break}}return R===void 0&&(R=new ex(i,M,y,r),c.push(R)),R}function T(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),y.destroy()}}function S(y){l.remove(y)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:T,releaseShaderCache:S,programs:c,dispose:E}}function sx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||rx),n.length>1&&n.sort(d||dd),s.length>1&&s.sort(d||dd)}function c(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function ox(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new pd,i.set(n,[o])):s>=r.length?(o=new pd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ax(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new se};break;case"SpotLight":e={position:new F,direction:new F,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function lx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cx=0;function hx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ux(i){let t=new ax,e=lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new F);let s=new F,r=new ge,o=new ge;function a(h){let c=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,_=0,v=0,w=0,T=0,S=0;h.sort(hx);for(let y=0,M=h.length;y<M;y++){let R=h[y],L=R.color,N=R.intensity,U=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=L.r*N,u+=L.g*N,d+=L.b*N;else if(R.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(R.sh.coefficients[P],N);S++}else if(R.isDirectionalLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,z=e.get(R);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=R.shadow.matrix,b++}n.directional[f]=P,f++}else if(R.isSpotLight){let P=t.get(R);P.position.setFromMatrixPosition(R.matrixWorld),P.color.copy(L).multiplyScalar(N),P.distance=U,P.coneCos=Math.cos(R.angle),P.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),P.decay=R.decay,n.spot[x]=P;let k=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,k.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=k.matrix,R.castShadow){let z=e.get(R);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=X,v++}x++}else if(R.isRectAreaLight){let P=t.get(R);P.color.copy(L).multiplyScalar(N),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=P,m++}else if(R.isPointLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),P.distance=R.distance,P.decay=R.decay,R.castShadow){let k=R.shadow,z=e.get(R);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=P,g++}else if(R.isHemisphereLight){let P=t.get(R);P.skyColor.copy(R.color).multiplyScalar(N),P.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=P,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==_||E.numSpotShadows!==v||E.numSpotMaps!==w||E.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=_,E.numSpotShadows=v,E.numSpotMaps=w,E.numLightProbes=S,n.version=cx++)}function l(h,c){let u=0,d=0,f=0,g=0,x=0,m=c.matrixWorldInverse;for(let p=0,b=h.length;p<b;p++){let _=h[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function md(i){let t=new ux(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new md(i),t.set(s,[a])):r>=o.length?(a=new md(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,px=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mx(i,t,e){let n=new Qr,s=new St,r=new St,o=new re,a=new Tl({depthPacking:I0}),l=new Al,h={},c=e.maxTextureSize,u={[$i]:zn,[zn]:$i,[He]:He},d=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:dx,fragmentShader:px}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new te(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hh;let p=this.type;this.render=function(T,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(is),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=p!==Bi&&this.type===Bi,U=p===Bi&&this.type!==Bi;for(let X=0,P=T.length;X<P;X++){let k=T[X],z=k.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();if(s.multiply($),r.copy(z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/$.y),s.y=r.y*$.y,z.mapSize.y=r.y)),z.map===null||N===!0||U===!0){let lt=this.type!==Bi?{minFilter:sn,magFilter:sn}:{};z.map!==null&&z.map.dispose(),z.map=new Cn(s.x,s.y,lt),z.map.texture.name=k.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let st=z.getViewportCount();for(let lt=0;lt<st;lt++){let ht=z.getViewport(lt);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),L.viewport(o),z.updateMatrices(k,lt),n=z.getFrustum(),v(S,E,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===Bi&&b(z,E),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,R)};function b(T,S){let E=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Cn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(S,null,E,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(S,null,E,f,x,null)}function _(T,S,E,y){let M=null,R=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=E.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let L=M.uuid,N=S.uuid,U=h[L];U===void 0&&(U={},h[L]=U);let X=U[N];X===void 0&&(X=M.clone(),U[N]=X,S.addEventListener("dispose",w)),M=X}if(M.visible=S.visible,M.wireframe=S.wireframe,y===Bi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=E}return M}function v(T,S,E,y,M){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Bi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let N=t.update(T),U=T.material;if(Array.isArray(U)){let X=N.groups;for(let P=0,k=X.length;P<k;P++){let z=X[P],$=U[z.materialIndex];if($&&$.visible){let st=_(T,$,y,M);T.onBeforeShadow(i,T,S,E,N,st,z),i.renderBufferDirect(E,null,N,st,T,z),T.onAfterShadow(i,T,S,E,N,st,z)}}}else if(U.visible){let X=_(T,U,y,M);T.onBeforeShadow(i,T,S,E,N,X,null),i.renderBufferDirect(E,null,N,X,T,null),T.onAfterShadow(i,T,S,E,N,X,null)}}let L=T.children;for(let N=0,U=L.length;N<U;N++)v(L[N],S,E,y,M)}function w(T){T.target.removeEventListener("dispose",w);for(let E in h){let y=h[E],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var gx={[zl]:Bl,[Ol]:Gl,[kl]:Hl,[er]:Vl,[Bl]:zl,[Gl]:Ol,[Hl]:kl,[Vl]:er};function vx(i,t){function e(){let O=!1,xt=new re,et=null,ot=new re(0,0,0,0);return{setMask:function(_t){et!==_t&&!O&&(i.colorMask(_t,_t,_t,_t),et=_t)},setLocked:function(_t){O=_t},setClear:function(_t,bt,kt,Ae,ke){ke===!0&&(_t*=Ae,bt*=Ae,kt*=Ae),xt.set(_t,bt,kt,Ae),ot.equals(xt)===!1&&(i.clearColor(_t,bt,kt,Ae),ot.copy(xt))},reset:function(){O=!1,et=null,ot.set(-1,0,0,0)}}}function n(){let O=!1,xt=!1,et=null,ot=null,_t=null;return{setReversed:function(bt){if(xt!==bt){let kt=t.get("EXT_clip_control");xt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let Ae=_t;_t=null,this.setClear(Ae)}xt=bt},getReversed:function(){return xt},setTest:function(bt){bt?Q(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(bt){et!==bt&&!O&&(i.depthMask(bt),et=bt)},setFunc:function(bt){if(xt&&(bt=gx[bt]),ot!==bt){switch(bt){case zl:i.depthFunc(i.NEVER);break;case Bl:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=bt}},setLocked:function(bt){O=bt},setClear:function(bt){_t!==bt&&(xt&&(bt=1-bt),i.clearDepth(bt),_t=bt)},reset:function(){O=!1,et=null,ot=null,_t=null,xt=!1}}}function s(){let O=!1,xt=null,et=null,ot=null,_t=null,bt=null,kt=null,Ae=null,ke=null;return{setTest:function(me){O||(me?Q(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(me){xt!==me&&!O&&(i.stencilMask(me),xt=me)},setFunc:function(me,on,fn){(et!==me||ot!==on||_t!==fn)&&(i.stencilFunc(me,on,fn),et=me,ot=on,_t=fn)},setOp:function(me,on,fn){(bt!==me||kt!==on||Ae!==fn)&&(i.stencilOp(me,on,fn),bt=me,kt=on,Ae=fn)},setLocked:function(me){O=me},setClear:function(me){ke!==me&&(i.clearStencil(me),ke=me)},reset:function(){O=!1,xt=null,et=null,ot=null,_t=null,bt=null,kt=null,Ae=null,ke=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,_=null,v=null,w=null,T=null,S=new se(0,0,0),E=0,y=!1,M=null,R=null,L=null,N=null,U=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),P=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),P=k>=2);let $=null,st={},lt=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),yt=new re().fromArray(lt),Y=new re().fromArray(ht);function B(O,xt,et,ot){let _t=new Uint8Array(4),bt=i.createTexture();i.bindTexture(O,bt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<et;kt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(xt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return bt}let J={};J[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(er),Ot(!1),Nt(Gh),Q(i.CULL_FACE),D(is);function Q(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function K(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function tt(O,xt){return u[O]!==xt?(i.bindFramebuffer(O,xt),u[O]=xt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function at(O,xt){let et=f,ot=!1;if(O){et=d.get(xt),et===void 0&&(et=[],d.set(xt,et));let _t=O.textures;if(et.length!==_t.length||et[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,kt=_t.length;bt<kt;bt++)et[bt]=i.COLOR_ATTACHMENT0+bt;et.length=_t.length,ot=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ot=!0);ot&&i.drawBuffers(et)}function pt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Ft={[Cs]:i.FUNC_ADD,[i0]:i.FUNC_SUBTRACT,[s0]:i.FUNC_REVERSE_SUBTRACT};Ft[r0]=i.MIN,Ft[o0]=i.MAX;let Pt={[a0]:i.ZERO,[l0]:i.ONE,[c0]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[m0]:i.SRC_ALPHA_SATURATE,[d0]:i.DST_COLOR,[u0]:i.DST_ALPHA,[h0]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[p0]:i.ONE_MINUS_DST_COLOR,[f0]:i.ONE_MINUS_DST_ALPHA,[g0]:i.CONSTANT_COLOR,[v0]:i.ONE_MINUS_CONSTANT_COLOR,[x0]:i.CONSTANT_ALPHA,[y0]:i.ONE_MINUS_CONSTANT_ALPHA};function D(O,xt,et,ot,_t,bt,kt,Ae,ke,me){if(O===is){x===!0&&(K(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),O!==n0){if(O!==m||me!==y){if((p!==Cs||v!==Cs)&&(i.blendEquation(i.FUNC_ADD),p=Cs,v=Cs),me)switch(O){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wh:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,_=null,w=null,T=null,S.set(0,0,0),E=0,m=O,y=me}return}_t=_t||xt,bt=bt||et,kt=kt||ot,(xt!==p||_t!==v)&&(i.blendEquationSeparate(Ft[xt],Ft[_t]),p=xt,v=_t),(et!==b||ot!==_||bt!==w||kt!==T)&&(i.blendFuncSeparate(Pt[et],Pt[ot],Pt[bt],Pt[kt]),b=et,_=ot,w=bt,T=kt),(Ae.equals(S)===!1||ke!==E)&&(i.blendColor(Ae.r,Ae.g,Ae.b,ke),S.copy(Ae),E=ke),m=O,y=!1}function $t(O,xt){O.side===He?K(i.CULL_FACE):Q(i.CULL_FACE);let et=O.side===zn;xt&&(et=!et),Ot(et),O.blending===tr&&O.transparent===!1?D(is):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ot=O.stencilWrite;a.setTest(ot),ot&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Zt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function Nt(O){O!==Qf?(Q(i.CULL_FACE),O!==R&&(O===Gh?i.cullFace(i.BACK):O===t0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),R=O}function Et(O){O!==L&&(P&&i.lineWidth(O),L=O)}function Zt(O,xt,et){O?(Q(i.POLYGON_OFFSET_FILL),(N!==xt||U!==et)&&(i.polygonOffset(xt,et),N=xt,U=et)):K(i.POLYGON_OFFSET_FILL)}function gt(O){O?Q(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function I(O){O===void 0&&(O=i.TEXTURE0+X-1),$!==O&&(i.activeTexture(O),$=O)}function A(O,xt,et){et===void 0&&($===null?et=i.TEXTURE0+X-1:et=$);let ot=st[et];ot===void 0&&(ot={type:void 0,texture:void 0},st[et]=ot),(ot.type!==O||ot.texture!==xt)&&($!==et&&(i.activeTexture(et),$=et),i.bindTexture(O,xt||J[O]),ot.type=O,ot.texture=xt)}function q(){let O=st[$];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(O){yt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),yt.copy(O))}function wt(O){Y.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function Ht(O,xt){let et=h.get(xt);et===void 0&&(et=new WeakMap,h.set(xt,et));let ot=et.get(O);ot===void 0&&(ot=i.getUniformBlockIndex(xt,O.name),et.set(O,ot))}function Bt(O,xt){let ot=h.get(xt).get(O);l.get(xt)!==ot&&(i.uniformBlockBinding(xt,ot,O.__bindingPointIndex),l.set(xt,ot))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},$=null,st={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,_=null,v=null,w=null,T=null,S=new se(0,0,0),E=0,y=!1,M=null,R=null,L=null,N=null,U=null,yt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:K,bindFramebuffer:tt,drawBuffers:at,useProgram:pt,setBlending:D,setMaterial:$t,setFlipSided:Ot,setCullFace:Nt,setLineWidth:Et,setPolygonOffset:Zt,setScissorTest:gt,activeTexture:I,bindTexture:A,unbindTexture:q,compressedTexImage2D:it,compressedTexImage3D:ct,texImage2D:Ct,texImage3D:At,updateUBOMapping:Ht,uniformBlockBinding:Bt,texStorage2D:oe,texStorage3D:dt,texSubImage2D:nt,texSubImage3D:Dt,compressedTexSubImage2D:ft,compressedTexSubImage3D:mt,scissor:Gt,viewport:wt,reset:ae}}function xx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new St,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return f?new OffscreenCanvas(I,A):Yr("canvas")}function x(I,A,q){let it=1,ct=gt(I);if((ct.width>q||ct.height>q)&&(it=q/Math.max(ct.width,ct.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let nt=Math.floor(it*ct.width),Dt=Math.floor(it*ct.height);u===void 0&&(u=g(nt,Dt));let ft=A?g(nt,Dt):u;return ft.width=nt,ft.height=Dt,ft.getContext("2d").drawImage(I,0,0,nt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+nt+"x"+Dt+")."),ft}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,A,q,it,ct=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=A;if(A===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),A===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),A===i.RGBA){let Dt=ct?Ho:ve.getTransfer(it);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=Dt===Se?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(I,A){let q;return I?A===null||A===Oi||A===ur?q=i.DEPTH24_STENCIL8:A===Ei?q=i.DEPTH32F_STENCIL8:A===oo&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Oi||A===ur?q=i.DEPTH_COMPONENT24:A===Ei?q=i.DEPTH_COMPONENT32F:A===oo&&(q=i.DEPTH_COMPONENT16),q}function w(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==sn&&I.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function T(I){let A=I.target;A.removeEventListener("dispose",T),E(A),A.isVideoTexture&&c.delete(A)}function S(I){let A=I.target;A.removeEventListener("dispose",S),M(A)}function E(I){let A=n.get(I);if(A.__webglInit===void 0)return;let q=I.source,it=d.get(q);if(it){let ct=it[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&y(I),Object.keys(it).length===0&&d.delete(q)}n.remove(I)}function y(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let q=I.source,it=d.get(q);delete it[A.__cacheKey],o.memory.textures--}function M(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let ct=0;ct<A.__webglFramebuffer[it].length;ct++)i.deleteFramebuffer(A.__webglFramebuffer[it][ct]);else i.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)i.deleteFramebuffer(A.__webglFramebuffer[it]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=I.textures;for(let it=0,ct=q.length;it<ct;it++){let nt=n.get(q[it]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(q[it])}n.remove(I)}let R=0;function L(){R=0}function N(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function U(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function X(I,A){let q=n.get(I);if(I.isVideoTexture&&Et(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){let it=I.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,I,A);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function P(I,A){let q=n.get(I);if(I.version>0&&q.__version!==I.version){Y(q,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function k(I,A){let q=n.get(I);if(I.version>0&&q.__version!==I.version){Y(q,I,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function z(I,A){let q=n.get(I);if(I.version>0&&q.__version!==I.version){B(q,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let $={[kn]:i.REPEAT,[As]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},st={[sn]:i.NEAREST,[R0]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ql]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},lt={[D0]:i.NEVER,[O0]:i.ALWAYS,[U0]:i.LESS,[ru]:i.LEQUAL,[F0]:i.EQUAL,[B0]:i.GEQUAL,[N0]:i.GREATER,[z0]:i.NOTEQUAL};function ht(I,A){if(A.type===Ei&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===gn||A.magFilter===ql||A.magFilter===la||A.magFilter===hi||A.minFilter===gn||A.minFilter===ql||A.minFilter===la||A.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,st[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,st[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===sn||A.minFilter!==la&&A.minFilter!==hi||A.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function yt(I,A){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",T));let it=A.source,ct=d.get(it);ct===void 0&&(ct={},d.set(it,ct));let nt=U(A);if(nt!==I.__cacheKey){ct[nt]===void 0&&(ct[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ct[nt].usedTimes++;let Dt=ct[I.__cacheKey];Dt!==void 0&&(ct[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&y(A)),I.__cacheKey=nt,I.__webglTexture=ct[nt].texture}return q}function Y(I,A,q){let it=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(it=i.TEXTURE_3D);let ct=yt(I,A),nt=A.source;e.bindTexture(it,I.__webglTexture,i.TEXTURE0+q);let Dt=n.get(nt);if(nt.version!==Dt.__version||ct===!0){e.activeTexture(i.TEXTURE0+q);let ft=ve.getPrimaries(ve.workingColorSpace),mt=A.colorSpace===rs?null:ve.getPrimaries(A.colorSpace),oe=A.colorSpace===rs||ft===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let dt=x(A.image,!1,s.maxTextureSize);dt=Zt(A,dt);let Ct=r.convert(A.format,A.colorSpace),At=r.convert(A.type),Gt=_(A.internalFormat,Ct,At,A.colorSpace,A.isVideoTexture);ht(it,A);let wt,Ht=A.mipmaps,Bt=A.isVideoTexture!==!0,ae=Dt.__version===void 0||ct===!0,O=nt.dataReady,xt=w(A,dt);if(A.isDepthTexture)Gt=v(A.format===nr,A.type),ae&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Gt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,dt.width,dt.height,0,Ct,At,null));else if(A.isDataTexture)if(Ht.length>0){Bt&&ae&&e.texStorage2D(i.TEXTURE_2D,xt,Gt,Ht[0].width,Ht[0].height);for(let et=0,ot=Ht.length;et<ot;et++)wt=Ht[et],Bt?O&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,wt.width,wt.height,Ct,At,wt.data):e.texImage2D(i.TEXTURE_2D,et,Gt,wt.width,wt.height,0,Ct,At,wt.data);A.generateMipmaps=!1}else Bt?(ae&&e.texStorage2D(i.TEXTURE_2D,xt,Gt,dt.width,dt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Ct,At,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,dt.width,dt.height,0,Ct,At,dt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Bt&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Gt,Ht[0].width,Ht[0].height,dt.depth);for(let et=0,ot=Ht.length;et<ot;et++)if(wt=Ht[et],A.format!==Vn)if(Ct!==null)if(Bt){if(O)if(A.layerUpdates.size>0){let _t=fu(wt.width,wt.height,A.format,A.type);for(let bt of A.layerUpdates){let kt=wt.data.subarray(bt*_t/wt.data.BYTES_PER_ELEMENT,(bt+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,bt,wt.width,wt.height,1,Ct,kt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,wt.width,wt.height,dt.depth,Ct,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Gt,wt.width,wt.height,dt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,wt.width,wt.height,dt.depth,Ct,At,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Gt,wt.width,wt.height,dt.depth,0,Ct,At,wt.data)}else{Bt&&ae&&e.texStorage2D(i.TEXTURE_2D,xt,Gt,Ht[0].width,Ht[0].height);for(let et=0,ot=Ht.length;et<ot;et++)wt=Ht[et],A.format!==Vn?Ct!==null?Bt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,wt.width,wt.height,Ct,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Gt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?O&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,wt.width,wt.height,Ct,At,wt.data):e.texImage2D(i.TEXTURE_2D,et,Gt,wt.width,wt.height,0,Ct,At,wt.data)}else if(A.isDataArrayTexture)if(Bt){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Gt,dt.width,dt.height,dt.depth),O)if(A.layerUpdates.size>0){let et=fu(dt.width,dt.height,A.format,A.type);for(let ot of A.layerUpdates){let _t=dt.data.subarray(ot*et/dt.data.BYTES_PER_ELEMENT,(ot+1)*et/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,dt.width,dt.height,1,Ct,At,_t)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Ct,At,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,dt.width,dt.height,dt.depth,0,Ct,At,dt.data);else if(A.isData3DTexture)Bt?(ae&&e.texStorage3D(i.TEXTURE_3D,xt,Gt,dt.width,dt.height,dt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Ct,At,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,dt.width,dt.height,dt.depth,0,Ct,At,dt.data);else if(A.isFramebufferTexture){if(ae)if(Bt)e.texStorage2D(i.TEXTURE_2D,xt,Gt,dt.width,dt.height);else{let et=dt.width,ot=dt.height;for(let _t=0;_t<xt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Gt,et,ot,0,Ct,At,null),et>>=1,ot>>=1}}else if(Ht.length>0){if(Bt&&ae){let et=gt(Ht[0]);e.texStorage2D(i.TEXTURE_2D,xt,Gt,et.width,et.height)}for(let et=0,ot=Ht.length;et<ot;et++)wt=Ht[et],Bt?O&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ct,At,wt):e.texImage2D(i.TEXTURE_2D,et,Gt,Ct,At,wt);A.generateMipmaps=!1}else if(Bt){if(ae){let et=gt(dt);e.texStorage2D(i.TEXTURE_2D,xt,Gt,et.width,et.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,At,dt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Ct,At,dt);m(A)&&p(it),Dt.__version=nt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function B(I,A,q){if(A.image.length!==6)return;let it=yt(I,A),ct=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let nt=n.get(ct);if(ct.version!==nt.__version||it===!0){e.activeTexture(i.TEXTURE0+q);let Dt=ve.getPrimaries(ve.workingColorSpace),ft=A.colorSpace===rs?null:ve.getPrimaries(A.colorSpace),mt=A.colorSpace===rs||Dt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let oe=A.isCompressedTexture||A.image[0].isCompressedTexture,dt=A.image[0]&&A.image[0].isDataTexture,Ct=[];for(let ot=0;ot<6;ot++)!oe&&!dt?Ct[ot]=x(A.image[ot],!0,s.maxCubemapSize):Ct[ot]=dt?A.image[ot].image:A.image[ot],Ct[ot]=Zt(A,Ct[ot]);let At=Ct[0],Gt=r.convert(A.format,A.colorSpace),wt=r.convert(A.type),Ht=_(A.internalFormat,Gt,wt,A.colorSpace),Bt=A.isVideoTexture!==!0,ae=nt.__version===void 0||it===!0,O=ct.dataReady,xt=w(A,At);ht(i.TEXTURE_CUBE_MAP,A);let et;if(oe){Bt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Ht,At.width,At.height);for(let ot=0;ot<6;ot++){et=Ct[ot].mipmaps;for(let _t=0;_t<et.length;_t++){let bt=et[_t];A.format!==Vn?Gt!==null?Bt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,_t,0,0,bt.width,bt.height,Gt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,_t,Ht,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,_t,0,0,bt.width,bt.height,Gt,wt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,_t,Ht,bt.width,bt.height,0,Gt,wt,bt.data)}}}else{if(et=A.mipmaps,Bt&&ae){et.length>0&&xt++;let ot=gt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Ht,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(dt){Bt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ct[ot].width,Ct[ot].height,Gt,wt,Ct[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ht,Ct[ot].width,Ct[ot].height,0,Gt,wt,Ct[ot].data);for(let _t=0;_t<et.length;_t++){let kt=et[_t].image[ot].image;Bt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,_t+1,0,0,kt.width,kt.height,Gt,wt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,_t+1,Ht,kt.width,kt.height,0,Gt,wt,kt.data)}}else{Bt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Gt,wt,Ct[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ht,Gt,wt,Ct[ot]);for(let _t=0;_t<et.length;_t++){let bt=et[_t];Bt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,_t+1,0,0,Gt,wt,bt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,_t+1,Ht,Gt,wt,bt.image[ot])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),nt.__version=ct.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function J(I,A,q,it,ct,nt){let Dt=r.convert(q.format,q.colorSpace),ft=r.convert(q.type),mt=_(q.internalFormat,Dt,ft,q.colorSpace),oe=n.get(A),dt=n.get(q);if(dt.__renderTarget=A,!oe.__hasExternalTextures){let Ct=Math.max(1,A.width>>nt),At=Math.max(1,A.height>>nt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,nt,mt,Ct,At,A.depth,0,Dt,ft,null):e.texImage2D(ct,nt,mt,Ct,At,0,Dt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Nt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,ct,dt.__webglTexture,0,Ot(A)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,ct,dt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(I,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let it=A.depthTexture,ct=it&&it.isDepthTexture?it.type:null,nt=v(A.stencilBuffer,ct),Dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Ot(A);Nt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,nt,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,nt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,I)}else{let it=A.textures;for(let ct=0;ct<it.length;ct++){let nt=it[ct],Dt=r.convert(nt.format,nt.colorSpace),ft=r.convert(nt.type),mt=_(nt.internalFormat,Dt,ft,nt.colorSpace),oe=Ot(A);q&&Nt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,mt,A.width,A.height):Nt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,mt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,mt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(A.depthTexture);it.__renderTarget=A,(!it.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),X(A.depthTexture,0);let ct=it.__webglTexture,nt=Ot(A);if(A.depthTexture.format===Qs)Nt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(A.depthTexture.format===nr)Nt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function tt(I){let A=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),it){let ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,it.removeEventListener("dispose",ct)};it.addEventListener("dispose",ct),A.__depthDisposeCallback=ct}A.__boundDepthTexture=it}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");K(A.__webglFramebuffer,I)}else if(q){A.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[it]),A.__webglDepthbuffer[it]===void 0)A.__webglDepthbuffer[it]=i.createRenderbuffer(),Q(A.__webglDepthbuffer[it],I,!1);else{let ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Q(A.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(I,A,q){let it=n.get(I);A!==void 0&&J(it.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&tt(I)}function pt(I){let A=I.texture,q=n.get(I),it=n.get(A);I.addEventListener("dispose",S);let ct=I.textures,nt=I.isWebGLCubeRenderTarget===!0,Dt=ct.length>1;if(Dt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=A.version,o.memory.textures++),nt){q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[ft]=[];for(let mt=0;mt<A.mipmaps.length;mt++)q.__webglFramebuffer[ft][mt]=i.createFramebuffer()}else q.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ft=0;ft<A.mipmaps.length;ft++)q.__webglFramebuffer[ft]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let ft=0,mt=ct.length;ft<mt;ft++){let oe=n.get(ct[ft]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Nt(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ft=0;ft<ct.length;ft++){let mt=ct[ft];q.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ft]);let oe=r.convert(mt.format,mt.colorSpace),dt=r.convert(mt.type),Ct=_(mt.internalFormat,oe,dt,mt.colorSpace,I.isXRRenderTarget===!0),At=Ot(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,Ct,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,q.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ht(i.TEXTURE_CUBE_MAP,A);for(let ft=0;ft<6;ft++)if(A.mipmaps&&A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)J(q.__webglFramebuffer[ft][mt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else J(q.__webglFramebuffer[ft],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,mt=ct.length;ft<mt;ft++){let oe=ct[ft],dt=n.get(oe);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),ht(i.TEXTURE_2D,oe),J(q.__webglFramebuffer,I,oe,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(oe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),ht(ft,A),A.mipmaps&&A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)J(q.__webglFramebuffer[mt],I,A,i.COLOR_ATTACHMENT0,ft,mt);else J(q.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ft,0);m(A)&&p(ft),e.unbindTexture()}I.depthBuffer&&tt(I)}function Ft(I){let A=I.textures;for(let q=0,it=A.length;q<it;q++){let ct=A[q];if(m(ct)){let nt=b(I),Dt=n.get(ct).__webglTexture;e.bindTexture(nt,Dt),p(nt),e.unbindTexture()}}}let Pt=[],D=[];function $t(I){if(I.samples>0){if(Nt(I)===!1){let A=I.textures,q=I.width,it=I.height,ct=i.COLOR_BUFFER_BIT,nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(I),ft=A.length>1;if(ft)for(let mt=0;mt<A.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let mt=0;mt<A.length;mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[mt]);let oe=n.get(A[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,q,it,0,0,q,it,ct,i.NEAREST),l===!0&&(Pt.length=0,D.length=0,Pt.push(i.COLOR_ATTACHMENT0+mt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Pt.push(nt),D.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let mt=0;mt<A.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[mt]);let oe=n.get(A[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ot(I){return Math.min(s.maxSamples,I.samples)}function Nt(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Et(I){let A=o.render.frame;c.get(I)!==A&&(c.set(I,A),I.update())}function Zt(I,A){let q=I.colorSpace,it=I.format,ct=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==ir&&q!==rs&&(ve.getTransfer(q)===Se?(it!==Vn||ct!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=P,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=at,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Nt}function yx(i,t){function e(n,s=rs){let r,o=ve.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.BYTE;if(n===$h)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===ao)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===Vn)return i.RGBA;if(n===tu)return i.LUMINANCE;if(n===eu)return i.LUMINANCE_ALPHA;if(n===Qs)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===lo)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===nu)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===fa)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===vc||n===xc||n===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===da||n===_c||n===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===da)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===iu||n===Mc||n===wc||n===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new En,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new le({vertexShader:_x,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null,x=new Tu,m=e.getContextAttributes(),p=null,b=null,_=[],v=[],w=new St,T=null,S=new An;S.viewport=new re;let E=new An;E.viewport=new re;let y=[S,E],M=new Nl,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let B=_[Y];return B===void 0&&(B=new Kr,_[Y]=B),B.getTargetRaySpace()},this.getControllerGrip=function(Y){let B=_[Y];return B===void 0&&(B=new Kr,_[Y]=B),B.getGripSpace()},this.getHand=function(Y){let B=_[Y];return B===void 0&&(B=new Kr,_[Y]=B),B.getHandSpace()};function N(Y){let B=v.indexOf(Y.inputSource);if(B===-1)return;let J=_[B];J!==void 0&&(J.update(Y.inputSource,Y.frame,h||o),J.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<_.length;Y++){let B=v[Y];B!==null&&(v[Y]=null,_[Y].disconnect(B))}R=null,L=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Q=null,K=null;m.depth&&(K=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=m.stencil?nr:Qs,Q=m.stencil?ur:Oi);let tt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Cn(d.textureWidth,d.textureHeight,{format:Vn,type:ui,depthTexture:new rr(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Cn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(Y){for(let B=0;B<Y.removed.length;B++){let J=Y.removed[B],Q=v.indexOf(J);Q>=0&&(v[Q]=null,_[Q].disconnect(J))}for(let B=0;B<Y.added.length;B++){let J=Y.added[B],Q=v.indexOf(J);if(Q===-1){for(let tt=0;tt<_.length;tt++)if(tt>=v.length){v.push(J),Q=tt;break}else if(v[tt]===null){v[tt]=J,Q=tt;break}if(Q===-1)break}let K=_[Q];K&&K.connect(J)}}let P=new F,k=new F;function z(Y,B,J){P.setFromMatrixPosition(B.matrixWorld),k.setFromMatrixPosition(J.matrixWorld);let Q=P.distanceTo(k),K=B.projectionMatrix.elements,tt=J.projectionMatrix.elements,at=K[14]/(K[10]-1),pt=K[14]/(K[10]+1),Ft=(K[9]+1)/K[5],Pt=(K[9]-1)/K[5],D=(K[8]-1)/K[0],$t=(tt[8]+1)/tt[0],Ot=at*D,Nt=at*$t,Et=Q/(-D+$t),Zt=Et*-D;if(B.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Zt),Y.translateZ(Et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),K[10]===-1)Y.projectionMatrix.copy(B.projectionMatrix),Y.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let gt=at+Et,I=pt+Et,A=Ot-Zt,q=Nt+(Q-Zt),it=Ft*pt/I*gt,ct=Pt*pt/I*gt;Y.projectionMatrix.makePerspective(A,q,it,ct,gt,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $(Y,B){B===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(B.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let B=Y.near,J=Y.far;x.texture!==null&&(x.depthNear>0&&(B=x.depthNear),x.depthFar>0&&(J=x.depthFar)),M.near=E.near=S.near=B,M.far=E.far=S.far=J,(R!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,L=M.far),S.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,M.layers.mask=S.layers.mask|E.layers.mask;let Q=Y.parent,K=M.cameras;$(M,Q);for(let tt=0;tt<K.length;tt++)$(K[tt],Q);K.length===2?z(M,S,E):M.projectionMatrix.copy(S.projectionMatrix),st(Y,M,Q)};function st(Y,B,J){J===null?Y.matrix.copy(B.matrixWorld):(Y.matrix.copy(J.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(B.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(B.projectionMatrix),Y.projectionMatrixInverse.copy(B.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=dl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let lt=null;function ht(Y,B){if(c=B.getViewerPose(h||o),g=B,c!==null){let J=c.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Q=!1;J.length!==M.cameras.length&&(M.cameras.length=0,Q=!0);for(let at=0;at<J.length;at++){let pt=J[at],Ft=null;if(f!==null)Ft=f.getViewport(pt);else{let D=u.getViewSubImage(d,pt);Ft=D.viewport,at===0&&(t.setRenderTargetTextures(b,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(b))}let Pt=y[at];Pt===void 0&&(Pt=new An,Pt.layers.enable(at),Pt.viewport=new re,y[at]=Pt),Pt.matrix.fromArray(pt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(pt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),at===0&&(M.matrix.copy(Pt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Q===!0&&M.cameras.push(Pt)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let at=u.getDepthInformation(J[0]);at&&at.isValid&&at.texture&&x.init(t,at,s.renderState)}}for(let J=0;J<_.length;J++){let Q=v[J],K=_[J];Q!==null&&K!==void 0&&K.update(Q,B,h||o)}lt&&lt(Y,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),g=null}let yt=new gd;yt.setAnimationLoop(ht),this.setAnimationLoop=function(Y){lt=Y},this.dispose=function(){}}},pr=new Fn,Mx=new ge;function wx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,_):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),_=b.envMap,v=b.envMapRotation;_&&(m.envMap.value=_,pr.copy(v),pr.x*=-1,pr.y*=-1,pr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),m.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(pr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let v=_.program;n.uniformBlockBinding(b,v)}function h(b,_){let v=s[b.id];v===void 0&&(g(b),v=c(b),s[b.id]=v,b.addEventListener("dispose",m));let w=_.program;n.updateUBOMapping(b,w);let T=t.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function c(b){let _=u();b.__bindingPointIndex=_;let v=i.createBuffer(),w=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],v=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,S=v.length;T<S;T++){let E=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,M=E.length;y<M;y++){let R=E[y];if(f(R,T,y,w)===!0){let L=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],U=0;for(let X=0;X<N.length;X++){let P=N[X],k=x(P);typeof P=="number"||typeof P=="boolean"?(R.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,L+U,R.__data)):P.isMatrix3?(R.__data[0]=P.elements[0],R.__data[1]=P.elements[1],R.__data[2]=P.elements[2],R.__data[3]=0,R.__data[4]=P.elements[3],R.__data[5]=P.elements[4],R.__data[6]=P.elements[5],R.__data[7]=0,R.__data[8]=P.elements[6],R.__data[9]=P.elements[7],R.__data[10]=P.elements[8],R.__data[11]=0):(P.toArray(R.__data,U),U+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,_,v,w){let T=b.value,S=_+"_"+v;if(w[S]===void 0)return typeof T=="number"||typeof T=="boolean"?w[S]=T:w[S]=T.clone(),!0;{let E=w[S];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return w[S]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(b){let _=b.uniforms,v=0,w=16;for(let S=0,E=_.length;S<E;S++){let y=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,R=y.length;M<R;M++){let L=y[M],N=Array.isArray(L.value)?L.value:[L.value];for(let U=0,X=N.length;U<X;U++){let P=N[U],k=x(P),z=v%w,$=z%k.boundary,st=z+$;v+=$,st!==0&&w-st<k.storage&&(v+=w-st),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=k.storage}}}let T=v%w;return T>0&&(v+=w-T),b.__size=v,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}var Rc=class{constructor(t={}){let{canvas:e=k0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kn,this.toneMapping=ss,this.toneMappingExposure=1;let v=this,w=!1,T=0,S=0,E=null,y=-1,M=null,R=new re,L=new re,N=null,U=new se(0),X=0,P=e.width,k=e.height,z=1,$=null,st=null,lt=new re(0,0,P,k),ht=new re(0,0,P,k),yt=!1,Y=new Qr,B=!1,J=!1;this.transmissionResolutionScale=1;let Q=new ge,K=new ge,tt=new F,at=new re,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Pt(){return E===null?z:1}let D=n;function $t(C,W){return e.getContext(C,W)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"174"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",bt,!1),D===null){let W="webgl2";if(D=$t(W,C),D===null)throw $t(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ot,Nt,Et,Zt,gt,I,A,q,it,ct,nt,Dt,ft,mt,oe,dt,Ct,At,Gt,wt,Ht,Bt,ae,O;function xt(){Ot=new G2(D),Ot.init(),Bt=new yx(D,Ot),Nt=new F2(D,Ot,t,Bt),Et=new vx(D,Ot),Nt.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),Zt=new X2(D),gt=new sx,I=new xx(D,Ot,Et,gt,Nt,Bt,Zt),A=new z2(v),q=new V2(v),it=new Km(D),ae=new D2(D,it),ct=new H2(D,it,Zt,ae),nt=new Y2(D,ct,it,Zt),Gt=new q2(D,Nt,I),dt=new N2(gt),Dt=new ix(v,A,q,Ot,Nt,ae,dt),ft=new wx(v,gt),mt=new ox,oe=new fx(Ot),At=new L2(v,A,q,Et,nt,f,l),Ct=new mx(v,nt,Nt),O=new Sx(D,Zt,Nt,Et),wt=new U2(D,Ot,Zt),Ht=new W2(D,Ot,Zt),Zt.programs=Dt.programs,v.capabilities=Nt,v.extensions=Ot,v.properties=gt,v.renderLists=mt,v.shadowMap=Ct,v.state=Et,v.info=Zt}xt();let et=new Au(v,D);this.xr=et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Ot.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ot.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(P,k,!1))},this.getSize=function(C){return C.set(P,k)},this.setSize=function(C,W,j=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=C,k=W,e.width=Math.floor(C*z),e.height=Math.floor(W*z),j===!0&&(e.style.width=C+"px",e.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(P*z,k*z).floor()},this.setDrawingBufferSize=function(C,W,j){P=C,k=W,z=j,e.width=Math.floor(C*j),e.height=Math.floor(W*j),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(lt)},this.setViewport=function(C,W,j,Z){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,W,j,Z),Et.viewport(R.copy(lt).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(ht)},this.setScissor=function(C,W,j,Z){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,W,j,Z),Et.scissor(L.copy(ht).multiplyScalar(z).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(C){Et.setScissorTest(yt=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){st=C},this.getClearColor=function(C){return C.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,j=!0){let Z=0;if(C){let V=!1;if(E!==null){let rt=E.texture.format;V=rt===jl||rt===Kl||rt===$l}if(V){let rt=E.texture.type,H=rt===ui||rt===Oi||rt===oo||rt===ur||rt===Zl||rt===Jl,Rt=At.getClearColor(),Lt=At.getClearAlpha(),Vt=Rt.r,Xt=Rt.g,zt=Rt.b;H?(g[0]=Vt,g[1]=Xt,g[2]=zt,g[3]=Lt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Vt,x[1]=Xt,x[2]=zt,x[3]=Lt,D.clearBufferiv(D.COLOR,0,x))}else Z|=D.COLOR_BUFFER_BIT}W&&(Z|=D.DEPTH_BUFFER_BIT),j&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),At.dispose(),mt.dispose(),oe.dispose(),gt.dispose(),A.dispose(),q.dispose(),nt.dispose(),ae.dispose(),O.dispose(),Dt.dispose(),et.dispose(),et.removeEventListener("sessionstart",Vi),et.removeEventListener("sessionend",Wt),Kt.stop()};function ot(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=Zt.autoReset,W=Ct.enabled,j=Ct.autoUpdate,Z=Ct.needsUpdate,V=Ct.type;xt(),Zt.autoReset=C,Ct.enabled=W,Ct.autoUpdate=j,Ct.needsUpdate=Z,Ct.type=V}function bt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function kt(C){let W=C.target;W.removeEventListener("dispose",kt),Ae(W)}function Ae(C){ke(C),gt.remove(C)}function ke(C){let W=gt.get(C).programs;W!==void 0&&(W.forEach(function(j){Dt.releaseProgram(j)}),C.isShaderMaterial&&Dt.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,j,Z,V,rt){W===null&&(W=pt);let H=V.isMesh&&V.matrixWorld.determinant()<0,Rt=De(C,W,j,Z,V);Et.setMaterial(Z,H);let Lt=j.index,Vt=1;if(Z.wireframe===!0){if(Lt=ct.getWireframeAttribute(j),Lt===void 0)return;Vt=2}let Xt=j.drawRange,zt=j.attributes.position,pe=Xt.start*Vt,ut=(Xt.start+Xt.count)*Vt;rt!==null&&(pe=Math.max(pe,rt.start*Vt),ut=Math.min(ut,(rt.start+rt.count)*Vt)),Lt!==null?(pe=Math.max(pe,0),ut=Math.min(ut,Lt.count)):zt!=null&&(pe=Math.max(pe,0),ut=Math.min(ut,zt.count));let jt=ut-pe;if(jt<0||jt===1/0)return;ae.setup(V,Z,Rt,j,Lt);let ee,qt=wt;if(Lt!==null&&(ee=it.get(Lt),qt=Ht,qt.setIndex(ee)),V.isMesh)Z.wireframe===!0?(Et.setLineWidth(Z.wireframeLinewidth*Pt()),qt.setMode(D.LINES)):qt.setMode(D.TRIANGLES);else if(V.isLine){let Ut=Z.linewidth;Ut===void 0&&(Ut=1),Et.setLineWidth(Ut*Pt()),V.isLineSegments?qt.setMode(D.LINES):V.isLineLoop?qt.setMode(D.LINE_LOOP):qt.setMode(D.LINE_STRIP)}else V.isPoints?qt.setMode(D.POINTS):V.isSprite&&qt.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))qt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ut=V._multiDrawStarts,je=V._multiDrawCounts,Qt=V._multiDrawCount,xe=Lt?it.get(Lt).bytesPerElement:1,dn=gt.get(Z).currentProgram.getUniforms();for(let Ve=0;Ve<Qt;Ve++)dn.setValue(D,"_gl_DrawID",Ve),qt.render(Ut[Ve]/xe,je[Ve])}else if(V.isInstancedMesh)qt.renderInstances(pe,jt,V.count);else if(j.isInstancedBufferGeometry){let Ut=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,je=Math.min(j.instanceCount,Ut);qt.renderInstances(pe,jt,je)}else qt.render(pe,jt)};function me(C,W,j){C.transparent===!0&&C.side===He&&C.forceSinglePass===!1?(C.side=zn,C.needsUpdate=!0,Ze(C,W,j),C.side=$i,C.needsUpdate=!0,Ze(C,W,j),C.side=He):Ze(C,W,j)}this.compile=function(C,W,j=null){j===null&&(j=C),p=oe.get(j),p.init(W),_.push(p),j.traverseVisible(function(V){V.isLight&&V.layers.test(W.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==j&&C.traverseVisible(function(V){V.isLight&&V.layers.test(W.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let Z=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let rt=V.material;if(rt)if(Array.isArray(rt))for(let H=0;H<rt.length;H++){let Rt=rt[H];me(Rt,j,V),Z.add(Rt)}else me(rt,j,V),Z.add(rt)}),p=_.pop(),Z},this.compileAsync=function(C,W,j=null){let Z=this.compile(C,W,j);return new Promise(V=>{function rt(){if(Z.forEach(function(H){gt.get(H).currentProgram.isReady()&&Z.delete(H)}),Z.size===0){V(C);return}setTimeout(rt,10)}Ot.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let on=null;function fn(C){on&&on(C)}function Vi(){Kt.stop()}function Wt(){Kt.start()}let Kt=new gd;Kt.setAnimationLoop(fn),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(C){on=C,et.setAnimationLoop(C),C===null?Kt.stop():Kt.start()},et.addEventListener("sessionstart",Vi),et.addEventListener("sessionend",Wt),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(W),W=et.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,W,E),p=oe.get(C,_.length),p.init(W),_.push(p),K.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Y.setFromProjectionMatrix(K),J=this.localClippingEnabled,B=dt.init(this.clippingPlanes,J),m=mt.get(C,b.length),m.init(),b.push(m),et.enabled===!0&&et.isPresenting===!0){let rt=v.xr.getDepthSensingMesh();rt!==null&&Le(rt,W,-1/0,v.sortObjects)}Le(C,W,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,st),Ft=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ft&&At.addToRenderList(m,C),this.info.render.frame++,B===!0&&dt.beginShadows();let j=p.state.shadowsArray;Ct.render(j,C,W),B===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,V=m.transmissive;if(p.setupLights(),W.isArrayCamera){let rt=W.cameras;if(V.length>0)for(let H=0,Rt=rt.length;H<Rt;H++){let Lt=rt[H];Ee(Z,V,C,Lt)}Ft&&At.render(C);for(let H=0,Rt=rt.length;H<Rt;H++){let Lt=rt[H];ze(m,C,Lt,Lt.viewport)}}else V.length>0&&Ee(Z,V,C,W),Ft&&At.render(C),ze(m,C,W);E!==null&&S===0&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,W),ae.resetDefaultState(),y=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],B===!0&&dt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Le(C,W,j,Z){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){Z&&at.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let H=nt.update(C),Rt=C.material;Rt.visible&&m.push(C,H,Rt,j,at.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){let H=nt.update(C),Rt=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),at.copy(C.boundingSphere.center)):(H.boundingSphere===null&&H.computeBoundingSphere(),at.copy(H.boundingSphere.center)),at.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(Rt)){let Lt=H.groups;for(let Vt=0,Xt=Lt.length;Vt<Xt;Vt++){let zt=Lt[Vt],pe=Rt[zt.materialIndex];pe&&pe.visible&&m.push(C,H,pe,j,at.z,zt)}}else Rt.visible&&m.push(C,H,Rt,j,at.z,null)}}let rt=C.children;for(let H=0,Rt=rt.length;H<Rt;H++)Le(rt[H],W,j,Z)}function ze(C,W,j,Z){let V=C.opaque,rt=C.transmissive,H=C.transparent;p.setupLightsView(j),B===!0&&dt.setGlobalState(v.clippingPlanes,j),Z&&Et.viewport(R.copy(Z)),V.length>0&&Ce(V,W,j),rt.length>0&&Ce(rt,W,j),H.length>0&&Ce(H,W,j),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ee(C,W,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Cn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?ao:ui,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let rt=p.state.transmissionRenderTarget[Z.id],H=Z.viewport||R;rt.setSize(H.z*v.transmissionResolutionScale,H.w*v.transmissionResolutionScale);let Rt=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(U),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),Ft&&At.render(j);let Lt=v.toneMapping;v.toneMapping=ss;let Vt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),B===!0&&dt.setGlobalState(v.clippingPlanes,Z),Ce(C,j,Z),I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let zt=0,pe=W.length;zt<pe;zt++){let ut=W[zt],jt=ut.object,ee=ut.geometry,qt=ut.material,Ut=ut.group;if(qt.side===He&&jt.layers.test(Z.layers)){let je=qt.side;qt.side=zn,qt.needsUpdate=!0,Ke(jt,j,Z,ee,qt,Ut),qt.side=je,qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(I.updateMultisampleRenderTarget(rt),I.updateRenderTargetMipmap(rt))}v.setRenderTarget(Rt),v.setClearColor(U,X),Vt!==void 0&&(Z.viewport=Vt),v.toneMapping=Lt}function Ce(C,W,j){let Z=W.isScene===!0?W.overrideMaterial:null;for(let V=0,rt=C.length;V<rt;V++){let H=C[V],Rt=H.object,Lt=H.geometry,Vt=Z===null?H.material:Z,Xt=H.group;Rt.layers.test(j.layers)&&Ke(Rt,W,j,Lt,Vt,Xt)}}function Ke(C,W,j,Z,V,rt){C.onBeforeRender(v,W,j,Z,V,rt),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(v,W,j,Z,C,rt),V.transparent===!0&&V.side===He&&V.forceSinglePass===!1?(V.side=zn,V.needsUpdate=!0,v.renderBufferDirect(j,W,Z,V,C,rt),V.side=$i,V.needsUpdate=!0,v.renderBufferDirect(j,W,Z,V,C,rt),V.side=He):v.renderBufferDirect(j,W,Z,V,C,rt),C.onAfterRender(v,W,j,Z,V,rt)}function Ze(C,W,j){W.isScene!==!0&&(W=pt);let Z=gt.get(C),V=p.state.lights,rt=p.state.shadowsArray,H=V.state.version,Rt=Dt.getParameters(C,V.state,rt,W,j),Lt=Dt.getProgramCacheKey(Rt),Vt=Z.programs;Z.environment=C.isMeshStandardMaterial?W.environment:null,Z.fog=W.fog,Z.envMap=(C.isMeshStandardMaterial?q:A).get(C.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",kt),Vt=new Map,Z.programs=Vt);let Xt=Vt.get(Lt);if(Xt!==void 0){if(Z.currentProgram===Xt&&Z.lightsStateVersion===H)return fs(C,Rt),Xt}else Rt.uniforms=Dt.getUniforms(C),C.onBeforeCompile(Rt,v),Xt=Dt.acquireProgram(Rt,Lt),Vt.set(Lt,Xt),Z.uniforms=Rt.uniforms;let zt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=dt.uniform),fs(C,Rt),Z.needsLights=xn(C),Z.lightsStateVersion=H,Z.needsLights&&(zt.ambientLightColor.value=V.state.ambient,zt.lightProbe.value=V.state.probe,zt.directionalLights.value=V.state.directional,zt.directionalLightShadows.value=V.state.directionalShadow,zt.spotLights.value=V.state.spot,zt.spotLightShadows.value=V.state.spotShadow,zt.rectAreaLights.value=V.state.rectArea,zt.ltc_1.value=V.state.rectAreaLTC1,zt.ltc_2.value=V.state.rectAreaLTC2,zt.pointLights.value=V.state.point,zt.pointLightShadows.value=V.state.pointShadow,zt.hemisphereLights.value=V.state.hemi,zt.directionalShadowMap.value=V.state.directionalShadowMap,zt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,zt.spotShadowMap.value=V.state.spotShadowMap,zt.spotLightMatrix.value=V.state.spotLightMatrix,zt.spotLightMap.value=V.state.spotLightMap,zt.pointShadowMap.value=V.state.pointShadowMap,zt.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Xt,Z.uniformsList=null,Xt}function us(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=uo.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function fs(C,W){let j=gt.get(C);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function De(C,W,j,Z,V){W.isScene!==!0&&(W=pt),I.resetTextureUnits();let rt=W.fog,H=Z.isMeshStandardMaterial?W.environment:null,Rt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ir,Lt=(Z.isMeshStandardMaterial?q:A).get(Z.envMap||H),Vt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Xt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),zt=!!j.morphAttributes.position,pe=!!j.morphAttributes.normal,ut=!!j.morphAttributes.color,jt=ss;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(jt=v.toneMapping);let ee=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,qt=ee!==void 0?ee.length:0,Ut=gt.get(Z),je=p.state.lights;if(B===!0&&(J===!0||C!==M)){let Jt=C===M&&Z.id===y;dt.setState(Z,C,Jt)}let Qt=!1;Z.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==je.state.version||Ut.outputColorSpace!==Rt||V.isBatchedMesh&&Ut.batching===!1||!V.isBatchedMesh&&Ut.batching===!0||V.isBatchedMesh&&Ut.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ut.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ut.instancing===!1||!V.isInstancedMesh&&Ut.instancing===!0||V.isSkinnedMesh&&Ut.skinning===!1||!V.isSkinnedMesh&&Ut.skinning===!0||V.isInstancedMesh&&Ut.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ut.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ut.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ut.instancingMorph===!1&&V.morphTexture!==null||Ut.envMap!==Lt||Z.fog===!0&&Ut.fog!==rt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==dt.numPlanes||Ut.numIntersection!==dt.numIntersection)||Ut.vertexAlphas!==Vt||Ut.vertexTangents!==Xt||Ut.morphTargets!==zt||Ut.morphNormals!==pe||Ut.morphColors!==ut||Ut.toneMapping!==jt||Ut.morphTargetsCount!==qt)&&(Qt=!0):(Qt=!0,Ut.__version=Z.version);let xe=Ut.currentProgram;Qt===!0&&(xe=Ze(Z,W,V));let dn=!1,Ve=!1,an=!1,we=xe.getUniforms(),yn=Ut.uniforms;if(Et.useProgram(xe.program)&&(dn=!0,Ve=!0,an=!0),Z.id!==y&&(y=Z.id,Ve=!0),dn||M!==C){Et.buffers.depth.getReversed()?(Q.copy(C.projectionMatrix),G0(Q),H0(Q),we.setValue(D,"projectionMatrix",Q)):we.setValue(D,"projectionMatrix",C.projectionMatrix),we.setValue(D,"viewMatrix",C.matrixWorldInverse);let Ge=we.map.cameraPosition;Ge!==void 0&&Ge.setValue(D,tt.setFromMatrixPosition(C.matrixWorld)),Nt.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&we.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Ve=!0,an=!0)}if(V.isSkinnedMesh){we.setOptional(D,V,"bindMatrix"),we.setOptional(D,V,"bindMatrixInverse");let Jt=V.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),we.setValue(D,"boneTexture",Jt.boneTexture,I))}V.isBatchedMesh&&(we.setOptional(D,V,"batchingTexture"),we.setValue(D,"batchingTexture",V._matricesTexture,I),we.setOptional(D,V,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",V._indirectTexture,I),we.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",V._colorsTexture,I));let Be=j.morphAttributes;if((Be.position!==void 0||Be.normal!==void 0||Be.color!==void 0)&&Gt.update(V,j,xe),(Ve||Ut.receiveShadow!==V.receiveShadow)&&(Ut.receiveShadow=V.receiveShadow,we.setValue(D,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(yn.envMap.value=Lt,yn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&W.environment!==null&&(yn.envMapIntensity.value=W.environmentIntensity),Ve&&(we.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&Re(yn,an),rt&&Z.fog===!0&&ft.refreshFogUniforms(yn,rt),ft.refreshMaterialUniforms(yn,Z,z,k,p.state.transmissionRenderTarget[C.id]),uo.upload(D,us(Ut),yn,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(uo.upload(D,us(Ut),yn,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&we.setValue(D,"center",V.center),we.setValue(D,"modelViewMatrix",V.modelViewMatrix),we.setValue(D,"normalMatrix",V.normalMatrix),we.setValue(D,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Jt=Z.uniformsGroups;for(let Ge=0,vi=Jt.length;Ge<vi;Ge++){let Ln=Jt[Ge];O.update(Ln,xe),O.bind(Ln,xe)}}return xe}function Re(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function xn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,W,j){gt.get(C.texture).__webglTexture=W,gt.get(C.depthTexture).__webglTexture=j;let Z=gt.get(C);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,W){let j=gt.get(C);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};let mi=D.createFramebuffer();this.setRenderTarget=function(C,W=0,j=0){E=C,T=W,S=j;let Z=!0,V=null,rt=!1,H=!1;if(C){let Lt=gt.get(C);if(Lt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(Lt.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Lt.__hasExternalTextures)I.rebindTextures(C,gt.get(C.texture).__webglTexture,gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let zt=C.depthTexture;if(Lt.__boundDepthTexture!==zt){if(zt!==null&&gt.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(H=!0);let Xt=gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?V=Xt[W][j]:V=Xt[W],rt=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?V=gt.get(C).__webglMultisampledFramebuffer:Array.isArray(Xt)?V=Xt[j]:V=Xt,R.copy(C.viewport),L.copy(C.scissor),N=C.scissorTest}else R.copy(lt).multiplyScalar(z).floor(),L.copy(ht).multiplyScalar(z).floor(),N=yt;if(j!==0&&(V=mi),Et.bindFramebuffer(D.FRAMEBUFFER,V)&&Z&&Et.drawBuffers(C,V),Et.viewport(R),Et.scissor(L),Et.setScissorTest(N),rt){let Lt=gt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Lt.__webglTexture,j)}else if(H){let Lt=gt.get(C.texture),Vt=W;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,j,Vt)}else if(C!==null&&j!==0){let Lt=gt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,j)}y=-1},this.readRenderTargetPixels=function(C,W,j,Z,V,rt,H){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&H!==void 0&&(Rt=Rt[H]),Rt){Et.bindFramebuffer(D.FRAMEBUFFER,Rt);try{let Lt=C.texture,Vt=Lt.format,Xt=Lt.type;if(!Nt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-Z&&j>=0&&j<=C.height-V&&D.readPixels(W,j,Z,V,Bt.convert(Vt),Bt.convert(Xt),rt)}finally{let Lt=E!==null?gt.get(E).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(C,W,j,Z,V,rt,H){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&H!==void 0&&(Rt=Rt[H]),Rt){let Lt=C.texture,Vt=Lt.format,Xt=Lt.type;if(!Nt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=C.width-Z&&j>=0&&j<=C.height-V){Et.bindFramebuffer(D.FRAMEBUFFER,Rt);let zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.bufferData(D.PIXEL_PACK_BUFFER,rt.byteLength,D.STREAM_READ),D.readPixels(W,j,Z,V,Bt.convert(Vt),Bt.convert(Xt),0);let pe=E!==null?gt.get(E).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,pe);let ut=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await V0(D,ut,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,rt),D.deleteBuffer(zt),D.deleteSync(ut),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,W=null,j=0){C.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1]);let Z=Math.pow(2,-j),V=Math.floor(C.image.width*Z),rt=Math.floor(C.image.height*Z),H=W!==null?W.x:0,Rt=W!==null?W.y:0;I.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,H,Rt,V,rt),Et.unbindTexture()};let Mn=D.createFramebuffer(),gi=D.createFramebuffer();this.copyTextureToTexture=function(C,W,j=null,Z=null,V=0,rt=null){C.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1],W=arguments[2],rt=arguments[3]||0,j=null),rt===null&&(V!==0?(Us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=V,V=0):rt=0);let H,Rt,Lt,Vt,Xt,zt,pe,ut,jt,ee=C.isCompressedTexture?C.mipmaps[rt]:C.image;if(j!==null)H=j.max.x-j.min.x,Rt=j.max.y-j.min.y,Lt=j.isBox3?j.max.z-j.min.z:1,Vt=j.min.x,Xt=j.min.y,zt=j.isBox3?j.min.z:0;else{let Be=Math.pow(2,-V);H=Math.floor(ee.width*Be),Rt=Math.floor(ee.height*Be),C.isDataArrayTexture?Lt=ee.depth:C.isData3DTexture?Lt=Math.floor(ee.depth*Be):Lt=1,Vt=0,Xt=0,zt=0}Z!==null?(pe=Z.x,ut=Z.y,jt=Z.z):(pe=0,ut=0,jt=0);let qt=Bt.convert(W.format),Ut=Bt.convert(W.type),je;W.isData3DTexture?(I.setTexture3D(W,0),je=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),je=D.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),je=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let Qt=D.getParameter(D.UNPACK_ROW_LENGTH),xe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),dn=D.getParameter(D.UNPACK_SKIP_PIXELS),Ve=D.getParameter(D.UNPACK_SKIP_ROWS),an=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ee.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ee.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt);let we=C.isDataArrayTexture||C.isData3DTexture,yn=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let Be=gt.get(C),Jt=gt.get(W),Ge=gt.get(Be.__renderTarget),vi=gt.get(Jt.__renderTarget);Et.bindFramebuffer(D.READ_FRAMEBUFFER,Ge.__webglFramebuffer),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let Ln=0;Ln<Lt;Ln++)we&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gt.get(C).__webglTexture,V,zt+Ln),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gt.get(W).__webglTexture,rt,jt+Ln)),D.blitFramebuffer(Vt,Xt,H,Rt,pe,ut,H,Rt,D.DEPTH_BUFFER_BIT,D.NEAREST);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||gt.has(C)){let Be=gt.get(C),Jt=gt.get(W);Et.bindFramebuffer(D.READ_FRAMEBUFFER,Mn),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,gi);for(let Ge=0;Ge<Lt;Ge++)we?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.__webglTexture,V,zt+Ge):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Be.__webglTexture,V),yn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,rt,jt+Ge):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jt.__webglTexture,rt),V!==0?D.blitFramebuffer(Vt,Xt,H,Rt,pe,ut,H,Rt,D.COLOR_BUFFER_BIT,D.NEAREST):yn?D.copyTexSubImage3D(je,rt,pe,ut,jt+Ge,Vt,Xt,H,Rt):D.copyTexSubImage2D(je,rt,pe,ut,Vt,Xt,H,Rt);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else yn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(je,rt,pe,ut,jt,H,Rt,Lt,qt,Ut,ee.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(je,rt,pe,ut,jt,H,Rt,Lt,qt,ee.data):D.texSubImage3D(je,rt,pe,ut,jt,H,Rt,Lt,qt,Ut,ee):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,rt,pe,ut,H,Rt,qt,Ut,ee.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,rt,pe,ut,ee.width,ee.height,qt,ee.data):D.texSubImage2D(D.TEXTURE_2D,rt,pe,ut,H,Rt,qt,Ut,ee);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,dn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,an),rt===0&&W.generateMipmaps&&D.generateMipmap(je),Et.unbindTexture()},this.copyTextureToTexture3D=function(C,W,j=null,Z=null,V=0){return C.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Z=arguments[1]||null,C=arguments[2],W=arguments[3],V=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,W,j,Z,V)},this.initRenderTarget=function(C){gt.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),Et.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,Et.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var os={Right:{groundX:[-.419827,-.411314,-.401908,-.391305,-.379585,-.36706,-.35361,-.339383,-.324471,-.30884,-.293042,-.276632,-.25998,-.243023,-.22617,-.209324,-.192599,-.176124,-.160166,-.144627,-.12966,-.115334,-.101824,-.089048,-.077057,-.065874,-.055517,-.045945,-.037127,-.02914,-.021919,-.015482,-.009887,-.005086,-.00101,.002319,.004966,.006981,.008395,.009337,.009822,.009955,.009837,.009457,.008919,.008226,.007453,.006733,.005904,.005106,.004251,.003482,.002736,.002024,.001342,717e-6,137e-6,-402e-6,-899e-6,-.00134,-.00172,-.002022,-.002326,-.002552,-.00275,-.002918,-.003036,-.003148,-.003209,-.003263,-.003326,-.003297,-.003389,-.003405,-.003482,-.003567,-.003709,-.003871,-.004048,-.004276,-.004565,-.004836,-.005172,-.005508,-.005921,-.006293,-.006664,-.007027,-.007316,-.007582,-.007632,-.007676,-.007454,-.006952,-.006156,-.004813,-.003038,-573e-6,.002674,.00686,.012075],toeY:[.012526,.01845,.020534,.022223,.023438,.023968,.024001,.023516,.022565,.02127,.019692,.017968,.016159,.014329,.012602,.010992,.009576,.008417,.007603,.00713,.006967,.007122,.007403,.007763,.007995,.008108,.00806,.00784,.007459,.00698,.006435,.005824,.005184,.004495,.003836,.003154,.002508,.001878,.001297,733e-6,193e-6,-272e-6,-667e-6,-.001008,-.001319,-.001573,-.001785,-.00193,-.002052,-.0021,-.002135,-.002148,-.002109,-.002025,-.001917,-.001783,-.001627,-.00144,-.001258,-.001063,-846e-6,-624e-6,-38e-5,-163e-6,58e-6,261e-6,467e-6,68e-5,878e-6,.001066,.001252,.001439,.001622,.001796,.001971,.002178,.002413,.002664,.002928,.003214,.003481,.003745,.004038,.004306,.004573,.004811,.005025,.005219,.005349,.005461,.005575,.005574,.005573,.005571,.005611,.005665,.005848,.006269,.007057,.008362,.010424],padY:[.037187,.041062,.042105,.042851,.043295,.043301,.043004,.042403,.04155,.04055,.039439,.03835,.037333,.036425,.035655,.034975,.03434,.033699,.033026,.032261,.03134,.030316,.029091,.027747,.026244,.024636,.022958,.021243,.019448,.017698,.015944,.014213,.012532,.010884,.009341,.007869,.006496,.005249,.004117,.003109,.002235,.001495,902e-6,451e-6,101e-6,-153e-6,-308e-6,-36e-5,-355e-6,-285e-6,-165e-6,-12e-6,203e-6,456e-6,741e-6,.001043,.001365,.00172,.002088,.002463,.002869,.003286,.003717,.004152,.004582,.005013,.005453,.005892,.006317,.00674,.007171,.007588,.008021,.008448,.008885,.009332,.0098,.010288,.010785,.011317,.011871,.012442,.013067,.013705,.014411,.015148,.015937,.01679,.017705,.01871,.019809,.021027,.022368,.023841,.025476,.027136,.028891,.030595,.032214,.03379,.035501],wristY:[.055663,.057616,.058021,.0584,.058767,.059054,.059393,.059731,.060077,.060453,.060736,.061022,.061209,.061294,.061229,.06097,.060482,.059738,.058757,.05752,.056001,.054306,.052383,.050324,.048127,.045871,.043609,.041387,.039153,.037041,.034983,.033016,.03114,.029345,.027673,.026083,.02461,.023275,.022066,.020998,.020088,.019339,.018776,.018382,.018146,.018057,.018107,.018287,.018574,.018948,.019403,.019911,.020484,.02111,.021769,.022448,.023143,.023856,.024572,.025277,.025995,.026697,.027398,.028083,.028744,.029386,.030018,.030635,.031222,.031796,.032366,.032906,.033455,.033988,.034524,.03506,.035611,.036176,.03674,.037331,.037936,.038546,.039197,.039847,.040548,.04126,.042,.042775,.043579,.044429,.045329,.046282,.047292,.048356,.049492,.05057,.051628,.052547,.053293,.053904,.054531],armX:[-.089055,-.090381,-.090756,-.091027,-.091197,-.091245,-.091196,-.091025,-.090709,-.090215,-.089506,-.088532,-.087239,-.085578,-.083551,-.081115,-.078271,-.075053,-.07155,-.067765,-.063785,-.059676,-.055522,-.051372,-.047262,-.043297,-.03956,-.036083,-.032889,-.030133,-.027769,-.02585,-.024475,-.023603,-.023231,-.02336,-.023953,-.024972,-.026387,-.028091,-.030053,-.032186,-.034416,-.036746,-.039081,-.041407,-.043689,-.045864,-.048007,-.050049,-.052045,-.053923,-.055735,-.057476,-.059151,-.060749,-.062274,-.063746,-.065152,-.066491,-.067772,-.068987,-.070162,-.071263,-.072302,-.07329,-.074221,-.075094,-.075903,-.076658,-.07737,-.078019,-.078633,-.079203,-.079737,-.080233,-.080702,-.081145,-.081556,-.08195,-.082313,-.082646,-.082959,-.083231,-.08348,-.083685,-.083856,-.08398,-.084065,-.084106,-.084135,-.084134,-.084171,-.084277,-.084507,-.084875,-.085406,-.086048,-.086748,-.087496,-.088291],armY:[-.025943,-.020859,-.019166,-.01783,-.01694,-.01668,-.016944,-.017843,-.019384,-.021565,-.024342,-.027676,-.031515,-.035782,-.040289,-.044991,-.049775,-.054506,-.05903,-.063339,-.067345,-.071012,-.074305,-.077232,-.079813,-.082032,-.083898,-.085451,-.086731,-.087726,-.088503,-.089082,-.08947,-.089704,-.089801,-.089767,-.089611,-.089332,-.088925,-.088401,-.087754,-.086994,-.086136,-.085168,-.084123,-.083002,-.081824,-.080625,-.079368,-.078096,-.07678,-.075473,-.074145,-.072804,-.071449,-.070096,-.068745,-.067382,-.066024,-.064675,-.063331,-.062005,-.060673,-.059376,-.058106,-.056855,-.055633,-.05445,-.053316,-.052225,-.051164,-.050169,-.049202,-.048278,-.04739,-.046546,-.045728,-.044937,-.044187,-.043453,-.04276,-.042113,-.041494,-.040946,-.040434,-.040009,-.03965,-.039387,-.039205,-.039116,-.039054,-.039057,-.038977,-.038747,-.038242,-.037418,-.03619,-.034636,-.032843,-.030796,-.028437],bladeX:[-.01839,-.017367,-.016237,-.015006,-.013693,-.012315,-.010881,-.009395,-.007875,-.006332,-.004768,-.003197,-.001612,-28e-6,.001535,.003092,.004633,.006148,.007626,.009062,.010463,.011816,.013111,.014351,.015528,.01663,.017654,.018586,.019408,.02013,.020723,.021174,.021491,.021674,.021705,.021594,.021341,.020949,.02044,.019828,.019116,.018323,.017467,.016572,.015659,.014729,.013806,.012895,.012007,.011143,.010308,.009501,.008721,.007967,.007238,.006528,.005835,.005167,.004514,.003863,.00323,.002608,.001995,.001379,763e-6,144e-6,-484e-6,-.001141,-.001823,-.00255,-.003308,-.004106,-.00496,-.005864,-.00682,-.00782,-.008864,-.009941,-.01105,-.012181,-.01331,-.014433,-.015545,-.016623,-.017653,-.018615,-.019504,-.020302,-.021004,-.021591,-.022055,-.022385,-.022567,-.022607,-.022504,-.02223,-.021782,-.021173,-.020402,-.019482,-.01839],bladeY:[-.007507,-.007073,-.006557,-.005962,-.005296,-.004563,-.003769,-.002924,-.00204,-.001134,-239e-6,635e-6,.001477,.002268,.00298,.003611,.004155,.004606,.004963,.005221,.00539,.005468,.005473,.005402,.005261,.005064,.004825,.004545,.004219,.003866,.003497,.003096,.002674,.002244,.001802,.001357,92e-5,5e-4,114e-6,-235e-6,-521e-6,-737e-6,-865e-6,-898e-6,-836e-6,-68e-5,-436e-6,-118e-6,258e-6,681e-6,.001129,.001582,.002038,.002478,.002887,.003257,.00359,.003877,.004116,.004295,.004434,.00452,.00455,.004538,.004478,.004363,.004208,.004018,.003785,.003521,.003222,.002895,.002547,.002163,.001755,.001329,88e-5,409e-6,-87e-6,-609e-6,-.001153,-.001716,-.002297,-.002898,-.003515,-.004133,-.004761,-.005382,-.005987,-.006566,-.007098,-.007586,-.008019,-.008372,-.008638,-.008814,-.008899,-.008884,-.008776,-.008578,-.008277],dorsal:[3.48755,3.685743,3.779441,3.864681,3.940754,4.001005,4.047369,4.079666,4.097121,4.101743,4.093871,4.075894,4.051336,4.019963,3.985369,3.947787,3.907575,3.86465,3.8213,3.777026,3.730569,3.684967,3.639857,3.594793,3.550868,3.509077,3.469791,3.433829,3.399848,3.369245,3.340408,3.314434,3.289812,3.266745,3.244563,3.222266,3.200478,3.179144,3.157578,3.136531,3.115903,3.096122,3.077962,3.060238,3.044762,3.03122,3.01905,3.00844,2.999835,2.992455,2.986412,2.982117,2.978369,2.976162,2.974632,2.974302,2.974723,2.974815,2.975452,2.975827,2.976018,2.975146,2.97386,2.972053,2.969419,2.965629,2.96113,2.955955,2.950251,2.944202,2.93788,2.930938,2.923303,2.916445,2.909365,2.901823,2.894783,2.888639,2.882506,2.876808,2.871752,2.867243,2.863022,2.858944,2.855991,2.853583,2.852685,2.85234,2.853724,2.857997,2.864818,2.876335,2.893411,2.918238,2.952668,2.997689,3.056187,3.126351,3.207525,3.300533,3.406885],scap:[1.72216,1.733844,1.746945,1.76139,1.777116,1.793795,1.811434,1.830271,1.849944,1.870553,1.891945,1.913808,1.936462,1.959405,1.982318,2.005306,2.028175,2.050711,2.072764,2.094091,2.114876,2.134794,2.153916,2.172179,2.189573,2.205897,2.221217,2.235444,2.248212,2.259624,2.269705,2.277987,2.284403,2.289023,2.291762,2.292514,2.291237,2.287952,2.282914,2.276222,2.267994,2.258536,2.248172,2.237031,2.225356,2.213415,2.201436,2.189451,2.177518,2.165581,2.15374,2.142093,2.130421,2.118819,2.107312,2.095698,2.084362,2.073202,2.062208,2.051404,2.041127,2.031051,2.021401,2.01226,2.003485,1.995014,1.987002,1.979305,1.971813,1.964178,1.956755,1.949322,1.94164,1.933518,1.92496,1.916081,1.906773,1.89687,1.886152,1.874856,1.86302,1.85045,1.837332,1.82376,1.809809,1.795867,1.781709,1.767803,1.754435,1.741721,1.729964,1.719553,1.710621,1.703377,1.697894,1.694563,1.693695,1.695082,1.698792,1.704674,1.712961],elbow:[2.294209,2.138589,2.057312,1.974956,1.892738,1.816274,1.741974,1.672517,1.608929,1.550747,1.502756,1.460621,1.427223,1.401857,1.385335,1.377338,1.377875,1.386755,1.403046,1.426212,1.456104,1.490709,1.530279,1.57305,1.618722,1.665693,1.712707,1.758695,1.803802,1.845166,1.883747,1.918201,1.947615,1.972379,1.991755,2.006349,2.016181,2.021486,2.023097,2.021813,2.018223,2.01316,2.007126,2.000664,1.994543,1.989059,1.984485,1.980891,1.978199,1.976715,1.976083,1.976426,1.977406,1.978848,1.980824,1.983263,1.98626,1.989671,1.993573,1.997958,2.002746,2.008137,2.014071,2.020667,2.028185,2.036435,2.04528,2.055048,2.065556,2.076769,2.088646,2.100997,2.114727,2.128198,2.142601,2.157755,2.173551,2.189658,2.206495,2.223892,2.242511,2.261798,2.282287,2.304335,2.32789,2.353081,2.379733,2.408595,2.438578,2.470208,2.500828,2.532053,2.559099,2.579737,2.590855,2.589189,2.573176,2.542811,2.499736,2.44323,2.372579]},Left:{groundX:[-.425048,-.417584,-.408342,-.397879,-.386312,-.373778,-.3604,-.346117,-.331134,-.315359,-.29944,-.282926,-.266103,-.248782,-.23154,-.214276,-.19705,-.180327,-.164128,-.148432,-.133508,-.119234,-.105876,-.093198,-.081322,-.070314,-.060108,-.050777,-.04226,-.034669,-.027979,-.022077,-.016996,-.012785,-.00927,-.006467,-.004339,-.002673,-.001507,-787e-6,-314e-6,-61e-6,-62e-6,-169e-6,-342e-6,-636e-6,-968e-6,-.001256,-.001612,-.001945,-.002263,-.002562,-.002812,-.003043,-.003292,-.003454,-.003573,-.003738,-.003856,-.003891,-.003963,-.00404,-.004043,-.004026,-.004004,-.003951,-.003876,-.003819,-.003736,-.003607,-.003539,-.003395,-.003289,-.00316,-.003097,-.00306,-.003064,-.003057,-.0031,-.003258,-.003397,-.003578,-.003841,-.00411,-.004432,-.004704,-.004949,-.005187,-.005236,-.005198,-.004897,-.004458,-.003575,-.00236,-878e-6,.001106,.003521,.006259,.009447,.013431,.01848],toeY:[.011932,.019815,.022512,.024633,.02613,.026829,.026894,.026344,.025283,.023761,.02196,.01993,.017818,.015679,.013701,.012032,.010732,.009861,.009355,.009217,.009316,.00949,.009736,.009957,.010059,.010006,.009772,.009409,.008852,.008137,.007183,.006187,.005167,.004048,.002981,.001942,949e-6,93e-6,-673e-6,-.001316,-.001818,-.002191,-.002505,-.002697,-.002838,-.002929,-.002936,-.002896,-.002814,-.002716,-.00257,-.002391,-.002207,-.002026,-.001833,-.001605,-.001394,-.001186,-976e-6,-761e-6,-565e-6,-357e-6,-158e-6,3e-5,23e-5,429e-6,63e-5,813e-6,.001012,.001188,.001351,.001519,.001676,.001828,.001963,.002103,.002232,.002359,.002498,.00263,.002757,.002905,.003029,.003173,.003301,.003396,.00346,.003493,.003469,.003364,.003155,.002807,.002326,.001784,.001334,948e-6,82e-5,.001359,.002691,.004802,.007668],padY:[.035423,.040047,.04116,.0419,.042287,.042233,.041885,.041244,.040406,.039431,.038456,.037501,.036662,.03596,.035419,.035089,.034901,.034815,.034718,.034615,.034396,.03395,.033355,.032562,.031547,.030334,.028896,.027358,.025641,.02383,.021852,.019876,.017886,.015892,.01398,.01212,.010373,.008815,.007408,.006169,.005141,.004307,.003648,.003154,.002811,.002602,.002515,.002538,.002645,.002822,.003062,.003355,.003686,.004049,.004438,.00485,.005266,.005687,.006115,.00655,.00698,.007408,.007841,.008267,.008692,.009106,.009512,.009904,.010292,.010668,.011021,.011364,.011692,.012015,.012333,.012651,.012959,.013268,.013595,.013938,.014297,.014685,.015092,.015553,.016051,.016565,.017126,.017726,.018352,.019012,.019679,.020362,.021002,.021724,.022635,.023602,.024736,.026245,.028082,.030099,.032228],wristY:[.055093,.05813,.058804,.05936,.059829,.060155,.06045,.060719,.060951,.061161,.061317,.061444,.061526,.061534,.06142,.061231,.0609,.060422,.059745,.05893,.057932,.056669,.055287,.053739,.052013,.050172,.048193,.046209,.044124,.042032,.039842,.03771,.035617,.033574,.031633,.029767,.028045,.026514,.025144,.023941,.022979,.022218,.021658,.021284,.021085,.021051,.021169,.021425,.021803,.022263,.022805,.023416,.024074,.024769,.025495,.026236,.026975,.02772,.028462,.029197,.029918,.030623,.031317,.031987,.032642,.033271,.033878,.03446,.035022,.035553,.036055,.036533,.036985,.037421,.037847,.038266,.038667,.039061,.039466,.03988,.040301,.040741,.041191,.041681,.042193,.042703,.043237,.043784,.044329,.044872,.045382,.045852,.046241,.04665,.047179,.047703,.048305,.049189,.0503,.05152,.052777],armX:[-.08932,-.090629,-.090972,-.091207,-.09134,-.091359,-.091276,-.091071,-.090712,-.090156,-.089374,-.088295,-.086882,-.085043,-.082797,-.080122,-.07698,-.073492,-.069663,-.065544,-.061282,-.056847,-.052493,-.048152,-.043953,-.040007,-.036337,-.033056,-.030156,-.027768,-.025873,-.024492,-.023637,-.023348,-.023548,-.024212,-.025321,-.026752,-.02849,-.030484,-.032599,-.034799,-.037078,-.039342,-.041558,-.043754,-.045889,-.047915,-.049899,-.051794,-.053616,-.05537,-.057051,-.058677,-.060262,-.061772,-.063219,-.064643,-.066011,-.067306,-.068566,-.069781,-.070932,-.07202,-.073059,-.074035,-.074949,-.075807,-.076602,-.077333,-.078015,-.078632,-.0792,-.079717,-.080199,-.080646,-.081053,-.081435,-.081793,-.082132,-.082448,-.082747,-.083021,-.08328,-.083512,-.083708,-.083879,-.084005,-.084097,-.08415,-.084175,-.084156,-.084126,-.084153,-.084309,-.084583,-.085016,-.085651,-.086422,-.087256,-.088105],armY:[-.025016,-.019755,-.01811,-.016887,-.016151,-.016044,-.016509,-.017608,-.019371,-.021812,-.024822,-.028424,-.032487,-.037035,-.041816,-.046737,-.051749,-.056593,-.061245,-.065635,-.069631,-.073296,-.076475,-.07928,-.081682,-.083686,-.085344,-.086667,-.087718,-.088503,-.089076,-.089465,-.089695,-.089771,-.089718,-.089541,-.089234,-.088816,-.088274,-.087605,-.08684,-.085982,-.085024,-.084,-.082927,-.081789,-.08061,-.079423,-.078192,-.07695,-.075692,-.074418,-.073137,-.07184,-.070515,-.069196,-.067877,-.066522,-.065165,-.063826,-.062471,-.061111,-.059771,-.058455,-.057151,-.055881,-.054649,-.053453,-.052308,-.051219,-.050176,-.049203,-.048283,-.047425,-.046606,-.045827,-.045103,-.04441,-.043747,-.043107,-.0425,-.041915,-.04137,-.040845,-.04037,-.03996,-.039599,-.039333,-.039134,-.039022,-.038967,-.039009,-.039073,-.039014,-.038676,-.038074,-.037096,-.035607,-.033692,-.03147,-.029006],bladeX:[-.016742,-.015704,-.014552,-.013311,-.011982,-.010581,-.009134,-.007661,-.006178,-.004674,-.003176,-.001705,-242e-6,.001198,.002607,.003979,.005311,.006598,.007844,.009051,.010214,.011324,.012389,.013405,.014355,.015247,.01608,.016827,.017498,.018068,.018547,.018933,.019194,.019341,.019375,.019284,.019063,.018738,.018298,.01775,.017113,.016398,.015612,.014774,.013904,.013012,.012121,.011236,.01036,.009516,.008694,.007903,.007153,.006435,.005748,.0051,.004483,.003903,.00336,.002839,.002332,.001846,.001383,911e-6,439e-6,-36e-6,-535e-6,-.001064,-.001625,-.002225,-.002869,-.003565,-.004321,-.00513,-.00599,-.0069,-.007868,-.008869,-.009898,-.010945,-.012009,-.013064,-.014108,-.015114,-.016077,-.016987,-.01783,-.018588,-.019257,-.019826,-.020276,-.020605,-.020803,-.020852,-.020763,-.020519,-.020101,-.019508,-.018752,-.017829,-.016742],bladeY:[-.006932,-.006591,-.006171,-.005673,-.005098,-.004455,-.003753,-.00299,-.002193,-.001383,-571e-6,228e-6,988e-6,.001693,.002339,.002909,.003401,.003799,.004099,.004305,.004423,.004449,.004396,.004262,.004057,.003789,.003459,.003083,.00266,.002192,.001695,.001166,616e-6,56e-6,-512e-6,-.001069,-.00161,-.002117,-.002576,-.002973,-.003291,-.003514,-.003624,-.003628,-.003517,-.003291,-.002955,-.002523,-.002014,-.001442,-831e-6,-196e-6,441e-6,.001063,.001665,.002236,.002761,.003238,.003661,.004036,.004351,.004607,.00481,.004964,.005061,.00511,.005115,.005072,.004997,.00488,.004721,.004534,.004313,.004068,.003789,.003476,.003132,.002746,.002332,.001874,.001385,86e-5,297e-6,-291e-6,-905e-6,-.00154,-.002191,-.00284,-.003478,-.004095,-.004677,-.005206,-.00567,-.006047,-.006342,-.006544,-.006646,-.006654,-.006561,-.006376,-.006102],dorsal:[3.490104,3.662005,3.742599,3.814894,3.877961,3.928562,3.967582,3.993719,4.008991,4.013198,4.008889,3.995019,3.973535,3.945567,3.912528,3.875787,3.835422,3.794596,3.754479,3.71603,3.678678,3.641344,3.60623,3.572071,3.537792,3.50527,3.474078,3.445768,3.418298,3.393031,3.368129,3.344959,3.323258,3.302993,3.283335,3.263959,3.245753,3.228119,3.21042,3.192181,3.176105,3.160206,3.145152,3.131012,3.118019,3.10603,3.095294,3.086289,3.078952,3.072103,3.066393,3.061805,3.058119,3.055154,3.052562,3.050251,3.048175,3.04613,3.044227,3.042229,3.039831,3.03683,3.033585,3.029599,3.025049,3.019988,3.014486,3.008636,3.00207,2.99445,2.986768,2.979197,2.970621,2.962034,2.953717,2.945578,2.937377,2.92979,2.922419,2.915054,2.908053,2.901985,2.896676,2.891888,2.888074,2.885584,2.884517,2.884765,2.88648,2.891567,2.9006,2.914719,2.932988,2.958814,2.993256,3.036835,3.092506,3.158357,3.234369,3.318696,3.413576],scap:[1.681805,1.695141,1.710039,1.726277,1.743988,1.763003,1.782948,1.80377,1.825527,1.847953,1.870892,1.894225,1.917935,1.941876,1.965951,1.989794,2.013516,2.036844,2.059751,2.082294,2.104093,2.125172,2.145624,2.165146,2.183578,2.20103,2.217176,2.231899,2.245159,2.256693,2.266398,2.274425,2.280304,2.28411,2.285839,2.285488,2.28292,2.278507,2.272144,2.264065,2.25442,2.243442,2.231587,2.218796,2.205213,2.191218,2.177138,2.162804,2.148122,2.133438,2.11872,2.10415,2.089413,2.074734,2.060165,2.04582,2.031645,2.01777,2.00443,1.991584,1.979081,1.967096,1.955643,1.944603,1.934092,1.923976,1.914179,1.904739,1.895533,1.886359,1.877382,1.868566,1.859661,1.850653,1.841477,1.832121,1.822525,1.812602,1.802604,1.792327,1.781709,1.77101,1.760056,1.748992,1.737862,1.726733,1.715791,1.705241,1.695144,1.685745,1.677204,1.669809,1.663798,1.659254,1.656426,1.655526,1.656667,1.659845,1.66538,1.673041,1.68267],elbow:[2.214443,2.071953,1.996234,1.920039,1.844667,1.773104,1.704835,1.640018,1.580473,1.526104,1.480938,1.442045,1.410802,1.386655,1.371565,1.363765,1.363774,1.371187,1.385822,1.406278,1.432363,1.464607,1.499924,1.538696,1.580188,1.622718,1.666046,1.707614,1.748223,1.78551,1.820532,1.850959,1.876828,1.897739,1.913643,1.925362,1.932398,1.935436,1.935356,1.932825,1.928136,1.922405,1.916011,1.909678,1.903829,1.898543,1.894111,1.890656,1.887906,1.88639,1.885654,1.885632,1.886267,1.887394,1.889121,1.891359,1.894194,1.897619,1.90152,1.905947,1.911079,1.916994,1.923407,1.930667,1.938648,1.947497,1.95713,1.967696,1.979173,1.991411,2.004831,2.018612,2.033526,2.049031,2.06535,2.082265,2.100091,2.118042,2.136715,2.156668,2.176852,2.19774,2.219953,2.242842,2.267171,2.292363,2.318368,2.346253,2.374009,2.40229,2.429076,2.455539,2.478014,2.493972,2.50075,2.496361,2.478773,2.447919,2.404828,2.350293,2.283301]},foreDuty:.6368161722442759,hind:{hip:[2.04568,2.057768,2.061703,2.070038,2.091251,2.105738,2.108671,2.109055,2.121884,2.125843,2.127939,2.132376,2.137122,2.149931,2.149172,2.151352,2.152845,2.147172,2.144468,2.152953,2.158474,2.162328,2.168162,2.172152,2.178859,2.182353,2.19504,2.201383,2.207204,2.228487,2.237343,2.239497,2.268057,2.279891,2.309838,2.329769,2.350379,2.363851,2.387349,2.420131,2.440916,2.450776,2.459004,2.460173,2.441344,2.42286,2.414709,2.387814,2.354646,2.31889,2.274224,2.232601,2.201967,2.188788,2.16481,2.146722,2.114905,2.094415,2.077924,2.054498,2.046407,2.03615,2.015487,2.024814,2.031704],knee:[2.291986,2.246961,2.188936,2.151468,2.127096,2.102828,2.079389,2.056891,2.05276,2.031679,2.004549,1.970594,1.935802,1.903031,1.871324,1.84133,1.825176,1.815447,1.789344,1.757615,1.724281,1.686124,1.651714,1.6296,1.606871,1.591901,1.572414,1.55346,1.532265,1.511353,1.497137,1.493295,1.478901,1.460278,1.438712,1.42306,1.395061,1.370721,1.345931,1.320975,1.301845,1.288059,1.303335,1.330267,1.322288,1.302543,1.280315,1.259411,1.245122,1.252467,1.297296,1.383364,1.510737,1.651037,1.80205,1.937324,2.032877,2.097824,2.133474,2.170459,2.214251,2.265983,2.291587,2.309783,2.282234],ankle:[2.28306,2.26263,2.241184,2.220099,2.216544,2.215638,2.206293,2.207851,2.208892,2.211216,2.20379,2.179706,2.158528,2.143284,2.123167,2.100526,2.08029,2.069529,2.068386,2.060956,2.04625,2.032516,2.028938,2.042354,2.05232,2.060667,2.065407,2.068666,2.066975,2.059926,2.045165,2.032791,2.034858,2.036249,2.040142,2.049921,2.065314,2.087064,2.099486,2.110068,2.133071,2.175338,2.230686,2.28223,2.288978,2.237273,2.121241,1.992627,1.868764,1.77263,1.7193,1.700584,1.697527,1.716915,1.768701,1.847257,1.915362,1.969507,1.999586,2.03808,2.122793,2.21138,2.284267,2.342923,2.311432]},hindDuty:.6961923728914025};var Ns=i=>Math.min(1,Math.max(0,i)),fi=i=>Ns(i)**2*(3-2*Ns(i)),po=(i,t,e)=>i+e*(t-i),Ax=2*Math.PI,Ex=i=>i.reduce((t,e)=>t+e,0)/i.length,Cx=.965,Fs=3.07,ti=Cx*Fs,Cu=[.175,.675,0,.5];function ma(i,t){let e=i.length-1,n=Ns(t)*e,s=Math.floor(n);return s<e?po(i[s],i[s+1],n-s):i[e]}function Rx(i,t){let e=t-Math.floor(t);return ma(i,e)+(i[0]-i.at(-1))*.5*(fi((e-.9)*10)-fi((.1-e)*10))}function ga(i){let s=Fs-.08;return i=Math.min(s,Math.max(0,i)),i<.755?.593*i*i/(2*.755):i>s-.86?.593*(s-.5*(.86+.755)-(s-i)**2/(2*.86)):.593*(i-.5*.755)}var Px=[os.Right,os.Left],Ix=os.hind,va=[1-os.foreDuty,1-os.foreDuty,1-os.hindDuty,1-os.hindDuty],bd=(i,t)=>t<0?0:t>1?ga(Fs):ga(Cu[i]+t+.5*(1+va[i])),vr=(i,t)=>Rx(i,t)-Ex(i);function Lx(i,t){let e=va[0],n=Ns(t/e),s=Math.sin(Math.PI*n),r=ma(i.groundX,e),o=Ns((ma(i.groundX,n*e)-i.groundX[0])/(r-i.groundX[0])),a=po(o,fi(o),.43),l=g=>ma(g,n*e)-po(g[0],ma(g,e),n),c=Math.max(0,1.1*l(i.toeY)+.85*l(i.padY)+.84*l(i.wristY))*fi(n/.135)*fi((1-n)/.2)+.054*s**1.38,u=s*(.082+.398*vr(i.dorsal,t)),d=1.2*vr(i.armX,t)+.73*vr(i.bladeX,t),f=.57*vr(i.armY,t)+.026*s;return{dist:a,lift:c,curl:u,jointZ:d,jointY:f,blade:.19*vr(i.scap,t),shoulder:2.15*vr(i.bladeY,t)}}function Dx(i){let t=va[2],e=Ns(i/t),n=Math.sin(Math.PI*e),s=i+os.hindDuty,[r,o,a]=["hip","knee","ankle"].map(h=>vr(Ix[h],s)),l=Math.max(0,-a+.08);return{dist:Ns(fi(e)+.052*(o-r)*n),lift:n*(.052+l*.1),curl:n*(.08-.42*a+.24*r),jointZ:-.13*r+.067*o-.055*a,jointY:-.052*o+.018*r+.028*n,blade:.13*r,shoulder:.052*a}}function Ic(i){let t=Ns(i/ti)*Fs,e=fi(t/.41)*fi((Fs-t)/.45),n=ga(t),s=Cu.map((o,a)=>{let l=t-o,h=Math.floor(l),c=l-h,u=a<2?Lx(Px[a],c):Dx(c),d=bd(a,h-1),f=bd(a,h),g=Math.min(1,Math.max(0,(f-d)/.55)),x=po(d,f,u.dist)-n,m=fi((l+.27)/.26)*fi((2+va[a]+.33-l)/.33)*fi(t/.16)*fi((Fs-t)/.115),p=g*u.lift,b=g*u.curl;return{z:x,dy:p,twist:b,phase:c,contact:c>=va[a]||!g,dz:a<2?po(x*.682,u.jointZ*m+.43*x,.46):po(x*.6,u.jointZ*m+.32*x,.64),jy:u.jointY*m,blade:u.blade*m,y:u.shoulder*m}}),r=Ax*(t-Cu[0]);return{limbs:s,walk:e,at:n,u:t,angle:r,side:.019*e*Math.sin(r+.78),chest:e*(.011*Math.cos(r*2-2.6)-.017),head:e*(.015*Math.cos(r*2-2.2)-.027),nod:e*(.071-.029*Math.cos(r*2-3.3))}}function Md(i){let t=new Pe;t.name="\u8E66\u8E66\u7684\u638C\u5370\u68B3",t.visible=!1,i.add(t);let e=(v,w=.56,T=0)=>new jn({color:v,roughness:w,metalness:T}),n=e(14064222),s=e(2390390,.45),r=e(16770228),o=e(14986082,.36,.42),a=e(1395013,.78),l=e(15386519,.8),h=new Ai(1,24,16);function c(v,w,T=0,S=0,E=0){let y=new te(v,w);return y.position.set(T,S,E),t.add(y),y}function u(v,w,T,S,E,y,M){let R=c(h,v,w,T,S);return R.scale.set(E,y,M),R}function d(v,w){let T=new es(w.map(([S,E])=>new St(S,E)),64);return T.scale(1,1,.073/.106),c(T,v)}d(a,[[0,.044],[.077,.044],[.09,.045],[.098,.049],[.098,.054]]),d(n,[[.09,.046],[.099,.047],[.104,.05],[.106,.055],[.106,.063],[.104,.068],[.098,.072],[.081,.074],[.04,.075],[0,.075]]),d(o,[[.1059,.055],[.10635,.0556],[.10635,.0575],[.1059,.058]]),d(s,[[.105,.065],[.1054,.067],[.103,.071],[.098,.075],[.09,.078],[.079,.081],[.068,.083],[.043,.0855],[0,.087]]),d(r,[[.034,.086],[.033,.087],[.031,.0877],[.023,.088],[0,.0882]]),u(s,-.005,.088,0,.01,.0016,.013);for(let v of[-1,1])u(s,-.009,.088,v*.008,.007,.0015,.007),u(s,.013,.088,v*.0062,.0064,.0016,.0047),u(s,.004,.088,v*.017,.0055,.0015,.0041).rotation.y=v*.46;let f=new Pe;t.add(f),f.position.set(-.071,.064,-.007),f.quaternion.setFromUnitVectors(new F(0,1,0),new F(-1,.34,-.15).normalize());function g(v,w){let T=new es(w.map(([S,E])=>new St(E,S)),36);f.add(new te(T,v))}g(n,[[0,0],[.006,.012],[.02,.016],[.049,.018],[.079,.016],[.107,.018],[.138,.021],[.169,.025],[.195,.026],[.212,.024],[.222,.019],[.229,.011],[.232,0]]),g(s,[[.033,.017],[.035,.019],[.039,.02],[.058,.019],[.063,.017],[.064,.016]]),g(o,[[.054,.018],[.055,.0197],[.058,.0196],[.059,.018]]),g(s,[[.188,.025],[.19,.0262],[.195,.0266],[.199,.0261],[.201,.025]]);let x=[];for(let v=-5;v<=5;v++)for(let w=-7;w<=7;w++){let T=(w+.5*(v%2))*.0126,S=v*.0109;(T/.086)**2+(S/.055)**2<=1&&x.push([T,S])}let m=new es([[0,0],[.0018,4e-4],[.0025,.0015],[.0026,.0028],[.002,.0042],[.00195,.018],[.00285,.0445],[.00285,.046],[0,.046]].map(v=>new St(...v)),10),p=new ts(m,l,x.length),b=new qe,_=new F(0,1,0);return x.forEach(([v,w],T)=>{b.position.set(v*1.06,0,w*1.06),b.quaternion.setFromUnitVectors(_,new F(-v*.06,.044,-w*.06).normalize()),b.updateMatrix(),p.setMatrixAt(T,b.matrix),p.setColorAt(T,new se().setScalar(.91+.08*Math.sin(T*17.2)))}),t.add(p),t}var as=Math.PI,Iu=as*2,Dc=i=>Math.max(0,Math.min(1,i)),vn=(i,t,e)=>{let n=Dc((i-t)/(e-t));return n*n*(3-2*n)},Ru=(i,t,e)=>i+(t-i)*e,Lu={tuna:["#497d82","#16454c","TUNA","\u9BAA\u9B5A","#c97755"],chicken:["#d59b4d","#853d24","CHICKEN","\u5AE9\u96DE","#dd9b66"],salmon:["#cb6850","#823938","SALMON","\u9BAD\u9B5A","#e87b51"]};function Ux(i){let[t,e,n,s]=Lu[i],r=document.createElement("canvas");r.width=1800,r.height=300;let o=r.getContext("2d"),a="#fff1d0";o.fillStyle=t,o.fillRect(0,0,1800,300),o.fillStyle=e,o.fillRect(0,8,1800,8),o.fillRect(0,284,1800,8),o.strokeStyle="#ffffff28",o.lineWidth=4;for(let h=0;h<8;h++){o.beginPath();for(let c=0;c<24;c++)o.arc(c*80-h%2*40,35+h*35,40,as,0);o.stroke()}o.textAlign="center";for(let h=300;h<1800;h+=600){o.save(),o.translate(h,150),o.fillStyle=a,o.strokeStyle=e,o.lineWidth=5,o.beginPath(),o.roundRect(-259,-107,518,214,93),o.fill(),o.stroke(),o.fillStyle=e,o.beginPath(),o.moveTo(-205,-11),o.lineTo(-206,-67),o.quadraticCurveTo(-196,-76,-156,-46),o.quadraticCurveTo(-134,-53,-111,-46),o.quadraticCurveTo(-68,-76,-63,-67),o.lineTo(-65,-11),o.bezierCurveTo(-12,93,-256,93,-205,-11),o.fill(),o.strokeStyle=a,o.lineCap="round",o.lineWidth=6;for(let c of[-165,-101])o.beginPath(),o.moveTo(c-12,5),o.quadraticCurveTo(c,15,c+12,4),o.stroke();o.fillStyle=a,o.beginPath(),o.ellipse(-133,23,7,4,0,0,Iu),o.fill(),o.fillStyle=e,o.font='bold 84px "PingFang TC","Microsoft JhengHei",sans-serif',o.fillText("\u8E66\u8E66",85,6),o.font="bold 31px Georgia,serif",o.fillText(s+"  \xB7  "+n,85,59),o.restore()}let l=new sr(r);return l.wrapS=kn,l.anisotropy=4,l}var xa=`
uniform float time;
varying vec3 P,N,V;
varying vec2 U;
void main(){
 P=position;U=uv;
 N=mat3(modelMatrix)*normal;
 vec4 w=modelMatrix*vec4(position,1.);
 V=cameraPosition-w.xyz;
 gl_Position=projectionMatrix*viewMatrix*w;
}`,Fx=`
varying vec3 P,N,V;
varying vec2 U;
uniform float time,fill,bite,shade,wet;
float grain(vec2 p){vec3 h=fract(p.xyx*.1031);h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
float sq(float x){return x*x;}
float gauss(float x){return exp(-x*x);}
float soft(float a,float b,float x){return smoothstep(a,b,x);}
vec3 key=vec3(-.58,.718,.382);
float windowPane(vec3 r){
  vec2 a=r.xy/(.25+abs(r.z));
  vec2 e=abs(a-vec2(-.92,.64));
  return soft(.18,.62,r.z)*(1.-soft(.30,.42,e.x))*(1.-soft(.36,.51,e.y))*soft(.007,.05,e.x)*soft(.016,.06,e.y);
}
`;function Ci(i,t,e=xa,n={}){return new le({uniforms:i,vertexShader:e,fragmentShader:Fx+t,...n})}function Gn(i,t,e,n=0,s=0,r=0){let o=new te(t,e);return o.position.set(n,s,r),i.add(o),o}function Du(i,t,e,n=100){return Gn(i,new es(t.map(([s,r])=>new St(s,r)),n),e)}function Lc(i,t,e,n,s){let r=Gn(i,new ar(e,s,9,76),t,0,n,0);return r.rotation.x=-as/2,r}var Nx=`
float pad(vec2 p,vec2 size){float d=length(p/size);return 1.-soft(.88,1.05,d);}
void main(){
 float a=atan(P.x,P.z),r=length(P.xz),y=P.y;
 float inside=1.-soft(.239,.253,r);
 float glaze=soft(.012,.026,y)*(1.-soft(.127,.142,y))*(1.-inside);
 float band=soft(.025,.041,y)*(1.-soft(.108,.123,y));
 vec3 tangent=vec3(cos(a),0.,-sin(a));
 vec3 n=normalize(N+.035*glaze*band*sin(a*48.)*tangent);
 vec3 v=normalize(V),refl=reflect(-v,n);
 vec2 st=vec2(a*517.,y*2020.);
 float rnd=grain(floor(st));
 float fleck=soft(.984,.998,rnd)*(1.-soft(.22,.5,length(fract(st)-.5)));
 vec3 body=mix(vec3(.493,.665,.590),vec3(.42,.631,.641),wet);
 body*=.97+.04*sin(79.*y)+.021*cos(48.*a)*band+.015*sin(700.*y+sin(4.*a));
 vec3 ivory=vec3(.996,.945,.834);
 vec3 c=mix(ivory,body,glaze);
 // A slip-painted paw print and a pair of thin glaze lines.
 vec2 q=vec2((fract((a+.29)*.477465+.5)-.5)*.531,y-.071);
 float mark=pad(vec2(q.x,q.y+.007-abs(q.x)*.24),vec2(.015,.0105));
 mark+=pad(q-vec2(-.016,.008),vec2(.005,.0066));
 mark+=pad(q-vec2(-.006,.015),vec2(.005,.0076));
 mark+=pad(q-vec2(.006,.015),vec2(.005,.0076));
 mark+=pad(q-vec2(.016,.008),vec2(.005,.0066));
 c=mix(c,ivory,glaze*clamp(mark+.82*gauss((y-.111)*505.)+.63*gauss((y-.116)*805.),0.,1.));
 c=mix(c,vec3(.66,.465,.28),.75*gauss((y-.137+.00042*sin(a*6.))*750.)*(1.-inside));
 c*=1.-.26*fleck-.020*(rnd-.5);
 float ao=.54+.46*soft(.0,.058,y);
 ao*=1.-inside*(.06+.26*gauss((r-.185)*13.))*(1.-soft(.04,.15,y));
 ao*=1.-shade*(.15+.32*soft(-.12,.225,-P.z))*soft(.036,.17,y);
 ao*=1.-(.35*soft(.001,.09,fill))*(1.-soft(.165,.227,r))*(1.-soft(.06,.117,y));
 vec3 diffuse=c*(.68+.32*dot(n,key)*vec3(1.,1.03,1.07)+.091*max(0.,-n.y));
 float gloss=.23*windowPane(refl)+.215*pow(max(0.,dot(refl,key)),48.)+.083*gauss((refl.y-.56)*6.);
 float fres=pow(1.-clamp(dot(v,n),0.,1.),4.);
 gl_FragColor=vec4(diffuse*ao+(.105*fres+gloss)*vec3(1.,.96,.87)*ao,1.);
}`,zx=`
void main(){
 vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
 float a=atan(r.x,r.z),y=r.y;
 float horizon=.47+.21*soft(-.29,.25,y)+.08*sin(a*4.)+.045*cos(a*9.);
 float bands=.26*gauss((sin(a+.69))/.24)-.21*gauss((sin(a-.15))/.22)+.29*gauss((sin(a+1.48))/.126);
 float brushed=(grain(floor(vec2(P.x*200.,(length(P.xz)+P.y)*4100.)))-.5)*.066;
 float light=horizon+bands+.37*windowPane(r)+.16*gauss((y-.42)*6.)+brushed;
 float ambient=.84+.15*n.y+.05*n.z;
 gl_FragColor=vec4(light*ambient*vec3(1.,.958,.858)+.069*pow(1.-clamp(dot(v,n),0.,1.),4.),1.);
}`,Bx=`
uniform sampler2D printMap;
void main(){
 vec3 n=normalize(N);
 vec3 v=normalize(V),r=reflect(-v,n);
 vec3 paper=texture2D(printMap,vec2(U.x-.098,U.y)).rgb;
 float printLight=.684+.33*dot(n,key)+.021*(grain(floor(U*vec2(1400.,286.)))-.5);
 float spec=.15*gauss((r.x+.68)*9.)+.10*windowPane(r);
 gl_FragColor=vec4(paper*printLight+spec,1.);
}`,Pu=`
uniform vec3 gravy;
void main(){
 float rad=length(P.xz)*.20;
 vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
 float light=.82+.21*dot(n,key);
 vec3 c=gravy*light*(.978+.05*sin(125.*P.x)*sin(85.*P.z)+.045*sin(68.*P.x+42.*P.y)*cos(58.*P.z));
 float gloss=.15*windowPane(r)+.32*pow(max(0.,dot(r,key)),32.);
 gl_FragColor=vec4((c+gloss)*(1.-.31*shade)*(1.-.28*soft(.17,.22,rad)),1.);
}`,Ox=`
varying vec3 P,N,V;
varying vec2 U;
varying vec3 tone;
void main(){
 U=uv;P=position;tone=instanceColor;
 mat3 m=mat3(instanceMatrix);
 vec3 n=mix(normal,normalize(position),.67)/max(vec3(1.e-12),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
 N=mat3(modelMatrix)*m*n;
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);
 V=cameraPosition-w.xyz;
 gl_Position=projectionMatrix*viewMatrix*w;
}`,kx=`
varying vec3 tone;
void main(){
 vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
 float light=.724+.30*dot(n,key);
 float fibers=sin(P.x*19.+P.z*3.+sin(P.y*3.3+P.z));
 float gloss=.45*pow(max(0.,dot(r,key)),22.)+.12*windowPane(r);
 vec3 c=tone*(light+.056*fibers+.048*(grain(P.xz*99.)-.5))+gloss*vec3(1.,.93,.81);
 gl_FragColor=vec4(c*(1.-.27*shade),1.);
}`,Vx=`
void main(){
 vec3 v=normalize(V);
 vec2 p=P.xz;
 float d=length(p);
 float t=time-3.4;
 float phase=fract(5.*d-1.72*t);
 float wave=sin(65.*d-10.*time)*.012;
 wave+=.13*(1.-soft(1.92,2.34,time))*gauss((phase-.51)*13.);
 wave+=.30*bite*gauss((d-.047)*89.);
 wave+=.082*soft(-.16,.04,t)*(gauss((phase-.49)*9.)-.78*gauss((phase-.65)*12.));
 vec2 slope=wave*p/max(.001,d)+.015*vec2(sin(p.y*96.+time),sin(p.x*73.+time*.9));
 vec3 n=normalize(vec3(slope.x,1.,slope.y));
 vec3 r=reflect(-v,n);
 float fres=pow(1.-clamp(abs(dot(v,n)),.0,1.),3.);
 // A broad window and muntins, broken by the moving capillary waves.
 vec2 pane=vec2((r.x-.32)*1.70,(r.y-.34)*3.2);
 float glow=(1.-soft(.16,.26,abs(pane.x)))*(1.-soft(.40,.72,abs(pane.y)));
 glow*=.21+.79*soft(.013,.025,abs(pane.x+.018))*soft(.02,.05,abs(pane.y-.12));
 float edge=soft(.965,.998,2.*length(U-.5));
 float shine=.64*glow+.28*gauss((phase-.50)*11.)+.38*edge;
 vec3 c=mix(vec3(.50,.677,.69),vec3(.22,.379,.42),fres+.075);
 c+=.11*sin(30.*d-1.2*time)*.21+.08*glow+.13*edge;
 c=mix(c,vec3(1.,.98,.91),min(.96,shine*.88));
 gl_FragColor=vec4(c*(1.-.29*shade),min(.93,.46+.34*fres+.31*shine));
}`;function Gx(i,t){let e=new Pe,n=new Pe;i.add(e),e.add(n),e.name="\u5C0F\u6C34\u58FA",n.position.set(.142,-.205,0);let s=Ci(t,`
 void main(){
   vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
   float rim=soft(.176,.181,P.y);
   float band=gauss((P.y-.166)*315.)+.74*gauss((P.y-.158)*615.);
   float base=1.-soft(.036,.043,P.y);
   vec3 clay=mix(vec3(1.,.941,.83),vec3(.34,.63,.63),clamp(rim+band+base,0.,1.));
   float gloss=.23*windowPane(r)+.26*pow(max(0.,dot(r,key)),33.)+.113*gauss((r.y-.56)*6.);
   float fleck=.14*soft(.974,1.,grain(floor(vec2(atan(P.x,P.z)*190.,P.y*1660.))));
   vec3 c=clay*(.70+.28*dot(n,key)-fleck)+gloss;
   gl_FragColor=vec4(c,1.);
 }`),o=Du(n,[[0,0],[.074,0],[.084,.003],[.087,.012],[.094,.039],[.098,.084],[.097,.104],[.091,.131],[.081,.158],[.079,.169],[.08,.181],[.084,.191],[.084,.194],[.081,.196],[.078,.195],[.077,.19],[.073,.168],[.074,.156],[.086,.116],[.091,.081],[.084,.018],[0,.008]],s,100).geometry,a=o.attributes.position;for(let c=0;c<a.count;c++){let u=a.getX(c),d=a.getY(c),f=a.getZ(c),g=vn(-u,.02,.06)*vn(d,.12,.196)*Math.exp(-f*f/88e-5);a.setXYZ(c,u-.061*g,d+.009*g,f)}o.computeVertexNormals();let l=new to([[.079,.15],[.116,.157],[.143,.135],[.146,.095],[.13,.063],[.09,.04]].map(([c,u])=>new F(c,u,0)));Gn(n,new ta(l,28,.011,12),s);let h=Gn(i,new zi(1,1,1,20,18,!0),Ci(t,`
 void main(){
   float d=.037*sin(U.x*42.+time*4.)+.025*sin(U.x*87.+U.y*13.+time*22.);
   float shine=pow(.5+.5*cos(19.*U.x+.26*sin(time*42.+U.y*8.)),4.);
   gl_FragColor=vec4(.63+d+.34*shine,.82+d+.17*shine,.85+d+.15*shine,.49+.42*shine);
 }`,xa.replace("vec4 w=modelMatrix*vec4(position,1.);",`
   float j=1.-uv.y;
   vec3 q=position;
   q.xz*=1.16-.37*j+.063*sin(j*19.-time*34.);
   vec4 w=modelMatrix*vec4(q,1.);
   w.x-=.041*sqrt(j);
 `),{transparent:!0,depthWrite:!1}));return h.renderOrder=1.68,{pivot:e,stream:h}}function wd(i){let t=new Pe;t.name="\u8E66\u8E66\u7684\u9910\u5177",t.visible=!1,i.add(t);let e={time:{value:0},fill:{value:0},bite:{value:0},wet:{value:0},shade:{value:0},printMap:{value:null},gravy:{value:new F}},n=Ci(e,zx),s=Du(t,[[0,.007],[.149,.007],[.151,.002],[.155,.001],[.162,.001],[.166,.004],[.168,.012],[.178,.015],[.194,.021],[.216,.032],[.235,.05],[.249,.071],[.259,.095],[.264,.115],[.265,.133],[.263,.14],[.258,.144],[.252,.145],[.247,.144],[.242,.14],[.24,.134],[.237,.121],[.229,.101],[.218,.084],[.205,.07],[.188,.059],[.163,.052],[.144,.05],[.118,.049],[.079,.048],[.001,.048],[0,.048]],Ci(e,Nx),144);s.name="\u624B\u4F5C\u8C93\u638C\u9676\u7897";function r(k=!1){let z=Ci(e,`void main(){
     float d=length(U-.5)*2.;
     float a=.43*gauss(d*1.6)+.48*(1.-soft(.31,.57,d))+.12*(1.-soft(.39,.98,d));
     gl_FragColor=vec4(.14,.066,.021,${k?".32*gauss(d*1.95)":"a"}*(1.-soft(.86,1.,d)));
   }`,xa,{transparent:!0,depthWrite:!1}),$=Gn(t,new _n(1,1),z);return $.rotation.x=-as/2,$.renderOrder=1.2,$}let o=r(),a=r(!0);o.position.set(.029,.002,-.019),o.scale.set(.85,.73,1);let l=new Pe;l.name="\u958B\u7F50",t.add(l),Du(l,[[0,-.076],[.092,-.076],[.099,-.083],[.109,-.083],[.112,-.078],[.112,-.074],[.108,-.069],[.108,.069],[.112,.073],[.112,.081],[.108,.084],[.102,.082],[.101,.076],[.103,.071],[.103,-.066],[.097,-.072],[0,-.072]],n,72),Gn(l,new zi(.109,.109,.135,96,1,!0),Ci(e,Bx));let h=Gn(l,new zi(.102,.102,.014,64),Ci(e,Pu)),c=new Pe;l.add(c),c.position.set(.101,.082,0);let u=new Pe;c.add(u),u.position.x=-.101,Gn(u,new zi(.102,.102,.002,80),n),Lc(u,n,.1,3e-4,.002),Lc(u,n,.085,.001,.0024),Lc(u,n,.077,.001,.0016);let d=new Pe;u.add(d),d.position.set(-.063,.003,0),Gn(d,new zi(.012,.012,.004,24),n),Gn(d,new Fi(.045,.003,.032),n,.018,0,0);let f=Lc(d,n,.025,.001,.006);f.scale.x=1.38,f.position.x=.066,Gn(d,new zi(.006,.006,.004,18),n,0,.002,0);let g=Gn(t,new no(1,100).rotateX(-as/2),Ci(e,Vx,xa,{transparent:!0,depthWrite:!1}));g.renderOrder=1.6,g.material.vertexShader=xa.replace("P=position;","P=position*length(modelMatrix[0].xyz);");let{pivot:x,stream:m}=Gx(t,e),p=Gn(t,new Ai(1,48,16,0,Iu,0,as/2),Ci(e,Pu)),b=Gn(t,new no(1,70).rotateX(-as/2),Ci(e,Pu)),_=new or(1,1),v=_.attributes.position,w=k=>Math.sin(11*k)*Math.cos(k*17);for(let k=0;k<v.count;k++){let z=v.getX(k),$=v.getY(k),st=v.getZ(k),lt=1+.15*w(z+2*$+4*st);v.setXYZ(k,z*lt,$*lt+.094*Math.sin(z*6),st*lt)}_.computeVertexNormals();let T=22179,S=()=>(T=Math.imul(T,1664525)+1013904223>>>0)/4294967296,E=[];for(let k=0;k<380;k++){let z=S()*Iu,$=Math.sqrt(S())*.18,st=k%4!==0,lt=Math.cos(z)*$,ht=Math.sin(z)*$,yt=.52+.62*S();E.push({x:lt,z:ht,d:$/.18,a:z+.52*S(),b:S()-.5,c:(S()-.5)*.94,dx:(st?.007:.017)*yt,dy:(st?.007:.014)*yt,dz:(st?.034:.025)*yt,bright:.76+.45*S(),sat:S(),keep:S(),off:S()*.009,start:1.06+k/380*.946+.043*S(),run:.208+.092*S(),spread:(S()-.5)*.112})}E.sort((k,z)=>k.start-z.start);let y=new ts(_,Ci(e,kx,Ox),E.length);y.instanceMatrix.setUsage(Ds),y.frustumCulled=!1,y.name="\u9BAE\u8089\u7D72",t.add(y);let M=new qe,R=new se,L={},N="";function U(k){if(Lu[k]||(k="tuna"),N===k)return;N=k,e.printMap.value=L[k]||(L[k]=Ux(k));let z=Lu[k][4];R.set(z).convertLinearToSRGB(),e.gravy.value.set(.89*R.r,.81*R.g,.8*R.b);for(let $=0;$<E.length;$++){let st=E[$];R.set(z).convertLinearToSRGB().lerp(new se(1,.87,.69),.35*st.sat*st.sat),R.multiplyScalar(st.bright),y.setColorAt($,R)}y.instanceColor.needsUpdate=!0}function X(k){let z=vn(k,0,.4),$=vn(k,.61,1.39),st=vn(k,2.27,3.1),lt=.087*Math.sin((k-1.27)*19)*vn(k,1.28,1.53)*(1-vn(k,2,2.36));l.position.set(.275-.117*$+.43*st,.288+.033*z+.057*$+.045*Math.sin(as*$)+.17*st,.084+.031*z-.107*$+.068*st),l.rotation.set(.23+.092*Math.sin(k*4),.11-.19*$,.17+.11*z+1.91*$+lt-1.27*st,"ZXY"),l.scale.setScalar(.35+.65*z-.999*st)}for(let k of E)X(k.start),k.lip=new F(-.072,.08,k.spread).applyQuaternion(l.quaternion).add(l.position);function P({kind:k="food",time:z=0,fill:$=0,bite:st=0,flavor:lt="tuna"}={}){let ht=Math.max(z,0),yt=Dc($),Y=Dc(st),B=k==="water";if(e.time.value=ht,e.fill.value=yt,e.bite.value=Y,e.wet.value=+B,e.shade.value=vn(ht,3.15,4.28)*(.8+.2*Y)*(.33+.67*vn(yt,0,.07)),g.visible=B&&yt>.002,l.visible=!B&&ht<3.1,x.visible=B&&ht<2.61,a.visible=l.visible||x.visible,m.visible=B&&ht>.052&&ht<1.95&&yt<.9999,y.visible=p.visible=b.visible=!B&&yt>.001,B){let tt=.055+.079*yt;if(g.position.y=tt,g.scale.setScalar(.168+.069*Math.pow(yt,.57)),x.visible){let at=vn(ht,1.96,2.61),pt=vn(ht,0,1.93),Ft=1-.999*at;if(x.position.set(.045+.337*at,.316+.048*pt+.18*at,.012),x.rotation.z=1.24+.68*pt-.98*at,x.scale.setScalar(Ft),a.position.set(.237+.337*at,.001,.01),a.scale.set(.52*Ft,.52*Ft,1),m.visible){let Pt=.01*vn(ht,.052,.26)*(1-vn(ht,1.65,1.95)),D=x.position.y-tt+.01;m.scale.set(Pt,D,Pt),m.position.set(x.position.x,tt+.5*D-.001,x.position.z)}}return}if(U(lt),l.visible){X(ht),c.rotation.z=-2.11*vn(ht,.27,.9),d.rotation.z=.82*vn(ht,.06,.31)-.55*vn(ht,.38,.73),h.position.y=.065-.13*vn(ht,.98,2.12),h.visible=ht<2.04,a.position.set(l.position.x+.024,.001,l.position.z-.016);let tt=.51*l.scale.x;a.scale.set(tt,tt,1)}if(!y.visible)return;y.count=0;let J=Math.sqrt(yt),Q=.005+.082*yt,K=.053+.019*yt;b.position.y=K,b.scale.setScalar(J*.202),p.scale.set(.182*J,Q,.177*J),p.position.y=.049;for(let tt=0;tt<E.length;tt++){let at=E[tt],pt=at.x*J,Ft=at.z*J,Pt=.052+Q*Math.sqrt(1-at.d*at.d)+at.off-Y*.006*(1-at.d),D=Pt,$t=0,Ot=vn(yt,0,.012+.081*at.keep);if(ht<2.38){let Nt=(ht-at.start)/at.run;if(Nt<0)break;Nt<1?(pt=Ru(at.lip.x,pt,Nt),Ft=Ru(at.lip.z,Ft,Nt),D=Ru(at.lip.y,Pt,Nt*Nt),$t=(1-Nt)*4.8):D+=.006*Math.sin(as*Dc((Nt-1)*3.9))}M.position.set(pt,D,Ft),M.rotation.set(at.b+$t,at.a,at.c+$t*.6),M.scale.set(at.dx*Ot,at.dy*Ot,at.dz*Ot),M.updateMatrix(),y.setMatrixAt(y.count++,M.matrix)}y.instanceMatrix.needsUpdate=!0}return{group:t,update:P}}var ya=new F;function di(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ya.copy(t),ya[n]=0,ya.normalize();let h=.5*o/(o+a),c=1-ya.angleTo(i)/l;return Math.sign(ya[e])===1?c*h:a/(o+a)+h+h*(1-c)}var mo=class extends Fi{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new F,l=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=c.length/6,g=new F,x=.5/s;for(let m=0,p=0;m<c.length;m+=3,p+=2)switch(a.fromArray(c,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),c[m+0]=h.x*Math.sign(a.x)+l.x*r,c[m+1]=h.y*Math.sign(a.y)+l.y*r,c[m+2]=h.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=di(g,l,"z","y",r,n),d[p+1]=1-di(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-di(g,l,"z","y",r,n),d[p+1]=1-di(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-di(g,l,"x","z",r,t),d[p+1]=di(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-di(g,l,"x","z",r,t),d[p+1]=1-di(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-di(g,l,"x","y",r,t),d[p+1]=1-di(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=di(g,l,"x","y",r,t),d[p+1]=1-di(g,l,"y","x",r,e);break}}};function Td(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new be,h=0;for(let c=0;c<i.length;++c){let u=i[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+c);c+=i[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=Sd(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][d]);let g=Sd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Sd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Fe(o,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=c.count;d<f;d++)for(let g=0;g<e;g++){let x=c.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var Ad=i=>Math.max(0,Math.min(1,i)),In=(i,t,e)=>{let n=Ad((i-t)/(e-t));return n*n*(3-2*n)},Uc=Math.PI*2;function Uu(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Fc(i,t,e,n=0,s=0,r=0){let o=new te(t,e);return o.position.set(n,s,r),i.add(o),o}function Hx(){let i=[],t=[],e=[],n=[],s=(u,d,f,g)=>n.push({x:u,z:d,nx:f,nz:g});for(let u=0;u<4;u++){let d=u===0||u===3?1:-1,f=u<2?1:-1;for(let x=0;x<=16;x++){let m=(u+x/16)*Uc/4;s(.395*d,.675*f,Math.cos(m),Math.sin(m))}let g=u%2===0?80:32;for(let x=1;x<g;x++){let m=1-2*x/g;u%2===0?s(.395*d*m,.675*f,0,f):s(.395*d,.675*f*m,d,0)}}let l=[[.108,0,.31],[.08,.012,.48],[.063,.036,.62],[.051,.066,.8],[.043,.11,.95],[.038,.171,1],[.035,.237,1],[.031,.395,1],[.027,.562,1],[.024,.715,.985],[.021,.828,.87],[.02,.841,.65],[.018,.845,.5],[.013,.85,.59],[.008,.855,.68],[.003,.866,.78],[0,.884,.95],[0,.942,1],[.002,.966,1],[.008,.985,1],[.015,.997,1],[.024,1,1],[.035,.997,1],[.043,.98,1],[.047,.955,1],[.048,.929,1],[.049,.82,.96],[.052,.67,.95],[.057,.46,.89],[.063,.3,.78],[.071,.19,.71],[.087,.116,.65],[.11,.088,.54],[.14,.078,.48]],h=n.length;for(let u=0;u<l.length;u++){let[d,f,g]=l[u],x=new se(u<13?"#92b6ad":"#fff7e4").multiplyScalar(g);n.forEach(({x:m,z:p,nx:b,nz:_},v)=>{let w=m+b*.175,T=In(Math.abs(w),.297,.555),S=.076+.162*T+.007*T*Math.cos(p*2.1);if(i.push(m+b*(.175-d),S*f,.05+p+_*(.175-d)),e.push(x.r,x.g,x.b),u){let E=u*h+v,y=u*h+(v+1)%h;t.push(E-h,E,y,E-h,y,y-h)}})}let c=new be;return c.setAttribute("position",new ne(i,3)),c.setAttribute("color",new ne(e,3)),c.setIndex(t),c.computeVertexNormals(),c}function Fu(i){let t=[];function e(o,a,l,h,c,u=0,d=0,f=0){o.rotateX(u),o.rotateY(d),o.rotateZ(f),o.translate(l,h,c),o.deleteAttribute("uv"),o.index&&(o=o.toNonIndexed());let g=new se(a),x=new Float32Array(o.attributes.position.count*3);for(let m=0;m<x.length;m+=3)g.toArray(x,m);o.setAttribute("color",new Fe(x,3)),t.push(o)}function n(o,a,l,h,c,u,d,f,...g){e(new mo(c,u,d,2,f),o,a,l,h,...g)}function s(o,a,l,h,c,u,d,...f){e(new Ai(1,14,9).scale(c,u,d),o,a,l,h,...f)}function r(){let o=Td(t,!1);return t.forEach(a=>a.dispose()),Fc(i,o,new jn({vertexColors:!0,roughness:.54}))}return{bar:n,pad:s,add:e,finish:r}}function Wx(i){let{bar:t,pad:e,finish:n}=Fu(i);for(let s of[-1,1]){t("#72978e",s*.545,.151,-.128,.012,.069,.324,.006),t("#557970",s*.551,.156,-.128,.012,.041,.271,.005),t("#92b2a7",s*.554,.174,-.128,.031,.035,.311,.014);for(let r=0;r<2;r++){let o=r?"#bfd2bf":"#6c9488",a=s*(.542+.002*r);for(let l of[-1,1])e(o,a,.104+r*.002,.485+l*.009,.006,.016,.017,-.38*l),e(o,a+.001,.138+r*.002,.485+l*.011,.006,.011,.007,-.2*l),e(o,a+.001,.127+r*.002,.485+l*.029,.006,.01,.007,-.52*l)}}n()}function Xx(i){let t=Fc(i,new _n(1.98,2.55).rotateX(-Math.PI/2),new le({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
   float sd(vec2 x){vec2 q=abs(x)-vec2(.387,.67);return max(0.,length(max(q,0.))-.119);}
   void main(){
    float d=sd(p),a=sd(p-vec2(.037,-.067));
    float oc=.35*exp(-28.*d)+.145*exp(-11.*d)+.21*exp(-14.*a);
    gl_FragColor=vec4(.173,.098,.057,oc*(1.-smoothstep(.22,.36,d)));
   }`}),0,.001,.05);t.renderOrder=2}function qx(){let t=Uu(28714),e=new Uint8Array(512*512*4);for(let s=0;s<e.length;s+=4){let r=116+t()*43;e[s]=r,e[s+1]=r*.93,e[s+2]=r*.8,e[s+3]=255}for(let s=0;s<12200;s++){let r=t()*512,o=t()*512,a=t()*Uc,l=Math.cos(a),h=Math.sin(a),c=1.4+t()*2.85,u=c*(.41+.57*t()),d=(t()<.075?.57:1)*(.8+t()*.42),f=.68+t()*.27;for(let g=Math.floor(r-c-1);g<=r+c+1;g++)for(let x=Math.floor(o-c-1);x<=o+c+1;x++){let m=g-r,p=x-o,b=(m*l+p*h)/c,_=(m*h-p*l)/u,v=b*b+_*_;if(v>1.16)continue;let w=4*((g+512)%512+(x+512)%512*512);if(v>1){e[w]*=.86,e[w+1]*=.85,e[w+2]*=.83;continue}let T=Math.min(255,d*(221-33*v-27*(m+p)/c));e[w]=T,e[w+1]=T*(.755+.2*f),e[w+2]=T*f}}let n=new Ps(e,512,512);return n.wrapS=n.wrapT=kn,n.generateMipmaps=!0,n.minFilter=hi,n.magFilter=gn,n.needsUpdate=!0,n}function Yx(i,t){let e={grains:{value:qx()},contact:t?.contact||{value:null},earth:{value:new re},tool:{value:new re}},n=Fc(i,new _n(1.045,1.6,80,112).rotateX(-Math.PI/2),new le({uniforms:e,defines:t?.contact?{USE_CAT_SHADOW:1}:{},vertexShader:`
    uniform vec4 earth,tool;
    varying vec3 local;
    varying vec2 world;
    varying float mark;
    float bell(vec2 a){return exp(-dot(a,a));}
    void main(){
      vec2 q=position.xz+vec2(0.,.05);
      float grit=.0017*sin(q.y*27.+sin(21.*q.x))+.0014*sin(q.x*45.+sin(q.y*39.))+.00094*sin(dot(q,vec2(73.,-48.)));
      vec2 foot=(q-vec2(-.125,.45-.065*earth.x))/vec2(.076,.165);
      vec2 rake=(q-vec2(-.125,.30-.070*earth.x))/vec2(.117,.075);
      float ridge=.021*bell(rake)-.012*bell(foot)+.003*cos(foot.x*9.)*bell(foot);
      vec2 pile=(q-vec2(-.046,-.186))/vec2(.13,.136);
      mark=earth.z*bell(pile);
      float h=grit+ridge*earth.y+.031*mark;
      h+=.011*earth.w*bell((q-tool.xy)/vec2(.14,.06));
      h-=.008*earth.w*bell((q-tool.xy-vec2(0.,.088))/vec2(.123,.164));
      local=vec3(q.x,.065+h,q.y);
      vec4 w=modelMatrix*vec4(local,1.);
      world=w.xz;
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:`
    varying vec3 local;
    varying vec2 world;
    varying float mark;
    uniform vec4 tool,earth;
    uniform sampler2D grains,contact;
    void main(){
      vec2 q=local.xz;
      vec2 corner=abs(q-vec2(0.,.05))-vec2(.40,.675);
      float d=.116-length(max(corner,0.))-min(max(corner.x,corner.y),0.);
      if(d<0.)discard;
      vec3 norm=normalize(cross(dFdx(local),dFdy(local)));
      vec2 stroke=(q-vec2(-.125,.36-.088*earth.x))/vec2(.089,.158);
      vec2 push=(q-tool.xy)/vec2(.144,.09);
      vec2 moved=q;
      moved.y+=.091*earth.x*exp(-dot(stroke,stroke))+.032*earth.w*exp(-dot(push,push));
      vec3 fine=texture2D(grains,moved*1.66).rgb;
      vec3 coarse=texture2D(grains,moved*.718+.434).rgb;
      vec3 s=mix(fine,coarse,.54);
      vec3 color=mix(vec3(.884,.791,.669),s*vec3(1.10,1.043,.95),.82);
      float light=.91+.159*dot(norm,normalize(vec3(-1.,.91,1.2)));
      float shade=.30*exp(-d*26.)+.15*exp(-max(0.,.52+q.x)*7.);
      #ifdef USE_CAT_SHADOW
        vec2 uv=.5+world/3.4;
        vec3 c=texture2D(contact,clamp(uv,.001,.999)).rgb;
        float inside=1.-smoothstep(.48,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
        shade+=min(.61,.68*c.x+.34*c.y+.18*c.z)*inside*(1.-tool.z);
      #endif
      vec2 under=(q-tool.xy-vec2(.036,.094))/vec2(.176,.226);
      shade+=tool.w*.47*exp(-dot(under,under));
      shade+=.125*mark;
      gl_FragColor=vec4(color*light*(1.-min(.79,shade)),1.);
    }`}));return n.frustumCulled=!1,e}function Ed(i,t){let e=new Pe;e.name="litter",e.visible=!1,i.add(e),Fc(e,Hx(),new jn({vertexColors:!0,roughness:.46})),Wx(e),Xx(e);let n=Yx(e,t),s=$x(e,n);function r({kind:o="toilet",time:a=0,dig:l=0,dirty:h=!1}={}){s(o,a,Ad(l),h)}return r(),{group:e,update:r}}function Zx(i){let{bar:t,pad:e,add:n,finish:s}=Fu(i),r="#ffeed3",o="#719f94";for(let a=-5;a<=5;a++)t(r,a*.025,.007,.142,.013,.015,.245,.006);t(r,0,.009,.024,.296,.018,.045,.008);for(let a=-6;a<=6;a++)t(r,a*.0225,.009,.005,.015,.016,.048,.007,-.09);t(r,0,.011,.258,.301,.022,.057,.01);for(let a of[-1,1])t(r,a*.143,.046,.163,.014,.038,.25,.006,-.192,0,-a*.088),t(r,a*.142,.028,.167,.015,.052,.23,.006,-.105,0,-a*.049),t(r,a*.15,.068,.16,.024,.019,.265,.009,-.22),e(r,a*.144,.052,.273,.015,.053,.014);t(r,0,.054,.274,.293,.093,.022,.011,-.159),t(r,0,.103,.279,.309,.024,.028,.011,-.159),t(r,0,.093,.336,.099,.049,.169,.023,-.2),t("#4e7c70",0,.113,.414,.084,.046,.033,.016,-.2),t(o,0,.15,.602,.086,.047,.358,.023,-.2);for(let a=0;a<6;a++)t("#9fbeb0",0,.161+a*.003,.532+a*.015,.057,.006,.006,.003,-.2);return n(new ar(.034,.01,7,28),o,0,.19,.796,Math.PI/2-.2),s()}function Jx(i,t,e){let n=Uu(e),s=[],r=new ts(new or(1,0),new jn({roughness:1}),t);r.frustumCulled=!1,r.instanceMatrix.setUsage(Ds);for(let l=0;l<t;l++){let h=new se(["#b39b7b","#e1ccae","#fff6d9","#998370","#f1e1c5"][l%5]);r.setColorAt(l,h),s.push({offset:n(),a:n()-.5,b:n(),c:n(),e:n()-.5,size:.0041+.0048*n()})}i.add(r);let o=new qe,a=new F;return(l,h,c,u)=>{let d=0;if(h>=l&&h<l+(c?1.28:.53)){c&&u.updateMatrix();for(let f of s){let g=h-l-f.offset*(c?.9:.15),x=c?.192+.072*f.c:.16+.2*f.c,m=g/x;if(m<=0||m>=1)continue;c?(a.set(.22*f.a,.006,.13+.155*f.e).applyMatrix4(u.matrix),a.y+=(.062-a.y)*m*m,a.x+=m*.022*f.e,a.z+=m*.043*f.e):a.set(-.125+.087*f.a+.195*f.e*m,.056+(.075+.335*f.c)*m*(1-m)+.015*m,.475+.05*f.a-(.119+.228*f.b)*m);let p=f.size*(1-In(m,.82,1));o.position.copy(a),o.rotation.set(m*6+f.b,m*4+f.c*3,f.offset*Uc),o.scale.set(p*.87,p*.74,p*1.36),o.updateMatrix(),r.setMatrixAt(d++,o.matrix)}}r.count=d,r.visible=d>0,d&&(r.instanceMatrix.needsUpdate=!0)}}function $x(i,t){let e=new Pe;Zx(e),i.add(e);let{pad:n,finish:s}=Fu(e),r=Uu(528309);n("#cab395",0,.034,.155,.114,.039,.095);for(let d=0;d<38;d++){let f=r()*Uc,g=Math.sqrt(r()),x=g*Math.cos(f),m=g*Math.sin(f);n(["#dbc9ad","#c3aa8e","#aa987f","#eddcc0"][d%4],x*.093,.031+.039*Math.sqrt(1-g*g),.157+m*.084,.015,.014,.017,f)}let o=s(),a=Jx(i,108,716433),l=-1,h=0,c=-10,u="";return(d,f,g,x)=>{let m=d==="clean";if((f<l||d!==u||l<0)&&(c=-10,h=0),m){let p=In(f,.04,1.06),b=In(f,.89,2.14),_=In(f,2.03,2.75),v=In(f,3.42,4.44),w=In(f,2.43,2.72)*(1-In(f,3.16,3.52)),T=Math.sin(25*f+.67)*w,S=-.043+.066*(1-p)+.018*T+.54*v,E=.047+.49*(1-p)+.205*_+.013*T+.57*v,y=.36+.49*(1-p)-.7*b+.137*_+.88*v;e.position.set(S,E,y),e.rotation.set(-.49+.31*p+.29*In(f,1.88,2.5)-.061*v,.245-.115*b+.36*v,.082*T),e.scale.setScalar(p>=1?1-In(v,.76,1):In(p,0,.16)),e.visible=p>0&&v<1;let M=In(f,1.64,2.19);o.scale.setScalar(Math.max(.001,M)),o.position.z=.155*(1-M),o.visible=M>0;let R=In(f,.88,1.26)*(1-In(f,1.98,2.34));t.earth.value.set(0,1-In(f,.64,1.68),1-M,R),t.tool.value.set(S,y,1,p*(1-v)*(1-.75*_)),a(2.34,f,!0,e)}else{(g>.19&&h<=.19||g>.6&&f-c>.5)&&(c=f);let p=1-In(f-c,.34,1.37),b=x?1:Math.max(p,g);t.earth.value.set(g,b,x?1:0,0),t.tool.value.set(0,0,0,0),e.visible=!1,a(c,f,!1,e)}h=g,l=f,u=d}}var _a=Math.PI,zc=-.604,Nu=.094,Pd=2*_a,Id=i=>Math.min(1,Math.max(0,i)),zs=i=>{let t=Id(i);return t*t*(3-2*t)},go=(i,t,e)=>i+(t-i)*e,pi=(i=0,t=0,e=0)=>new F(i,t,e),Bs=[1.24,3.09,4.76,6.92,8.56,10.54],Kx=[.49,.43,-.5,.54,-.39,.48,-.37],jx=[1.15,1.112,1.162,1.194,1.08,1.163,1.033],Qx=[.064,.073,.048,.093,.057,.085,.043],Ld=i=>i%2===0?-1:1,Nc=i=>Ld(i)<0?-.072:.108,Cd=[[.837,.341,.26],[.995,.79,.499],[.222,.604,.605]];function ty(i,t){for(let e=0;e<3;e++){let n=Math.sqrt(8*t/14.2);if(i<=n){let s=i/n;return 4*t*s*(1-s)}t*=.17,i-=n}return 0}function Rd(i,t,e){let n=0;for(;n<Bs.length&&i>=Bs[n];)n++;let s=n?Bs[n-1]:0,r=Bs[n]??12,o=(i-s)/(r-s),a=n===0?1-zs((o-.09)/.91):n===Bs.length?1-(1-o)**3:o<.45?1-(1-o/.45)**2.5:1-zs((o-.45)/.55),l=n===0?Nc(0):n===Bs.length?Nc(n-1):go(Nc(n-1),Nc(n),zs(o/.86)),h=go(l,go(Kx[n],.57*t,e),a),c=go(.815,jx[n],a),u=zc+Nu+ty(i-s,Qx[n]),d=n===0?0:n===Bs.length||i-s<r-i?n-1:n,f=i-Bs[d],g=(.147*zs((f+.52)/.317)-.088*zs((f+.199)/.249))*(1-zs((f-.092)/.37)),x=.175*zs((f+.235)/.235)*(1-zs((f-.041)/.345));return{x:h,y:u,z:c,side:Ld(d),lift:g,reach:x,hits:n}}function ey(){let i=[],t=[],e=[],n=[],s=[],r=(l,h,c,u,d,f,g,x)=>{let m=pi(0,0,1).cross(l).normalize(),p=l.clone().cross(m),b=i.length/3,_=56,v=6;for(let w=0;w<=_;w++){let T=w*Pd/_,S=m.clone().multiplyScalar(Math.cos(T)).addScaledVector(p,Math.sin(T)),E=.014*Math.sin(T*2+d)+.01*Math.sin(5*T-d),y=28e-5*Math.cos(7*T+d);for(let M=0;M<=v;M++){let R=M/v,L=go(h,c,R),N=L+E*Math.cos(L),U=Math.cos(N),X=Math.sin(N),P=S.clone().multiplyScalar(U).addScaledVector(l,X),k=S.clone().multiplyScalar(-X).addScaledVector(l,U),z=Math.sin(_a*R),$=(.76+.216*z)*(.98+.035*Math.sin(d*42+h*307)),st=P.clone().addScaledVector(k,-1.1*Math.cos(_a*R)).normalize();P.multiplyScalar(u+.00235*z+y),i.push(P.x,P.y,P.z),t.push(st.x,st.y,st.z);for(let ht of Cd[f])e.push(ht*$);n.push(w/_*Math.round(27*Math.cos((h+c)/2)),R+d);let lt=b+w*(v+1)+M;w&&M&&s.push(lt-v-2,lt-1,lt,lt-v-2,lt,lt-v-1)}}for(let w of[0,v]){if(!g&&w===0||!x&&w===v)continue;let T=i.length/3;for(let S=0;S<=_;S++){let E=b+S*(v+1)+w,y=T+S,M=pi().fromArray(i,E*3).setLength(.076);i.push(M.x,M.y,M.z),t.push(...t.slice(3*E,3*E+3));for(let R of Cd[f])e.push(R*.56);if(n.push(n[2*E],n[2*E+1]),S){let R=E-v-1;w===0?s.push(R,y-1,y,R,y,E):s.push(R,E,y,R,y,y-1)}}}};[[.12,1,.25,30,0,0],[-.64,.13,1,7,-.08,2],[.58,.91,.19,7,.17,1],[.79,-.61,-.28,7,-.24,0],[-.31,.86,.52,5,-.41,2],[.67,.42,-.43,4,.37,1],[.88,-.22,.48,5,.008,0]].forEach(([l,h,c,u,d,f],g)=>{let x=pi(l,h,c).normalize(),m=g?.102:_a/u;for(let p=0;p<u;p++){let b=d+(p-u/2)*m;r(x,b,b+m,.077+.00245*g,g*4.37,f,p===0,p===u-1)}});let a=new be;for(let[l,h]of[["position",i],["normal",t],["tint",e],["ply",n]])a.setAttribute(l,new ne(h,l==="ply"?2:3));return a.setIndex(s),a}function ny(){let i=new le({vertexShader:`
    attribute vec3 tint;
    attribute vec2 ply;
    varying vec2 thread;
    varying vec3 dye,N,R,V;
    void main(){
      dye=tint;thread=ply;
      N=mat3(modelMatrix)*normal;R=mat3(modelMatrix)*normalize(position);
      vec4 world=modelMatrix*vec4(position,1.);
      V=cameraPosition-world.xyz;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,fragmentShader:`
    varying vec2 thread;
    varying vec3 dye,N,R,V;
    void main(){
      vec3 l=normalize(vec3(-.61,.83,.42));
      vec3 r=normalize(R),n=normalize(mix(r,N,.71)),v=normalize(V);
      float diffuse=.676+.368*dot(l,n)+.076*r.y;
      float rim=pow(1.-clamp(dot(r,v),0.,1.),3.);
      float u=thread.x-.83*thread.y;
      float twill=.047*sin(6.283185*u)*(1.-smoothstep(.19,.55,fwidth(u)));
      float lint=.022*sin(6.283185*(2.*u+.14*sin(8.*thread.y)))*(1.-smoothstep(.12,.31,fwidth(u)));
      vec3 col=dye*(vec3(1.,.963,.932)*(diffuse+twill+lint)+.075);
      col+=vec3(1.,.84,.63)*(.12*rim+.061*pow(max(0.,dot(n,normalize(v+l))),8.));
      gl_FragColor=vec4(col,1.);
    }`});return new te(ey(),i)}function iy(){let i=new le({uniforms:{air:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`varying vec2 q;void main(){
      q=position.xz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 q;uniform float air;
      void main(){
        vec2 d=(q-vec2(.045,-.032)*(1.+air))/vec2(.139,.092);
        float soft=.259*exp(-dot(d,d)/(1.+air*.7))/(1.+air*1.3);
        vec2 a=q/(.060+.021*air);
        float contact=.558*exp(-dot(a,a)-air*3.4);
        gl_FragColor=vec4(.208,.098,.048,soft+contact);
      }`}),t=new te(new _n(.92,.76).rotateX(-_a/2),i);return t.renderOrder=2,t}function sy(i){let r=Array.from({length:25},()=>pi()),o=r.map(()=>pi()),a=r.map(()=>pi()),l=new be,h=new Fe(new Float32Array(525),3).setUsage(Ds),c=new Fe(new Float32Array(h.array.length),3).setUsage(Ds),u=[];for(let S=0;S<24;S++)for(let E=0;E<7;E++){let y=S*7+E,M=S*7+(E+1)%7;u.push(y,M,M+7,y,M+7,y+7)}l.setAttribute("position",h),l.setAttribute("normal",c),l.setIndex(u);let d=new te(l,new jn({color:14111298,roughness:.96}));d.frustumCulled=!1,i.add(d);let f=new te(l,new le({transparent:!0,depthWrite:!1,side:He,vertexShader:`varying float strength;
      void main(){
        vec3 p=position+normal*.004;
        strength=exp(-31.*max(0.,p.y+.601))*abs(normal.y);
        p.y=-.60325;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying float strength;
      void main(){gl_FragColor=vec4(.266,.115,.068,.132*strength);}`}));f.material.forceSinglePass=!0,f.renderOrder=2,f.frustumCulled=!1,i.add(f);let g=pi(),x=pi(),m=pi(),p=pi(0,1,0),b=pi(),_=zc+.0041;function v(S){for(let E=0;E<=24;E++)r[E].set(S.x-E*.012*.84,Math.max(_,S.y-E*.012*.6),S.z+.038*Math.sin(E*.34)),o[E].setScalar(0)}function w(S,E){if(!(E<1e-5)){r[0].copy(S);for(let y=1;y<=24;y++)a[y].copy(r[y]),o[y].multiplyScalar(Math.exp(-E*(r[y].y>_+.001?3.6:14))),o[y].y-=15*E,r[y].addScaledVector(o[y],E);for(let y=0;y<6;y++)for(let M=1;M<=24;M++){let R=y%2===0?M:24-M+1,L=r[R-1],N=r[R];g.subVectors(N,L),g.multiplyScalar(1-.012/Math.max(1e-5,g.length())),R>1&&L.addScaledVector(g,.5),N.addScaledVector(g,R===1?-1:-.5),N.y=Math.max(_,N.y)}for(let y=1;y<=24;y++){let M=r[y],R=r[y-1];M.y=Math.max(_,M.y),g.subVectors(M,R).clampLength(0,.012*1.01),M.copy(R).add(g),o[y].subVectors(r[y],a[y]).multiplyScalar(1/E).clampLength(0,3),r[y].y===_&&(o[y].y=0)}}}function T(){for(let S=0;S<=24;S++){let E=r[S];b.subVectors(r[Math.min(24,S+1)],r[Math.max(0,S-1)]).normalize(),x.crossVectors(p,b).normalize(),m.crossVectors(b,x);for(let y=0;y<7;y++){let M=Pd*y/7;g.copy(x).multiplyScalar(Math.cos(M)).addScaledVector(m,Math.sin(M)),c.setXYZ(S*7+y,g.x,g.y,g.z),g.multiplyScalar(S===24?8e-4:.0041).add(E),h.setXYZ(S*7+y,g.x,g.y,g.z)}}h.needsUpdate=c.needsUpdate=!0}return{reset:v,step:w,draw:T}}function Dd(i){let t=new Pe,e=ny(),n=iy();t.visible=!1,t.name="\u8E66\u8E66\u7684\u6BDB\u7DDA\u7403",t.add(n,e),i.add(t);let s=pi(),r=sy(t),o=-1,a=0,l=0;return t.update=(h,c=null)=>{let u=12*Id(h/12),d=u-o;if(o<0||d<0){e.quaternion.identity(),a=0,l=0,o=0;let x=Rd(0,0,0);e.position.set(x.x,x.y,x.z),r.reset(e.position)}let f=c==null?0:Math.min(1,Math.max(-1,c)),g;do{let x=u-o>.011111121111111111?o+.011111111111111112:u,m=x-o;o=x,a+=Math.max(-m*3.9,Math.min(m*3.9,(f-a)*(1-Math.exp(-m*11)))),l=go(l,c==null?0:1,1-Math.exp(-m*9)),g=Rd(o,a,l);let{x:p,y:b,z:_}=g,v=p-e.position.x,w=_-e.position.z,T=Math.hypot(v,w);T>1e-8&&e.rotateOnWorldAxis(s.set(w,0,-v).normalize(),T/Nu),e.position.set(p,b,_),r.step(e.position,m)}while(o<u);return r.draw(),n.position.set(g.x,zc+8e-4,g.z),n.material.uniforms.air.value=(g.y-zc-Nu)/.083,g},t.update(0),t}var bn,Bc,Ud,Fd,xr=!1,zu=0;function Oc(i){!bn||!xr||document.hidden||ry(Ud,Fd,i,bn.currentTime)}function ry(i,t,e,n){let s=Math.cos(e-.17),r=(.135+.686*Math.abs(s)**.56)*(1+.092*s);t.gain.setTargetAtTime(r,n,.057),i.playbackRate.setTargetAtTime(1+.057*Math.tanh(s*2.8),n,.105)}function yr(i){zu=i,bn&&Bc.gain.setTargetAtTime(xr&&!document.hidden?i:0,bn.currentTime,.23)}function oy(){bn=new(window.AudioContext||window.webkitAudioContext),{src:Ud,pulse:Fd,gain:Bc}=ay(bn)}function ay(i){let t,e,n,s=i.sampleRate,r=s*18,o=i.createBuffer(1,r,s),a=o.getChannelData(0),l=0,h=0,c=0,u=0,d=Math.round(s*.285);for(let g=0;g<r+d;g++){let x=g/s,m=Math.PI*2,p=Math.random()*2-1;h+=(p-h)*.015,c+=(p-c)*.16,u+=(p-u)*.0042,l+=(24.9+.32*Math.sin(5.7*x)+7*h)/s;let b=l%1,v=(Math.cos(b*m*3.7)*.27+Math.cos(b*m*5.2)*.25+.13*Math.cos(b*m*7.5)+c*.46)*Math.exp(-b*4.5)+h*.65+u*.3;if(g<r)a[g]=v;else{let w=(g-r)*Math.PI/(2*d);a[g-r]=v*Math.cos(w)+a[g-r]*Math.sin(w)}}t=i.createBufferSource(),t.buffer=o,t.loop=!0;let f=i.createBiquadFilter();return f.type="lowpass",f.frequency.value=470,f.Q.value=.55,n=i.createGain(),n.gain.value=0,e=i.createGain(),e.gain.value=.29,t.connect(f).connect(e).connect(n).connect(i.destination),t.start(),{src:t,pulse:e,gain:n}}async function Nd(){return bn||oy(),bn.state!=="running"&&await bn.resume(),xr=!xr,yr(zu),xr}document.addEventListener("visibilitychange",()=>{yr(zu)});function zd(i){!xr||!bn||bn.state!=="running"||ly(bn,Bc,i,bn.currentTime)}function ly(i,t,e,n){let s=i.sampleRate,r=Math.floor(.157*s),o=i.createBuffer(1,r,s),a=o.getChannelData(0),l=0;for(let u=0;u<r;u++){let d=u/s,f=Math.min(1,d/.0014);l+=.256*(2*Math.random()-1-l),a[u]=f*(.26*Math.exp(-d*33)*Math.sin((171+19*e)*Math.PI*2*d)+.28*Math.exp(-d*51)*Math.sin((280-e*20)*Math.PI*2*d)+l*.84*Math.exp(-d*81))}let h=i.createBufferSource(),c=i.createGain();if(h.buffer=o,c.gain.value=.31,i.createStereoPanner){let u=i.createStereoPanner();u.pan.value=e*.39,h.connect(u).connect(c)}else h.connect(c);c.connect(t),h.start(n)}function Bd(i){!xr||!bn||document.hidden||bn.state!=="running"||cy(bn,Bc,i,bn.currentTime)}function cy(i,t,e,n){let[s,r,o,a,l]={lid:[.22,1710,19,.26,.2],pour:[.23,115,17,.52,.26],lap:[.085,530,19,.32,.106],bite:[.15,244,19,.68,.125],ball:[.13,155,26,.42,.22],flow:[.61,638,3.2,.94,.1],sand:[.33,2400,6,.985,.34]}[e],h=i.sampleRate,c=Math.round(h*s),u=i.createBuffer(1,c,h),d=u.getChannelData(0),f=0,g=0,x=0;for(let p=0;p<c;p++){let b=p/h,_=b/s;x+=Math.PI*2*r/h*(1+(e==="lap"?_*1.57:e==="pour"?-.61*_:0)),g+=.1*(Math.random()*2-1-g),f+=(e==="sand"?.52:.23)*(Math.random()*2-1-f);let v=Math.min(1,b/(e==="sand"||e==="flow"?.053:.002))*Math.exp(-o*b)*Math.min(1,(1-_)*11),w=e==="sand"?.7+.3*Math.sin(97*b)+.3*Math.sin(165*b):1;d[p]=l*v*((f+g*.46)*a*w+(1-a)*(.68*Math.sin(x)+.32*Math.sin(x*2.31)))}let m=i.createBufferSource();m.buffer=u,m.connect(t),m.start(n)}var Ri=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Od=i=>Ri(i)**2*(3-2*Ri(i)),Bn=(i,t,e)=>Od((i-t)/(e-t)),rn=(i,t,e)=>i+(t-i)*e,Oe=(i,t,e,n,s)=>Bn(i,t,e)*(1-Bn(i,n,s)),ba=(...i)=>new F(...i),kc=ga(Fs),Vc=ba(.012,.243,.593),hy={grooming:10.24,food:12.5,water:10.8,toilet:13.46,clean:4.85,play:12};function kd({scene:i,u:t,camera:e,screen:n,tongue:s,shadowScene:r,catParts:o}){let a=document.getElementById("room"),l=Md(i),h=wd(i),c=Ed(i,t),u=Dd(i),d=new ge,f=new Fn(0,0,0,"YXZ"),g=t.lean.value,x=t.tilt.value,m="",p,b=0,_=0,v=null,w=null,T=0,S=-1,E={},y=.14,M=0,R=0;function L(P){w=Ri(2*P.clientX/innerWidth-1,-1,1)}n.addEventListener("pointerdown",P=>{m&&(n.setPointerCapture(P.pointerId),m==="play"?L(P):m==="grooming"?(v={id:P.pointerId},L(P)):v={x:P.clientX,start:_,id:P.pointerId})}),n.addEventListener("pointermove",P=>{m==="play"||m==="grooming"&&v?.id===P.pointerId?L(P):v?.id===P.pointerId&&(_=Ri(v.start+3.7*(v.x-P.clientX)/innerWidth,-2.75,2.75))});for(let P of["pointercancel","pointerup","lostpointercapture"])n.addEventListener(P,()=>v=null);function N(P,k){m=P,p=k,l.visible=P==="grooming",y=.14,R=M=0,b=_=T=0,v=w=null,S=-1,h.group.visible=P==="water"||P==="food",c.group.visible=P==="toilet"||P==="clean",u.visible=P==="play",r.visible=P!=="clean";for(let z of o)z.visible=P!=="clean";for(let z of["support","fold","place","walk","brush","care"])t[z].value.setScalar(0);t.rollMix.value=0}function U(){a.style.transform="",m="",v=null,r.visible=!0;for(let P of o)P.visible=!0;h.group.visible=c.group.visible=u.visible=s.visible=l.visible=!1,t.brush.value.setScalar(0),t.care.value.setScalar(0),t.walk.value.setScalar(0)}function X(P,k,z,$,st){let lt=hy[m],ht=Ri((1.14-z)*1.62),yt=1-Math.exp(-k*11),Y=(Wt,Kt)=>{!st&&S<Wt&&P>=Wt&&Bd(Kt)},B=m==="toilet",J=m==="clean",Q=m==="play",K=m==="water",tt=0,at=0;!Q&&!J&&!l.visible&&(tt=(P-(B?.18:.67))*(B?1.05:1),B&&P>=9.04&&(tt=(P-9.04)*1.13,at=kc,tt>ti&&(tt-=ti,at+=kc)));let pt=Ic(tt),Ft=at+pt.at,Pt=pt.walk,D=P*2.4+.25*Math.sin(.53*P),$t=Math.sin(D),Ot=J?2.14:1,Nt="",Et=.014,Zt=-.071,gt=.24,I=-.55,A=.23,q=2.08,it=1.7,ct=.1+pt.nod,nt=-.15,Dt=.012*Math.sin(P*2.7),ft=0,mt=Oe(P,2.08,2.21,2.25,2.48),oe=0,dt=0,Ct=0,At=0,Gt=0,wt=0,Ht=0,Bt=0,ae=0,O=0,xt=0,et=-1,ot=0,_t=0,bt=0,kt=0;if(g.set(0,.003*$t,0),s.visible=!1,h.group.visible){let Wt=K?9.02:10.64,Kt=Wt-.62,Le=4.75,ze=Bn(P,Kt,Wt+.29),Ee=.995+kc-Ft,Ce=K?15:10,Ke=Ri((P-Le)/(Kt-Le))*Ce,Ze=Ke%1;ae=Oe(Ze,.015,.33,.44,.83);let us=(Math.floor(Ke)+Bn(Ze,.32,.93))/Ce;O=K?(.03+.97*Bn(P,.06,1.95))*(1-.41*us):Bn(P,1.06,2.3)*(1-us),h.group.position.set(.015,-.604,Ee),h.update({kind:m,time:P,fill:O,bite:ae,flavor:p.flavor}),K?(Y(.12,"flow"),Y(.65,"flow"),Y(1.21,"flow")):(Y(.25,"lid"),Y(.7,"lid"),Y(1.34,"pour"),Y(1.85,"pour"));for(let gi=0;gi<Ce;gi++)Y(Le+(gi+.34)*(Kt-Le)/Ce,K?"lap":"bite");let fs=Bn(P,1.39,3.66),De=Bn(P,3.47,5.36)*(1-Bn(P,Kt-.13,Wt+.35)),Re=Oe(P,3.19,4.21,4.43,4.86);Ht=Bn(P,3.17,4.73)*(1-ze);let xn=.009*Math.sin(4*P)+.004*Math.cos(7*P),mi=(1-O)*(K?.068:.065);oe=.46*Re*(1+Math.cos(P*18)),ct=rn(.22+.104*fs+pt.nod,1.12-.023*(1-ae),Ht)-.18*ze,nt=rn(-.055-.24*ze,xn,Ht),Dt=Dt*(1-Ht)+.016*Ht*Math.sin(2*P),g.set(Ht*.02*Math.sin(2.55*P),rn(.003*$t,-.416-mi+(K?-.009:.003)+(1-ae)*(K?.012:.024)+Re*(.023-.007*oe),Ht),Ht*(.24-.018*us+.007*ae)),ft=.06+.13*fs+.49*Ht+.19*ae+.59*Oe(P,Wt+.2,Wt+.51,Wt+.72,Wt+1.19),Ct=-.45*(1-ze),kt=Oe(P,Wt+.37,Wt+.54,Wt+.61,Wt+.86);let Mn=1-fs;Ot=1+1.24*Mn+.24*De,Et=.014+(K?0:.102)*Mn,gt=rn(rn(.44,.789,De),Ee,Mn),Zt=rn(rn(-.103,-.219,De),-.344,Mn),I=rn(rn(-.75,-1.14,De),K?-.26:-.44,Mn)+ht*rn(.24,K?.18:.25,Mn)+.072*Math.sin(.66*P),A=rn(rn(.29,.15,De),.42,Mn),it=rn(rn(1.84,1.22,De),K?1.09:1.08,Mn),q=rn(rn(2.21,1.47,De),1.22,Mn),it+=.19*Mn*ht,Zt+=.147*Mn*ht,Nt=P<2.52?K?"\u628A\u6C34\u7897\u6DFB\u6EFF\uFF0C\u63DB\u4E0A\u65B0\u9BAE\u7684\u6C34\u3002":P<1?"\u5580\u5660\uFF0C\u7F50\u7F50\u6253\u958B\u4E86\u3002":"\u628A"+{tuna:"\u9BAA\u9B5A",chicken:"\u96DE\u8089",salmon:"\u9BAD\u9B5A"}[p.flavor]+"\u5012\u9032\u8E66\u8E66\u7684\u5C0F\u7897\u88E1\u3002":P<3.73?"\u8E66\u8E66\u8D70\u904E\u4F86\u4E86\u3002":P<4.77?"\u5148\u6E4A\u8FD1\u805E\u4E00\u805E\u3002":P<Kt?K?"\u5C0F\u820C\u982D\u4E00\u4E0B\u4E00\u4E0B\u5730\u8214\u8457\u6C34\u3002":"\u8E66\u8E66\u57CB\u982D\u5403\u8457\u7F50\u7F50\u3002":"\u5403\u98FD\u4E86\uFF0C\u8214\u8214\u5634\u3002",K&&P>=Kt&&(Nt="\u559D\u597D\u4E86\uFF0C\u8214\u8214\u5634\u3002")}else if(B||J){Bt=.147+kc-Ft;let Wt=Bn(P,.28,3.5),Kt=Bn(P,8.88,12.32),Le=0;for(let ze of[3.34,3.99,7.05,7.66,8.27]){let Ee=(P-ze)/.601;ot+=.097*Oe(Ee,0,.23,.32,.6),_t+=.128*Oe(Ee,.025,.35,.48,.88)-.037*Oe(Ee,.7,.86,.9,1),xt+=Oe(Ee,.43,.61,.73,1),Le+=Oe(Ee,0,.14,.82,1),Y(ze+.322,"sand")}if(J&&(Bt=0,xt=0,ot=_t=0,Y(.75,"sand"),Y(1.2,"sand"),Y(2.24,"sand"),Y(3.02,"sand")),c.group.position.set(.015,-.604,Bt),c.update({kind:m,time:P,dig:xt,dirty:J?p.dirty:p.dirty||P>6.22}),B){let ze=Ke=>.065*Oe(Ke-Bt,-.83,-.55,.68,.95);At=ze(.44),Gt=ze(-.3),wt=Oe(P,4.61,5.54,6.34,7.12);let Ee=Oe(P,2.92,3.53,4.34,4.99)+Oe(P,6.45,7.16,8.61,9.24);ct+=.55*Ee+.045*Math.sin(13*P)*Le+.036*wt,g.set(.008+.023*Ee,At-.129*Ee-.027*wt,.066*Ee),nt=-.27-.25*wt+.15*Ee+.025*Math.sin(2*P),bt=.04*Le,Ct=-.46*Ee,ft=.09+.33*wt,mt+=Oe(P,5.68,5.82,6,6.3)+Oe(P,9.5,9.64,9.69,9.86),Ot=1.39+.28*Wt-.4*Kt;let Ce=Wt*(1-Kt);gt=rn(1.05+.11*ht,.105,Wt)-.13*Kt,Zt=-.166+.033*Ce-.039*wt,q=2.74-.6*Ce-.43*Kt,I=-.89-.32*Ce+.57*Kt+ht*.49,it=rn(2.49,2.23,Ce)-.055*ht,A=.38+.078*Ce-.08*Kt,Nt=P<3.28?"\u8E66\u8E66\u81EA\u5DF1\u8D70\u9032\u8C93\u7802\u76C6\u3002":P<4.7?"\u7528\u524D\u8173\u64A5\u51FA\u4E00\u500B\u5C0F\u7AA9\u3002":P<6.92?"\u5B89\u975C\u5730\u7B49\u7260\u4E00\u4E0B\u3002":P<9.09?"\u518D\u628A\u7802\u8F15\u8F15\u64A5\u56DE\u53BB\u3002":"\u8DE8\u51FA\u4F86\uFF0C\u63DB\u4F60\u5E6B\u7260\u93DF\u7802\u4E86\u3002"}else I=-.34+.11*P/lt,A=.79,gt=.08,Zt=-.392,Et=.038,q=2.39,it=2.06,Nt=P<1.6?"\u628A\u7D50\u6210\u5C0F\u5718\u7684\u7802\u93DF\u8D77\u4F86\u3002":P<3.7?"\u8F15\u8F15\u7BE9\u4E00\u7BE9\uFF0C\u7559\u4E0B\u4E7E\u6DE8\u7684\u7802\u3002":"\u92EA\u5E73\u4E86\uFF0C\u4E0B\u6B21\u518D\u4F86\u3002"}else if(l.visible){let Wt=P%2.34/2.34,Kt=Oe(P,0,.77,9.22,10.21);M+=((v?1:0)-M)*(1-Math.exp(-4.5*k)),v&&w!=null&&(R=Ri(.71*w+.101,-.392,.193));let Le=.185-.566*Oe(Wt,.055,.688,.737,1.041),ze=y;y+=Ri((rn(Le,R,M)-y)*yt,-1.09*k,1.09*k);let Ee=.331-.015*Math.sin(6.04*y)-.01*Bn(-y,.322,.414),Ce=.112*Oe(Wt,.645,.783,.861,1.009)*(1-M),Ke=Kt*(1-Bn(Ce,0,.062)),Ze=Oe(P,.32,1.77,8.95,10.17);l.position.set(-.057,Ee+.003*$t+Ce+.42*(1-Kt),y),l.rotation.set(.077*Math.cos(y*6)+.04*Math.sin(P*3),-.148,.167+.038*Math.sin(2.3*P)),t.strokeDirection.value.set(0,.03,y>ze?1:-1),t.brush.value.w=Ke,ct=.13-.21*Ze+.042*Ke,g.set(-.026*Ze,.007*$t+.014*Ke,.008*Ze),nt=-.37-.2*Ze+.05*Math.sin(P*2.7),Dt=-.081*Ze+.026*Math.sin(P*3),ft=.13+Ze*(.72+.143*Ke),I=-1.105+.16*ht+.078*Math.sin(.7*P),A=.285,gt=.085,Zt=-.036,q=2.12,it=2.29,Nt=P<3.7?"\u6309\u4F4F\u5DE6\u53F3\u6ED1\u52D5\uFF0C\u5E6B\u8E66\u8E66\u68B3\u68B3\u80CC\u3002":P<8.72?"\u9806\u8457\u80CC\u6BDB\u6162\u6162\u68B3\uFF0C\u7260\u7787\u8D77\u773C\u775B\u4E86\u3002":"\u4E00\u8EAB\u6BDB\u90FD\u9B06\u9B06\u8EDF\u8EDF\u7684\u3002"}else if(Q){let Wt=u.update(P,w);Wt.hits>T&&Y(P,"ball"),T=Wt.hits,et=Wt.side,_t=Wt.reach,ot=Wt.lift;let Kt=Ri(Wt.x*1.8,-1,1);nt=Kt*.42,ct=.34+.086*Math.cos(3*P)-.2*Wt.y,g.set(.047*Kt-.022*et*ot/.15,-.064+.15*ot,.046),dt=.72*Kt,Ct=-.52,bt=.032*ot/.15,I=-.15+.13*Math.sin(P*.51),A=.24,gt=.545,it=1.65,q=2.05,Zt=-.068,Nt=T?"\u62CD\u5230 "+T+" \u6B21\u4E86\uFF01\u5DE6\u53F3\u79FB\u52D5\u9017\u9017\u7260\u3002":"\u5DE6\u53F3\u79FB\u52D5\u624B\u6307\u6216\u6ED1\u9F20\uFF0C\u9017\u8E66\u8E66\u62CD\u7403\u3002"}let Ae="scale("+Ot.toFixed(3)+")";a.style.transform!==Ae&&(a.style.transform=Ae),t.floorFlow.value=Ft,t.care.value.set(At,wt,Gt,Ht),t.walk.value.set(1,pt.side,pt.chest+(At+Gt)*.5,pt.head);for(let Wt=0;Wt<4;Wt++){let Kt=pt.limbs[Wt],Le=Wt<2,ze=Le&&Wt===0==et<0,Ee=(Le?.48:-.297)+Kt.z-Bt,Ce=B?.065*Oe(Ee,-.93,-.84,.93,1.04)+(.014+.034*Bn(Kt.dy,0,.046))*(Oe(Ee,-.93,-.85,-.75,-.65)+Oe(Ee,.75,.85,.95,1.06)):0,Ke=ze?ot:0,Ze=ze?_t:0;t["paw"+Wt].value.set(Kt.z+Ze,Kt.dy+Ce+Ke,Kt.twist+Ke*1.23,.22*Kt.dy+(ze?bt:0)),t["arm"+Wt].value.set(Kt.dz+.43*Ze,Kt.jy+Ce*.76+Ke*.37,Kt.blade+.23*Ze,Kt.y+.09*Ke)}if(d.makeRotationFromEuler(f.set(ct,nt,Dt)),x.setFromMatrix4(d),ae>.04||kt>.01){let Wt=ba(.015,.271,.892).sub(Vc).applyMatrix3(x).add(Vc).add(g),Kt=K?.079*(1-O):.087*(1-O),Le=kt>0?ba(.013,.271+.051*kt,.895+.025*kt).sub(Vc).applyMatrix3(x).add(Vc).add(g):Wt.clone().lerp(ba(.015,(K?-.47:-.457)-Kt-.004,.993-.016*(1-O)),ae);s.position.copy(Wt).lerp(Le,.5),s.scale.set(.02,.01,.007+Wt.distanceTo(Le)*.5).multiplyScalar(Od((ae+kt)*4)),s.lookAt(Le),s.visible=!0}let ke=Ri(rn(ft,1,mt));t.lids.value.set(ke,Ri(ke*1.017)),t.blink.value=ke,t.cheekEase.value.lerp(t.lids.value,yt*.76),t.mood.value.set($t,.1*kt,oe,0),t.gaze.value.set(dt,Ct,.2,P),t.ears.value.set(.043*Math.sin(3*P)+.12*Oe(P,3.8,3.97,4.02,4.31),.048*Math.sin(2.2*P+.4));let me=.61*Math.sin((Q?2.25:1.29)*P)+.24*Math.sin(P*3.2);t.tail.value.set(-.12*me,.12*me-.14*wt),b+=(_-b)*yt,I+=b,st||Oc(D),yr(st?0:l.visible?.63:J?.14:B?.2:.36),t.sun.value.set(Math.sin(I-.98),.91,Math.cos(I-.98)).normalize(),t.drift.value.set(.26*Math.cos(I),-.26*Math.sin(I));let on=Math.max(q*($<540?1.16:1),it/z),fn=on/(2*Math.tan(e.fov*Math.PI/360)),Vi=ba(Et,Zt-.022*on,gt);if(e.position.set(Math.sin(I)*Math.cos(A),Math.sin(A),Math.cos(I)*Math.cos(A)).multiplyScalar(fn).add(Vi),e.lookAt(Vi),e.updateMatrixWorld(),l.visible){let Wt=l.position.clone().project(e);t.brush.value.set(Wt.x,Wt.y,.235/on,t.brush.value.w)}return S=P,{text:Nt,end:lt}}return{start:N,exit:U,frame:X,debug:E,hits:()=>T}}var Hn=i=>document.getElementById(i),Bu={food:"\u5403\u7F50\u7F50",water:"\u559D\u6C34",grooming:"\u68B3\u6BDB",play:"\u73A9\u6BDB\u7403",sleep:"\u6253\u76F9",pet:"\u6478\u6478\u982D"},Vd="bongbong.picture.v1.";function Gd(){let i=new Map,t=Hn("album"),e=!0;for(let o of Object.keys(Bu))try{let a=localStorage.getItem(Vd+o);a?.startsWith("data:image/jpeg;base64,")&&i.set(o,a)}catch{e=!1}function n(){let o=Hn("screen"),a=Hn("stage").classList.contains("box")?Hn("dusk"):Hn("room"),{width:l,height:h}=o,c=Math.min(1,1120/Math.max(l,h)),u=document.createElement("canvas");u.width=Math.round(c*l),u.height=Math.round(c*h);let d=u.getContext("2d",{alpha:!1});d.imageSmoothingQuality="high";let f=Number(a.style.transform.match(/scale\(([\d.]+)\)/)?.[1]||1);d.drawImage(a,u.width*(1-f)*.5,u.height*(1-f),u.width*f,u.height*f),d.drawImage(o,0,0,u.width,u.height);let g=u.toDataURL("image/jpeg",.9);return g.length>49e4?u.toDataURL("image/jpeg",.79):g}function s(o,a){if(!(!a||!Bu[o])){i.set(o,a);try{localStorage.setItem(Vd+o,a)}catch{e=!1}}}function r(){Hn("memories").hidden=i.size===0,Hn("pictures").replaceChildren(),Hn("collected").textContent=(e?"\u5404\u7559\u6700\u65B0\u4E00\u5F35":"\u672C\u6B21\u53EF\u770B")+"\u3000"+i.size+" / 6";for(let[o,a]of Object.entries(Bu)){if(!i.has(o))continue;let l=i.get(o),h=document.createElement("button"),c=document.createElement("img");c.src=l,c.alt="",h.append(c,a),Hn("pictures").append(h),h.onclick=()=>{Hn("keepsake").src=l,Hn("caption").textContent=a,Hn("download").href=l,Hn("download").download="\u8E66\u8E66\u30FB"+a+".jpg",t.showModal()}}}return Hn("foldpic").onclick=()=>t.close(),t.onclick=o=>{o.target===t&&t.close()},{take:n,keep:s,show:r}}var Me=i=>document.getElementById(i),Ou="bongbong.daybook.v1",Hd={grooming:"\u68B3\u68B3\u6BDB",food:"\u5403\u7F50\u7F50",water:"\u559D\u6C34",toilet:"\u8C93\u7802\u76C6",clean:"\u93DF\u8C93\u7802",play:"\u73A9\u6BDB\u7403",pet:"\u6478\u6478\u8E66\u8E66",sleep:"\u6253\u76F9"},Gc={tuna:"\u9BAA\u9B5A",chicken:"\u96DE\u8089",salmon:"\u9BAD\u9B5A"},Wd={food:"\u98FD\u8DB3",water:"\u6C34\u5206",mood:"\u5FC3\u60C5",energy:"\u7CBE\u795E"},ku=i=>new Date(i-new Date(i).getTimezoneOffset()*6e4).toISOString().slice(0,10),uy=i=>{let t=new Date(i);return t.getMonth()+1+" \u6708 "+t.getDate()+" \u65E5\u3000"+[t.getHours(),t.getMinutes()].map(e=>String(e).padStart(2,"0")).join(":")},Xd=()=>({flavor:"tuna",dirty:!1,days:[],food:66,water:71,mood:83,energy:79,at:Date.now(),log:[],total:0}),Os=(i,t=0,e=100)=>Math.min(e,Math.max(t,i)),fy={grooming:"\u68B3\u597D\u6BDB\u4E86\uFF0C\u8E66\u8E66\u7787\u8457\u773C\u775B\u5F88\u8212\u670D\u3002",food:"\u5C0F\u7897\u5403\u5F97\u4E7E\u4E7E\u6DE8\u6DE8\u3002",water:"\u8E66\u8E66\u559D\u904E\u6C34\u4E86\u3002",toilet:"\u8E66\u8E66\u56DE\u4F86\u4E86\u3002\u73FE\u5728\u53EF\u4EE5\u5E6B\u7260\u93DF\u7802\u3002",clean:"\u7802\u76C6\u53C8\u4E7E\u4E7E\u6DE8\u6DE8\u4E86\u3002",sleep:"\u7E2E\u8457\u5C0F\u8173\u7761\u4E86\u4E00\u89BA\u3002",pet:"\u9760\u5728\u4F60\u7684\u638C\u5FC3\uFF0C\u7787\u4E86\u7787\u773C\u3002"};function qd({begin:i,stop:t,freeze:e}){let n=Gd(),s=Me("stage"),r=Me("journal"),o=Xd(),a=!0,l,h,c=-1;function u(){try{let w=JSON.parse(localStorage.getItem(Ou)||"null");if(!w)return;let T=Xd();for(let S of Object.keys(Wd))Number.isFinite(w[S])&&(T[S]=Os(w[S],30));Object.hasOwn(Gc,w.flavor)&&(T.flavor=w.flavor),T.dirty=w.dirty===!0,Array.isArray(w.log)&&(T.log=w.log.filter(S=>S&&Object.hasOwn(Hd,S.k)&&Number.isFinite(S.at)&&S.at>0&&S.at<=Date.now()+864e5).slice(0,80)),Array.isArray(w.days)&&(T.days=w.days.filter(S=>typeof S=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(S))),Number.isFinite(w.at)&&(T.at=w.at),Number.isSafeInteger(w.total)&&(T.total=Math.max(w.total,0)),o=T}catch{a=!1}}function d(){try{localStorage.setItem(Ou,JSON.stringify(o)),a=!0}catch{a=!1}}function f(){let w=Date.now(),T=Os((w-o.at)/36e5,0,24);o.food=Os(o.food-4*T,42),o.water=Os(o.water-4.5*T,45),o.mood=Os(o.mood-1.1*T,68),o.energy=Os(o.energy+(h?16:1.6)*T,44),o.at=w;let S=ku(w);return o.days.includes(S)||o.days.push(S),o}function g(){let w=f();Me("daycount").textContent="\u7B2C "+w.days.length+" \u5929",Me("toilet").classList.toggle("used",w.dirty),Me("toilet").querySelector("span").textContent=w.dirty?"\u93DF\u8C93\u7802":"\u8C93\u7802\u76C6",Me("toilet").title=w.dirty?"\u5E6B\u8E66\u8E66\u628A\u7802\u93DF\u4E7E\u6DE8":"\u5E36\u8E66\u8E66\u53BB\u4E0A\u5EC1\u6240",Me("food").title="\u9935"+Gc[w.flavor]+"\u7F50\u982D\uFF0C\u6253\u958B\u7167\u9867\u624B\u5E33\u53EF\u4EE5\u63DB\u53E3\u5473",r.open&&m()}function x(w,T){let S=Date.now();if(w==="pet"){if(c>=0&&S-c<6e3)return"";c=S}let E=f(),y=w==="play"?"\u966A\u8E66\u8E66\u73A9\u6BDB\u7DDA\u7403\uFF0C\u62CD\u5230\u4E86 "+T+" \u6B21\u3002":fy[w];return w==="toilet"&&(E.dirty=!0),w==="clean"&&(E.dirty=!1),w==="food"&&(E.food=100),w==="water"&&(E.water=100),w==="sleep"&&(E.energy=100),w==="grooming"&&(E.mood=100),w==="play"&&(E.energy=Os(E.energy-13,44)),E.mood=Os(E.mood+({pet:9,play:15,food:6,clean:3}[w]||2)),E.log.unshift({at:S,k:w,hits:T,flavor:E.flavor}),E.log=E.log.slice(0,80),E.total++,d(),g(),y}function m(){let w=f(),T=ku(w.at),S=w.log.filter(E=>ku(E.at)===T).length;r.querySelector(".together").textContent="\u4E00\u8D77\u5EA6\u904E "+w.days.length+" \u5929\uFF0C\u7559\u4E0B\u4E86 "+w.total+" \u500B\u5C0F\u65E5\u5E38\u3002",Me("tally").textContent="\u4ECA\u5929 "+S+(S===80?"\uFF0B":"")+" \u6B21",Me("meters").replaceChildren();for(let[E,y]of Object.entries(Wd)){let M=document.createElement("label"),R=document.createElement("meter");R.max=100,R.value=Math.round(w[E]),R.setAttribute("aria-label",y),M.append(y,R),Me("meters").append(M)}for(let E of Me("flavors").children)E.setAttribute("aria-pressed",String(E.dataset.taste===w.flavor));Me("serve").textContent="\u9935"+Gc[w.flavor]+"\u7F50\u7F50",Me("tray").textContent=w.dirty?"\u5E6B\u7260\u93DF\u8C93\u7802":"\u5E36\u7260\u53BB\u8C93\u7802\u76C6",n.show(),Me("history").replaceChildren();for(let E of w.log.slice(0,24)){let y=document.createElement("li"),M=document.createElement("time");M.textContent=uy(E.at);let R={grooming:"\u5E6B\u8E66\u8E66\u68B3\u4E86\u6BDB",pet:"\u6478\u6478\u8E66\u8E66",clean:"\u5E6B\u7260\u93DF\u4E86\u7802",toilet:"\u81EA\u5DF1\u4E0A\u4E86\u8C93\u7802\u76C6",water:"\u559D\u4E86\u5E7E\u53E3\u6C34",sleep:"\u8DB4\u5728\u7BB1\u5B50\u4E0A\u6253\u76F9"}[E.k];E.k==="food"&&(R="\u5403\u4E86"+(Gc[E.flavor]||"")+"\u7F50\u7F50"),E.k==="play"&&(R="\u62CD\u4E86 "+(Number(E.hits)||0)+" \u4E0B\u6BDB\u7DDA\u7403"),y.append(R,M),Me("history").append(y)}w.log.length||(Me("history").textContent="\u7B2C\u4E00\u6B21\u9935\u98EF\u3001\u6478\u6478\u982D\uFF0C\u6216\u4E00\u8D77\u6253\u76F9\uFF0C\u90FD\u6703\u8A18\u5728\u9019\u88E1\u3002"),Me("storage").textContent=a?"\u624B\u5E33\u5B58\u5728\u9019\u500B\u700F\u89BD\u5668\uFF0C\u9019\u88E1\u986F\u793A\u6700\u8FD1 24 \u7B46\u3002":"\u9019\u500B\u700F\u89BD\u5668\u7121\u6CD5\u5132\u5B58\uFF0C\u7D00\u9304\u53EA\u4FDD\u7559\u5230\u95DC\u9589\u7DB2\u9801\u3002"}function p(w){r.open&&(r.close(),b()),Me("actionName").textContent=Hd[w],i(w)}function b(){l&&(l(),l=null)}Me("stop").onclick=t,Me("book").onclick=()=>{r.open||(l=e(),r.showModal(),m(),Me("pages").scrollTop=0)},r.onclose=b,Me("shut").onclick=()=>r.close(),r.onclick=w=>{w.target===r&&r.close()};for(let w of Me("flavors").children)w.onclick=()=>{o.flavor=w.dataset.taste,g(),d()};Me("serve").onclick=()=>p("food"),Me("tray").onclick=Me("toilet").onclick=()=>p(o.dirty?"clean":"toilet");for(let w of["food","water","play","grooming","sleep"])Me(w).onclick=()=>p(w);Me("social").onclick=()=>s.classList.add("social"),Me("daily").onclick=()=>s.classList.remove("social");function _(w){h!==w&&(f(),h=w,Me("sleep").querySelector("span").textContent=w?"\u9192\u9192":"\u6253\u76F9",Me("sleep").setAttribute("aria-pressed",String(w)))}u(),g(),d(),window.addEventListener("storage",w=>{w.key===Ou&&(u(),g())}),document.addEventListener("visibilitychange",()=>{document.hidden||g()}),setInterval(()=>{document.hidden||g()},6e4);function v(w){let T=o.log[0]?.k;return w%3===0?"\u6253\u958B\u300C\u7167\u9867\u624B\u5E33\u300D\uFF0C\u53EF\u4EE5\u5E6B\u8E66\u8E66\u63DB\u7F50\u982D\u53E3\u5473\u3002":w%3===2?"\u9EDE\u300C\u6478\u6478\u7260\u300D\uFF0C\u966A\u8E66\u8E66\u73A9\u4E00\u4E0B\u3002":o.dirty?"\u8E66\u8E66\u525B\u7528\u904E\u7802\u76C6\uFF0C\u53EF\u4EE5\u9806\u624B\u5E6B\u7260\u93DF\u4E00\u93DF\u3002":o.energy<60?"\u73A9\u7D2F\u4E86\uFF0C\u8B93\u8E66\u8E66\u8DB4\u5728\u7D19\u7BB1\u4E0A\u7787\u4E00\u4E0B\u3002":T==="food"||o.water<56?"\u8981\u4E0D\u8981\u7D66\u8E66\u8E66\u6DFB\u9EDE\u6C34\uFF1F":o.food<56?"\u4ECA\u5929\u8981\u5E6B\u8E66\u8E66\u958B\u54EA\u4E00\u7A2E\u7F50\u7F50\uFF1F":T==="water"?"\u6478\u6478\u982D\uFF0C\u6216\u966A\u7260\u53BB\u8D9F\u8C93\u7802\u76C6\u3002":"\u6309\u4F4F\u8E66\u8E66\u7684\u80CC\uFF0C\u6162\u6162\u9806\u8457\u6BDB\u6478\u3002"}return{album:n,record:x,read:()=>({...f()}),sleeping:_,hint:v,napAfter:()=>o.energy<60?22:46}}var dy=i=>Math.max(0,Math.min(1,i)),On=(i,t,e)=>{let n=dy((i-t)/(e-t));return n*n*(3-2*n)},_r=(i,t,e,n,s)=>On(i,t,e)*(1-On(i,n,s)),Ma=(i,t,e)=>i+(t-i)*e;function Yd(){let i=-100,t=!1,e=!1,n=0,s=-.13,r="none",o=0,a=0,l=0,h=0,c=0,u=0;function d(x){t=e=!1,r="none",i=x-100,o=a=l=h=n=c=u=0}function f(x,m,p,b,_){t!==m&&(i=x,t=m,r=p,e=m&&p==="idle",o=_.x,a=_.y,h=l,u=c,m&&(s=Math.max(-.176,Math.min(.118,b*.54-.048))))}function g(x,m,p){let b=x-i,_=o,v=a,w=0,T=0,S=0;if(t){let X=1-On(h,0,.72),P=(z,$,st)=>{let lt=Ma($,Math.max(.972,$),On(z,.064,.826)),ht=Ma(.985,st?.657:.621,X),yt=Ma(lt,ht,On(z,.968,st?1.462:1.392)),Y=.12*On(z,1.469,1.84)+.88*On(z,1.797,st?2.546:2.64);return Ma(yt,1,Y)};_=P(b,o,!1),v=P(b-.043,a,!0),w=T=1,S=X*p*_r(b,.905,1.286,1.7,2.335),c=u*(1-On(b,0,.39))+X*p*_r(b,1.15,1.686,1.78,2.72);let k=.378*On(b,.4,1.22)-.129*On(b,1.22,1.747)+.751*On(b,1.76,3.65);l=Ma(h,1,k)}else if(r!=="none"){let X=r==="idle",P=r==="knock",z=X?2.14:r==="button"?1.34:r==="boop"?.57:1,$=st=>.415*On(st,.095,.365)+.585*On(st,.421,.941);w=1-$(b/z),T=1-$(b/z-.035),c=u*(1-On(b/z,0,.37)),l=h*(1-On(b/z,P?.138:.073,P?.986:.946))}let E=(w+T)*.5;n+=m*l*.41;let y=x*1.84+.25*Math.sin(.52*x)-n,M=t&&p>.5?_r(b%19.21,7.3,7.45,7.49,7.83)+.48*_r(b%19.21,13.7,13.82,13.94,14.21):0,R=!t&&r==="knock"?_r(b,.007,.114,.173,.429)*h:0,L=!t&&r==="button",N=L?.58*_r(b,.18,1.36,1.99,3.75):0,U=L?p*h*_r(b,.06,.268,.315,.677):0;return{air:y,age:b,drop:l,lids:E,left:_,right:v,weightL:w,weightR:T,glance:S,peek:c,yr:s,stir:M,startle:R,waking:N,listen:U}}return{set:f,step:g,reset:d,get sleeping(){return t},get idle(){return e}}}function Zd(i,t,e,n,s){let r=new Cn(1,1,{minFilter:sn,magFilter:sn}),o=new Qi,a=new le({uniforms:n,vertexShader:s,defines:{PICK_COAT:1},fragmentShader:`
   varying vec3 V;
   varying float zone;
   void main(){
    gl_FragColor=vec4((cameraPosition-V)*vec3(.85,.85,.52)+vec3(.5,.34,.428),zone);
   }`});o.add(new te(e,a));let l,h,c;function u(f,g){let x=Math.min(1,424/Math.max(f,g));h=Math.max(1,Math.round(f*x)),c=Math.max(1,Math.round(g*x)),r.setSize(h,c),l?.length!==h*c*4&&(l=new Uint8Array(h*c*4));let m=i.getRenderTarget();try{i.setRenderTarget(r),i.render(o,t),i.readRenderTargetPixels(r,0,0,h,c,l)}finally{i.setRenderTarget(m)}}function d(f,g,x,m){let p=Math.floor(f*h/x),b=c-1-Math.floor(g*c/m);if(!l||p<0||b<0||p>=h||b>=c)return null;let _=(b*h+p)*4,v=l[_+3];return v?{point:new F((l[_]/255-.5)/.85,(l[_+1]/255-.34)/.85,(l[_+2]/255-.428)/.52),zone:v>216?"tail":v>131?"head":"body"}:null}return{freeze:u,sample:d}}var wa=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Gu=i=>wa(i)**2*(3-2*wa(i)),Vu=(i,t,e,n,s)=>Gu((i-t)/(e-t))*(1-Gu((i-n)/(s-n)));function Jd(i,t){let e=new re,n=new re,s=new re,r=new F,o=new F,a=new F,l=new F,h=new F,c=new F;i.palm={value:e},i.wake={value:n},i.nestle={value:s},i.pressDir={value:r},i.comb={value:o};let u=0,d=-30,f=-30,g=-30,x="",m=0,p=0,b=0,_=!0;function v(){d=f=g=-30,u=m=p=b=0,x="",_=!0,s.setScalar(0),e.setScalar(0),n.setScalar(0),o.setScalar(0)}function w(E,y){if(!y){_=!0;return}if(_||y.distanceToSquared(a)>.088)l.copy(y),h.copy(y),p=0,b=0,o.setScalar(0);else{let M=a.distanceTo(y);b+=M,M>.003&&o.lerp(c.subVectors(y,a).normalize(),.52)}a.copy(y),f=E,_=!1}function T(E,y){_=!0,w(E,y.point),u=wa((a.x-.015)*5.9,-1,1),Math.abs(u)<.18&&(u=u<0?-.18:.18),x=y.zone,d=E,g=E,r.subVectors(a,t.position).normalize()}function S(E,y,M,R,L){let N=E-d,U=x==="tail",X=(lt,ht,yt)=>lt+(ht-lt)*(1-Math.exp(-yt*y));M&&!_&&(f=E,u=X(u,wa((a.x-.015)*5.9,-1,1),6),b>.28&&E-g>1.87&&(g=E,b=0));let P=E-f,k=!_&&P<.11?1:0;p=X(p,k,k?20:6.3),m=X(m,Math.max(k,1-Gu((P-.58)/1.64)),k?4.5:3.8),l.lerp(a,1-Math.exp(-24*y)),h.lerp(l,1-Math.exp(-7*y)),e.set(l.x,l.y,l.z,R*p),n.set(h.x,h.y,h.z,e.w*wa(l.distanceTo(h)*11));let z=Vu(N,.07,.42,.78,2.3),$=Vu(N,.005,.122,.205,.55)+.29*Vu(N,.59,.713,.733,.92),st=m*(U?.14:1)*R;return s.set(st,u,L,R),{side:u,lean:st,tip:U,turn:z*R,ear:$*R,since:E-g,held:M&&!_}}return{reset:v,start:T,move:w,update:S}}function Hu(){let e=new Uint8Array(1048576),n=104,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,r=new Float32Array(262144);for(let a=0;a<262144;a++)e[4*a]=255*s(),e[4*a+2]=255*s(),e[4*a+3]=255;for(let a=0;a<12e3;a++){let l=s()*512,h=s()*512,c=(s()-.5)*2.86,u=2+s()**3*15,d=Math.cos(c),f=Math.sin(c),g=(s()-.427)*131,x=s()-.5;for(let m=0;m<=u;m++){let p=l+d*m,b=h+f*m+x*m*m*.023,_=Math.floor(p),v=Math.floor(b),w=g*(.25+.75*Math.sin(Math.PI*m/u)),T=p-_,S=b-v;r[(_&511)+((v&511)<<9)]+=w*(1-T)*(1-S),r[(_+1&511)+((v&511)<<9)]+=w*T*(1-S),r[(_&511)+((v+1&511)<<9)]+=w*(1-T)*S,r[(_+1&511)+((v+1&511)<<9)]+=w*T*S}}for(let a=0;a<262144;a++)e[a*4+1]=Math.max(0,Math.min(255,128+r[a]));let o=new Ps(e,512,512,Vn);return o.wrapS=o.wrapT=kn,o.generateMipmaps=!0,o.minFilter=hi,o.magFilter=gn,o.needsUpdate=!0,o}var py=`
 uniform mat4 lightSpace;
 attribute vec4 board;
 varying vec4 b;
 varying vec3 wp,lp,shadeUV,face;
 void main(){
   b=board;lp=position;
   vec4 q=modelMatrix*vec4(position,1.);
   wp=q.xyz;
   face=normalize(mat3(modelMatrix)*normal);
   shadeUV=(lightSpace*q).xyz*.5+.5;
   gl_Position=projectionMatrix*viewMatrix*q;
 }
`,my=`
 uniform sampler2D cartonPulp,occluder;
 uniform vec4 restShadow;
 uniform vec3 sun;
 varying vec4 b;
 varying vec3 wp,lp,shadeUV,face;
 float hump(float x){return exp(-x*x);}
 float paperShadow(){
  #ifdef CARTON_SHADOW
   if(min(min(shadeUV.x,shadeUV.y),min(1.-shadeUV.x,1.-shadeUV.y))<.002)return 0.;
   vec2 d=vec2(.0017,.00055);
   float sh=0.;
   for(int k=0;k<12;k++){
     float depth=texture2D(occluder,shadeUV.xy+d).r;
     sh+=smoothstep(.004,.026,shadeUV.z-depth);
     d=mat2(-.838,.766,-.766,-.838)*d;
   }
   return sh/12.;
  #else
   return 0.;
  #endif
 }
 void main(){
   // board: along face, below torn lip, shell layer, wall index.
   float u=b.x,v=b.y,role=b.z,wall=b.w;
   vec2 st=vec2(u+wall*.257,lp.y);
   vec3 N=normalize(face);
   float front=1.-step(.5,wall);
   if(role>1.5 && role<2.5)st.y=v*.014;
   if(role>3.5)st=lp.xz;
   vec3 micro=texture2D(cartonPulp,st*3.63).rgb-.5;
   float mottling=texture2D(cartonPulp,st*.054+vec2(.65,.12)).b-.5;
   float crumb=texture2D(cartonPulp,st*.43).b-.5;
   float speck=texture2D(cartonPulp,st*.91+vec2(.01,.36)).b-.5;
   float noise=micro.r*.070+micro.g*.32+crumb*.034+mottling*.026+speck*.021;
   float edgeNoise=.0027*crumb+.0018*speck+.0011*micro.r;
   float key=dot(N,normalize(sun+vec3(.00001)));
   float left=1.-smoothstep(-.33,.47,lp.x);
   float flute=sin(448.8*u+.6*sin(lp.y*6.3));
   float seamU=u-.717+.0012*sin(v*13.)+.00085*sin(v*41.);
   float corner=min(u,(mod(wall,2.)<.5?.900:1.865)-u);
   float shadow=paperShadow();
   if(role<.5)shadow*=smoothstep(-.05,.28,key)*(.48+.52*exp(-4.*v));
   float lift=clamp(restShadow.z,0.,1.);
   float under=max(0.,restShadow.y-wp.y);
   float cx=(wp.x-restShadow.x+.023)/(.228+.055*lift);
   float cheek=hump(cx)*hump(under/(.059+.071*lift))*(1.-.8*lift);
   float rimContact=cheek*hump((lp.z-.825)/.11);
   vec3 color=vec3(.792,.608,.281);
   if(role<.5){
     // Ochre liner, weakened by rubbing on the rim, at the fold, and below the seam.
     float vertical=1.-smoothstep(.025,.755,v);
     float light=.949+.111*max(key,0.)+.046*left+.030*vertical;
     if(wall>2.5)light*=.861;
     if(wall>.5&&wall<2.5)light*=.85;
     float fold=smoothstep(0.,.021,corner);
     float wear=(1.-smoothstep(.0004,.0045,v+edgeNoise))*.58;
     float dent=(1.-smoothstep(.001,.005,v+edgeNoise*2.))*.55;
     float torn=0.;
     if(front>.5){
        float width=.049*(1.-smoothstep(-.014,.051,v))+.0006;
        float jagged=edgeNoise*1.5+mottling*.005;
        float peel=max(abs(seamU+width*.45)-width*.59,v-.052);
        torn=1.-smoothstep(-.0002,.001,peel+jagged);
        torn=max(torn,1.-smoothstep(-.0004,.0012,abs(u-.579)+v*1.65-.012+edgeNoise*2.));
        float score=seamU+.00034*crumb;
        light+=.063*hump((score-.005)/.005)-.179*hump((score+.001)/.004)-.21*hump(score/.00124);
        light-=.09*hump((peel+jagged-.001)/.002);
        float crease=u-.719+.065*v+.016*sin(16.*v)+.002*crumb;
        light+=(.039*hump(crease/.006)-.045*hump((crease+.007)/.008))*hump(v/.26);
        float scuff=length((vec2(u,v)-vec2(.258,.252))*vec2(1.,.79))-.082;
        light-=.046*hump((scuff+.0025*mottling)/.002)*(1.-smoothstep(.19,.30,u))*hump((v-.29)/.06);
     }
     color*=light-.046*(1.-fold)+.0045*flute;
     color+=vec3(.047,.052,.053)*dent;
     color=mix(color,vec3(.792,.664,.483)+.14*crumb+.051*flute+noise*1.9,max(torn,wear));
     color+=noise*vec3(1.,.94,.75);
     color-=vec3(.12,.103,.063)*smoothstep(.42,.49,speck)*smoothstep(.31,.49,crumb);
   }else if(role<1.5){
     float ambient=.46+.42*exp(-4.6*v);
     color=vec3(.761,.568,.337)*ambient*(.88+.17*max(0.,key));
     color*=.75+.25*smoothstep(.0,.108,corner);
     color+=noise*.75+flute*.005;
   }else if(role<2.5){
     // Cut edge: two liners and a visible sinusoidal fluted paper web.
     float t=clamp(v,0.,1.);
     float liner=1.-smoothstep(.085,.14,min(t,1.-t)+crumb*.062);
     float g=t-.5-.372*sin(448.8*u);
     float web=1.-smoothstep(.036,.116,abs(g)+crumb*.031);
     float aa=1.-smoothstep(.001,.005,fwidth(u));
     color=mix(vec3(.38,.243,.142),vec3(.84,.694,.477),max(liner,web));
     color=mix(vec3(.697,.553,.36),color,.37+.63*aa)+noise*1.4;
   }else if(role<3.5){
     float fold=.87+.15*hump((u-.710)/.004)-.235*hump((u-.697+.45*lp.y)/.004);
     color=vec3(.872,.735,.552)*fold+noise*2.9+crumb*.145;
     color-=.177*smoothstep(.27,.465,speck)*smoothstep(.11,.394,crumb);
   }else{
     color=vec3(.402,.259,.162)+noise*.58;
     color*=.70+.30*smoothstep(.0,.205,min(.435-abs(lp.x-.015),.92-abs(lp.z+.1075)));
   }
   color*=1.-vec3(.215,.259,.25)*shadow;
   color*=1.-vec3(.322,.367,.366)*rimContact;
   gl_FragColor=vec4(color,1.);
 }
`;function $d(i={}){let t=new Pe;t.name="\u9EC3\u7D19\u7BB1";let e=new le({uniforms:{lightSpace:i.lightSpace||{value:new ge},occluder:i.occluder||{value:null},restShadow:i.restShadow||{value:new re(0,0,0,0)},sun:i.sun||{value:new F(-.7,.71,.42)},cartonPulp:{value:Hu()}},defines:i.lightSpace&&i.occluder?{CARTON_SHADOW:1}:{},vertexShader:py,fragmentShader:my,side:He}),n=new be,s=[],r=[],o=[],a=(d,f,g,x,m)=>(s.push(...d),r.push(f,g,x,m),s.length/3-1);function l(d,f,g,x=!1){let m=s.length/3;for(let p=0;p<=d;p++)for(let b=0;b<=f;b++){if(g(p,b),p*b===0)continue;let _=m+p*(f+1)+b,v=_-f-1;x?o.push(v-1,v,_,v-1,_,_-1):o.push(v-1,_-1,_,v-1,_,v)}}let h=[[-.435,.825],[.465,.825],[.465,-1.04],[-.435,-1.04]],c=d=>Math.exp(-d*d);for(let d=0;d<4;d++){let p=function(v,w,T){let S=v/x,E=Math.sin(S*Math.PI),y=d===0?Math.abs(v-.717+.001*Math.sin(34*w)):100,M=d===0?-.006*c((v-.437)/.166):0,R=(.0019*Math.sin(14*v+1.5*w+d)+.0013*Math.sin(23*v-5*w+3*d)+M)*E*Math.exp(w*6),L=-.0031*c(y/.006)-.0026*c(y/.029)*Math.exp(w*24),N=R+L;return[f[0]*(1-S)+g[0]*S+T*(Math.sign(-f[0])*(1-S)+Math.sign(-g[0])*S)+(f[1]-g[1])/x*N,w,f[1]*(1-S)+g[1]*S+T*(Math.sign(-f[1])*(1-S)+Math.sign(-g[1])*S)+(g[0]-f[0])/x*N]},b=function(v){let w=v/x,T=53e-5*Math.sin(v*3951)+59e-5*Math.sin(v*844)+3e-4*Math.cos(v*198);return d===0&&(T-=.009*c((v-.717)/.015)+.006*c((v-.578)/.009)+.004*c((v-.189)/.008)+.0047*c((v-.438)/.15)),(.0018*Math.sin(v*15+d)+T)*Math.sin(w*Math.PI)},f=h[d],g=h[(d+1)%4],x=d%2?1.865:.9,m=Math.ceil(x*(d===0?500:137)),_=[0,.005,.018,.042,.086,.175,.308,.48,.78,1.12,1.72,2.54];for(let v=0;v<2;v++)l(m,_.length-1,(w,T)=>{let S=x*w/m,E=b(S),y=E-_[T]*(.78+E)/.78;a(p(S,y,v*.014),S,E-y,v,d)},v===0);if(l(m,2,(v,w)=>{let T=x*v/m,S=w/2;a(p(T,b(T)+6e-4*Math.sin(S*Math.PI),S*.014),T,S,2,d)}),d===0){l(15,13,(v,w)=>{let T=w/13,S=v/15,E=.717-(.041-.04*T)*(1-S)+.0015*Math.sin(72*S+11*T)+.0011*Math.sin(154*T),y=b(E)-.044*T-.0011*Math.sin(16*S)*T;a(p(E,y,-45e-5-.0061*(1-T)*Math.sin(S*Math.PI*.85)),E,-y,3,d)},!0);for(let v=0;v<114;v++){let w=v<65?.675+.058*(v*.61803%1):.035+.83*(v*.6141%1),T=b(w),S=5e-4+.0034*(.5+.5*Math.cos(99*v)),E=.0019*Math.sin(v*67),y=a(p(w,T-.001,.001),w,0,3,d);a(p(w+6e-4,T-.001,4e-4),w+6e-4,0,3,d),a(p(w+E,T+S,-23e-5),w+E,.002,3,d),o.push(y,y+1,y+2)}}}l(1,1,(d,f)=>a([-.435+.9*d,-.78,.825-1.865*f],d,f,4,4)),n.setAttribute("position",new ne(s,3)),n.setAttribute("board",new ne(r,4)),n.setIndex(o),n.computeVertexNormals(),n.computeBoundingSphere();let u=new te(n,e);return u.name="Kraft \xB7 liner, flute & torn edge",t.add(u),t}var Sa=-.292;function Kd(i){let t=new Pe;t.position.set(.012,Sa,0);let e=new le({uniforms:{sun:i.sun,shadowMapCat:i.occluder,lightSpace:i.lightSpace,contact:i.contact,paper:{value:Hu()}},vertexShader:`
  uniform mat4 lightSpace;
  varying vec3 P,N,L;
  void main(){
    vec4 w=modelMatrix*vec4(position,1.);
    P=w.xyz;N=normal;L=(lightSpace*w).xyz*.5+.5;
    gl_Position=projectionMatrix*viewMatrix*w;
  }`,fragmentShader:`
  uniform sampler2D contact,paper,shadowMapCat;
  uniform vec3 sun;
  varying vec3 P,N,L;
  float bell(float v){return exp(-v*v);}
  // The fur sits almost on the lid. A narrow footprint and a broad penumbra
  // share the live cat shadow, with a softer boundary for the lifted head.
  float occlusionFactor(){
    if(min(min(L.x,L.y),min(1.-L.x,1.-L.y))<.001)return 0.;
    vec2 d=vec2(.0001,.001);
    float nearPart=0.,farPart=0.;
    mat2 rotate=mat2(-.737369,.67549,-.67549,-.737369);
    for(int i=0;i<16;i++){
      d=rotate*d;
      vec2 v=d*sqrt(float(i)+.27);
      float a=L.z-texture2D(shadowMapCat,L.xy+1.46*v).r;
      float b=L.z-texture2D(shadowMapCat,L.xy+7.6*v).r;
      nearPart+=smoothstep(.0008,.021,a);
      farPart+=smoothstep(.0035,.048,b);
    }
    return (.28*nearPart+.72*farPart)/16.;
  }
  void main(){
   vec3 n=normalize(N);
   float front=abs(n.z),side=abs(n.x),top=max(0.,n.y);
   vec2 q=vec2(P.x-.012,P.z);
   float depth=-P.y-.292;
   float lid=1.-smoothstep(.020,.022,depth);
   float panelFace=lid*smoothstep(.39,.96,top);
   vec2 edge=vec2(.6585,1.08)-abs(q);
   float rim=min(edge.x,edge.y);
   float upright=front>side?q.x:q.y;
   vec2 uv=panelFace>.45?q:vec2(upright,depth);
   uv+=vec2(.215,-.313);
   // Different scales of the same tile describe pulp, dye and long fibres.
   vec3 fleck=texture2D(paper,uv*1.21).rgb-.5;
   vec3 fibre=texture2D(paper,uv*vec2(.48,.66)+.121).rgb-.5;
   vec3 dye=texture2D(paper,uv*.156).rgb-.5;
   float cloud=texture2D(paper,uv*.0284+.30).r-.5;
   float stain=texture2D(paper,uv*.0081+.442).r-.5;
   float scuff=texture2D(paper,uv*vec2(.246,.0194)).b-.5;
   float grit=fleck.r*.094+fleck.g*.421+fibre.g*.285+fibre.r*.035+dye.r*.020;
   float blend=cloud*.032+stain*.047+.016*scuff;
   float rag=.0046*dye.b+.0027*fibre.b+.0014*fleck.b;
   // Flutes run up the sides and across each long flap. Dampen the relief
   // below the projected pixel size to avoid shimmer during an orbit.
   float phase=(panelFace>.45?q.y:upright)*317.+.6*sin(uv.x*6.+uv.y*2.)+scuff*.31;
   float ribs=(sin(phase)+.20*sin(phase*2.3))*(1.-smoothstep(1.95,4.5,fwidth(phase)));
   float key=max(0.,dot(n,sun));
   float light=dot(q,sun.xz);
   float fade=clamp(.53+.51*light-.28*depth,0.,1.);
   vec3 base=mix(vec3(.676,.499,.342),vec3(.816,.640,.440),fade);
   base+=vec3(.066,.045,.031)*(key-.5);
   base*=.808+.143*key+.17*top-.061*smoothstep(0.,.66,depth);
   base*=1.-.047*panelFace*smoothstep(-.001,.001,q.x);
   vec3 col=base+(blend+grit+(.009+.004*scuff)*ribs)*vec3(1.,1.,.91);
   float fuzz=.60+fibre.b*.57+fleck.b*.30;
   float torn=bell((q.x-.401)/.049)*smoothstep(1.049,1.078,abs(q.y));
   torn+=bell((q.y+.554)/.066)*smoothstep(.627,.653,-q.x);
   float tear=max(.003,.013+.024*cloud+.005*fibre.r)*torn;
   float wear=1.-smoothstep(-.005,.005,rim-rag-tear);
   if(lid>.5){
     // Two rolled scores, a shallow depression at the fold, torn liner tips.
     float seam=abs(q.x+.00098*sin(q.y*14.)+rag*.44);
     col*=1.-.185*bell(seam/.019)-.35*bell(seam/.006);
     col+=.085*fuzz*bell((seam-.011)/.0036);
     float score=rim-.019-.003*cloud-.0006*sin(uv.x*59.);
     col*=1.-panelFace*(.061*bell(score/.0042)+.039*bell((score+.008)/.008));
     col+=.040*fuzz*bell((score-.005)/.003);
     col=mix(col,vec3(.883,.747,.596)+1.56*grit,panelFace*wear*(.37+.48*torn));
     // Exposed corrugation on the two short, cut ends only.
     float y=depth+rag*.57;
     float flute=sin(q.x*268.+.55*cloud+1.25*scuff);
     float cavity=smoothstep(.001,.006,y)*(1.-smoothstep(.015,.021,y));
     float liner=.67*bell((y-.011-flute*.0055)/.0029);
     float hole=.6+.40*flute*sign(.011-y);
     vec3 crossSection=mix(vec3(.328,.204,.118),vec3(.584,.405,.255),hole);
     crossSection+=liner*vec3(.527,.446,.33)+grit*1.31+.057*scuff;
     col=mix(col,crossSection,front*cavity);
     float peel=smoothstep(.02,.048,abs(q.x))*(1.-smoothstep(-.002,.002,depth-.003-tear+rag));
     col=mix(col,vec3(.878,.752,.598)+grit*2.,(.23+.65*torn)*peel*(1.-panelFace));
   }else{
     // Compression at the folded corners and a narrow manufacturer's joint.
     float end=front>side?edge.x:edge.y;
     float crease=end-.031-.0012*sin(37.*depth)-.0017*cloud;
     col*=1.-.092*bell(crease/.0052)-.053*bell((crease-.012)/.018);
     col+=.061*bell((crease+.006)/.004)+.037*bell((end-.008)/.011);
     float joint=q.x-.405+.0018*sin(17.*depth)+.0012*cloud;
     float seam=front*smoothstep(1.03,1.073,-q.y);
     col*=1.-seam*(.24*bell(joint/.0038)+.10*bell((joint-.008)/.009));
     col+=seam*.112*bell((joint+.004)/.0036);
     float k=depth-.026-.0013*cloud;
     float dent=bell((depth-.046+.35*end)/.007)*bell((end-.042)/.062);
     col*=1.-.14*dent-.25*bell(k/.0073)-.087*bell(k/.042);
     col+=.054*bell((k-.008)/.0035);
     col+=.03*scuff*bell((k-.005)/.091);
     // The overlap below the centre cut stays in shadow between the flaps.
     col*=1.-.62*top*bell(q.x/.018);
   }
   float occ=0.;
   float groove=(1.-smoothstep(.008,.018,abs(q.x)))*(1.-smoothstep(.021,.042,depth));
   if(depth<.10){
      vec2 tc=P.xz/3.4+.5;
      vec3 ao=texture2D(contact,tc).rgb;
      float broad=texture2D(contact,tc+sun.xz*.047).b;
      occ=clamp(ao.r*.55+ao.g*.32+ao.b*.25+broad*.15,0.,.914)*max(panelFace,groove);
      float block=occlusionFactor()*smoothstep(.025,.6,key);
      col*=1.-vec3(.167,.198,.199)*block;
   }
   col=mix(col,vec3(.087,.048,.031),occ);
   gl_FragColor=vec4(col,1.);
  }`});function n(s,r,o,a,l,h){let c=new te(new mo(s,r,o,3,h),e);c.position.set(a,l,0),t.add(c)}return n(1.317,2.28,2.159,0,-1.162,.0082),n(.654,.022,2.16,-.331,-.011,.0048),n(.655,.022,2.16,.3305,-.011,.0048),t}var Hc=`
uniform vec2 cheekEase;
float tuft(float x,float y){return exp(-(x*x+y*y));}
vec3 portraitOffset(vec3 r){
  float u=r.x-.015, a=abs(u), y=r.y,z=r.z;
  float low=smoothstep(.148,.266,y)*(1.-smoothstep(.298,.345,y));
  float pad=(.033-.007*smoothstep(.286,.326,y))*smoothstep(.135,.252,y)
    *(1.-smoothstep(.333,.398,y))*smoothstep(.759,.941,z)*(1.-smoothstep(.061,.164,a))
    *(1.-.96*smoothstep(.020,.093,a)*smoothstep(.288,.356,y));
  float forehead=.0055*smoothstep(.359,.425,y)*(1.-smoothstep(.441,.536,y))
    *smoothstep(.761,.891,z)*(1.-smoothstep(.028,.122,a));
  float nose=.008*smoothstep(.188,.293,y)*(1.-smoothstep(.328,.382,y))
    *smoothstep(.798,.924,z)*(1.-smoothstep(.025,.059,a));
  float cheek=.012*smoothstep(.076,.145,a)*(1.-smoothstep(.16,.235,a))*smoothstep(.703,.875,z)*low;
  float width=.012*sign(u)*smoothstep(.126,.180,a)*(1.-smoothstep(.189,.249,a))*smoothstep(.687,.835,z)*low;
  vec3 delta=vec3(width,nose,cheek+forehead-pad);
  // As the eyes soften, opposing cushions of fur compress against the
  // recessed bridge. The lower cheek hangs gently beyond the lifted pad.
  float shut=mix(cheekEase.x,cheekEase.y,smoothstep(-.040,.040,u));
  float gather=(.25+.75*smoothstep(.22,.948,shut))*smoothstep(.705,.808,z)
     *smoothstep(.151,.226,y)*(1.-smoothstep(.467,.541,y))*(1.-smoothstep(.172,.238,a));
  float s=u*inversesqrt(u*u+.00018);
  float bridge=tuft((a-.030)/.038,(y-.394-.37*a)/.039);
  float brow=tuft((a-.099)/.076,(y-.422-.18*(a-.092))/.049);
  float puff=tuft((a-.104)/.076,(y-.309-.155*a)/.046);
  float jowl=tuft((a-.123)/.074,(y-.247-.06*a)/.057);
  float fold=tuft((a-.051+.42*(y-.337))/.019,(y-.338)/.038);
  float ridge=tuft((a-.020)/.029,(y-.366-.17*a)/.018);
  // A broad cushion on either side of the short nose. Its lower edge
  // turns out towards the cheek rather than tracing the rim of the eye.
  float trough=(y-.338+1.08*(a-.050)-3.3*(a-.050)*(a-.050)+.0017*sin(83.*a+.9*s));
  float hollow=tuft((a-.088)/.066,trough/.026);
  float bag=tuft((a-.102)/.062,(trough-.041)/.038);
  float lip=tuft((a-.050)/.050,(trough+.036)/.044);
  float corners=.00325*tuft((a-.052)/.038,(y-.380)/.041)
               -.00255*tuft((a-.132)/.043,(y-.376)/.048);
  delta+=gather*vec3(s*(-.006*bridge-.004*brow-.005*puff+.009*jowl-.002*bag+.003*lip),
     corners-.014*bridge-.013*brow+.013*puff-.015*jowl-.007*lip,
     .007*bridge+.011*brow+.013*puff+.014*jowl-.005*fold+.002*ridge
     +.010*bag-.004*hollow+.006*lip);
  return delta;
}
`;function jd(i){let t=i.array,e=i.stride,n=s=>Math.max(0,Math.min(1,s));for(let s=0;s<t.length;s+=e){if(t[s+2]<.871*32767||t[s+1]>.318*32767)continue;let r=t[s]/32767-.015,o=Math.abs(r),a=t[s+1]/32767,l=t[s+2]/32767;if(o<.041)continue;let h=(o-.03)/.072,c=(a-.279)/.06,u=(l-.877)/.055,d=Math.hypot(h,c,u),f=1/Math.max(1,d),g=n((l-.871)/.017)*n((.318-a)/.017)*n((o-.041)/.018);if(g===0)continue;let x=Math.sign(r),m=1-.24*n((d-1.014)/.18),p=1+(f*m-1)*g;t[s]=Math.round(32767*(.015+x*(.03+(o-.03)*p))),t[s+1]=Math.round(32767*(.279+(a-.279)*p)),t[s+2]=Math.round(32767*(.877+(l-.877)*p));let b=g*n((o-.042)/.022),_=x*h*.743,v=c*.916,w=32767/Math.hypot(_,v,u);t[s+6]=Math.round(t[s+6]*(1-b)+_*w*b),t[s+7]=Math.round(t[s+7]*(1-b)+v*w*b),t[s+8]=Math.round(t[s+8]*(1-b)+u*w*b)}i.needsUpdate=!0}var Wu=`${Hc}
vec3 pose(vec3 v) {
  vec3 h=vec3(.012,.243,.593);
  vec3 p=tilt*(v-h)+h+lean;
  p.y+=walk.w;
  if(fold.x>0.){
    float b=-fold.y*(1.-.192);
    vec2 j=vec2(.015,.032);
    vec3 start=p;
    start.xy=mat2(cos(b),sin(b),-sin(b),cos(b))*(p.xy-j)+j;
    vec3 lying=lyingHead*(p-vec3(.014,.34,.727))+cradle;
    p=mix(start,lying,rollMix);
    p.xy+=place;
    if(p.y<-.578)p.y=-.578-.026*tanh(39.*(-.578-p.y));
  }
  return p;
}
`,gy=`
attribute vec3 tangentAlong,follicle;
attribute vec4 wi;
attribute vec2 tint;
uniform vec4 gaze,mood,walk,fold; uniform float drowse,peek;
uniform vec3 lean,cradle;
uniform mat3 tilt,lyingHead;
uniform vec2 place,pixels;uniform vec4 care;
uniform float rollMix;
varying vec4 stroke;
varying float colour;
${Wu}
void main(){
  float t=wi.x,side=sign(position.x-.015),ts=gaze.w,phase=wi.z;
  float soft=mood.y;
  vec3 bend=vec3(.003*side*sin(ts*1.31+phase),
    .003*sin(ts*1.83+phase)+.0026*mood.x+.008*soft,
    .005*sin(ts*1.09+.68*phase)+soft*.012);
  bend+=drowse*vec3(-.009*side,-.017-.004*sin(phase),-.011);
  // The flexible ends follow the small chin lift, the follicles stay put.
  bend+=peek*(1.-soft)*vec3(-.0022*side,.0042+.0015*cos(phase),.0036);
  vec3 p=position+portraitOffset(follicle)+bend*t*t;
  vec3 q=pose(p),r=pose(p+.008*(tangentAlong+2.*t*bend));
  if(care.w>0.){
    // Flex only the distal whisker shafts where they brush the ceramic rim.
    float bendWeight=care.w*smoothstep(.09,.51,t);
    q.y+=bendWeight*.012*log(1.+exp(min(18.,(-.444-q.y)/.012)));
    r.y+=bendWeight*.012*log(1.+exp(min(18.,(-.444-r.y)/.012)));
  }
  vec4 c=projectionMatrix*viewMatrix*vec4(q,1.);
  vec4 a=projectionMatrix*viewMatrix*vec4(r,1.);
  vec2 axis=(a.xy/a.w-c.xy/c.w)*pixels;
  vec2 edge=vec2(-axis.y,axis.x)/max(length(axis),.000001);
  float radius=wi.w*mix(1.,.055,pow(t,1.18))*projectionMatrix[1][1]*.5*pixels.y/c.w;
  float envelope=max(.98,radius+.79);
  c.xy+=edge*(wi.y*envelope)*(2./pixels)*c.w;
  gl_Position=c;
  stroke=vec4(wi.y*envelope,radius,t,tint.x);
  colour=tint.y+.047*sin(phase+5.*t+ts*.68);
}`,vy=`
varying vec4 stroke;
varying float colour;
void main(){
  float d=abs(stroke.x), rad=stroke.y;
  float a=clamp(.5+rad-d,0.,1.)*clamp(.5+rad+d,0.,1.);
  float coverage=min(1.,rad*2.);
  float t=stroke.z;
  float alpha=stroke.w*a*coverage*(1.-smoothstep(.72,1.,t))*(.21+.79*smoothstep(.028,.27,t));
  vec3 silver=mix(vec3(.685,.626,.563),vec3(1.,.988,.956),clamp(colour+.17*(1.-d),0.,1.));
  gl_FragColor=vec4(silver,alpha);
}`;function Qd(i,t){let e=[],n=[],s=[],r=[],o=[],a=[],l=(x,m,p)=>new F(x,m,p),h=[[.07,.286,.905,.279,.28,.872,.033,1.25],[.053,.286,.911,.304,.244,.912,.024,1.15],[.065,.278,.907,.273,.203,.939,.019,1.21],[.063,.265,.902,.268,.144,.945,.016,1.18],[.048,.275,.911,.316,.168,.97,.04,1.04],[.053,.264,.906,.226,.132,.983,.006,1.24],[.04,.264,.91,.21,.108,.991,-.003,1.03],[.06,.253,.9,.16,.098,.976,-.002,1.05],[.056,.248,.898,.133,.138,.954,-.001,.87],[.078,.264,.895,.219,.228,.892,.003,.82],[.039,.256,.906,.172,.124,.979,-.013,.71],[.069,.28,.905,.234,.27,.935,.017,.78]],c=32;for(let x of[-1,1])for(let m=0;m<h.length;m++){let[p,b,_,v,w,T,S,E]=h[m],y=m*7.82+x*2.227,M=v+.014*Math.sin(y+.54),R=w+.011*Math.sin(y+.18),L=.877+.055*Math.sqrt(Math.max(0,1-((p-.03)/.072)**2-((b-.279)/.06)**2)),N=l(.015+x*p,b+.0018*Math.cos(y),L-.01),U=l(.015+x*(p+.32*(M-p)),b+S,.95+.008*Math.cos(m+.5*x)),X=l(.015+x*(p+.78*(M-p)),.55*b+.45*R+S*.72,.65*T+.35*.957),P=l(.015+x*M,R,T+.012*Math.cos(y-.35)),k=new eo(N,U,X,P),z=e.length/3;for(let $=0;$<=c;$++){let st=$/c,lt=k.getPoint(st),ht=k.getPoint(Math.max(st-.001,0)),Y=k.getPoint(Math.min(st+.001,1)).sub(ht).multiplyScalar($==0||$==c?1e3:500);for(let B of[-1,1])n.push(N.x,N.y,N.z),e.push(lt.x,lt.y,lt.z),s.push(Y.x,Y.y,Y.z),r.push(st,B,y,E*67e-5),o.push(.855+.068*Math.sin(y),.68+.16*Math.cos(y));if($>0){let B=z+2*$;a.push(B-2,B-1,B,B,B-1,B+1)}}}let u=new be;for(let[x,m,p]of[["position",e,3],["follicle",n,3],["tangentAlong",s,3],["wi",r,4],["tint",o,2]])u.setAttribute(x,new ne(m,p));u.setIndex(a);let d=new St(1,1),f=new le({uniforms:{...t,pixels:{value:d}},vertexShader:gy,fragmentShader:vy,transparent:!0,side:He,depthWrite:!1});f.forceSinglePass=!0;let g=new te(u,f);return g.frustumCulled=!1,g.renderOrder=4,g.onBeforeRender=x=>x.getDrawingBufferSize(d),i.add(g),g}var Ta=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function xy(i){let t=i.getAttribute("position").data.array,e=i.index.array,n=[[],[]],s=new Map;function r(o){if(s.has(o))return s.get(o);let a=t[o*9]/32767,l=t[o*9+1]/32767,h=t[o*9+2]/32767,c=a<.015?-1:1,u=(a-(c<0?-.0775:.108))/.0373,d=(l-.377)/.0287-u*c*.19,f=u*u+d*d,g=(1-Ta((Math.sqrt(f)-.78)/1.19))*Ta((h-.78)/.056),x=[a,l,h,-c*.0011*g,-g*(.0012+.00205*Math.max(-1,Math.min(1,d))),g*(.00135-.0056*Math.exp(-1.79*f))];return s.set(o,x),x}for(let o=0;o<e.length;o+=3){let a=e[o]*9;if(t[a+1]<11468||t[a+1]>15401||t[a+2]<25600||Math.abs(t[a]-492)>5510)continue;let l=r(e[o]),h=r(e[o+1]),c=r(e[o+2]),u=h[0]-l[0],d=c[0]-l[0],f=h[1]-l[1],g=c[1]-l[1],x=u*g-d*f;Math.abs(x)<1e-13||n[+(l[0]>.015)].push({a:l,b:h,c,s:u/x,t:d/x,u:f/x,v:g/x,x0:Math.min(l[0],h[0],c[0]),x1:Math.max(l[0],h[0],c[0])})}return(o,a)=>{let l=n[+(o>0)].filter(h=>a>=h.x0&&a<=h.x1);return(h,c)=>{let u=-1/0,d;for(let{a:f,b:g,c:x,s:m,t:p,u:b,v:_}of l){let v=a-f[0],w=h-f[1],T=v*_-w*p,S=w*m-v*b,E=1-T-S;if(E<-1e-6||T<-1e-6||S<-1e-6)continue;let y=R=>f[R]*E+g[R]*T+x[R]*S,M=y(2);M<=u||(u=M,d=new F(a+c*y(3),h+c*y(4),M+c*y(5)-85e-5))}if(!d)throw new Error("No surface at hair root "+[o,a,h]);return d}}}function yy(i,t,e,n){let s=Ta((e-.19)/.47),r=Ta((e-.39)/.48);e+=.315*e*(1-e)*Ta((e-.215)/.41);let o=Math.sqrt(1-i*i),a=e*(1-e),h=(.3769+.00345*i-.0041*(1-i*i)+25e-5*Math.sin(6*i+t))*(1-s)+s*(.3756+.00575*i-75e-5*(1-i*i)+52e-5*Math.sin(3.9*i+.81*t))+r*(.0018-.00235*i-.0028*i*i+52e-5*Math.sin(5.3*i+t)),c=.3769+.0042*i+.02815*o-.00115*i*o;return c+(h-c)*(e+.13*a)+a*(.0013-.002*i-.002*o+.006*(.8-i*i)-.005*i)+n*a*o*(.0046-.0059*i-.0046*i*i)}var _y=`
attribute vec4 strand,shape;
attribute vec3 tone;
uniform vec3 roots[NUM_STRANDS];
uniform vec2 lids,pixels;
uniform vec4 gaze,mood,walk,fold;
uniform vec3 lean,cradle,sun;
uniform mat3 tilt,lyingHead;
uniform vec2 place;
uniform float rollMix;
varying vec4 edgeData;
varying vec3 tint;
${Wu}
void main(){
 float t=position.x,side=position.z;
 float blink=side<0.?lids.x:lids.y;
 float high=strand.y;
 float phase=strand.z;
 vec3 root=roots[int(strand.x)];
 vec3 tip=shape.xyz;
 vec3 a,b;
 if(high>.5){
   // The long silver hair grows above the lid and barely follows a blink.
   tip.y+=.0016*mood.x+.004*mood.y-.0027*blink+.0013*sin(gaze.w*1.82+phase);
   tip.z+=.0016*sin(gaze.w*.93+phase)+.003*mood.y;
   a=vec3(tip.x*.233,shape.w,tip.z*.53);
   b=vec3(tip.x*.725,tip.y+shape.w*.425,tip.z*1.04);
 }else{
   // Fan just the outside of the lid. As the lid shuts, the fibres turn
   // forward and down while their tapered ends retain a small upward hook.
   float turn=blink*(.85+.12*sin(phase));
   float settle=smoothstep(.46,.94,blink);
   tip.x*=1.+.12*settle;
   tip.y+=(.0074+.0021*sin(phase))*settle;
   tip.z*=1.-.29*settle;
   tip.y-=turn*shape.w;
   tip.z+=.0026*turn;
   a=vec3(tip.x*.21,tip.y*.085-.0036*turn,tip.z*.54);
   b=vec3(tip.x*.69,tip.y*.44-.0024*turn,tip.z*.92);
 }
 float s=1.-t;
 vec3 p=root+portraitOffset(root)+3.*s*s*t*a+3.*s*t*t*b+t*t*t*tip;
 vec3 tangent=s*s*a+2.*s*t*(b-a)+t*t*(tip-b);
 vec3 w=pose(p),v=pose(p+.006*normalize(tangent));
 vec4 clip=projectionMatrix*viewMatrix*vec4(w,1.);
 vec4 dir=projectionMatrix*viewMatrix*vec4(v,1.);
 vec2 axis=(dir.xy/dir.w-clip.xy/clip.w)*pixels;
 vec2 width=vec2(-axis.y,axis.x)/max(.00001,length(axis));
 float taper=1.-.976*pow(t,high>.5?1.46:1.14);
 float radius=strand.w*taper*projectionMatrix[1][1]*.5*pixels.y/clip.w;
 float offset=position.y*(radius+1.);
 clip.xy+=width*offset*2.*clip.w/pixels;
 gl_Position=clip;
 float gloss=1.-abs(dot(normalize(v-w),normalize(sun+normalize(cameraPosition-w))));
 edgeData=vec4(offset,radius,t,tone.x*(high>.5?1.:1.-.415*smoothstep(.48,.96,blink)-.22*smoothstep(.59,.96,blink)));
 tint=vec3(tone.y+tone.z*gloss*gloss,high,phase);
}
`,by=`
varying vec4 edgeData;
varying vec3 tint;
void main(){
 float d=abs(edgeData.x),r=edgeData.y,t=edgeData.z;
 float visible=clamp(r+.5-d,0.,1.)-clamp(.5-r-d,0.,1.);
 float brow=tint.y;
 float fade=(1.-smoothstep(.785,1.,t))*smoothstep(.0,mix(.064,.201,brow),t);
 float light=clamp(tint.x+.051*sin(4.7*t+tint.z)+.035*(1.-min(d,1.)),0.,1.);
 vec3 shade=mix(vec3(.069,.046,.035),vec3(.559,.459,.372),light);
 vec3 glisten=mix(vec3(.495,.417,.330),vec3(.984,.923,.814),light);
 vec3 col=mix(shade,glisten,brow);
 gl_FragColor=vec4(col,visible*fade*edgeData.w);
}
`;function tp(i,t,e){let n=[],s=[],r=[],o=[],a=[],l=[],h=[],c=xy(e),u=64;function d(b,_,v,w,T,S,E,y,M){let R=l.length,L=R*8.83+b*2.151,N=_?.015+b*v:(b<0?-.0775:.108)+b*v*.0373,U=c(b,N),X=_?[U(w,0),U(w,1)]:[0,1].map(k=>Array.from({length:u+1},(z,$)=>U(yy(v,b,$/u,k)+w,$/u)));l.push(new F),h.push({side:b,brow:_,track:X});let P=_?32:14;for(let k=0;k<=P;k++){let z=n.length/3;for(let $ of[-1,1])n.push(k/P,$,b),r.push(R,+_,L,S),o.push(b*T[0],T[1],T[2],T[3]),a.push(E,y,M);k&&s.push(z-2,z-1,z,z,z-1,z+1)}}d(1,!0,.072,.43,[.186,.064,.061,.048],645e-6,.83,.72,.245),d(1,!0,.081,.426,[.154,.034,.055,.043],52e-5,.54,.52,.21),d(1,!0,.076,.423,[.109,.056,.074,.031],47e-5,.42,.55,.2),d(-1,!0,.075,.428,[.157,.065,.067,.056],56e-5,.56,.52,.29),d(-1,!0,.086,.423,[.137,.032,.053,.034],48e-5,.43,.57,.24),d(-1,!0,.071,.431,[.089,.057,.063,.044],43e-5,.3,.55,.21);let f=[[-.354,.003,.01,.019,.013,.47,.52,.16],[-.185,.006,.013,.021,.016,.52,.63,.23],[.038,.008,.015,.026,.02,.58,.73,.11],[.157,.01,.017,.025,.022,.6,.73,.22],[.309,.016,.021,.032,.027,.62,.76,.13],[.388,.017,.017,.027,.023,.57,.59,.4],[.506,.022,.019,.029,.026,.66,.84,.09],[.562,.027,.022,.034,.029,.6,.76,.47],[.671,.028,.015,.03,.022,.64,.81,.12],[.746,.025,.011,.028,.018,.61,.76,.2],[.812,.031,.012,.035,.019,.65,.84,.15],[.908,.024,.006,.026,.012,.51,.67,.28]];for(let b of[-1,1])for(let _=0;_<f.length;_++){let[v,w,T,S,E,y,M,R]=f[_],L=Math.sin(_*7.91+b*2.3);d(b,!1,v+.018*L,89e-5+35e-5*Math.cos(_*8.37-b),[w*(1+.095*L),T*(1-.11*L),S*(1+.055*b),E],y*.001,M,R,.246)}let g=new be;for(let[b,_,v]of[["position",n,3],["strand",r,4],["shape",o,4],["tone",a,3]])g.setAttribute(b,new ne(_,v));g.setIndex(s);let x=new St,m=new le({defines:{NUM_STRANDS:l.length},uniforms:{...t,pixels:{value:x},roots:{value:l}},transparent:!0,side:He,depthWrite:!1,vertexShader:_y,fragmentShader:by});m.forceSinglePass=!0;let p=new te(g,m);return p.name="\u8E66\u8E66 \xB7 \u7709\u9B1A\u548C\u4E0A\u773C\u77BC\u7D30\u6BDB",p.frustumCulled=!1,p.renderOrder=3,p.onBeforeRender=b=>{b.getDrawingBufferSize(x);let _=+(t.restShadow.value.w>.5);for(let v=0;v<h.length;v++){let{side:w,brow:T,track:S}=h[v],E=w<0?t.lids.value.x:t.lids.value.y;if(T)l[v].lerpVectors(S[0],S[1],E);else{let y=E*u,M=Math.min(u-1,Math.floor(y));l[v].lerpVectors(S[_][M],S[_][M+1],y-M)}}},i.add(p),p}function My(){let i=document.createElement("canvas"),t=i.width=4096,e=i.height=1024,n=i.getContext("2d",{alpha:!1}),s=t/(2*Math.PI),r=n.createLinearGradient(0,0,0,e);for(let[x,m]of[[0,"#171921"],[.31,"#20232a"],[.47,"#202027"],[.67,"#3d3332"],[1,"#211e21"]])r.addColorStop(x,m);n.fillStyle=r,n.fillRect(0,0,t,e),n.setTransform(s,0,0,s,.95*s,.51*s);function o(x,m,p,b,_){n.fillStyle=_,n.fillRect(x,m,p,b)}function a(x,m,p,b,_,v=0){n.save(),n.translate(x,m),n.scale(p,b);let w=n.createRadialGradient(0,0,0,0,0,1);w.addColorStop(0,_),v&&w.addColorStop(v,_),w.addColorStop(1,_.slice(0,7)+"00"),n.fillStyle=w,n.fillRect(-1,-1,2,2),n.restore()}function l(x,m,p){n.save(),n.translate(x,m),n.scale(p,p),a(.005,-.035,.3,.6,"#9dbdb538"),o(-.108,-.5,.213,.621,"#8a9e9e53"),o(-.005,-.5,.016,.63,"#0c171e91"),o(-.103,-.027,.204,.012,"#08181c49"),o(-.081,-.51,.052,.66,"#bdd3c53b"),o(.067,-.51,.039,.79,"#0c1b245f"),o(.083,-.51,.038,.78,"#1a1c28aa"),o(-.14,-.51,.054,.77,"#101b26a9"),o(.048,-.5,.008,.65,"#bbdad338"),a(-.056,.008,.058,.134,"#dfd5b73d"),a(.024,.068,.036,.081,"#dbe0c446"),a(-.044,.16,.19,.09,"#151a21ec"),n.restore()}function h(x,m,p,b){o(x,m,p,.019,"#754b377f"),o(x,m+.019,p,.15,"#110f1772");let _=x+.027;for(let v=0;v<17&&_<x+p-.04;v++){let w=.009+.011*(1+Math.cos(b+v*2.25)),T=.063+.038*Math.sin(v*.4+b)+.021*(v%2)+.013*Math.cos(5*v);o(_,m-T,w,T,["#3d3637","#503938","#4d3c34","#252c31","#2b2829","#3d3839"][v%6]),_+=w+.004}}function c(x,m,p){n.save(),n.translate(x,m),n.scale(p,p),a(0,0,.269,.288,"#cf734337"),a(-.015,.051,.186,.171,"#e2763b32"),o(-.004,.024,.008,.145,"#a6795666"),n.fillStyle="#db90555e",n.beginPath(),n.moveTo(-.028,-.035),n.lineTo(.026,-.035),n.lineTo(.05,.029),n.lineTo(-.049,.029),n.fill(),a(0,.021,.061,.022,"#f9bc788c",.42),a(.007,.02,.022,.023,"#ffdf9faf",.68),a(-.012,.164,.117,.026,"#f69b516b"),o(-.17,.165,.39,.123,"#160f149c"),n.restore()}function u(x,m,p){a(x,m+.077,p,.172,"#130f12ad",.58),a(x-.076,m+.023,p*.72,.127,"#5c474185",.5),a(x+.12,m+.012,.095,.121,"#373436fe",.62)}l(.476,.111,1),l(2.97,.121,.91),l(4.56,.089,1.58),h(.964,.222,.354,4),h(1.63,.18,.44,1),h(3.31,.26,.38,4),h(-.46,.175,.415,.4),h(2.32,.217,.39,2.3),c(.868,.105,.87),c(-.152,.091,1.22),c(2.125,.107,.86),c(3.421,.102,1.02),c(4.21,.046,1.4),a(.175,.116,.164,.43,"#657c763b"),a(.294,.16,.121,.283,"#100f1e6c"),a(.223,.076,.151,.159,"#ce794c42"),a(.229,.092,.024,.023,"#ffb26cbc",.65),a(.256,.065,.014,.013,"#ffe2af85",.75),a(.211,.125,.012,.013,"#ffbf9271",.65),a(.708,.08,.115,.37,"#19141d92"),a(1.386,.04,.26,.45,"#83999986"),a(1.84,.044,.097,.293,"#95b1be36"),a(2.73,.002,.18,.54,"#d385533d"),a(3.75,.048,.185,.481,"#74969672"),a(4.8,.02,.18,.42,"#94120f12");for(let x of[-.302,.377,1.611,2.717,3.216,4.023,4.89])u(x,.348,.472);for(let[x,m]of[[.202,.081],[.77,.146],[.906,.125],[.808,.175],[1.657,.114],[2.768,.061],[3.321,.12],[3.37,.071],[4.86,.115],[-.076,.01]])a(x,m,.014,.014,"#fbb575aa",.84),a(x+.026,m+.011,.007,.007,"#fdc58274",.84);let d=document.createElement("canvas");d.width=t,d.height=e;let f=d.getContext("2d",{alpha:!1});f.drawImage(i,0,0),f.filter="blur(10px)",f.drawImage(i,0,0);let g=new sr(d);return g.wrapS=kn,g}function ep(i){let t=new le({uniforms:{viewRoom:{value:My()},quiet:i},depthTest:!1,depthWrite:!1,vertexShader:`
 varying vec3 ray;varying vec2 uv0;
 void main(){
   uv0=position.xy;
   ray=vec3(uv0.x/projectionMatrix[0][0],uv0.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
   gl_Position=vec4(uv0,.99999,1.);
 }`,fragmentShader:`
 varying vec3 ray;varying vec2 uv0;uniform sampler2D viewRoom;uniform float quiet;
 void main(){
   vec3 r=normalize(ray);
   float theta=atan(r.x,-r.z);
   float el=-asin(r.y);
   vec2 uv=vec2((theta+.95)*.15915494,1.-(el+.51)*.63662);
   vec3 room=textureLod(viewRoom,uv,3.5).rgb;
   vec3 rug=mix(vec3(.223,.177,.148),vec3(.093,.082,.086),smoothstep(.5,1.37,el));
   room=mix(room,rug,smoothstep(.389,.663,el));
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
   float shade=1.-.157*dot(uv0,uv0)-.123*quiet;
   gl_FragColor=vec4(room*shade+grain*.012,1.);
 }`}),e=new te(new _n(2,2),t);return e.frustumCulled=!1,e.renderOrder=-100,e}function np(i){let t=i.width=Math.min(2180,Math.round(innerWidth*1.4)),e=i.height=Math.min(1710,Math.round(innerHeight*1.4)),n=i.getContext("2d",{alpha:!1,willReadFrequently:!0}),s=(c,u,d)=>(d=Math.max(0,Math.min(1,(d-c)/(u-c))),d*d*(3-2*d)),r=n.createImageData(t,e),o=r.data,a=84,l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296;for(let c=0;c<t;c++){let u=c/t,d=s(.04,.21,u)*(1-s(.265,.43,u))+.21*s(.33,.42,u)*(1-s(.42,.49,u)),f=s(.53,.89,u)*(1-s(.87,1.07,u)),g=s(.51,.77,u);for(let x=0;x<e;x++){let m=x/e,p=4*(x*t+c),b=d*(1-s(.08,.78,m)),_=f*(.55+.45*Math.cos(m*8-2.5))*(1-s(.52,.62,m)),v=g*(s(.46,.59,m)-s(.58,.65,m)),w=s(.55,.91,m)*(.68+.29*Math.cos(u*11-1.2)),T=(l()-.5)*4.3+1.7*Math.sin(u*18+m*.2)+3.65*Math.cos(u*12+m);o[p]=26+61*b+61*_+47*v+57*w+T,o[p+1]=28+68*b+25*_+28*v+39*w+T,o[p+2]=33+66*b+12*_+19*v+22*w+T,o[p+3]=255}}n.putImageData(r,0,0);function h(c,u,d,f){let g=n.createRadialGradient(c,u,0,c,u,d);g.addColorStop(0,"rgba(255,198,128,"+f+")"),g.addColorStop(.51,"rgba(255,193,113,"+f*.87+")"),g.addColorStop(1,"#ffd39700"),n.fillStyle=g,n.fillRect(c-d,u-d,d*2,d*2)}for(let[c,u,d,f]of[[.917,.38,.044,.075],[.876,.31,.1,.085],[.807,.272,.034,.19],[.838,.285,.025,.084],[.736,.355,.039,.099],[.118,.12,.15,.076]])h(c*t,u*e,d*e,f)}var ls=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),wy=i=>ls(i)**2*(3-2*ls(i)),br=(i,t,e)=>wy((e-i)/(t-i)),Wc=(i,t,e,n,s)=>br(i,t,s)*(1-br(e,n,s));function ip(){let i=-20,t=0,e=0,n=.58,s=.607,r=0,o=0;return function({t:l,dt:h,time:c,waking:u=0,knock:d,dir:f,pet:g,reply:x,noseOut:m,sniff:p,lookX:b,lookY:_,follow:v,attention:w,cam:T,faceMotion:S,touchSide:E,calm:y}){let M=l-d,R=(K,tt,at)=>K+(tt-K)*(1-Math.exp(-at*h));c<i&&(t=0,e=0,n=.648,s=.674,r=o=0),i=c;let L=Wc(.06,.25,1.16,2.84,M)*(1-g),N=Wc(.17,.69,1.63,3.99,M),U=(.41*br(.16,.68,c)+.59*br(1.11,1.71,c))*(1-br(2.85,5.76,c)),X=y*(.5+.5*Math.sin(1.04*c+.7*Math.sin(.54*c))),P=y*Wc(.03,1.39,4.4,6.9,(c+8)%19.57)*(1-w)*(1-v),k=v*ls((Math.abs(b)+Math.abs(_))*1.56),z=Math.max(u,U*.43,N,k*.64,w*.6);e=R(e,f*L,11),r=R(r,P*(1-z),3.2),o=R(o,z,6);let $=Math.max(.68*u*y,.89*N,.36*k,.74*m,g*.33,.21*U)*(1-.52*x);t=R(t,$,$>t?6.1:3.65);let st=1-g,lt=.518+.072*(X-.55)+.304*r-.395*o,ht=(.197*(1-br(.11,.52,c))+.046*(1-br(.92,1.6,c)))*(1-o),yt=ls(lt+ht,.035,.985);n=R(n,yt,8.1),s=R(s,yt+.022,6.9),S.a=Math.max(S.a,n),S.b=Math.max(S.b,s),S.depth=ls(S.depth+.136+.205*o),S.x=ls(S.x*.81+f*L*.65-.26*(1-o),-1,1),S.y=ls(S.y*.64-.43*L-.24*u+.19*U+.086,-1,1);let Y=Wc(.015,.125,.176,.379,M)*y;S.earL+=Y*(.075-.097*f),S.earR+=Y*(.075+.097*f);let B=.5*T+.043+.156*e+.123*b*st*y-.068*o+.085*g*E+.027*X,J=.213-.161*t+.043*_*st+.028*x+.018*r+.013*S.breath-.103*g+.019*p,Q=-.064+.023*Math.sin(.9*l)*y+.057*e-.111*E*g;return{raise:t,inspect:o,quiet:r,y:ls(B,-.39,.24),p:ls(J,-.093,.273),r:Q,dy:.051*t+.007*g+.0018*S.breath+.009*p,dz:.031*m+.0038*g+.0024*S.breath,focus:e}}}var vo=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),rp=i=>vo(i)**2*(3-2*vo(i)),cs=(i,t,e)=>rp((e-i)/(t-i)),ei=(i,t,e,n,s)=>cs(i,t,s)*(1-cs(e,n,s));function Sy(i,t){let e=i-t*.038;return .16*cs(.24,.54,e)+.83*cs(.43,.894,e)-.176*cs(1.11,1.33,e)-.207*cs(1.36,1.68,e)-.121*cs(1.92,2.29,e)-.486*cs(2.29,2.89,e)+(.012*t+.011*Math.sin(e*8.7))*ei(1.18,1.32,2.23,2.71,e)}function op(){let i=0,t=0,e=.27,n=4,s=.92,r=4.6,o=0,a=0,l=0,h=0,c=0,u=0,d=0,f=0,g=58171,x=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;return function({t:p,dt:b,lookX:_,lookY:v,follow:w,attention:T,signal:S,trot:E,pet:y,quick:M,flick:R,arrival:L,blinkTime:N,rollT:U,zoom:X,rollShown:P,kissTime:k,calm:z,idle:$,side:st}){let lt=(A,q,it)=>q+(A-q)*Math.exp(-b*it),ht=(A,q)=>L?.985*ei(.418,.83,1.02,1.91,A-.024*q):Sy(A,q),yt=ht(N,0),Y=ht(N,1),B=(yt+Y)*.5,J=(L?.047:.106)*ei(.32,1.18,1.48,2.87,N),Q=ei(.15,.64,1.03,1.63,k),K=sp(p-R),tt=L?ei(.16,.74,.98,1.9,N):0,at=.36+.5*Math.sin(.91*R),pt=A=>z*(.119*(K*(1+A*at)+.49*sp(p-R-.214-.064*A)*(1-A*at))+.018*Math.sin(1.35*p+.47*A)+.012*Math.cos(p*.971+2.1*A)+.062*y+.047*tt+.035*Math.max(0,A*_));n>=r&&(n=0,s=.28+x()*.79,r=1.9+x()*3.4,o=(x()-.5)*.98,a=x()*.51-.19),n+=b;let Ft=z*ei(.005,.135,s+.13,s+.49,n)*(1-T)*(1-w)*(1-S),Pt=o*Ft,D=a*Ft,$t=$>5.6&&!P&&S<.02?z*ei(.04,.54,1.64,2.88,(p+3.83)%26.51):0;u=lt(u,$t*(1-T)*(1-w),4.75);let Ot=Math.sin(p*1.84+.25*Math.sin(.52*p))+.17*Math.sin(p*3.67+.41),Nt=J+.053*u,Et=cs(.65,.985,U);c=lt(c,(1-T)*Et,4);let Zt=z*(1-y)*(1-B);i=lt(i,(_*.86+Pt+.17*c)*Zt-.394*ei(1.16,1.52,2.08,2.76,N)*z,21),t=lt(t,(-v*.86+D+.26*c+.115*S)*Zt+.34*ei(1.32,1.86,2.45,3.1,N)*z,19),l=lt(l,Pt,4.4),h=lt(h,D,3.8);let gt=.36+.19*S+.21*X+.13*c+.26*Q+.18*y+.045*Ot;e=lt(e,vo(gt),2.65);function I(A){let q=p-M-.01*A,it=(.83+.16*Math.sin(M*.78)**2)*ei(0,.108,.148,.404,q),ct=P?.8*ei(.134,.204,.234,.344,U):.5*ei(.108,.216,.228,.368,U),nt=rp(y*(1.047+.043*st*(2*A-1))),Dt=.048+.011*Math.sin(p*1.12+A*.31);return vo(Math.max(Dt*(1-c)*(1-E),A?Y:yt,.55*u,it*z,nt,.65*Q,ct))}return d=vo(I(0),d-b*4.5,d+b*12),f=vo(I(1),f-b*4.5,f+b*12),{a:d,b:f,reply:B,tip:Nt,depth:e,x:i,y:t,headX:l*.144,headY:-h*.122,breath:Ot,earL:pt(-1),earR:pt(1),snuggle:Q,awake:c}}}function sp(i){return ei(0,.105,.148,.379,i)*Math.cos((i-.088)*9.2)}function ap(i,t,e,n,s,r,o,a,l,h=!1){let c=new so;c.setAttribute("position",new ne([-1,0,0,1,0,0,0,1,0],3));let u=h?139e3:282e3,d=9383,f=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,g=new Int16Array(9*u),x=new Int16Array(8*u),m=new Float32Array(6*u),p=new Float32Array(7*u),b=new Int8Array(4*u),_=new Float32Array(4*u),v=0;for(let L=0;L<325990;L++){let N=L*9,U=n[N]/32767-.015,X=n[N+1]/32767,P=n[N+2]/32767,k=Math.abs(U);if(Math.abs(U-.00254)<.009&&X<-.18||X<-.558||P>.876&&k<.053&&X>.275&&X<.351||P>.785&&((k-.093)/.051)**2+((X-.377)/.041)**2<1.02||P>.812&&k>.089&&X<.323&&X>.101)continue;let z=P>.727&&X>.21,$=k>.123&&X>.487&&P>.43,st=P>.31&&P<.784&&X>.044&&X<.324,lt=$?1.28:z?.83:st?.87:X<-.311?.57:.74,ht=Math.floor((h?.46:1)*lt+f());for(let yt=0;yt<ht&&v<u;yt++){let Y=v*4,B=f()<.089,J=(X>.445&&P>.646?.74:1)*(.013+f()*.019)*(B?1.52:1)*($?.61:z?.44:st?1.1:X<-.31?.51:.75),Q=P>.86&&k<.117&&X>.218&&X<.325;_[Y]=Q?J*.423:J,_[Y+1]=(44e-5+(B?14e-5:36e-5)*f())*(Q?.66:1),_[Y+2]=(f()+f()-1)*($?.69:.46),_[Y+3]=f()+(B?1:0),g.set(n.subarray(N,N+9),v*9),x.set(s.subarray(L*8,L*8+8),v*8),m.set(o.subarray(L*6,L*6+6),v*6),p.set(r.subarray(L*7,L*7+7),v*7),b.set(e.subarray(L*4,L*4+4),Y),v++}}for(let L=0;L<325990&&v<u;L++){let N=L*9,U=Math.abs(n[N]/32767-.015),X=n[N+1]/32767,P=n[N+2]/32767;if(P<.826||U>.146||X>.328||X<.213||U<.004||.034-U>.77*(.322-X)||U>.055&&P>.887&&f()>.13||P<.887&&U<.06||P<.87&&U<.086)continue;let k=Math.max(0,Math.min(1,(U-.077)/.024,(.325-X)/.026,(X-.213)/.021,(.146-U)/.031)),z=v*4;_[z]=(.0023+f()*.0029)*(1+k*2.67),_[z+1]=31e-5+f()*18e-5+k*24e-5,_[z+2]=(f()+f()-1)*.31,_[z+3]=f(),g.set(n.subarray(N,N+9),v*9),x.set(s.subarray(L*8,L*8+8),v*8),m.set(o.subarray(L*6,L*6+6),v*6),p.set(r.subarray(L*7,L*7+7),v*7),b.set(e.subarray(L*4,L*4+4),z),v++}for(let L=0;L<325990&&v<u;L++){let N=L*9,U=Math.abs(n[N]/32767-.015),X=n[N+1]/32767;if(n[N+2]/32767<.812||((U-.093)/.051)**2+((X-.377)/.041)**2>1.02)continue;let k=v*4;_[k]=.0032+f()*.0044,_[k+1]=23e-5+f()*2e-4,_[k+2]=(f()+f()-1)*.34,_[k+3]=3+f(),g.set(n.subarray(N,N+9),v*9),x.set(s.subarray(L*8,L*8+8),v*8),m.set(o.subarray(L*6,L*6+6),v*6),p.set(r.subarray(L*7,L*7+7),v*7),b.set(e.subarray(L*4,L*4+4),k),v++}let w=v;for(let L=0;L<325990&&v<u;L++){let N=L*9,U=n[N]/32767,X=n[N+1]/32767;if(n[N+2]/32767<.816||X<.37||X>.424)continue;let k=U<.015?-1:1,z=k*(U-(k<0?-.0775:.108))/.0373,$=X-.375-.00575*z;if(z<-1.24||z>1.22||$<.002||$>.042)continue;let st=Math.exp(-((z+.62)**2)/.198),lt=z*3.12+Math.sin(z*6.76+.47*k)*.112+$*5.1+.073*k,ht=lt-Math.round(lt),yt=1-3.5*ht*ht,Y=Math.floor(.13+st*1.11+yt*.73+f());for(let B=0;B<Y&&v<u;B++){let J=v*4;_[J]=(.0043+.0079*f()+.0022*st)*(.75+.43*yt),_[J+1]=186e-6+182e-6*f(),_[J+2]=-.72*ht+.61*(f()+f()-1),_[J+3]=5+.998*f(),g.set(n.subarray(N,N+9),v*9),x.set(s.subarray(L*8,L*8+8),v*8),m.set(o.subarray(L*6,L*6+6),v*6),p.set(r.subarray(L*7,L*7+7),v*7),b.set(e.subarray(L*4,L*4+4),J),v++}}function T(L,N,U){let X=new ro(L.subarray(0,v*N),N);for(let[P,k,z]of U)c.setAttribute(P,new Nn(X,k,z,!(L instanceof Float32Array)))}T(g,9,[["origin",3,0],["plume",1,3],["uv",2,4],["normal",3,6]]),T(x,8,[["limbsF",4,0],["limbsB",4,4]]),T(m,6,[["loafTail",3,0],["loafNormal",3,3]]),T(p,7,[["curled",3,0],["newN",4,3]]),T(b,4,[["groom",4,0]]),T(_,4,[["filament",4,0]]),c.instanceCount=w,c.boundingSphere=i.boundingSphere;let S=new le({transparent:!0,depthWrite:!1,side:He,uniforms:t,defines:{SILK:1},vertexShader:`attribute vec4 filament; attribute vec3 origin;
`+a.replace(/\bposition\b/g,"origin").replaceAll("triangleCoord","position"),fragmentShader:l});S.forceSinglePass=!0;let E=new te(c,S);E.renderOrder=2;let y=new so;for(let[L,N]of Object.entries(c.attributes)){if(L==="position"){y.setAttribute(L,N);continue}let U=N.data,X=U.stride,P=new ro(U.array.subarray(w*X),X);y.setAttribute(L,new Nn(P,N.itemSize,N.offset,N.normalized))}y.boundingSphere=i.boundingSphere,y.instanceCount=v-w;let M=new le({transparent:!0,depthWrite:!1,side:He,uniforms:t,defines:{SILK:1,LID_TUFTS:1},vertexShader:S.vertexShader,fragmentShader:l});M.forceSinglePass=!0;let R=new te(y,M);return R.renderOrder=2.1,E.add(R),E}function lp(){let i=9239,t=64,e=new Uint8Array(t*t*t);for(let s=0;s<e.length;s++)e[s]=(i=Math.imul(i,1664525)+1013904223>>>0)>>>24;let n=new Jr(e,t,t,t);return n.format=lo,n.type=ui,n.magFilter=gn,n.minFilter=gn,n.wrapS=n.wrapT=n.wrapR=kn,n.needsUpdate=!0,n}function cp(i){let t=Math.min(1.65,Math.max(1.32,devicePixelRatio||1),2440/innerWidth,1740/innerHeight),e=i.width=Math.ceil(innerWidth*t),n=i.height=Math.ceil(innerHeight*t),s=n/1e3,r=e/s,o=i.getContext("2d",{alpha:!1,willReadFrequently:!0}),a=document.createElement("canvas"),l=60,h=Math.min(s,.98),c=a.getContext("2d");a.width=Math.ceil((r+2*l)*h),a.height=Math.ceil(1120*h),c.setTransform(h,0,0,h,l*h,l*h);let u=Math.PI,d=2932342;function f(){return d=Math.imul(1664525,d)+1013904223>>>0,d/4294967296}let g=B=>Math.max(0,Math.min(1,B));function x(B,J,Q){let K=g((Q-B)/(J-B));return K*K*(3-2*K)}function m(B,J,Q,K,tt,at=0){if(c.fillStyle=tt,!at)return c.fillRect(B,J,Q,K);c.beginPath(),c.roundRect(B,J,Q,K,at),c.fill()}function p(B,J,Q,K,tt,at=0){c.fillStyle=tt,c.beginPath(),c.ellipse(B,J,Q,K,at,0,2*u),c.fill()}function b(B,J,Q,K,tt,at){c.strokeStyle=at,c.lineWidth=tt,c.beginPath(),c.moveTo(B,J),c.lineTo(Q,K),c.stroke()}function _(B,J,Q,K,...tt){let at=c.createLinearGradient(B,J,B+Q,J+K);return tt.forEach((pt,Ft)=>at.addColorStop(Ft/(tt.length-1),pt)),at}function v(B,J,Q,K,tt,at){c.save(),c.translate(B,J),c.scale(Q,K);let pt=c.createRadialGradient(0,0,0,0,0,1);pt.addColorStop(0,tt),pt.addColorStop(.46,at),pt.addColorStop(1,at.slice(0,7)+"00"),m(-1,-1,2,2,pt),c.restore()}function w(B){if(o.save(),o.setTransform(s,0,0,s,0,0),"filter"in o)o.filter="blur("+B*s+"px)",o.drawImage(a,-l,-l,a.width/h,a.height/h);else{let J=document.createElement("canvas"),Q=document.createElement("canvas");J.width=Q.width=Math.ceil((r+2*l)/B*1.55),J.height=Q.height=Math.ceil(1120/B*1.55);let K=J.getContext("2d"),tt=Q.getContext("2d");K.imageSmoothingQuality="high",K.drawImage(a,0,0,J.width,J.height),tt.globalCompositeOperation="lighter",K.globalCompositeOperation="lighter";let at=[.036,.111,.215,.276,.215,.111,.036];for(let pt=-3;pt<=3;pt++)tt.globalAlpha=at[pt+3],tt.drawImage(J,pt,0);K.clearRect(0,0,J.width,J.height);for(let pt=-3;pt<=3;pt++)K.globalAlpha=at[pt+3],K.drawImage(Q,0,pt);o.imageSmoothingQuality="high",o.drawImage(J,-l,-l,r+2*l,1120)}o.restore(),c.clearRect(-l,-l,r+l*2+2,1122)}let T=g((r-500)/760),S=(.318+.036*T)*r,E=r-Math.min((.139+.055*T)*r,269),y=479,M=.58+.42*T;m(-100,-100,r+200,1300,_(0,0,r,240,"#f6edda","#f1dfc8","#e4cbb0","#c2a689","#a38770")),v(S+.06*r,80,.45*r,500,"#fff1cfba","#fff2d974"),v(.73*r,435,.31*r,490,"#754a333a","#79523326"),m(S-8,406,r,78,_(0,406,0,75,"#aa805900","#93634632","#68433377")),m(S,438,r,40,_(0,438,0,40,"#eed6b6","#c79e77","#916543")),c.save(),c.beginPath(),c.rect(S,0,r,445),c.clip();for(let B=0;B<8;B++){let J=S+r*.12+f()*.66*r,Q=45+f()*365;for(let K=0;K<14;K++)p(J+(f()-.5)*190,Q+(f()-.5)*130,21+f()*50,14+f()*18,K%3?"#ffedc129":"#774e3720",-.88+f()*.53)}c.restore(),m(-90,-90,S+100,520,_(0,30,24,378,"#fffef1","#fcfcdf","#d4dfb7","#f7eac9")),c.save(),c.beginPath(),c.rect(-90,-70,S+92,470),c.clip();for(let B=0;B<46;B++){let J=f()*S,Q=140+f()*245+Math.sin(J*.015)*57,K=["#7d9055a6","#91b68081","#fffcdcb5","#b2bf76c4","#647d45b4","#dddf9fc4"][B%6];for(let tt=0;tt<9;tt++)p(J+(f()-.5)*157,Q+(f()-.5)*118,14+f()*33,12+f()*20,K,f()*2)}v(S*.33,75,S*.85,254,"#fffef9","#fffce994"),c.restore(),w(16);for(let B=0;B<13;B++){let J=f()*S,Q=140+f()*213;for(let K=0;K<14;K++){let tt=J+105*(f()-.5),at=Q+93*(f()-.5),pt=3+f()**2*18;tt<S-13&&(p(tt,at,pt,pt,["#fffff289","#fffddb69","#fffff088","#f3efb778"][K%4]),p(tt,at,pt*.82,pt*.82,"#ffffeb29"))}}v(S*.31,73,S*.81,125,"#ffffefd9","#ffffed88"),w(2.4);let R=S*.43;m(R-11,-86,24,504,_(R-12,0,22,0,"#f2e6c8","#fffffa","#fffbee","#e0cfb1")),m(-95,148,S+105,14,_(0,148,0,16,"#fffce2","#fffcf3","#f9ebd1")),m(S-32,-90,53,534,_(S-32,0,53,0,"#e7d6ae","#fff7de","#fff6da","#cba981")),m(-98,397,S+130,35,_(0,397,0,35,"#fffeed","#fbebc9","#eed8b6","#bf9166")),m(-90,429,S+127,49,_(0,429,0,49,"#a77752","#c49d73","#e1bf8f","#ae825f"));let L=Math.max(4,Math.round(6+T*2)),N=M*27,U=S-(.14+.38*T)*L*N;v(U,162,M*180,387,"#fffdf3cc","#ffefc781");for(let B=0;B<L;B++){let J=U+B*N+Math.sin(B*2)*3,Q=453+Math.sin(B*2.24)*5,K=B>L*.54;c.save(),c.translate(J,-80),c.transform(1,0,(B-L*.5)*.0042-.018,1,0,0),m(-5,0,N*1.51,Q+80,_(-4,0,N*1.51,-.6,K?"#fff5d994":"#fffef299","#fffff3ee",K?"#bd9572af":"#dac69faf","#f7ebcfad"),7),m(-4,Q+58,N*1.3,13,"#fee7be78",4),c.restore()}w(5.2),c.save(),c.translate(E,0),c.scale(M,1),m(2,313,560,146,_(0,311,0,175,"#805435","#a9724b","#825336"),5),m(13,458,20,24,"#724a33"),m(199,458,22,24,"#62402a"),m(18,316,226,119,_(20,315,0,132,"#41251c","#6b4534","#885537","#573527"),4);let X=32;for(let B=0;B<8;B++){let J=63+36*f(),Q=11+10*f();c.save(),c.translate(X,434),B<2&&c.rotate(.22),m(0,-J,Q,J,["#8f5c33","#dec3a3","#ab7050","#8a805b","#e9c6a0","#966a48","#ddbb90","#d69d6c"][B],2),m(2,-J+8,Q-3,4,"#ffe9bb91"),m(1,-14,Q-2,2,"#66382286"),c.restore(),X+=Q+3}m(-8,296,540,23,_(-10,296,0,24,"#ffdb9b","#d59d66","#a16c48","#805038"),5),m(0,317,536,18,_(0,316,0,19,"#35201499","#53342100")),m(267,321,190,118,"#a3714c",4);for(let B=0;B<18;B++)m(269+9*B,326,4,107,"#6943276c");for(let B=0;B<3;B++){let J=[145,136,149][B],Q=274-B*19;m(J,Q,128,21,["#945534","#f6dbb3","#74533a"][B],3),m(J+11,Q+4,115,13,"#fbe1b889",3)}p(90,294,66,5,"#4732258f"),c.restore();let P=E+M*75;c.save(),c.translate(P,210),c.scale(M,M);let k=[[-140,-83],[-70,-132],[-13,-206],[57,-170],[84,-114],[134,-56],[36,-91],[-27,-55]];for(let[B,J]of k){let Q=Math.sign(B),K=30+f()*23,tt=0,at=13;for(let pt=1;pt<=13;pt++){let Ft=pt/13,Pt=Math.pow(Ft,1.47)*B,D=13+(J-13)*Ft-K*Math.sin(Ft*u);if(b(tt,at,Pt,D,3.5-Ft*1.2,"#776947"),tt=Pt,at=D,Ft<.4||f()<.24)continue;let $t=pt%2?1:-1,Ot=-$t*(.2+f()*.87)-.32*Q,Nt=["#9b9c5a","#778154","#596743","#a29c5b","#707f49","#506144","#788250"][Math.floor(7*f())],Et=Pt+$t*18,Zt=D-6-4*f(),gt=14+f()*11;b(Pt,D,Et,Zt,1.5,"#796448"),p(Et,Zt,gt,8+f()*5,Nt,Ot),p(Et-2,Zt-3,gt*.84,4,"#eaca7d48",Ot)}}c.restore(),c.save(),c.translate(P,297),c.scale(M,1),c.beginPath(),c.moveTo(-37,0),c.bezierCurveTo(-63,-12,-62,-56,-34,-66),c.quadraticCurveTo(-18,-73,-25,-95),c.lineTo(23,-95),c.bezierCurveTo(20,-64,29,-75,45,-56),c.quadraticCurveTo(63,-32,37,0),c.closePath(),c.fillStyle=_(-54,0,108,0,"#ecceab","#fff0cb","#deba96","#c09472","#b38462"),c.fill(),p(-29,-39,9,15,"#fff1c779",.52),p(-1,-94,26,5,"#a57553"),c.restore(),w(5.8),m(-100,y,r+200,640,_(0,y,0,139,"#956441","#bd8b61","#e4bb8b","#dec199"));for(let B=0;B<250;B++)m(1.3*r*f()-120,480+f()*141,60+f()*340,.6+f()*3,B%2?"#ffdfaa50":"#92563726");v(S*.39,515,S*1.36,80,"#fff7d7e6","#fff1c681"),v(E+45,478,301*M,42,"#4e2f1ed3","#62351b69"),w(8);let z=Math.max(760,r*1.14);p(r*.54,1045,z,505,"#57351c6c"),p(r*.54,1043,z,496,_(0,548,r*.13,430,"#c8ad8e","#e2c8a7","#e6cfb3","#d5b999","#c2a789")),v(r*.48,724,r*.62,207,"#fff2d665","#fdecce31"),w(4.2),c.save(),c.transform(1,0,1.23,1,-603,0);let $=Math.max(145,Math.min(360,r*.255));for(let B=-2;B<=1;B++){let J=r*.23+B*$;m(J,499,$-24,122,_(0,490,0,140,"#fff5cc53","#fff5d796","#fff5d77a")),m(J+5,642,$-29,252,_(0,642,0,260,"#fff6d784","#fff5d670","#fff5d630","#fff5d600"))}c.restore();for(let B=0;B<13;B++){let J=f()*r,Q=550+f()*231;for(let K=0;K<7;K++)p(J+(f()-.5)*185,Q+(f()-.5)*71,22+f()*44,5+f()*11,K%2?"#fffbdc44":"#8864421f",-.21+f()*.4)}w(8.8);let st=o.getImageData(0,0,e,n),lt=st.data,ht=Float32Array.from({length:65536},()=>f()-.5);function yt(B,J){let Q=Math.floor(B),K=Math.floor(J),tt=B-Q,at=J-K,pt=((K&255)<<8)+(Q&255);return(1-at)*(ht[pt]*(1-tt)+ht[pt+1&65535]*tt)+at*(ht[pt+256&65535]*(1-tt)+ht[pt+257&65535]*tt)}for(let B=0;B<n;B++){let J=B/n,Q=x(.55,.68,J)*(1-.83*x(.801,1,J)),K=(J-.45)*1e3,tt=J>.54?1.2/(.47+J):1;for(let at=0;at<e;at++){let pt=(B*e+at)*4,Ft=at/e,Pt=at/s,D=1-.087*((Ft-.407)**2+(J-.51)**2)+.018*Math.max(0,.64-Ft),$t=(f()-.5)*(3.6+11*Q);if(Q>0){let Ot=yt(Pt*.042,K*.124),Nt=yt(Pt*.185+Ot,K*.53*tt);$t+=Q*(Nt*19+Ot*10+yt(Pt*.011,K*.033)*5)}lt[pt]=lt[pt]*D+$t,lt[pt+1]=lt[pt+1]*D+$t,lt[pt+2]=lt[pt+2]*D+$t}}let Y=Math.round(e*n*.089);for(let B=0;B<Y;B++){let J=3+f()*(e-7),Q=.569+f()*.395,K=Q*n,tt=x(.56,.695,Q)*(1-.935*x(.794,.974,Q)),at=s*(1.7+f()*2.2),pt=yt(J*.029,K*.052)*1.93+(f()-.54)*1.1,Ft=(f()<.48?1:-1)*tt*(5+10.5*f());for(let Pt=0;Pt<=3;Pt++){let D=((0|K-Pt*at/3)*e+(0|J+pt*Pt*.665))*4,$t=Ft*(Pt===0?.32:Pt===3?.66:1);lt[D]+=$t,lt[D+1]+=$t,lt[D+2]+=$t}}o.putImageData(st,0,0)}var hp=`
void lidEdges(float dx,float side,float shut,float blink,float drowsy,float x2,float arc,
              float box,out float seam,out float upper,out float lower){
     seam=mix(.3769+.00345*dx-.0041*(1.-x2)+.00025*sin(6.*dx+side),
                   .3756+.00575*dx-.00075*(1.-x2)+.00052*sin(3.9*dx+.81*side),
                   smoothstep(.19,.66,shut));
     seam+=drowsy*(.0018-.00235*dx-.0028*x2+.00052*sin(5.3*dx+side));
     float top=.3769+.0042*dx+.02815*arc-.00115*dx*arc;
     float bottom=.3769+.0042*dx-.0264*arc-.0018*dx*arc;
     float pocket=blink*(1.-blink);
     float rise=pocket*(.0013-.002*dx);
     float kindness=.006*pocket*(.8-x2)-.005*dx*pocket;
     upper=mix(top,seam,blink+.13*pocket)+rise-.002*arc*pocket+kindness;
     lower=mix(bottom,seam,blink-.10*pocket)+rise+.003*arc*pocket+kindness*.5;
     float crescent=box*pocket*arc;
     upper+=crescent*(.0046-.0059*dx-.0046*x2);
     lower+=crescent*(.0035-.003*dx);
}
`,up=`float softUnion(float a,float b,float k){
 float h=clamp(.5+.5*(b-a)/k,0.,1.);
 return mix(b,a,h)-k*h*(1.-h);
}
float pads(vec3 v){
 float rear=step(v.z,0.);
 float right=step(.0175,v.x);
 float px=mix(mix(-.070,.104,right),mix(-.106,.143,right),rear);
 vec2 p=v.xz-vec2(px,mix(.477,-.307,rear));
 p.x*=sign(v.x-.0175);
 p.x+=.059*p.y;
 vec2 k=vec2(abs(p.x),p.y);
 float base=length(vec2((k.x-.017)/.0205,(k.y+.031)/.019));
 base=softUnion(base,length(vec2(k.x/.023,(k.y+.0175)/.023)),.414);
 float q=length(vec2((k.x-.015+.20*(k.y-.035))/.0127,(k.y-.037+sign(p.x)*.0023)/.0187));
 float side=length(vec2((k.x-.043+.31*(k.y-.020))/.0128,(k.y-.020+.0014*sign(p.x))/.0175));
 return min(min(side,q),base);
}
`,Aa=`
varying float height;
attribute vec4 groom;uniform vec4 gaze;
attribute vec3 loafTail,loafNormal;uniform float perched;attribute vec3 curled;attribute vec4 newN;
attribute float plume;
attribute vec4 limbsF,limbsB;
uniform vec4 fold,support,restShadow;
uniform vec4 care;
uniform vec4 walk,paw0,paw1,paw2,paw3,arm0,arm1,arm2,arm3;
uniform vec2 place;
uniform float rollMix;
uniform mat3 lyingHead;
uniform vec3 cradle;
uniform mat3 tilt;
uniform vec3 lean;
uniform vec4 mood;
uniform vec2 tail;
${hp}
uniform mat4 lightSpace;uniform vec2 ears,lids;
${Hc}
uniform vec4 brush;
uniform vec3 strokeDirection;
uniform vec4 palm,wake,nestle;
uniform vec3 pressDir,comb;
#ifdef PICK_COAT
 varying float zone;
#endif
varying vec3 P,N,V;varying vec3 lightUV;
${up}
varying vec2 U;
varying vec4 gathered;
varying float fuzz,streak; varying vec4 flowAO; varying vec3 fibreDir;
// Side-to-side shift of the folded thighs. Carry its derivative through the
// normal and the direction of each hair so the glints follow the new contour.
float slope(float a,float b,float x){
 float t=clamp((x-a)/(b-a),0.,1.);
 return 6.*t*(1.-t)/(b-a);
}
vec4 foldedThigh(vec3 q) {
 float x=q.x-.015;
 // A curved rear boundary keeps the original tail attachment fixed.
 float outside=smoothstep(.108,.245,abs(x));
 float dz=q.z+.112*outside;
 float seat=smoothstep(-.539,-.318,dz);
 float seatZ=slope(-.539,-.318,dz);
 float seatX=seatZ*.112*sign(x)*slope(.108,.245,abs(x));
 float waist=1.-smoothstep(-.291,.036,q.z);
 float waistZ=-slope(-.291,.036,q.z);
 float hgt=(q.y+.060)/.235;
 float volume=.078*exp(-hgt*hgt);
 float side=tanh(x/.159);
 float delta=volume*side*seat*waist;
 float dx=volume*waist*((1.-side*side)*seat/.159+side*seatX);
 float dy=-2.*hgt*delta/.235;
 float dZ=volume*side*(seatZ*waist+seat*waistZ);
 return vec4(delta,dx,dy,dZ);
}
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void main(){
 vec3 p=position;
 vec3 n=normal;
 float h=smoothstep(.292,.946,p.z+.773*p.y);
 vec3 hinge=vec3(.012,.243,.593);
 float chest=smoothstep(-.46,-.04,p.y)*(1.-smoothstep(.09,.33,p.y))*smoothstep(-.48,-.08,p.z)*(1.-smoothstep(.44,.81,p.z));
 if(perched>.5)chest*=.67; // the rest of this breath reaches the back a little later
 p.x+=chest*mood.x*(p.x-.014)*.023;
 p.z+=chest*mood.x*.004;
 p.y+=chest*mood.x*.004;
 // The rim turns with the ear, while the crown stays still.
 float side=sign(p.x-.015);
 float tip=smoothstep(.485,.576,p.y)*smoothstep(.089,.161,abs(p.x-.015))*smoothstep(.36,.51,p.z);
 vec2 root=vec2(.015+side*.175,.485);
 float flick=tip*(side<0.?ears.x:-ears.y);
 p.xy=root+turn(flick)*(p.xy-root); n.xy=turn(flick)*n.xy;
 p.z-=tip*abs(flick)*.056;
 // The crest of the moving lid glides over the curved eyeball. The cheek
 // follows the lower lid a little, without stretching the pupil or nose.
 float shut=side<0.?lids.x:lids.y;
 if(p.z>.78&&p.y>.276&&p.y<.495){
   vec2 c=vec2(side<0.?-.0775:.108,.377);
   vec2 q=(p.xy-c)/vec2(.0373,.0287); q.y-=q.x*side*.19;
   float d=length(q);
   float rim=(1.-smoothstep(.78,1.97,d))*smoothstep(.78,.836,p.z);
   float mobile=shut*rim;
   p.z+=mobile*(.00135-.0056*exp(-d*d*1.79));
   p.y-=mobile*(.0012+.00205*clamp(q.y,-1.,1.));
   p.x-=side*.0011*mobile;
 }
 if(position.z>.879&&abs(p.x-.015)<.073&&p.y<.371){
   float sniff=mood.z*exp(-dot((p.xy-vec2(.014,.313))/vec2(.041,.028),(p.xy-vec2(.014,.313))/vec2(.041,.028)));
   p.x+=sniff*.0028*tanh((p.x-.015)/.012);p.z+=.003*sniff;p.y+=.002*sniff;
 }
 vec3 coatDir=groom.xyz;
 if(p.z>.686 && p.y>.134 && p.y<.542 && abs(p.x-.015)<.25){
   // Transport normal and tangent together. Differentiate only the offset
   // so that the small samples remain accurate near the muzzle.
   vec3 d=portraitOffset(p);
   const float epsilon=.00018;
   mat3 step3=mat3(epsilon);
   mat3 J=mat3(1.)+mat3(portraitOffset(p+step3[0])-d,portraitOffset(p+step3[1])-d,portraitOffset(p+step3[2])-d)/epsilon;
   n=normalize(n.x*cross(J[1],J[2])+n.y*cross(J[2],J[0])+n.z*cross(J[0],J[1]));
   coatDir=J*coatDir;
   p+=d;
 }
 vec3 baseNormal=n;
 // Preserve the shoulder to neck transition through a deep bow.
 vec3 posed=tilt*(p-hinge)+hinge+lean;
 if(care.w>0. && h>0. && h<1.){
   mat3 J=mat3(1.)*(1.-h)+h*tilt+outerProduct(posed-p,vec3(0.,.773,1.)*slope(.292,.946,position.z+.773*position.y));
   n=normalize(n.x*cross(J[1],J[2])+n.y*cross(J[2],J[0])+n.z*cross(J[0],J[1]));
 }else n=normalize(mix(n,tilt*n,h));
 p=mix(p,posed,h);
 float w=max(0.,plume);
 if(w>.0001){
  vec3 tailBase=vec3(.014,-.105,-.633);
  p-=tailBase;
  p.xy=turn(tail.x*w)*p.xy;n.xy=turn(tail.x*w)*n.xy;
  p.zx=turn(tail.y*w)*p.zx;n.zx=turn(tail.y*w)*n.zx;
  p+=tailBase;
 }
 // Locomotion in the sagittal plane. The toe pad, wrist and elbow have
 // different centres of rotation; handoff between bones is confined to the joints.
 if(walk.x>0.){
   float y=position.y, z=position.z;
   float front=smoothstep(-.11,.175,z);
   float S=position.x<.017537?-1.:1.;
   float mid=abs(position.x-.017533);
   float opening=smoothstep(.29,.375,z);
   float y0=mix(.321,.277,opening);
   float width=mix(.154,.150,opening);
   float sideWeight=sin(1.5707963*min(1.,length(vec2(mid/mix(.176,.156,front),max(0.,-y-y0)/width))));
   float s=S*sideWeight;
   float liftChest=smoothstep(.15,.27,-y)*(1.-smoothstep(.275,.457,-y))*
            (1.-smoothstep(.008,.107,mid))*smoothstep(.195,.38,z)*(1.-smoothstep(.45,.642,z));
   float slit=smoothstep(.279,.37,-y)*(1.-smoothstep(.37,.473,-y))*
            (1.-smoothstep(.008,.086,mid))*smoothstep(.24,.34,z)*(1.-smoothstep(.47,.575,z));
   float load=length(paw0.xy-paw1.xy)*2.6;
   p.y+=liftChest*.044*load;
   p.x+=S*slit*.015*load;
   s+=.52*2.6*liftChest*(1.-sideWeight)*(paw1.x-paw0.x);
   vec4 foot=mix(mix(paw2,paw3,.5+.5*s),mix(paw0,paw1,.5+.5*s),front);
   vec4 leg=mix(mix(arm2,arm3,.5+.5*s),mix(arm0,arm1,.5+.5*s),front);
   float attached=max(limbsF.x,limbsF.w);
   float lower=smoothstep(.125,.408,-y)*smoothstep(0.,.84,attached);
   float upper=mix(smoothstep(-.62,-.38,z)*(1.-smoothstep(-.31,-.03,z)),
     smoothstep(.085,.318,z)*(1.-smoothstep(.50,.74,z)),front);
   upper*=smoothstep(.005,.127,mid)*smoothstep(-.17,.190,-y);
   float lf=smoothstep(.008,.34,z)*(1.-smoothstep(.46,.822,z));
   float lb=smoothstep(-.665,-.36,z)*(1.-smoothstep(-.291,.014,z));
   float midline=smoothstep(.012,.147,mid);
   float m=mix(lb,lf,front)*mix(.65,1.,midline)*smoothstep(-.176,.227,-y);
   float influence=mix(smoothstep(-.656,-.408,z)*(1.-smoothstep(-.196,.012,z)),smoothstep(.05,.30,z),front);
   float tips=smoothstep(.082,.462,-y);
   float region=mix(influence,1.,smoothstep(.265,.427,-y))*mix(1.,smoothstep(-.562,-.516,z),1.-front);
   float mask=mix(m,region,tips);
   mask*=1.-smoothstep(.505,.77,z)*(1.-smoothstep(.282,.405,-y));
   float shoulder=smoothstep(-.44,-.20,y)*(1.-smoothstep(.13,.39,y))*upper;
   vec2 pad=vec2(-.593,mix(-.282,.493,front));
   vec2 wrist=vec2(-.497,mix(-.371,.421,front));
   vec2 elbow=vec2(mix(-.301,-.249,front),mix(-.390,.398,front));
   vec2 root=vec2(.023,mix(-.348,.425,front));
   vec2 W=pad+vec2(foot.y,foot.x)+turn(foot.z)*(wrist-pad);
   vec2 R=root+vec2(walk.z+leg.w,leg.z*.67);
   vec2 E=elbow+vec2(leg.y+walk.z*.55,leg.x);
   vec2 vecL=W-E,vecU=E-R;
   float lowerA=atan(-vecL.y,-vecL.x)-atan(elbow.y-wrist.y,elbow.x-wrist.x);
   float upperA=atan(-vecU.y,-vecU.x)-atan(root.y-elbow.y,root.x-elbow.x);
   // Interpolate the rotated segments through the joint, preserving thickness.
   vec2 v=position.yz;
   float a=clamp((root.x-y)/(root.x-elbow.x),0.,1.);
   float b=clamp((elbow.x-y)/(elbow.x-wrist.x),0.,1.);
   vec2 arm=mix(R,E,a)+turn(upperA)*(v-mix(root,elbow,a));
   vec2 shin=mix(E,W,b)+turn(lowerA)*(v-mix(elbow,wrist,b));
   vec2 toe=pad+vec2(foot.y,foot.x)+turn(foot.z)*(v-pad);
   float elbowBlend=smoothstep(-elbow.x-.092,-elbow.x+.095,-y);
   float ankleBlend=smoothstep(.374,.551,-y);
   vec2 bent=mix(mix(arm,shin,elbowBlend),toe,ankleBlend);
   float angle=mix(mix(upperA,lowerA,elbowBlend),foot.z,ankleBlend);
   vec2 spine=vec2(walk.z*(1.-h)+leg.w*shoulder+walk.w*h,leg.z*shoulder*.67);
   p.yz+=mix(spine,bent-v,mask);
   n.yz=turn(angle*mask)*n.yz;
   float limb=smoothstep(.12,.50,-y)*mask;
   float weave=walk.y*mix(-.66,1.,front)*(1.-h);
   p.x+=weave*(1.-limb)+s*foot.w*limb;
   p.y=max(-.604,p.y);
 }

 // A low, wide stance, with the metatarsals rotating forward and the
 // feet planted. Drop the pelvis more than the shoulder girdle.
 if(care.y>0.){
   float back=1.-smoothstep(-.32,.42,position.z);
   float heel=smoothstep(.25,.56,-position.y)*(1.-w);
   float seat=care.y*back*(1.-h);
   float foot=smoothstep(.403,.57,-position.y);
   p.y-=seat*(.247-.247*heel);
   p.z+=seat*(.112*heel-.050*(1.-heel)+.053*foot);
   p.x+=seat*(.057*(p.x-.014)/.17)*smoothstep(.0,.32,-position.y);
   if(w>0.){
     vec2 base=vec2(-.105-.247*seat,-.633-.05*seat);
     float lift=.49*care.y*w;
     p.yz=base+turn(lift)*(p.yz-base);n.yz=turn(lift)*n.yz;
   }
 }
 // The arms share a little skin at the chest. Bone groups fade together through it.
 if (fold.x>.0){
    vec3 base=p;
    vec2 wrist=vec2(-.493,.418);
    float arm=limbsF.x;
    float bias=limbsB.z;
    float rear=limbsF.w;
    float pulse=fold.w;
    if(arm>.00001){
      float bend=limbsF.z*(.90*fold.x+.62*fold.z+.11*pulse)+.07*bias*fold.z;
      p.yz=wrist+turn(bend)*(p.yz-wrist);n.yz=turn(bend)*n.yz;
      vec2 elbow=vec2(-.293,.399);
      bend=limbsF.y*(-1.51*fold.x-.18*fold.z-.16*pulse)+.046*bias*fold.z;
      p.yz=elbow+turn(bend)*(p.yz-elbow);n.yz=turn(bend)*n.yz;
      vec2 joint=vec2(-.074,.426);
      bend=arm*(.30*fold.x-.155*fold.z-.025*pulse);
      p.yz=joint+turn(bend)*(p.yz-joint);n.yz=turn(bend)*n.yz;
      p.x+=-.004*bias*fold.z;
    }
    if(rear>.00001){
      vec2 ankle=vec2(-.492,-.366);
      float legSide=limbsB.w;
      float bend=limbsB.y*(-.32*fold.x+.43*fold.z);
      p.yz=ankle+turn(bend)*(p.yz-ankle);n.yz=turn(bend)*n.yz;
      vec2 hock=vec2(-.344,-.386);
      bend=limbsB.x*(.79*fold.x+.025*fold.z)-.155*legSide*fold.z;
      p.yz=hock+turn(bend)*(p.yz-hock);n.yz=turn(bend)*n.yz;
      vec2 hip=vec2(-.079,-.362);
      bend=rear*(-.51*fold.x+.02*fold.z);
      p.yz=hip+turn(bend)*(p.yz-hip);n.yz=turn(bend)*n.yz;
      p.x+=.067*legSide*fold.z;
    }
    float beta=-fold.y*(1.-.192*smoothstep(-.16,.50,position.z))*(1.-.75*w);
    vec2 center=vec2(.015,.032);
    p.xy=turn(beta)*(p.xy-center)+center;
    n.xy=turn(beta)*n.xy;
    // The head rolls independently, and is supported on the side of the cheek.
    float mask=h;
    vec3 crown=lyingHead*(base-vec3(.014,.34,.727))+cradle;
    p=mix(p,crown,mask*rollMix);
    n=normalize(mix(n,lyingHead*baseNormal,mask*rollMix));
    // Ease the front paws onto the rug before shifting the weight onto the shoulder.
    p.y-=.092*limbsF.y*smoothstep(.17,1.,fold.x)*(1.-smoothstep(.90,1.69,fold.y));
    vec2 foreFoot=.5*vec2(limbsF.y-limbsB.z,limbsF.y+limbsB.z);
    vec2 hindFoot=.5*vec2(limbsB.x-limbsB.w,limbsB.x+limbsB.w);
    p.y+=dot(foreFoot,support.xy)+dot(hindFoot,support.zw);
    p.y+=.023*fold.z*(1.-smoothstep(.05,.60,position.z))*(1.-smoothstep(-.565,-.21,p.y+place.y))*
      smoothstep(-.62,-.34,position.z);
    if(newN.w>0.){
      // Blend in a moving frame about the tail root, then restore the midpoint volume.
      float arc=newN.w,t=clamp(fold.y/2.28,0.,1.),k=max(0.,1.-arc/.45);
      vec3 attach=vec3(.014,-.106,-.633),here=attach,there=attach;
      here.xy=turn(-fold.y)*(attach.xy-center)+center;
      there.xy=turn(-2.28)*(attach.xy-center)+center;
      vec3 src=base-attach,dst=curled-there+arc*arc*vec3(tail.x*.27,-tail.y*.045,.012*fold.w);
      vec3 bendMid=(floor(newN.xyz/256.)-32768.)/131072.;
      vec3 n0=baseNormal,n1=mod(newN.xyz,256.)/127.5-1.;
      mat2 a0=turn(-fold.y*k),a1=turn((2.28-fold.y)*k);
      src.xy=a0*src.xy;dst.xy=a1*dst.xy;
      n0.xy=a0*n0.xy;n1.xy=a1*n1.xy;
      p=here+mix(src,dst,t)+4.*t*(1.-t)*bendMid;
      n=normalize(mix(n0,n1,t));
      p.xy+=place;
      if(p.y<-.578)p.y=-.578-.026*tanh(39.*(-.578-p.y));
    }else{
      p.xy+=place;
      if(p.y<-.578)p.y=-.578-.026*tanh(39.*(-.578-p.y));
    }

 }

 if(position.y<-.556 && p.y>-.601){
   float release=smoothstep(-.601,-.552,p.y);
   float sole=1.-smoothstep(-.596,-.556,position.y);
   float a=pads(position);
   p+=n*(.0073*sole*release*(1.-smoothstep(.21,1.28,a)));
 }
 // Rest the chest over loosely folded front legs. Leave the skull rigid.
 if(restShadow.w>.5&&perched<.5){
    float shoulder=(1.-h)*smoothstep(-.36,.31,position.z)*(1.-smoothstep(.621,.765,position.z));
    float curl=(1.-h)*(1.-smoothstep(.621,.765,position.z));
    float leg=.30*limbsF.z;
    p.yz=vec2(-.493,.418)+turn(leg)*(p.yz-vec2(-.493,.418));
    n.yz=turn(leg)*n.yz;
    leg=.82*limbsF.y;
    p.yz=vec2(-.293,.399)+turn(leg)*(p.yz-vec2(-.293,.399));
    n.yz=turn(leg)*n.yz;
    leg=-.31*limbsB.x;
    p.yz=vec2(-.344,-.386)+turn(leg)*(p.yz-vec2(-.344,-.386));
    n.yz=turn(leg)*n.yz;
    p.y+=curl*(.024+.012*smoothstep(.08,.28,p.y));
    p.z+=.046*shoulder+.037*curl;
    p.x+=.074*shoulder*(p.x-.014);
 }
 if(perched>.5){
   vec3 oldLoaf=p;
   float y=-position.y, z=position.z;
   float a=limbsF.x,b=limbsF.y,c=limbsF.z,d=limbsF.w,e=limbsB.x,f=limbsB.y;
   float bend=.45*a-1.22*b+.77*c-.46*d+1.03*e-.57*f;
   n.yz=turn(bend)*n.yz;
   float foot=smoothstep(.40,.545,y);
   float chest=smoothstep(-.16,.32,z)*(1.-smoothstep(.51,.8,z));
   float shin=smoothstep(.28,.475,y);
   float leg=max(a,d);
   float haunch=smoothstep(.14,.30,-z)*(1.-smoothstep(.445,.612,-z));
   float gather=smoothstep(-.06,.235,y);
   float under=.103*chest+.073*haunch+.031;
   float folded=.177*tanh(y/.19)+.173*pow(max(0.,(y-.435)/.198),1.40);
   p.y+=leg*(y-folded)-under*gather*(1.-leg*.66)*(1.-smoothstep(.32,.51,y));
   p.z+=a*(-.102*smoothstep(.042,.27,y)+.194*shin+.010*foot)+d*(.036*smoothstep(.032,.292,y)-.093*shin-.028*foot);
   p.y-=.056*smoothstep(.01,.225,y)*(1.-smoothstep(.27,.443,y))*(1.-smoothstep(.152,.283,abs(position.x-.015)))*(1.-smoothstep(.39,.63,abs(z)));
   p.x+=.016*limbsB.z*(1.-foot)+.020*limbsB.w*(1.-1.85*foot);
   float tuck=1.31*mix(c,b*smoothstep(.414,.534,y),.62);
   vec2 pivot=vec2(-.238,.524);
   p.yz=pivot+turn(tuck)*(p.yz-pivot);
   n.yz=turn(tuck)*n.yz;
   p.x-=.005*limbsB.z*foot;
   float roundHand=b*foot*smoothstep(.235,.344,-p.y);
   p.x-=.48*roundHand*(p.x-(.017+.084*tanh((position.x-.017)/.032)));
   p.z-=.029*roundHand;
   p.z-=.044*c*smoothstep(.44,.565,position.z);
   p.y-=.030*smoothstep(.14,.29,y)*(1.-smoothstep(.28,.47,y))*leg;
   p.y-=.016*f*smoothstep(.535,.606,y);
   if(p.y<-.258)p.y=-.258-.034*tanh((-p.y-.258)/.034);
   // Blend to the untouched ring at the tail root before the tail curls.
   float dock=1.-(1.-smoothstep(-.540,-.402,z))*(1.-smoothstep(.116,.241,y))*(1.-smoothstep(.111,.227,abs(position.x-.015)));
   p=mix(oldLoaf,p,smoothstep(-.575,-.501,z)*dock);
   float hip=(1.-smoothstep(-.22,.01,z))*smoothstep(-.612,-.462,z);
   p.x+=(p.x-.015)*.048*hip*dock;
   p.y+=.018*hip*smoothstep(-.085,.174,p.y);
   p.z-=.043*smoothstep(.04,.482,z)*(1.-h);
 }

 // Preserve the local direction field while the shoulders, ears and cheeks turn.
 vec3 g=coatDir;
 if(perched>.5){
 if(newN.w>0.0){
  p=loafTail;
  n=normalize(loafNormal);
  float ar=newN.w;
  float along=clamp(p.z+.636,0.,.213);
  float phaseTip=along/.213;
  float beyond=max(0.,p.z+.423);
  float sideFree=smoothstep(.158,.290,-p.x);
  vec2 bendTip=vec2(-clamp(tail.x,-.01,.34),.244*clamp(tail.y,0.,.70));
  // Integrated bend of the free length, including the rotation of each cross section.
  vec2 slopeTip=phaseTip*bendTip;
  float crossTip=dot(p.xy+vec2(.332,.229),slopeTip);
  float seatTip=smoothstep(.175,.295,-p.x);
  float settle=seatTip*(.0011+.0048*smoothstep(-.477,-.375,p.z))
      +.00068*smoothstep(.020,.175,-p.x)*(1.-seatTip)*smoothstep(.13,.32,ar);
  p.xy+=sideFree*bendTip*(.5*along*phaseTip+beyond-.5*crossTip*phaseTip);
  p.z-=sideFree*(crossTip+dot(slopeTip,slopeTip)*(along/6.+.5*beyond));
  p.x-=.024*smoothstep(.445,.72,ar)*smoothstep(-.65,-.406,p.z);
  p.y=max(-.29197,p.y-settle);
  vec3 tangent=mix(vec3(-.260,-.93,-.26),vec3(-.965,-.14,-.1),smoothstep(.04,.34,ar));
  tangent=mix(tangent,vec3(-.11,-.09,1.),smoothstep(.36,.81,ar));
  tangent=mix(tangent,vec3(.24,.125,.965),smoothstep(.81,1.,ar));
  vec2 aTip=slopeTip*sideFree;
  float nD=dot(n.xy,aTip), tD=dot(tangent.xy,aTip);
  n=normalize(n+vec3(aTip*(n.z-.5*nD),-nD-.5*n.z*dot(aTip,aTip)));
  tangent=normalize(tangent+vec3(aTip*(tangent.z-.5*tD),-tD-.5*tangent.z*dot(aTip,aTip)));
  g=mix(g,tangent,smoothstep(.02,.21,ar));
}else if(p.z<.053){
   vec4 disp=foldedThigh(p);
   p.x+=disp.x;
   n.x/=1.+disp.y;
   n.yz-=disp.zw*n.x;
   n=normalize(n);
   g.x+=dot(g,disp.yzw);
 }
 }
 if(perched>.5){
   if(newN.w<=0.&&p.z>-.485&&p.z<.54){
     // Rib motion tapers out above the paws and before the pelvis and neck.
     // The neck has its own rigid transform for the eyes, brows and whiskers.
     float windowZ=smoothstep(-.485,-.035,p.z)*(1.-smoothstep(.24,.54,p.z));
     float rib=windowZ*smoothstep(-.201,.107,p.y);
     float spine=smoothstep(.005,.217,p.y)*windowZ;
     p.y+=spine*(.0073*nestle.z+.020*nestle.x);
     p.x+=(p.x-.015)*rib*.011*nestle.z+.012*nestle.x*nestle.y*rib;
   }
   if(palm.w>.0003){
     vec3 a=p-palm.xyz,b=p-wake.xyz;
     float touch=palm.w*exp(-dot(a,a)*88.);
     float behind=wake.w*exp(-dot(b,b)*108.);
     // A smooth displacement shared by the skin, undercoat and shadow caster.
     // Translate along one common direction to prevent seams on split normals.
     float undercoat=smoothstep(-.273,-.168,p.y)*(1.-smoothstep(.34,.514,p.z));
     float squash=.0082*undercoat;
     p+=pressDir*squash*touch;
     vec3 grad=-176.*touch*squash*a;
     n=normalize(n-grad*dot(n,pressDir)/(1.+dot(grad,pressDir)));
     float laid=min(1.,touch+behind*.66);
     g+=.92*laid*(comb-g*dot(comb,g));
   }
 }
 #ifdef PICK_COAT
   zone=newN.w>.016?1.:(position.z>.42&&h>.51?.67:.33);
 #endif
 g.xy=turn(flick)*g.xy;
 g=mix(g,tilt*g,h);
 if(fold.x>0.){
   g.xy=turn(-fold.y*(1.-.192*smoothstep(-.16,.50,position.z))*(1.-.75*w))*g.xy;
   g=mix(g,lyingHead*coatDir,h*rollMix);
 }
 g=normalize(g-n*dot(g,n)+.001*n);
 flowAO=vec4(groom.xyz,groom.w); fibreDir=g;
 // Several broad, overlapping tufts rise together as the cheeks lift.
 // Each hair stays rooted in the original coat throughout the expression.
 gathered=vec4(0.);
 if(position.z>.707 && position.y>.203 && position.y<.509 && abs(position.x-.015)<.213 && max(cheekEase.x,cheekEase.y)>.24){
   float x=abs(position.x-.015),y=position.y;
   float squeeze=smoothstep(.24,.941,mix(cheekEase.x,cheekEase.y,smoothstep(-.037,.037,position.x-.015)));
   squeeze*=smoothstep(.707,.794,position.z);
   float browY=y-.404-.38*x+.0023*sin(96.*x+side);
   float tuftY=y-.365+.108*x-.0019*cos(126.*x+.42*side);
   float cheekY=y-.309-.195*x+.0037*sin(78.*x+.59*side);
   float brow=exp(-pow(abs(browY)/.024,2.)-pow(abs(x-.032)/.050,2.));
   float bridge=exp(-pow(abs(tuftY)/.013,2.)-pow(x/.033,2.));
   float pad=exp(-pow(abs(cheekY)/.024,2.)-pow(abs(x-.063)/.036,2.));
   float ruff=exp(-pow(abs(cheekY+.016)/.038,2.)-pow(abs(x-.131)/.049,2.));
   float lift=exp(-pow(abs(y-.415)/.033,2.)-pow(abs(x-.120)/.064,2.));
   float roam=1.-smoothstep(.174,.207,x);
   float soft=squeeze*roam*smoothstep(.215,.25,y)*(1.-smoothstep(.463,.506,y));
   float noseGuard=smoothstep(.023,.042,x)+smoothstep(.341,.354,y);
   soft*=min(1.,noseGuard);
   float strength=min(1.,brow+bridge+pad+ruff+.54*lift);
   float fluff=soft*strength;
   float drift=(.12*lift+.22*ruff-.20*brow-.13*pad+.39*bridge)*side;
   float climb=-.27*bridge-.41*brow+.48*pad+.56*ruff-.34*lift;
   float warmth=.129*brow+.142*bridge+.144*pad+.081*ruff+.081*lift;
   float furrow=y-.338+1.08*(x-.050)-3.3*(x-.050)*(x-.050)+.0032*sin(83.*x+.9*side);
   float cheekFold=tuft((x-.089)/.068,furrow/.014);
   float bunch=tuft((x-.095)/.054,(furrow-.028)/.026);
   float puff=tuft((x-.050)/.055,(furrow+.030)/.035);
   float flews=tuft((x-.059)/.061,(y-.267+.41*(x-.056))/.027);
   float stop=tuft((x-.041-.22*(y-.387))/.013,(y-.395)/.034);
   climb+=.27*bunch-.35*puff-.36*flews;
   drift+=side*(.29*flews-.17*bunch);
   warmth+=.094*bunch+.140*puff+.238*flews;
   fluff=min(1.,fluff+soft*(.47*bunch+.70*puff+.54*flews));
   float depth=.172*exp(-pow(abs(tuftY-.017)/.010,2.)-pow(x/.033,2.))
      +.343*cheekFold+.254*stop
      +.27*exp(-pow(abs(x-.042+.31*(y-.341))/.012,2.)-pow(abs(y-.34)/.029,2.));
   gathered=vec4(fluff,soft*(warmth-depth),soft*drift,soft*climb);
   vec3 pile=vec3(gathered.zw,0.);
   flowAO.xyz+=pile*.87;
   vec3 mobile=normalize(mix(tilt*pile,lyingHead*pile,rollMix)+g);
   fibreDir=mix(g,mobile,.37*fluff);
 }
 fuzz=0.; streak=0.;
 #ifdef SILK
   fuzz=triangleCoord.y;
   float trait=fract(filament.w);
   float guard=step(1.,filament.w);
   streak=trait+.51*guard;
   vec3 across=cross(n,g);
   float loft=.40+.48*trait+.12*guard;
   vec3 flow=normalize(g+filament.z*across+loft*n);
   float flatten=0.;
   if(brush.w>.004){
     vec4 pos=projectionMatrix*viewMatrix*vec4(p,1.);
     vec2 q=(pos.xy/pos.w-brush.xy)*vec2(projectionMatrix[1][1]/projectionMatrix[0][0],1.);
     flatten=brush.w*(1.-smoothstep(.04,1.,length(q)/brush.z));
     vec3 lay=strokeDirection-dot(strokeDirection,n)*n;
     flow=normalize(flow*(1.-.52*flatten)+.73*flatten*lay-.071*flatten*n);
     streak+=.145*flatten;
   }
   if(perched>.5&&palm.w>.0003){
     vec3 a=p-palm.xyz,b=p-wake.xyz;
     float stroked=min(1.,palm.w*exp(-dot(a,a)*73.)+.56*wake.w*exp(-dot(b,b)*86.));
     flatten=max(flatten,stroked);
     flow=normalize(flow-.38*loft*stroked*n);
     streak+=.079*stroked;
   }
   if(filament.w>2.){
     float lidX=(abs(position.x-.015)-.093)/.0373;
     float lidY=position.y-.377-.0058*lidX;
     float curtain=smoothstep(.37,.79,shut)*smoothstep(-.003,.021,lidY)*(1.-smoothstep(.57,1.24,abs(lidX)));
     vec3 hairDir=vec3(side,.167+lidY*13.+.124*lidX+filament.z,.25-.29*lidX);
     hairDir=mix(hairDir,vec3(side*(.73+.32*lidX+filament.z),-.96+.27*filament.z,.38-.195*lidX),curtain);
     vec3 fan=normalize(mix(tilt*hairDir,lyingHead*hairDir,rollMix));
     flow=normalize(fan+.20*n);
     streak=filament.w;
   }
   if(gathered.x>.0001){
     vec3 pile=vec3(gathered.zw,.36*gathered.x);
     vec3 push=mix(tilt*pile,lyingHead*pile,rollMix);
     flow=normalize(flow+push*(.64+.39*trait)*(1.-flatten*.62));
     float softTuft=smoothstep(.022,.075,abs(position.x-.015));
     flow*=1.+gathered.x*(.127+.198*trait)*softTuft;
   }
   #ifdef LID_TUFTS
   if(filament.w>4.5){
     if(shut<=.39){gl_Position=vec4(2.,2.,2.,1.);return;}
     // Angle the tips over the brow. While the iris is visible, stop short
     // of its upper edge. Only at full closure can they cross the seam.
     float x=side*(position.x-(side<0.?-.0775:.108))/.0373;
     float blink=shut+.315*shut*(1.-shut)*smoothstep(.215,.625,shut);
     float arc=sqrt(max(0.,1.-x*x));
     float seam,rim,lower;
     lidEdges(x,side,shut,blink,smoothstep(.39,.87,shut),min(x*x,1.),arc,restShadow.w,seam,rim,lower);
     // The fibres settle gradually over the join. Limit their reach while
     // the iris is visible, then let the longest ones cover the last glint.
     float release=1.-smoothstep(.0007,.0098,rim-lower);
     float room=(position.y-rim)*.85-.0014+release*(.004+.0024*trait);
     float fall=min(filament.x,max(.00008,room));
     float lean=.68+.33*x+filament.z+.23*sin(7.2*x+side)+.14*sin(15.3*x-.83*side);
     vec3 slide=vec3(side*lean,-1.,.38-.21*x+.14*trait);
     flow=mix(tilt*slide,lyingHead*slide,rollMix)*fall/filament.x;
   }
   #endif
   vec3 axis=normalize(cross(flow,cameraPosition-p));
   p+=filament.x*(1.-flatten*.31)*flow*fuzz+triangleCoord.x*filament.y*(1.-.15*gathered.x)*axis;
   p+=across*filament.z*.0024;
   p.y=max(p.y,perched>.5?-.292:-.604);
 #endif

 height=p.y+(perched>.5?.292:.604);P=position; N=n; U=plume<-.3?vec2(-.3):uv*.5+.5;V=cameraPosition-p;
 lightUV=(lightSpace*vec4(p,1.)).xyz*.5+.5;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Xu=`
${hp}
uniform vec4 gaze;uniform mat3 tilt,lyingHead; uniform float rollMix;
uniform sampler2D diffuse,occluder; uniform highp sampler3D lint;varying float height;
uniform vec2 lids;uniform vec4 restShadow;uniform float perched;
uniform vec3 sun;
varying vec3 P,N,V;varying vec3 lightUV;
${up}
varying vec2 U;
varying vec4 gathered;
varying float fuzz,streak; varying vec4 flowAO; varying vec3 fibreDir;
void main(){
 vec3 n=normalize(N),v=normalize(V);
 float grazing=1.-clamp(abs(dot(n,v)),0.,1.);
 vec3 rgb=texture2D(diffuse,U).rgb;
 float socket=length((vec2(abs(P.x-.015),P.y)-vec2(.093,.377))/vec2(.041,.032));
 float noseArea=length((P.xy-vec2(.014,.312))/vec2(.044,.036));
 float faceFine=smoothstep(.806,.90,P.z)*(1.-smoothstep(.77,1.4,min(socket,noseArea)));
 vec3 downsample=textureLod(diffuse,U,3.19).rgb;
 #ifndef SILK
 rgb=mix(rgb,downsample,mix(.74,.15,faceFine));
 #else
 rgb=mix(rgb,downsample,.45);
 #endif
 if(P.z>.26 && P.z<.565 && P.y<-.15 && P.y>-.50 && abs(P.x-.0175)<.079){
   vec3 diff=P-vec3(.017533,-.318,.408);
   float d=length(diff/vec3(.075,.151,.134));
   float seamMask=1.-smoothstep(.52,1.,d);
   vec2 uvf=vec2(.453,.893)+mat2(.273,.265,.263,-.275)*diff.zy;
   vec3 hairs=texture2D(diffuse,uvf).rgb;
   vec3 fill=.37*vec3(.43,.35,.287)+.63*hairs*1.03;
   rgb=mix(rgb,fill,min(U.x,U.y)<-.1?1.:seamMask);
   vec3 medial=normalize(vec3(-sign(diff.x),-.17,6.*diff.z));
   n=normalize(mix(n,medial,.7*seamMask));
 }
 float eye=0.,closedSocket=0.,strandMask=0.;
 vec3 eyeFlow=flowAO.xyz;
 if(P.z>.801 && abs(P.y-.377)<.073){
   float side=sign(P.x-.015);
   float shut=side<0.?lids.x:lids.y;
   float blink=shut+.315*shut*(1.-shut)*smoothstep(.215,.625,shut);
   vec2 c=vec2(side<0.?-.0775:.108,.377);
   vec2 delta=P.xy-c;
   float dx=side*delta.x/.0373, dy=delta.y-.0058*dx;
   float d=length(vec2(dx,dy/.0287));
   if(d<2.30){
     float x2=min(dx*dx,1.);
     float arc=sqrt(max(0.,1.-x2));
     float aa=clamp(.6*fwidth(P.y),.00020,.0011);
     float soft=1.-smoothstep(.79,1.10,abs(dx));
     float drowsy=smoothstep(.39,.87,shut);
     // The seam disappears into the coat at the two corners.
     float whorl=texture(lint,vec3(.53*dx+.96*dy,dy*4.9,.32*side+P.z*.43)).r-.5;
     float ends=1.-smoothstep(.32,.941,abs(dx+.056*side+.145*whorl));
     soft*=mix(1.,.053+.947*ends,drowsy);
     // Same closure curve as rim() in lashes.js. Keep the fully open contour.
     float seam,upper,lower;
     lidEdges(dx,side,shut,blink,drowsy,x2,arc,restShadow.w,seam,upper,lower);
     float irregular=drowsy*(.00139*whorl+.00036*sin(20.*dx+1.34*side));
     float dist=min(upper-P.y+irregular,P.y-lower-irregular);
     float mask=1.-smoothstep(1.007,1.132,d);
     float visible=(1.-smoothstep(.966,.998,blink))*smoothstep(-aa,aa,dist)*(1.-smoothstep(.95,1.027,abs(dx)));
     visible*=mix(1.,.17+.83*ends,drowsy);
     float lidWeight=smoothstep(.154,.557,shut);
     float lowerRing=smoothstep(.76,1.028,d)*(1.-smoothstep(1.05,1.37,d))*smoothstep(.002,.015,-dy);
     rgb=mix(rgb,vec3(.245,.193,.166),lowerRing*.65*(1.-lidWeight));
     if(d<1.135){
       // Reconstruct the moving iris below a clear corneal cap. The view
       // affects parallax and highlights, never the pupil's orientation.
       vec3 vLocal=normalize(mix(v*tilt,v*lyingHead,rollMix));
       vec2 axis=(P.xy-vec2(side<0.?-.07163:.10134,side<0.?.37484:.37424))/(side<0.?.047445:.046120);
       axis.x-=.040*side;
       vec3 cap=vec3(axis,sqrt(max(.005,1.-dot(axis,axis))));
       vec3 cornea=normalize(mix(tilt*cap,lyingHead*cap,rollMix));
       vec2 driftIris=gaze.xy*vec2(.0057,.0039)+vec2(.0039,.0031)*vLocal.xy;
       vec2 uvEye=(delta-vec2(0.,.0018)-driftIris)/vec2(.0307,.0275);
       float r=length(uvEye), a=atan(uvEye.y,uvEye.x+.00001);
       float dilate=gaze.z+.018*sin(gaze.w*.89);
       vec2 pupilUV=uvEye/vec2(.53+.128*dilate,.70+.052*dilate);
       pupilUV.x*=1.-.055*pupilUV.y;
       float p=length(pupilUV);
       float aaI=clamp(aa/.0269,.006,.085);
       float radial=length(fwidth(uvEye))/max(.35,r);
       float seed=side*11.8;
       float wave=sin(14.*a+5.*r+seed)*.006+sin(23.*a-8.*r+.3*seed)*.0038;
       float path=a+wave+.008*sin(14.*a+seed+5.*r)+.009*sin(11.*a+seed-6.*r);
       float flecks=sin(139.*r+4.*sin(38.*a+seed)+3.*cos(27.*a+seed-11.*r));
       float cells=sin(139.*path+seed+1.9*sin(24.*r+18.*a))*sin(167.*path-14.*r);
       float fleck=.5*sin(37.*path+seed+3.*r)+.5*sin(59.*path+1.1*sin(7.*r+seed));
       float grain=sin(108.*path+.9*sin(90.*a+seed)+3.*r)*.5+.5*sin(159.*path+7.*r);
       float fiber=(.087*fleck+.101*grain)*(1.-smoothstep(.018,.066,radial))+(.110*cells+.046*flecks)*(1.-smoothstep(.014,.049,radial));
       float collar=p-.059*fleck-.043*sin(path*27.+seed)-.036*sin(9.*path+seed);
       float crypt=exp(-pow(abs(collar-1.203)*12.,2.))*smoothstep(.15,.93,sin(51.*path+seed)+cells);
       float band=.5*sin(7.*path+3.*r+seed)+.5*cos(21.*path+19.*r+seed);
       float cloud=.5*cos(17.*r+8.*path+.79*sin(23.*r-path*6.))+.5*sin(14.*path-22.*r);
       float inner=exp(-pow(abs(collar-1.14)*13.,2.))*(1.-smoothstep(.022,.085,radial));
       float low=clamp(.5-.52*uvEye.y,0.,1.);
       vec3 honey=mix(vec3(.246,.125,.038),vec3(.745,.515,.170),low);
       float dark=1.-.18*(1.-smoothstep(.10,.74,low));
       float vignette=1.-.19*smoothstep(.50,.99,abs(uvEye.x));
       honey*=dark*vignette*(1.+fiber+.104*inner-.17*crypt*(1.-smoothstep(.021,.071,radial))+.053*band+.052*cloud);
       honey+=vec3(.016,.019,.013)*band;
       honey+=vec3(.014,.014,.009)*cos(17.*path+seed-3.*r)*sin(30.*r+3.*sin(8.*path))*(1.-smoothstep(.025,.11,radial));
       honey*=1.-.147*smoothstep(.846,1.,r);
       honey+=vec3(.033,.020,.009)*exp(-pow(abs(r-.83)*15.,2.))*cos(6.*path+seed);
       honey*=.57+.43*smoothstep(.976,1.095,p);
       vec3 ink=vec3(.020,.019,.026);
       vec3 glass=mix(ink,honey,smoothstep(.958-aaI,1.035+aaI,p+.003*fleck+.002*grain));
       glass=mix(glass,vec3(.055,.032,.024),smoothstep(.927-aaI,1.021+aaI,r+.004*fleck));
       glass+=vec3(.058,.036,.026)*smoothstep(.957,1.18,r)*(1.-smoothstep(.004,.020,upper-P.y));
       glass*=.34+.66*smoothstep(.0,.012,upper-P.y);
       glass*=.73+.27*smoothstep(.0,.004,P.y-lower);
       glass*=.49+.51*smoothstep(.001,.035,upper-lower);
       glass*=1.-.27*blink;
       // Diffuse reflections remain visible behind partly lowered eyelids.
       vec2 lens=uvEye-vec2(-.19+.22*vLocal.x,-.086);
       glass+=vec3(.067,.086,.11)*exp(-2.1*dot(lens,lens))*(.27+blink);
       vec2 knot=vec2((delta.x+.006-.008*vLocal.x-.004*side)/.0030,
                       (P.y-mix(lower,upper,.63))/.00166);
       float lidGlow=exp(-dot(knot,knot))+.29*exp(-dot(knot*.37,knot*.37));
       glass+=vec3(.449,.513,.595)*(1.-.56*smoothstep(.6,.87,blink))*lidGlow*smoothstep(.14,.54,blink)*smoothstep(.003,.011,upper-lower);
       // The curved eye reflects a divided window and diffuse skylight.
       vec3 reflection=reflect(-v,cornea);
       vec2 windowUV=mat2(.995,.098,-.098,.995)*(reflection.xy-vec2(-.23,.331));
       windowUV.y+=.51*windowUV.x*windowUV.x+.01*sin(25.*windowUV.x+.6*windowUV.y);
       windowUV.x+=.21*windowUV.y*windowUV.y+.014*sin(14.*windowUV.y);
       float wr=clamp(length(fwidth(windowUV)),.014,.10);
       vec2 edge=abs(windowUV)-vec2(.323,.143);
       float frame=1.-smoothstep(-wr-.014,wr+.024,max(edge.x,edge.y));
       float pane=smoothstep(.0,.026+wr,abs(windowUV.x-.075-.08*windowUV.y));
       float tint=.53+.27*windowUV.y-.42*windowUV.x;
       float sky=smoothstep(-.22,.58,reflection.y)*(.48+.52*smoothstep(-.45,.63,reflection.z));
       float lighting=smoothstep(.0005,.009,upper-P.y)*smoothstep(-.2,.24,reflection.z);
       float softness=1.-smoothstep(-.01,.13,-windowUV.y+.029*sin(windowUV.x*17.)+.032*cos(windowUV.x*40.));
       glass+=vec3(.090,.112,.140)*sky;
       glass+=vec3(.90,.957,1.)*lighting*(
          frame*mix(.29,.88,pane)*tint*mix(.14,1.,softness)+
          .13*exp(-8.*dot(windowUV,windowUV))+
          .59*exp(-383.*dot(windowUV+vec2(.157,-.072),windowUV+vec2(.157,-.072)))+
          .19*exp(-78.*dot(windowUV-vec2(.027,.036),windowUV-vec2(.027,.036))));
       // Soft evening reflection, partially obscured as each lid closes.
       if(restShadow.w>.5){
         vec2 lamp=reflection.xy-vec2(.42,.01);
         float exposure=smoothstep(.001,.005,upper-P.y)*smoothstep(.001,.004,P.y-lower);
         glass=glass*vec3(.891,.897,.918)+vec3(.95,.61,.35)*exposure*(
                .15*exp(-83.*dot(lamp,lamp))+.068*exp(-12.*dot(lamp,lamp)));
       }
       float posLine=P.y-lower-.00169;
       float water=exp(-pow(abs(posLine)/(.00043+.53*aa),2.));
       float ripple=.65+.35*cos(18.*dx+10.*windowUV.x+2.*side);
       float gleam=exp(-14.*(dx+.21)*(dx+.21))+.68*exp(-110.*(dx+.673)*(dx+.673));
       glass+=vec3(.47,.511,.55)*water*ripple*gleam*smoothstep(.003,.012,upper-lower);
       glass+=vec3(.079,.063,.054)*exp(-49.*(dx+.85)*(dx+.85))*smoothstep(.77,1.,r)*smoothstep(.002,.008,abs(dist));
       glass*=1.-.23*smoothstep(.64,.89,blink);
       // A last pin of light behind a nearly shut lid. Gate with the actual aperture.
       float glintDist=length(vec2((dx+.20+.19*side-.13*vLocal.x)*27.,(P.y-mix(lower,upper,.56))*1010.));
       glass+=vec3(.58,.565,.504)*exp(-glintDist*glintDist*.76)*smoothstep(.65,.819,blink)
            *smoothstep(.002,.0046,upper-lower)*(1.06-.32*side);
       eye=mask*visible;
       rgb=mix(rgb,glass,mask*visible);
     }
     // The relaxed brow and cheek flow directly into one narrow seam. Fade
     // the old socket's albedo, normals, AO and corneal highlights together.
     float cloud=texture(lint,P*2.55).r-.5;
     float fld=length(vec2(dx*.99,dy/.0315))+.114*cloud+.15*whorl*lidWeight;
     float zone=(1.-smoothstep(1.03,1.85,fld))*smoothstep(.804,.839,P.z);
     float lidCover=(1.-visible)*mix((1.-smoothstep(.99,1.38,d))*smoothstep(0.,.176,shut),zone,lidWeight);
     closedSocket=zone*lidWeight;

     vec3 local=normalize(vec3(side*(.279+.178*dx),.041+dy*5.2,1.));
     vec3 faceN=normalize(mix(tilt*local,lyingHead*local,rollMix));
     n=normalize(mix(n,faceN,.984*closedSocket));
     grazing=1.-clamp(abs(dot(n,v)),0.,1.);
     // Keep every lock in skin coordinates. Only the highlight and soft
     // contact occlusion travel with the edge of the lid. The old moving UV
     // made the fine grain slide across the eyebrow during a slow blink.
     float outward=smoothstep(-1.,.89,dx);
     float rootY=P.y-(.3769+.00345*dx-.0041*(1.-x2)+.00025*sin(6.*dx+side));
     float arch=rootY*(1.-.126*dx)-.00188*dx*dx+.0014*sin(3.48*dx+side)+.0013*cloud;
     vec3 wuv=vec3(dx*.122,arch*9.21,side*.51+P.z*1.18);
     float waves=texture(lint,wuv).r-.5;
     float fine=texture(lint,wuv*vec3(1.96,2.03,1.43)).r-.5;
     float fibre=texture(lint,vec3(dx*.257,arch*24.36,.51+P.z)).r-.5;
     float detail=1.-smoothstep(.00038,.0011,aa);
     float crosswise=dx+.64*rootY+.021*cloud+.012*sin(dx*9.+side);
     float lockY=rootY-.0043*dx-.0022*sin(3.5*dx+.32*side);
     float wool=texture(lint,vec3(crosswise*.24-4.4*lockY,lockY*5.4+.026*dx,.51+side*.38+P.z*.84)).r-.5;
     // Fibres run from the bridge down and out through the upper lid,
     // while the shorter lower coat follows the cheek towards the ear.
     float sideFan=smoothstep(-.013,.009,rootY);
     float slant=.62+.22*dx+.11*sin(6.*dx+side);
     vec2 fan=vec2(delta.x*side+.66*slant*rootY+.0009*cloud,rootY);
     float fringe=texture(lint,vec3(fan*vec2(10.8,2.76),.68+side*.6+P.z*.74)).r-.5;
     float lintTone=mix(fine,fringe,sideFan);
     // Comb the base coat in the same fan as the separate brow hairs.
     // Strand position stays in bind space, including at the cheek boundary.
     float sweep=sideFan*(1.-smoothstep(.56,1.42,abs(dx)));
     vec3 outerFlow=vec3(side,.10+dy*6.7-.063*dx,-.265-.120*dx);
     vec3 fall=vec3(side*slant,-1.,.08-.18*dx+.18*whorl);
     eyeFlow=normalize(mix(outerFlow,fall,.86*sweep));
     float grain=1.+waves*.31+.26*cloud+.19*fine+detail*.26*fibre;
     grain=mix(grain,1.+.26*wool+.265*cloud+.355*lintTone+.16*whorl+.14*waves+detail*.105*fibre,lidWeight);
     float gap=P.y-seam-irregular;
     float t=P.y-upper-irregular;
     float b=lower-P.y+irregular;
     // One broad break in the light, tracking the upper rim. Vary the lift
     // across neighbouring tufts, with a narrow shadow at the tear duct.
     float arcY=.016+.004*sin(dx*3.8+side)+.005*wool;
     vec2 duct=vec2((dx+1.02-.12*cloud+.42*gap)/.32,(gap+.006)/.028);
     vec2 crest=vec2((dx+.32+.12*whorl+.074*wool)/.70,(t-arcY)/.024);
     vec2 fanLight=vec2((dx-.61)/.77,(t-.022+.004*cloud)/.033);
     vec2 cushion=vec2((dx-.23)/.99,(b-.021+.0036*dx)/.022);
     float trough=exp(-dot(duct,duct));
     float upperZone=exp(-dot(crest,crest))*(1.+.31*wool+.27*lintTone);
     float outer=exp(-dot(fanLight,fanLight));
     float cheekLight=exp(-dot(cushion,cushion));
     float sideLight=.756+.335*outward-.089*exp(-abs(gap)*57.);
     // Newly revealed hairs start under the moving rim's shadow.
     // Diffuse light reaches them after the cheek has begun to rise.
     float sheltered=smoothstep(.245,.55,shut)*(1.-smoothstep(.55,.86,shut));
     sideLight*=1.-.17*sideFan*sheltered;
     float cover=smoothstep(.355,.895,shut);
     float plush=.69+.21*outward+.592*upperZone+.337*outer+.461*cheekLight-.346*trough;
     sideLight=mix(sideLight,plush,cover);
     vec3 fur=vec3(.452,.383,.342)*grain*sideLight;
     float margin=(1.-smoothstep(.87,1.17,abs(dx)));
     float shade=exp(-abs(dist)*139.)*margin;
     shade=mix(shade,exp(-abs(dist)*(135.+46.*wool))*(.39+.61*ends)*margin,drowsy);
     fur*=1.-.52*shade;
     fur*=1.-drowsy*(.14*trough+.13*exp(-abs(dist)*104.)*margin);
     rgb=mix(rgb,fur,lidCover);
     // A single tapered line, with the edge fur, meets at the very last blink.
     float fade=1.-smoothstep(.74,1.10,abs(dx));
     float width=mix(.00182,(.00182+.00048*cloud+.00037*fine)*(.46+.54*fade),lidWeight);
     width*=1.+drowsy*(.39+.85*fringe+.65*wool);
     // Avoid painting over the small reflection that is still between the lids.
     float lash=(1.-smoothstep(.00018,width+aa,abs(dist)))*soft;
     lash*=1.-.68*visible*drowsy*smoothstep(.0018,.0056,upper-lower);
     lash*=mix(.78,.927,blink)*(.96+.12*waves);
     lash*=clamp(1.-drowsy*(.151+.52*whorl+.40*fringe),.50,1.);
     strandMask=lidWeight*(1.-smoothstep(1.18,1.73,d))*
             smoothstep(.00042,.00484,-dist)*(1.-visible);
     rgb=mix(rgb,vec3(.068,.042,.034),lash);
     eye*=1.-lash;
   }
 }

 // Soft overcast skylight, directional window, warm reflected light from below.
 float key=dot(n,sun)*.5+.5;
 float upward=n.y*.5+.5;
 vec3 fibre=normalize(fibreDir+.0001);
 float blocker=0.;
 vec3 screenPos=lightUV;
 float bias=mix(.0031,.0085,1.-smoothstep(.12,.8,dot(n,sun)));
 vec2 delta=vec2(.0021,0.);
 for(int k=0;k<10;k++){
   float shadowDepth=texture2D(occluder,screenPos.xy+delta).x;
   blocker+=smoothstep(.001,.017,screenPos.z-shadowDepth-bias);
   delta=mat2(-.8350,.7649,-.7649,-.8350)*delta;
 }
 float dim=1.-.023*blocker;

 float vis=1.-clamp(1.06*flowAO.w,0.,.52);
 vis=mix(vis,.93,.97*closedSocket);
 dim=mix(dim,1.,.82*closedSocket);
 float warmSide=smoothstep(.32,1.,key);
 vec3 shade=mix(vec3(.689,.641,.635),vec3(1.177,1.10,1.008),warmSide)+vec3(.105,.108,.13)*upward;
 float ground=smoothstep(-.008,.096,height);
 vec3 col=rgb*shade*mix(.70,1.,ground);
 float rim=pow(grazing,2.35)*(.15+.85*key);
 float glint=dot(fibre,normalize(sun+v));
 float sheen=pow(max(0.,1.-glint*glint),9.)*(.24+.76*grazing);
 sheen*=1.-.59*closedSocket;
 col+=vec3(1.,.84,.65)*(.19*rim+.040*upward*key+.077*sheen*warmSide);
 col+=vec3(.039,.029,.022)*smoothstep(.10,.42,P.y);
 float lum=dot(col,vec3(.28,.56,.16));
 float chest=smoothstep(.14,.25,P.y)*(1.-smoothstep(.31,.365,P.y))*smoothstep(.796,.877,P.z);
 float warmth=.4+.085*smoothstep(.14,.67,lum);
 float cheek=(1.-smoothstep(.035,.128,length(P.xy-vec2(P.x<.015?-.115:.145,.303))))*smoothstep(.679,.858,P.z);
 float gain=.695+.102*smoothstep(.29,.93,lum)+chest*.092+cheek*.044;
 col=mix(vec3(lum)*vec3(.971,.991,1.048),col,warmth)*gain;
 col+=vec3(.009,.012,.019)*(1.-smoothstep(.05,.34,lum));
 col*=mix(vis,1.,.26)*dim;
 float maskFace=smoothstep(.758,.907,P.z)*(1.-smoothstep(.022,.136,abs(P.x-.014)))*smoothstep(.234,.322,P.y)*(1.-smoothstep(.401,.48,P.y));
 col*=1.-.116*maskFace;
 float glow=pow(grazing,4.)*warmSide;
 col+=vec3(.083,.067,.046)*glow;
 // Low-angle light passes through the thin, short fur at the tips of the ears.
 float earVeil=smoothstep(.502,.592,P.y)*smoothstep(.105,.165,abs(P.x-.012))*smoothstep(.397,.585,P.z);
 col+=vec3(.064,.028,.021)*earVeil*(.65+.35*key);
 #ifndef SILK
   float footprint=length(fwidth(P));
   vec3 dir=normalize(flowAO.xyz+.00001);
   // Always address the same follicles in the rest pose.
   vec3 samplePoint=P*7.78125;
   vec3 pitch=dir*.015625;
   float stroke=0.;
   for(int i=-3;i<=3;i++)stroke+=texture(lint,samplePoint+float(i)*pitch).r-.5;
   // Crossfade the two combed fibres instead of rotating a noise
   // kernel across the lid. Both sets stay attached to the same roots.
   if(closedSocket>0.){
     vec3 pitchLid=eyeFlow*.015625;
     float fibreStroke=0.;
     for(int j=-3;j<=3;j++)fibreStroke+=texture(lint,samplePoint+float(j)*pitchLid).r-.5;
     stroke=mix(stroke,fibreStroke,.92*closedSocket);
   }
   float coatTone=texture(lint,P*.40).r-.5;
   float grainGain=(1.-smoothstep(.0011,.0068,footprint))*.185;
   col*=1.+grainGain*stroke+.143*coatTone;
 #endif
 // The ochre box returns a little warm light to the jaw and the neck.
 if(restShadow.w>.5){
    float over=height-(perched>.5?0.:.604+restShadow.y);
    float amber=(1.-smoothstep(.035,.352,over))*(.71-.39*n.y);
    float closeShade=1.-smoothstep(-.01,.152,over);
    col=col*vec3(.959,.924,.899)*(.86+.12*warmSide+.078*cheek+.042*chest);
    col*=1.-.137*closeShade;
    col+=vec3(.058,.028,.006)*amber;
    col+=vec3(.038,.026,.012)*cheek;
 }
 // Short, fine fur on the paired whisker pads. The nose leather has its
 // own grain and catches only a small part of the light from the window.
 if(P.z>.824 && abs(P.x-.015)<.13 && P.y>.209 && P.y<.366){
   vec2 sn=vec2(abs(P.x-.015),P.y);
   float wing=length((sn-vec2(.018,.337))/vec2(.019,.0137));
   float leather=length((sn-vec2(0.,.328))/vec2(max(.006,.016+.17*(P.y-.319)),.024));
   float nose=(1.-smoothstep(.75,1.13,min(leather,wing)))*smoothstep(.894,.924,P.z);
   float pore=texture(lint,P*13.7).r-.5;
   float pore2=texture(lint,P*23.8).r-.5;
   float valley=1.-smoothstep(.001,.004,sn.x);
   float light=dot(n,normalize(v+sun));
   float diffuseWet=pow(max(0.,light),8.);
   float dew=pow(max(0.,light),47.);
   float nostril=length((sn-vec2(.020,.331-.48*(sn.x-.020)))/vec2(.012,.0044));
   float opening=1.-smoothstep(.43,1.26,nostril);
   float pebbles=pore*.035+pore2*.018;
   vec3 softLight=vec3(.127,.092,.078)+vec3(.070,.066,.063)*diffuseWet+vec3(.145,.130,.126)*dew;
   col+=nose*(1.-.96*opening)*(softLight*(.86+.48*pore)+pebbles);
   col*=1.-nose*(.17*opening+.112*valley);
   float highlight=length((sn-vec2(.008,.331))/vec2(.012,.005));
   float catchlight=exp(-highlight*highlight)*(.4+.6*smoothstep(-.45,.74,dot(n,v)));
   col+=nose*vec3(.094,.080,.071)*catchlight*(1.-opening)*(.84+pore);
   float pads=length((sn-vec2(.054,.282))/vec2(.067,.053));
   float area=smoothstep(.870,.910,P.z)*(1.-smoothstep(.71,1.04,pads))*(1.-nose);
   float fiber=texture(lint,P*8.143).r-.5;
   float softening=area*smoothstep(.29,.67,rgb.r);
   float side=smoothstep(.062,.093,sn.x);
   float sideArea=side*(1.-smoothstep(.099,.128,sn.x))*smoothstep(.828,.883,P.z)
              *smoothstep(.220,.257,P.y)*(1.-smoothstep(.282,.314,P.y));
   float filaments=texture(lint,P*8.143+normalize(flowAO.xyz+.001)*.016).r-.5;
   float floc=texture(lint,P*.91).r-.5;
   vec3 tint=vec3(.343,.288,.248)*(.75+.25*warmSide)*dim;
   col=mix(col,tint*(1.+.21*floc),softening*.35);
   col=mix(col,tint*(1.+.23*floc),sideArea*.73);
   col+=vec3(.073*filaments+.063*fiber+.026*pore)*sideArea;
   col+=area*(.064*pore+.09*fiber+.031*pore2);
 }
 // Turn the light across thickened fur without outlining the eyelids.
 if(gathered.x>.0005 || abs(gathered.y)>.001){
   vec3 comb=normalize(flowAO.xyz+.001);
   float clump=texture(lint,P*1.43+.031*comb).r-.5;
   float grain=texture(lint,P*6.47+.061*comb).r-.5;
   float rise=gathered.x;
   float wisps=texture(lint,P*9.62-.017*comb).r-.5;
   float density=gathered.y*(1.+.70*clump+.24*grain)+rise*(.23*clump+.147*grain+.116*wisps);
   // The inner brow gathers into short, broken tufts. Soften the stripes
   // as their hairs overlap, retaining some of the original markings.
   vec2 browP=(vec2(abs(P.x-.015),P.y)-vec2(.041,.419))/vec2(.067,.055);
   float brow=rise*exp(-dot(browP,browP))*(1.+.32*clump);
   col=mix(col,vec3(.285,.235,.202)*(1.+.26*wisps+.37*grain),.53*brow);
   float lock=texture(lint,vec3(abs(P.x-.015)*1.25-P.y*.67,P.y*.67,.59+P.z*.62)).r-.5;
   density+=brow*(.45*lock+.19*wisps);
   vec2 tuft=(vec2(abs(P.x-.015),P.y)-vec2(.048,.270))/vec2(.047,.037);
   float lip=rise*exp(-dot(tuft,tuft));
   col=mix(col,vec3(.386,.342,.313)*(1.+.33*grain+.27*wisps),.35*lip);
   col*=1.+density;
   col+=vec3(.026,.021,.017)*rise*(.65+.5*warmSide)*(.74+clump);
 }
 col=mix(col,rgb*vec3(1.08,1.052,1.03)+vec3(.018,.01,.004),eye);

 if(P.y<-.548){
    float underside=1.-smoothstep(-.594,-.556,P.y);
    float pad=pads(P);
    float micro=texture(lint,P*10.).r-.5;
    float tint=texture(lint,P*1.41).r;
    float gloss=pow(max(0.,dot(n,normalize(v+sun))),16.);
    float indent=1.-smoothstep(.31,1.11,pad+.032*micro);
    vec3 padColor=mix(vec3(.103,.068,.064),vec3(.277,.169,.161),indent);
    padColor+=vec3(.076,.048,.049)*(tint-.25)+.061*micro+.08*gloss;
    vec3 shortFur=col*1.13+vec3(.036,.024,.017);
    float ao=1.-.32*(1.-smoothstep(.97,1.49,pad));
    col=mix(col,mix(shortFur*ao,padColor*(.77+.27*upward)*dim,1.-smoothstep(.906,1.107,pad)),underside);
 }
 float opacity=1.;
 #ifdef SILK
  float strength=streak>2.?fract(streak):streak;
  if(streak>2.)opacity=strandMask;
  opacity*=(.57+.29*grazing)*(1.-smoothstep(.67,1.,fuzz));
  col*=(.64+.64*strength+.16*fuzz);
  col+=vec3(1.,.869,.707)*(.098*pow(strength,3.)*key+.128*grazing*warmSide)*(.50+fuzz);
  #ifdef LID_TUFTS
  if(streak>4.5){
    float closure=P.x<.015?lids.x:lids.y;
    float x=(abs(P.x-.015)-.093)/.0373;
    float height=P.y-.375-.00575*x;
    float edge=1.-smoothstep(.79,1.2,abs(x));
    float roots=1.-smoothstep(.018,.035,height);
    opacity*=.92*smoothstep(.39,.822,closure)*edge*roots;
    col=col*(.595+.39*strength)+vec3(.035,.031,.027)*(.31+strength*strength);
  }
  #endif
 #endif
 gl_FragColor=vec4(col,opacity);
}
`,fp=`
varying vec2 st;
void main(){st=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,dp=`
varying vec2 st;
uniform vec2 drift;
uniform sampler2D contact;
uniform float floorFlow;
void main(){
 vec2 q=vec2(st.x,st.y)/3.4+.5;
 vec2 light=vec2(drift.x,drift.y)/3.4;
 vec3 c=texture2D(contact,q).rgb;
 float penumbra=texture2D(contact,q-light*.35).b;
 float opacity=.48*c.r+.30*c.g+.165*c.b+.218*penumbra;
 vec2 rug=vec2(st.x,st.y+floorFlow);
 float grain=.5+.5*sin(75.*rug.x+12.*rug.y+3.*sin(rug.y*18.))*sin(94.*rug.y-8.*rug.x);
 float border=1.-smoothstep(.50,1.55,length(st*vec2(.65,.95)));
 float crossLight=.5+.5*sin(18.*rug.y+10.*rug.x+2.*sin(9.*rug.x+6.*rug.y))*
              sin(10.*rug.x-23.*rug.y);
 float threads=border*(grain*.032+crossLight*.057);
 gl_FragColor=vec4(.163,.094,.061,clamp(opacity+threads,0.,.90));
}
`;var Mt=i=>document.getElementById(i),hs=Mt("screen"),Mr=Mt("hint"),de=(i,t,e)=>new F(i,t,e),Ye=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ie=i=>Ye(i)**2*(3-2*Ye(i)),ye=(i,t,e)=>i+(t-i)*e,ks=matchMedia("(prefers-reduced-motion: reduce)").matches,Ne=ks?.25:1,qu=new Map,pp=[["geometry",13201080,[["geometry-0.bin",357e4],["geometry-1.bin",357e4],["geometry-2.bin",458870]]],["tuft",847872,[["tuft-0.bin",706164]]],["perchtail",847872,[["perchtail-0.bin",708492]]],["joints",5264256,[["joints-0.bin",562683]]],["groom",1316064,[["groom-0.bin",1048578]]],["coat",13736623,[["coat-0.bin",357e4],["coat-1.bin",357e4],["coat-2.bin",357e4],["coat-3.bin",3026623]]]];function xo(i){let t=qu.get(i);return qu.delete(i),t}async function Ty(){let i=pp.reduce((s,[,,r])=>s+r.reduce((o,[,a])=>o+a,0),0),t=0,e=()=>{let s=Math.floor(t/i*100);Mt("bar").value=s,Mt("percent").textContent=s+"%",s===100&&(Mt("welcome").textContent="\u8E66\u8E66\u4F86\u4E86")};async function n(s,r){for(let o=0;o<3;o++){let a=new AbortController,l=setTimeout(()=>a.abort(),6e4);try{let h=await fetch("./"+s,{cache:o?"reload":"default",signal:a.signal,credentials:"omit"});if(!h.ok)throw Error(String(h.status));let c=new Uint8Array(await h.arrayBuffer());if(c.length!==r)throw Error("incomplete");return t+=r,e(),c}catch(h){if(o===2)throw h;await new Promise(c=>setTimeout(c,600*(o+1)))}finally{clearTimeout(l)}}}await Promise.all(pp.map(async([s,r,o])=>{let a=await Promise.all(o.map(([c,u])=>n(c,u))),l=a.length===1?a[0]:new Uint8Array(a.reduce((c,u)=>c+u.length,0));if(a.length>1){let c=0;for(let u of a)l.set(u,c),c+=u.length}let h=l;if(s!=="coat")if("DecompressionStream"in window){let c=new Blob([l]).stream().pipeThrough(new DecompressionStream("gzip"));h=new Uint8Array(await new Response(c).arrayBuffer())}else h=Cf(l);if(h.length!==r)throw Error("length mismatch");qu.set(s,h)})),await new Promise(s=>requestAnimationFrame(()=>requestAnimationFrame(s)))}function mp(i){Mt("welcome").textContent=i,Mt("bar").hidden=!0,Mt("percent").hidden=!0;let t=Mt("retry");t.hidden=!1,t.onclick=()=>location.reload()}async function Ay(){let i=new Rc({canvas:hs,alpha:!0,antialias:!0,powerPreference:"low-power",preserveDrawingBuffer:!1}),t=new Qi,e=new An(25,1,.03,50),n=new be,s=329016,r=xo("geometry"),o=new Ni(new Int16Array(r.buffer,0,s*9),9);jd(o);for(let[G,vt,It]of[["position",3,0],["plume",1,3],["uv",2,4],["normal",3,6]])n.setAttribute(G,new Nn(o,vt,It,!0));n.setIndex(new Fe(new Uint32Array(r.buffer,s*18),1)),n.boundingSphere=new Ui(de(0,0,0),1.7);let a=xo("tuft"),l=a.byteLength/32,h=new Uint32Array(a.buffer,0,l),c=new Float32Array(a.buffer,l*4),u=new Float32Array(7*s);for(let G=0;G<l;G++)u.set(c.subarray(G*7,G*7+7),h[G]*7);function d(G,vt){let It=new Ni(vt,7);G.setAttribute("curled",new Nn(It,3,0)),G.setAttribute("newN",new Nn(It,4,3))}d(n,u);let f=xo("perchtail"),g=new Uint32Array(f.buffer,0,l),x=new Float32Array(f.buffer,4*l),m=new Float32Array(6*s);for(let G=0;G<l;G++)m.set(x.subarray(G*7,G*7+6),g[G]*6);let p=new Ni(m,6);n.setAttribute("loafTail",new Nn(p,3,0)),n.setAttribute("loafNormal",new Nn(p,3,3));let b=new Int16Array(xo("joints").buffer);function _(G,vt){let It=new Ni(new Int16Array(vt),8);G.setAttribute("limbsF",new Nn(It,4,0,!0)),G.setAttribute("limbsB",new Nn(It,4,4,!0))}_(n,b);let v=URL.createObjectURL(new Blob([xo("coat")],{type:"image/jpeg"})),w=await new na().loadAsync(v);URL.revokeObjectURL(v),w.flipY=!1,w.anisotropy=Math.min(i.capabilities.getMaxAnisotropy(),4);let T=new ie,S=de(),E=de(),y=new St,M=new St,R=new re,L=new ie,N=de(),U={place:{value:M},fold:{value:R},rollMix:{value:0},lyingHead:{value:L},cradle:{value:N},diffuse:{value:w},tilt:{value:T},lean:{value:S},mood:{value:new re},ear:{value:0},blink:{value:0},tail:{value:new St},sun:{value:E},drift:{value:y}};U.care={value:new re};let X=new Int8Array(xo("groom").buffer);n.setAttribute("groom",new Fe(X,4,!0)),U.gaze={value:new re},U.lint={value:lp()};let P=op();U.lids={value:new St},U.cheekEase={value:new St},U.ears={value:new St},U.brush={value:new re},U.strokeDirection={value:de()};let k=-1,z=-1,$=0,st=.6,lt=0,ht=0,yt=1,Y=de(),B=[],J=[],Q=new re;U.support={value:Q},U.walk={value:new re},U.floorFlow={value:0};for(let G=0;G<4;G++)B.push(new re),J.push(new re),U["paw"+G]={value:B[G]},U["arm"+G]={value:J[G]};let K=!0,tt=!0,at=!0,pt=0,Ft=0,Pt=.195,D=.195,$t=!1,Ot=0,Nt=0,Et=-10,Zt=!1;U.perched={value:1};let gt=Yd(),I=0,A=Jd(U,e);U.drowse={value:0},U.peek={value:0};let q=Zd(i,e,n,U,Aa),it=.0865;U.restShadow={value:new re(.014,it,0,1)};let ct=new te(n,new le({uniforms:U,vertexShader:Aa,fragmentShader:Xu}));t.add(ct),Qd(t,U),tp(t,U,n);let nt=new te(new Ai(1,28,22),new jn({color:14056078,roughness:.56}));nt.visible=!1,t.add(nt,new sa(16771814,12355720,2.1));let Dt=new ra(16772061,1.9);Dt.position.set(-1,2,2),t.add(Dt);let ft=0,mt=!1,oe=!1,dt=-8,Ct,At=null,Gt=0,wt=0,Ht=0,Bt=!1,ae=0,O=-20,xt=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,3,3],[0,0,7,7],[0,0,11,12],[0,0,15,16],[0,0,18,21],[0,3,19,27],[0,8,19,33],[0,11,17,39],[0,13,14,46],[0,13,7,51],[0,10,1,55],[0,6,0,57],[0,2,0,57],[0,0,0,55],[0,0,0,54],[0,5,0,56],[0,17,0,59],[0,32,0,62],[0,47,0,65],[0,63,0,66],[0,74,0,64],[0,77,0,58],[0,74,0,48],[0,65,0,32],[0,50,0,13],[0,30,0,1],[0,9,0,0],[0,0,0,0],[0,0,0,0]];function et(G){let vt=Math.min(G*50,xt.length-1),It=Math.floor(vt),Qe=vt-It,cn=Xe=>xt[Ye(It+Xe,0,xt.length-1)];for(let Xe=0;Xe<4;Xe++){let wo=cn(-1)[Xe],Hs=cn(0)[Xe],ni=cn(1)[Xe],ms=cn(2)[Xe];Q.setComponent(Xe,Math.max(0,(Hs+.5*Qe*(ni-wo+Qe*(2*wo-5*Hs+4*ni-ms+Qe*(3*(Hs-ni)+ms-wo))))*.001))}}function ot(G){V=G,Mt("stage").classList.toggle("closer",V),Mt("close").setAttribute("aria-pressed",String(V)),Mt("close").querySelector("span").textContent=V?K?"\u9000\u5F8C":"\u770B\u5168\u8EAB":"\u9760\u8FD1"}Mt("come").onclick=()=>{if(qn(),At!==null){Bt&&(Bt=!1,We("\u7260\u6B63\u5728\u5F80\u4F60\u9019\u88E1\u8D70\u3002",3));return}mt&&Mt("belly").click();let G=ft*2.65;At=H+G+(V?.99:.5),ln=0,Qt=H,ot(!1),qt=-1,Ut=!0,ut=null,an=xe=Ve=dn=-12,Vt=At+ti+4.78,zt=At-.3,yi("come",G+4.5),We(G>.1?"\u7260\u5148\u7FFB\u56DE\u4F86\uFF0C\u518D\u8D70\u5411\u4F60\u3002":"\u7260\u807D\u898B\u4E86\uFF0C\u6B63\u671D\u4F60\u8D70\u4F86\u3002",G+4.5)},Mt("belly").onclick=()=>{if(qn(),At!==null&&H>At){Bt=!Bt,We(Bt?"\u7B49\u7260\u8D70\u7A69\uFF0C\u5C31\u6703\u8EBA\u4E0B\u4F86\u3002":"\u7260\u6B63\u5728\u5F80\u4F60\u9019\u88E1\u8D70\u3002",Math.max(1,At+ti-H+.25));return}At!==null&&(At=null,Bt=!1,yi("",0)),Qt=H,ln=0,mt=!mt,Mt("stage").classList.toggle("rolling",mt),oe=!1,ut=null,xe=dn=Ve=-9,yi("",0),qt=-1,Ut=!0,an=-9,Vt=H+4.7,V&&ot(!1),Mt("belly").setAttribute("aria-pressed",String(mt)),Mt("belly").querySelector("span").textContent=mt?"\u8D77\u4F86\u56C9":"\u7FFB\u809A\u809A",We(mt?"\u7B49\u7260\u8EBA\u597D\uFF0C\u8F15\u8F15\u6478\u6478\u809A\u5B50\u3002":"\u7260\u8981\u8D77\u4F86\u4E86\u3002",2.8)};let _t=new Qi,bt=new ns(-1.7,1.7,1.7,-1.7,.1,6);bt.position.set(0,-2,0),bt.up.set(0,0,1),bt.lookAt(0,0,0);let kt=[new Cn(512,512),new Cn(512,512,{depthBuffer:!1})],Ae=new le({uniforms:U,vertexShader:Aa,side:He,fragmentShader:`
 varying float height;
 void main(){float h=max(0.,height);gl_FragColor=vec4(exp(-h*14.),exp(-h*3.5),exp(-h*1.7),1.);}
 `});_t.add(new te(n,Ae));let ke=new Qi,me=new ns(-1,1,1,-1,0,1),on=new le({uniforms:{src:{value:null},axis:{value:new St}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 q;
 void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 q; uniform vec2 axis;uniform sampler2D src;
 void main(){
 vec3 f=vec3(0.);float acc=0.;
 for(int i=-6;i<=6;i++){
  float a=float(i),w=exp(-.105*a*a);vec2 v=axis*a;
  f+=w*vec3(texture2D(src,q+.97*v).r,texture2D(src,q+3.9*v).g,texture2D(src,q+8.1*v).b);acc+=w;
 }
 gl_FragColor=vec4(f/acc,1.);
 }`});ke.add(new te(new _n(2,2),on)),U.contact={value:kt[0].texture};let fn=new ns(-1.24,1.24,1.24,-1.24,.4,4.6),Vi=new Cn(1024,1024,{minFilter:sn,magFilter:sn});Vi.depthTexture=new rr(1024,1024,Oi);let Wt=new ge;U.lightSpace={value:Wt},U.occluder={value:Vi.depthTexture};let Kt=ep(U.drowse);t.add(Kt);let Le=Kd(U);t.add(Le);let ze=$d(U);ze.position.y=it,t.add(ze);function Ee(){if(fn.position.copy(E).multiplyScalar(2.5).add(de(M.x,M.y,0)),fn.lookAt(M.x,M.y,0),fn.updateMatrixWorld(),Wt.multiplyMatrices(fn.projectionMatrix,fn.matrixWorldInverse),i.setRenderTarget(Vi),i.render(_t,fn),K&&!tt){i.setRenderTarget(null);return}i.setRenderTarget(kt[0]),i.render(_t,bt);for(let G=0;G<2;G++)on.uniforms.src.value=kt[G].texture,on.uniforms.axis.value.set((1-G)/512,G/512),i.setRenderTarget(kt[1-G]),i.render(ke,me);i.setRenderTarget(null)}let Ce=new te(new _n(16,16).rotateX(-Math.PI/2),new le({uniforms:U,vertexShader:fp,fragmentShader:dp,transparent:!0,depthWrite:!1}));Ce.position.y=-.604,Ce.renderOrder=1,t.add(Ce);let Ke=479,Ze=()=>(Ke=Math.imul(Ke,1664525)+1013904223>>>0)/4294967296,us=o.array,fs=ap(n,U,X,us,b,u,m,Aa,Xu,Math.min(innerWidth,innerHeight)<525);t.add(fs);let De,Re,xn,mi,Mn,gi=!0;function C(){De=innerWidth,Re=innerHeight,xn=De/Re,mi=Ye((1.1-xn)*1.7),Mn=Math.max(.55,Math.min(1.8,Math.sqrt(32e5/(De*Re)),devicePixelRatio)),i.setPixelRatio(Mn),i.setSize(De,Re,!1),e.aspect=xn,e.updateProjectionMatrix(),cp(Mt("room")),np(Mt("dusk")),gi=!0}let W;window.addEventListener("resize",()=>{clearTimeout(W),W=setTimeout(C,75)}),C();let j="\u9EDE\u300C\u6478\u6478\u7260\u300D\uFF0C\u9084\u80FD\u53EB\u8E66\u8E66\u904E\u4F86\u3001\u7FFB\u809A\u809A\u3002",Z=!1,V=!1,rt=0,H=0,Rt=performance.now(),Lt=-1,Vt=3.9,Xt=-10,zt=-5,pe=5.3,ut=null,jt=-1,ee=-1,qt=-1,Ut=!1,je=-5,Qt=-9,xe=-9,dn=-9,Ve=-9,an=-9,we=.065,yn=0,Be=-.21,Jt=0,Ge=0,vi=0,Ln=0,ln=0,he=-.68,xi=0,wr=0,Yu=-6,gp="",Sr=!1,Ea="",Zu=0,yo=0,Ju=de(.014,.38,.742),vp=de(.015,.321,.906),$u=de(.012,.243,.593),Ku=new Fn(0,0,0,"YXZ"),Xc=new ge;function ds(G){let vt=G.clone().project(e);return{x:(.5+.5*vt.x)*De,y:(.5-.5*vt.y)*Re}}function qc(G){let vt=G.clone().sub($u).applyMatrix3(T).add($u).add(S),It=vt.clone().sub(de(.014,.34,.727)).applyMatrix3(L).add(N);return vt.lerp(It,U.rollMix.value).add(Y).add(de(M.x,M.y,0))}let Gi,Vs,Wn,Yc,xp,yp,Zc=0,_o=-18,Tr=-.66,_p,Ar=0,Xn=!1,Jc=-20,bp=ip(),Er=new oa,Mp=new St,wp=new Rn(de(-.435,-2.44,-1.04),de(.465,it,.825)),bo=de(),Sp=new Rn(de(-.645,-2.59,-1.08),de(.67,Sa,1.08)),Tp=new Rn(de(-.462,Sa,-.723),de(-.073,-.121,-.318)),Ap=new Rn(de(-.308,-.275,-.565),de(.343,.163,-.146)),Ep=new Rn(de(-.268,Sa+.006,-.65),de(.292,.282,.57));function $c(G,vt){if(Er.setFromCamera(Mp.set(2*G/De-1,1-2*vt/Re),e),tt)return!!Er.ray.intersectBox(Sp,bo);let It=Er.ray.intersectBox(wp,bo);return It?It.y<it-5e-5?!0:It.z>.811||It.z<-1.026||It.x<-.421||It.x>.451:!1}function ju(G,vt=!1){K=G,tt=G&&vt,G&&(at=tt),U.perched.value=+tt,ze.visible=G&&!tt,Le.visible=Kt.visible=tt,Ce.visible=!K,Mt("stage").classList.toggle("perched",tt),Mt("perch").querySelector("span").textContent=tt?"\u9032\u7BB1\u5B50":"\u4E0A\u7BB1\u9802",Mt("perch").title=tt?"\u56DE\u5230\u7BB1\u5B50\u88E1":"\u7E2E\u8D77\u8173\uFF0C\u5750\u5728\u7BB1\u5B50\u4E0A",Mt("screen").setAttribute("aria-label",tt?"\u62D6\u66F3\u8F49\u52D5\u8996\u89D2\uFF0C\u6309\u4F4F\u80CC\u90E8\u518D\u6ED1\u52D5\u53EF\u4EE5\u9806\u6BDB\u6478\uFF0C\u8F15\u9EDE\u5C3E\u5DF4\u770B\u7260\u56DE\u61C9\u3002":"\u7528\u624B\u6307\u6216\u6ED1\u9F20\u6478\u6478\u982D\u3001\u78B0\u9F3B\u5C16\uFF0C\u6216\u62D6\u66F3\u80CC\u666F\u63DB\u500B\u89D2\u5EA6\u3002"),Pt=D=.195,A.reset(),pt=Ft=0,Et=-10,$t=!1,Zt=!1,gt.reset(H),U.drowse.value=U.peek.value=0,Qu(!1),nf(!1),Mt("stage").classList.toggle("box",K),Mt("stage").classList.remove("rolling"),Mt("change").querySelector("span").textContent=K?"\u56DE\u5BA2\u5EF3":"\u53BB\u7D19\u7BB1",Mt("change").title=K?"\u56DE\u5230\u5BA2\u5EF3":"\u7AA9\u9032\u7D19\u7BB1",Mt("wordmark").textContent="\u8E66\u8E66\u65E5\u5E38",At=null,Bt=!1,wt=0,Ht=0,ft=0,oe=mt=!1,Mt("belly").setAttribute("aria-pressed","false"),Mt("belly").querySelector("span").textContent="\u7FFB\u809A\u809A",Cp(),ut=null,ln=0,qt=-1,Ut=!0,an=dn=O=Xt=Ve=xe=_o=H-18,jt=ee=-1,wr=xi=Ge=vi=Jt=Ln=lt=0,Zc=Qt=H,Vt=H+5.8,pe=H+3.4,zt=H-4,Ar=0,yo=0,he=tt?Gs():G?-.43+.11*mi:-.7+.45*mi,Be=G?-.154:he*.675,we=G?.211:.065,yn=G?-.062:0,yi("",0),We(tt?"\u5DE6\u53F3\u62D6\u66F3\uFF0C\u7E5E\u8457\u8E66\u8E66\u770B\u4E00\u5708\u3002":G?"\u8F15\u6572\u7D19\u7BB1\uFF0C\u770B\u770B\u7260\u3002":j,4.2),G?U.restShadow.value.set(.014,it,0,1):U.restShadow.value.set(0,0,0,0)}function Cp(){ot(!1),rt=ae=0}function Qu(G){Mt("nap").setAttribute("aria-pressed",String(G)),Mt("nap").querySelector("span").textContent=G?"\u9192\u9192":"\u6253\u76F9",Mt("nap").title=G?"\u8B93\u7260\u6162\u6162\u9192\u4F86":"\u8B93\u8E66\u8E66\u5728\u7BB1\u5B50\u4E0A\u6253\u76F9"}function ps(G,vt){!tt||gt.sleeping===G||(gt.set(H,G,vt,Be,U.lids.value),Qu(G),qt=-1,Ut=!0,an=Xt=H-15,Vt=H+(G?31:5.9),Qt=H,G?(_o=dn=Ve=xe=H-10,yi("",0),We("\u8E66\u8E66\u773C\u76AE\u91CD\u4E86\uFF0C\u966A\u7260\u7787\u4E00\u6703\u5152\u3002",4.05)):(vt==="button"||vt==="idle")&&We("\u7260\u6162\u6162\u775C\u958B\u773C\u775B\u4E86\u3002",2.65))}Mt("nap").onclick=()=>{qn(),ps(!gt.sleeping,"button")};function Kc(G){qn(),K&&(ps(!1,"knock"),Tr=Ye(G,-1,1),_o=Qt=H,qt=-1,Ut=!0,an=-7,Vt=H+4.21,(!ut||!["head","body"].includes(ut.hit))&&(xe=dn=Ve=H-10),yi("knock",2.49),We("\u8E66\u8E66\u807D\u898B\u4E86\u3002",2.77),Sr&&zd(Tr))}Mt("knock").onclick=()=>Kc(Tr>=0?-.72:.8);let tf,ef;function Gs(){return-.65+.345*mi}function nf(G){Mt("spin").querySelector("span").textContent=G?"\u770B\u6B63\u9762":"\u770B\u80CC\u9762",Mt("spin").setAttribute("aria-label",G?"\u770B\u770B\u6B63\u9762":"\u770B\u770B\u80CC\u9762"),Mt("stroke").lastChild.textContent=G?"\u6478\u6478\u80CC":"\u6478\u6478\u982D"}function sf(G){let vt=he-Gs();Nt=vt,Ot=vt+Math.atan2(Math.sin(G-he),Math.cos(G-he)),Et=H,D=.195,ln=vt}Mt("spin").onclick=()=>{if(qn(),!tt)return;Qt=H,an=-10,qt=-1,Ut=!0,ot(!1);let G=!$t;sf(G?-Math.PI:Gs()),We(G?"\u6309\u4F4F\u80CC\u90E8\u518D\u6ED1\u52D5\uFF0C\u5E6B\u8E66\u8E66\u9806\u9806\u6BDB\u3002":"\u8E66\u8E66\u628A\u524D\u8173\u6536\u5728\u80F8\u53E3\u5E95\u4E0B\u3002",3.5)},Mt("perch").onclick=()=>Ca(!0,!tt),Mt("change").onclick=()=>Ca(!K,at);function Ca(G,vt){Xn||(tf=G,ef=vt,qn(),Xn=!0,Jc=H,ut=null,qt=-1,Mt("stage").classList.add("busy"))}function Rp(){if(!Xn)return;let G=(H-Jc)/(ks?.12:.7);if(Mt("veil").style.opacity=String(Ie(G/.4)*(1-Ie((G-.49)/.51))),G>=.415&&Zc<Jc+1e-4){if(pn&&(Pa.exit(),pn=null,Mt("stage").classList.remove("doing"),Gt=0,U.floorFlow.value=0),ju(tf,ef),Ia){let vt=Ia;Ia=null,vt==="sleep"?ps(!0,"button"):(pn={kind:vt,start:H+(ks?0:.21)},Pa.start(vt,_i.read()),Mt("stage").classList.add("doing"),Mt("screen").setAttribute("aria-label",vt==="grooming"?"\u6309\u4F4F\u5DE6\u53F3\u6ED1\u52D5\uFF0C\u5E6B\u8E66\u8E66\u68B3\u6BDB\u3002":vt==="play"?"\u5DE6\u53F3\u79FB\u52D5\uFF0C\u5E36\u8457\u8E66\u8E66\u62CD\u7403\u3002":"\u5DE6\u53F3\u62D6\u66F3\uFF0C\u63DB\u500B\u89D2\u5EA6\u770B\u8E66\u8E66\u3002"))}else La&&(We(La,4.3),La="");Mt("stage").classList.add("swap")}G>=1&&(Xn=!1,Mt("stage").classList.remove("busy","swap"),Mt("veil").style.opacity="0")}function We(G,vt=3.3){gp=G,Yu=H+vt,Mr.textContent=G}function yi(G,vt){Ea&&Mt(Ea).classList.remove("active"),Ea=G,Zu=H+vt,G&&Mt(G).classList.add("active")}function Ra(G){Z=G,Mt("pause").setAttribute("aria-pressed",String(Z)),Mt("pause").setAttribute("aria-label",Z?"\u7E7C\u7E8C":"\u66AB\u505C"),G?(yr(0),Mr.textContent="\u66AB\u505C\u4E2D\uFF0C\u6309\u53F3\u4E0A\u89D2\u7684\u64AD\u653E\u9375\u5C31\u80FD\u7E7C\u7E8C\u3002"):(Mr.textContent=K?"\u8F15\u6572\u7D19\u7BB1\uFF0C\u770B\u770B\u7260\u3002":j,Rt=performance.now(),gi=!0)}function qn(){Z&&Ra(!1)}function Mo(G,vt=0,It=!1){(G==="stroke"||G==="boop")&&_i.record("pet"),oe=It,ft>.86&&G==="boop"&&(dt=H+.73),qn(),Qt=H,qt=-1,Xt=-9,Vt=H+4.6,(G==="blink"||G==="boop")&&ps(!1,G),G==="stroke"&&(xe=H,Ve=dn=-9,wr=vt||-.45,zt=H+.5,yi(G,2.85),We(It?"\u6478\u6478\u809A\u5B50\uFF0C\u7260\u6703\u628A\u524D\u8173\u7E2E\u8D77\u4F86\u3002":gt.sleeping?"\u7260\u7761\u8457\u4E86\uFF0C\u9084\u662F\u5F80\u4F60\u7684\u624B\u5FC3\u9760\u4E86\u9760\u3002":"\u6162\u6162\u6478\uFF0C\u7260\u6703\u5F80\u4F60\u7684\u624B\u5FC3\u9760\u3002",3.25)),G==="blink"&&(dn=H,xe=Ve=-9,yi(G,2.85),We("\u7B49\u4E00\u7B49\uFF0C\u770B\u7260\u6162\u6162\u775C\u958B\u773C\u775B\u3002",3.05)),G==="boop"&&(Ve=H,xe=dn=-9,zt=H+.96,yi(G,2.2),We("\u9F3B\u5C16\u8F15\u8F15\u78B0\u4E00\u4E0B\u3002",2.35))}function jc(G){let vt=G.zone==="tail",It=Ye((G.point.x-.015)*5.9,-1,1);A.start(H,G),vt?(qn(),Qt=H,qt=-1,Ut=!0,an=-10):Mo("stroke",Math.abs(It)>.1?It:-.18),We(vt?"\u5C3E\u5DF4\u5C16\u8F15\u8F15\u56DE\u4E86\u4F60\u4E00\u4E0B\u3002":"\u7260\u628A\u80CC\u5F80\u4F60\u7684\u624B\u5FC3\u9760\u4E86\u9760\u3002",2.65)}for(let G of["stroke","blink","boop"])Mt(G).onclick=()=>{G==="stroke"&&tt&&$t?jc({zone:"body",point:de(.11,.17,-.34)}):Mo(G)};Mt("close").onclick=()=>{if(qn(),At!==null){Bt=!1,We("\u7B49\u7260\u8D70\u5230\u9762\u524D\uFF0C\u5C31\u80FD\u9760\u8FD1\u770B\u7260\u3002",Math.max(1,At+ti-H+.1));return}ot(!V),tt||(ln=0),Qt=H,We(tt&&$t?V?"\u8F15\u9EDE\u5C3E\u5DF4\u5C16\uFF0C\u770B\u770B\u7260\u600E\u9EBC\u56DE\u61C9\u3002":"\u5DE6\u53F3\u62D6\u66F3\uFF0C\u770B\u770B\u7260\u7684\u80CC\u5F71\u3002":mt?V?"\u8F15\u78B0\u7260\u7684\u9F3B\u5C16\uFF0C\u770B\u770B\u5C0F\u820C\u982D\u3002":"\u6478\u6478\u809A\u5B50\uFF0C\u7260\u6703\u628A\u524D\u8173\u7E2E\u8D77\u4F86\u3002":V?"\u53EF\u4EE5\u6478\u6478\u984D\u982D\uFF0C\u4E5F\u53EF\u4EE5\u8F15\u78B0\u7260\u7684\u9F3B\u5C16\u3002":"\u62D6\u66F3\u65C1\u908A\u7684\u7A7A\u767D\u8655\uFF0C\u63DB\u500B\u89D2\u5EA6\u770B\u7260\u3002",3)},Mt("pause").onclick=()=>Ra(!Z);function rf(G){Mt("stage").classList.toggle("clear",G),Mt("clear").setAttribute("aria-pressed",String(G)),Mt("clear").setAttribute("aria-label",G?"\u986F\u793A\u4ECB\u9762":"\u6536\u8D77\u4ECB\u9762"),Mt("clear").title=G?"\u986F\u793A\u4ECB\u9762":"\u6536\u8D77\u4ECB\u9762\uFF0C\u5C08\u5FC3\u770B\u7260"}Mt("clear").onclick=()=>rf(!Mt("stage").classList.contains("clear")),Mt("sound").onclick=async()=>{try{Sr=await Nd(),Mt("sound").setAttribute("aria-pressed",String(Sr)),Sr&&qn(),We(Sr?K?"\u547C\u5695\u8072\u958B\u4E86\uFF0C\u4E5F\u80FD\u807D\u5230\u8F15\u6572\u7D19\u7BB1\u7684\u8072\u97F3\u3002":"\u6A21\u64EC\u547C\u5695\u8072\u5DF2\u958B\u555F\uFF0C\u64AB\u6478\u6642\u6703\u5927\u8072\u4E00\u9EDE\u3002":"\u5DF2\u95DC\u9589\u8072\u97F3\u3002",2.7)}catch{We("\u9019\u500B\u700F\u89BD\u5668\u7121\u6CD5\u64AD\u653E\u8072\u97F3\u3002")}};function of(G,vt){let It=(G-Gi.x)/Wn,Qe=(vt-Gi.y)/Wn;if(tt){if(Math.cos(he-Be)>.23&&Math.hypot(G-Vs.x,vt-Vs.y)<Math.max(14,Wn*.27))return"nose";if(Math.cos(he)>-.31&&It*It+(Qe/1.04)**2<1.12)return"head";let Xe=$c(G,vt);return Er.ray.intersectBox(Ep,bo)||Er.ray.intersectBox(Ap,bo)||Er.ray.intersectBox(Tp,bo)?"body":Xe?"cardboard":""}return Math.hypot(G-Vs.x,vt-Vs.y)<Math.max(14,Wn*.27)?"nose":K&&$c(G,vt)?"cardboard":It*It+(Qe/1.04)**2<1.14?"head":K?"":ft>.53&&Math.hypot(G-Ct.x,vt-Ct.y)<1.62*Wn||((G-Yc.x)/Wn/(2.16-mi*.68))**2+((vt-Yc.y)/Wn/1.21)**2<1?"body":""}function af(G){if(pn||Xn||(jt=G.clientX,ee=G.clientY,Qt=H,!Gi))return;let vt=of(jt,ee);if(!ut){hs.style.cursor=vt==="nose"||vt==="cardboard"?"pointer":vt?"grab":"ew-resize",vt==="nose"&&!gt.sleeping&&G.pointerType!=="touch"?qt<0&&!Ut&&(qt=H):(qt=-1,(!Ut||Math.hypot(jt-Vs.x,ee-Vs.y)>Wn*.57)&&(Ut=!1)),ee>Re*.1&&ee<Re*.84&&(!K||H-_o>1.4)&&(an=H);return}if(ut.id===G.pointerId){if(tt&&ut.hit==="rub"){let It=q.sample(jt,ee,De,Re);It&&It.zone!=="tail"?(A.move(H,It.point),wr=Ye((It.point.x-.015)*5.9,-1,1),xe=H-.52,Math.hypot(jt-ut.x,ee-ut.y)>4&&(Ln=1,ut.x=jt,ut.y=ee)):A.move(H,null);return}if(tt&&["orbit","cardboard","body","tail"].includes(ut.hit)&&(Zt||Math.hypot(jt-ut.startX,ee-ut.startY)>6)){Zt=!0,Et=-10,ut.hit="orbit",ln=ut.angle+(ut.startX-jt)/De*6.6,D=Ye(ut.elev+(ee-ut.startY)/Re*1.1,.072,.86),an=-9;return}if(!(tt&&["orbit","body","tail"].includes(ut.hit))){if(ut.hit==="orbit"){ln=Ye(ut.angle+(ut.x-jt)/De*2.9,-.77,1.85);return}if(!(ut.hit==="nose"||ut.hit==="cardboard")&&(wr=Ye((jt-Gi.x)/Wn,-1,1),vt&&Math.hypot(jt-ut.x,ee-ut.y)>4)){let It=Math.max(8,Math.hypot(jt-ut.x,ee-ut.y));ht=(jt-ut.x)/It,yt=(ee-ut.y)/It,Ln=1,xe=H-.42,ut.x=jt,ut.y=ee}}}}hs.addEventListener("pointerdown",G=>{if(pn||Xn||!G.isPrimary||!Gi)return;qn(),af(G),hs.setPointerCapture(G.pointerId);let vt=of(jt,ee)||"orbit",It=null;if(Zt=!1,tt&&vt!=="nose"&&(q.freeze(De,Re),It=q.sample(jt,ee,De,Re),vt=It?.zone||($c(jt,ee)?"cardboard":"orbit"),vt==="head"&&Math.cos(he)<-.31&&(vt="body")),ut={x:jt,y:ee,startX:jt,startY:ee,elev:D,id:G.pointerId,hit:vt,surface:It,at:H,angle:tt?he-Gs():ln},tt&&vt==="body"&&(Et=-10,ln=ut.angle,D=Pt),vt!=="orbit"&&!ks){let Qe=document.createElement("i");Qe.style.left=jt+"px",Qe.style.top=ee+"px",Mt("trace").appendChild(Qe),setTimeout(()=>Qe.remove(),1e3)}!tt&&vt==="cardboard"&&Kc((jt-Gi.x)/Math.max(55,Wn*1.3)),vt==="nose"&&(Ut=!0,Mo("boop")),(vt==="head"||!tt&&vt==="body")&&Mo("stroke",Ye((jt-Gi.x)/Wn,-1,1),vt==="body"&&ft>.8),vt==="orbit"&&We(K?"\u6162\u6162\u62D6\u66F3\uFF0C\u5F9E\u65C1\u908A\u770B\u770B\u7260\u3002":"\u5DE6\u53F3\u62D6\u66F3\uFF0C\u770B\u770B\u7260\u8F15\u8F15\u64FA\u52D5\u7684\u5C3E\u5DF4\u3002",2.8)}),hs.addEventListener("pointermove",af);function Pp(G){ut&&ut.id===G.pointerId&&(tt&&G.type==="pointerup"&&!Zt&&(ut.hit==="cardboard"&&Kc((jt-De*.5)/(.39*De)),(ut.hit==="body"||ut.hit==="tail")&&jc(ut.surface),ut.hit==="rub"&&(xe=Math.max(xe,H-1.12))),Zt=!1,(ut.hit==="head"||!tt&&ut.hit==="body")&&(xe=Math.max(xe,H-1.12)),ut=null,qt=-1)}for(let G of["pointerup","pointercancel","lostpointercapture"])hs.addEventListener(G,Pp);hs.addEventListener("pointerleave",()=>{ut||(an=-5,qt=-1,Ut=!1)}),window.addEventListener("blur",()=>{ut=null,an=-5,qt=-1}),window.addEventListener("keydown",G=>{if(!Mt("journal").open){if(G.key==="Escape"){if(Mt("stage").classList.contains("clear")){rf(!1);return}if(pn){Qc(!1);return}if(Mt("stage").classList.contains("social")){Mt("daily").click();return}tt?sf(Gs()):ln=0,V&&Mt("close").click()}G.code==="Space"&&G.target===document.body&&(G.preventDefault(),Ra(!Z))}});let Pa=kd({scene:t,u:U,camera:e,screen:hs,tongue:nt,shadowScene:_t,catParts:t.children.filter(G=>G!==Ce&&G!==Le&&G!==ze&&G!==Kt&&!G.isLight&&G!==nt)}),Ip={food:5.46,water:6.33,grooming:3.79,play:2.015},Cr="",lf=-100,pn=null,Ia=null,cf=!0,hf=!0,La="",Rr=-1,_i=qd({begin(G){if(!(pn||Xn)){if(qn(),G==="sleep"&&tt){ps(!gt.sleeping,"button");return}cf=K,hf=tt,Ia=G,Ca(G==="sleep",G==="sleep")}},stop(){Qc(!1)},freeze(){let G=Z;return Ra(!0),()=>{G||qn()}}});function Qc(G){!pn||Xn||(G&&pn.keepsake&&_i.album.keep(pn.kind,pn.keepsake),La=G?_i.record(pn.kind,Pa.hits()):"\u56DE\u4F86\u966A\u8E66\u8E66\u3002",Ca(cf,hf))}let wn=(G,vt,It,Qe,cn)=>Ie((G-vt)/It)*(1-Ie((G-vt-It-Qe)/cn));function uf(G,vt=!0){if(Z&&!gi)return;gi=!1;let It=(Yt,$e,Pi)=>ye(Yt,$e,1-Math.exp(-Pi*G));if(Z||(H+=G),Rp(),Ar=H-Zc,pn){let Yt=Math.max(0,H-pn.start),$e=Pa.frame(Yt,G,xn,Re,Z);!Z&&Mr.textContent!==$e.text&&(Mr.textContent=$e.text);let Pi=!pn.keepsake&&Yt>=Ip[pn.kind]&&!Xn;(vt||Pi)&&(Mt("timeline").style.transform="scaleX("+Ye(Yt/$e.end)+")",Ee(),i.render(t,e)),Pi&&(pn.keepsake=_i.album.take()),Yt>=$e.end&&Qc(!0);return}if(gt.sleeping?Rr===-1?Rr=H:Rr>=0&&H-Rr>4.2&&(_i.record("sleep"),Cr="sleep",Rr=-2):Rr=-1,_i.sleeping(gt.sleeping),At===null&&qt>=0&&H-qt>.65&&!Ut&&!ut&&H-je>3.2&&(Ut=!0,Mo("boop"),je=H),Ea&&H>Zu&&yi("",0),tt&&!Z&&!Xn&&!ut&&!ks&&(!gt.sleeping&&H-Qt>_i.napAfter()?ps(!0,"idle"):gt.idle&&H-Qt>16&&ps(!1,"idle")),H>Yu&&!Z){let Yt=tt?$t?"\u8F15\u9EDE\u5C3E\u5DF4\uFF0C\u6216\u6309\u4F4F\u80CC\u90E8\u518D\u9806\u8457\u6BDB\u6478\u3002":V?"\u6309\u300C\u7728\u7728\u773C\u300D\uFF0C\u770B\u770B\u8E66\u8E66\u7684\u9577\u776B\u6BDB\u3002":"\u8F15\u6572\u7D19\u7BB1\uFF0C\u6216\u62D6\u66F3\u756B\u9762\u770B\u770B\u7260\u7684\u5C3E\u5DF4\u3002":K?V?"\u8F15\u78B0\u9F3B\u5C16\uFF0C\u6216\u6162\u6162\u64AB\u6478\u7260\u7684\u81C9\u9830\u3002":Math.floor(Ar/7)%3===2?"\u6309\u300C\u56DE\u5BA2\u5EF3\u300D\uFF0C\u9084\u80FD\u966A\u7260\u8D70\u8DEF\u548C\u7FFB\u809A\u809A\u3002":"\u7528\u624B\u6307\u8F15\u6572\u7D19\u7BB1\uFF0C\u7260\u6703\u62AC\u982D\u770B\u4F60\u3002":mt?V?"\u78B0\u4E00\u4E0B\u9F3B\u5B50\uFF0C\u770B\u770B\u7260\u7684\u5C0F\u820C\u982D\u3002":"\u8F15\u64AB\u809A\u5B50\uFF0C\u6216\u9760\u8FD1\u4E00\u9EDE\u770B\u770B\u7260\u3002":V?"\u6478\u6478\u81C9\u9830\uFF0C\u6216\u628A\u6307\u5C16\u505C\u5728\u9F3B\u5C16\u3002":H<8||Math.floor(H/7)%3!==2?j:"\u5DE6\u53F3\u62D6\u66F3\u80CC\u666F\uFF0C\u63DB\u500B\u89D2\u5EA6\u770B\u7260\u3002";Mt("stage").classList.contains("social")?Yt===j&&(Yt="\u9EDE\u300C\u904E\u4F86\u300D\uFF0C\u7B49\u8E66\u8E66\u8D70\u5230\u4F60\u9762\u524D\u3002"):!V&&!$t&&!mt&&At===null&&(Yt=_i.hint(Math.floor(Ar/7))),gt.sleeping&&(Yt="\u53EF\u4EE5\u8F15\u8F15\u6478\u7260\uFF0C\u6216\u9EDE\u300C\u9192\u9192\u300D\u53EB\u9192\u7260\u3002"),Mr.textContent!==Yt&&(Mr.textContent=Yt)}tt&&ut?.hit==="body"&&!Zt&&H-ut.at>.215&&(ut.hit="rub",jc(ut.surface),We("\u9806\u8457\u80CC\u6162\u6162\u6478\uFF0C\u653E\u958B\u5C31\u80FD\u8F49\u52D5\u8996\u89D2\u3002",3)),H>Vt&&(Xt=H,Vt=H+4.7+Ze()*5.1),H>pe&&(zt=H,pe=H+5.5+Ze()*6),!tt&&!ut&&H-Qt>5&&(ln=It(ln,0,1.22)),ft=Ye(ft+(mt?1:-1)*G/(mt?2.62:2.5)),et(ft);let Qe=Ie(ft/.8),cn=At===null?ti+.6:H-At,Xe=At===null?null:Ic(cn),wo=At!==null&&cn>=0&&cn<ti,Hs=At===null?0:Ie((cn+.45)/.55)*(1-Ie((cn-ti)/.56)),ni=Xe?.walk||0,ms=Xe?.angle||0;Xe&&cn>=0&&cn<ti+.4?(U.walk.value.set(wo?1:0,Xe.side,Xe.chest,Xe.head),Y.set(0,Xe.head,0),Xe.limbs.forEach((Yt,$e)=>{B[$e].set(Yt.z,Yt.dy,Yt.twist,.22*Yt.dy),J[$e].set(Yt.dz,Yt.jy,Yt.blade,Yt.y)}),wt=Xe.at,U.floorFlow.value=Gt+wt):(U.walk.value.setScalar(0),Y.setScalar(0)),At!==null&&cn>=ti+.15&&(At=null,Gt=U.floorFlow.value,wt=0,Qt=H,an=-8,yi("",0),Bt?(Bt=!1,Mt("belly").click()):(ot(!0),O=dn=H+.17,We("\u7260\u8D70\u5230\u4E86\u3002\u8A66\u8457\u6478\u6478\u984D\u982D\u3002",3.4))),Ht=It(Ht,Hs,6.5),ae=It(ae,V?1:0,ks?22:5.5),rt=It(rt,ae,ks?15:3.6);let Yn=mi,Pr=ye(-.7+.45*Yn,-.12,rt)+ln;if(Pr=ye(Pr,-1.02+.26*Yn+.2*rt+Ye(ln,-.44,.67),Qe),Pr+=Ht*(.06-.06*Yn+.34*Ie((cn-.67)/2.51)*(1-Yn)),K&&(Pr=-.43+.11*Yn+.18*rt+Ye(ln,-.41,.82)),tt){if(Et>=0){let Yt=(H-Et)/(ks?.05:1.28);ln=ye(Nt,Ot,Ie(Yt)),Yt>=1&&(Et=-10)}Pr=Gs()+ln,Pt=It(Pt,D,11)}he=It(he,Pr,tt?11.8:6.3),tt&&$t!==Math.cos(he)<-.05&&($t=!$t,nf($t));let Ua=ut&&(!tt||ut.hit!=="body")&&(ut.hit==="head"||ut.hit==="body"),Je=gt.step(H,Z?0:G,Ne),tn=Je.drop;U.drowse.value=tn,U.peek.value=Je.peek;let So=I=Je.air,Ir=Ne*(.91*Math.sin(So-.34)+.125*Math.sin(2*So+.19)),en=A.update(H,G,tt&&ut?.hit==="rub",Ne,Ir);en.held&&(xe=H-.51,wr=en.side);let Dp=H-xe,pf=H-dn,eh=H-Ve,Up=Math.max(wn(Dp,0,.46,1.27,1.37),Ua?1:0);Jt=It(Jt,Up,7.4),Ln=It(Ln,0,2.55),xi=It(xi,wr,5.2);let ii=wn(eh,.1,.63,.34,.97),To=wn(eh,0,.2,.025,.3),Ao=Math.max(Jt,ii,wn(pf,0,.48,1.76,.85)),Fa=(1-Je.lids)*Ye(1-(H-an-1.4)*1.4)*(1-Ao)*(ut?0:1);Ge=It(Ge,Fa*Ye((jt/De-.5)*2.3,-1,1),4.7),vi=It(vi,Fa*Ye((ee/Re-.347)*2.42,-1,1),4.7);let ue=P({t:H,dt:G,lookX:Ge,lookY:vi,follow:Fa,attention:Ao,signal:Hs,trot:ni,pet:Jt,quick:Xt,flick:zt,arrival:dn===O,blinkTime:pf,rollT:ft,zoom:rt,rollShown:mt,kissTime:eh,calm:Ne,idle:H-Qt,side:xi});tt&&(ue.breath=Math.sin(So)+.17*Math.sin(2*So+.41));let Dn=K?bp({t:H,dt:G,time:Ar,waking:Je.waking,knock:_o,dir:Tr,pet:Jt,reply:ue.reply,noseOut:ii,sniff:To,lookX:Ge,lookY:vi,follow:Fa,attention:Ao,cam:tt?1.22*Math.sin(he):he,faceMotion:ue,touchSide:xi,calm:Ne}):null,{reply:mf,breath:Eo}=ue,Co=Ye(he,-.69,.72),si=Co*(.675+.145*rt+.28*Ao)+Ge*.28*Ne+(.028*Math.sin(H*1.21)+.031*Math.sin(H*.68))*(1-Ao)*Ne;si+=Jt*xi*.12-.085*To+ue.headX+.46*ue.tip;let Ws=.071+.045*rt+.017*Math.sin(H*.81)*Ne+.158*vi*Ne-Jt*(.16+.028*Math.sin(H*4)+.026*Ln)+ue.tip+ue.headY-.116*ii+.067*To,gs=Jt*(-xi*.22+.04*Math.sin(H*3.4))+.035*Ge-.063*ii+.016*Math.sin(.94*H)*Ne;if(gs+=.23*ue.tip,si=ye(si,Co*.96,Hs*(1-ni)),si=ye(si,.26*Co+.032*Math.sin(ms+.61),ni),Ws+=Xe?.nod||0,gs+=.026*ni*Math.sin(ms+.36),Dn&&(si=Dn.y+(tt?.12*rt*Math.sin(he)*Ie((Math.cos(he)+.1)/.75):0),Ws=Dn.p-(tt?.046:0),gs=Dn.r),tt){let Yt=en.turn*(en.tip?.59:1);if(si=ye(si,.41*en.side,Yt*.73),Ws+=.033*en.lean-.027*Yt,gs-=.067*en.lean*en.side,ue.earL+=en.ear*(.104-.082*en.side),ue.earR+=en.ear*(.104+.082*en.side),tn>0||Je.lids>0||Je.startle>0){let $e=1-tn,Pi=xi*Jt,Po=tn*Ne;si=ye(si,Je.yr+.052*Pi+.006*Ir,tn),Ws=ye(Ws,.403+.006*Ir-.036*Jt,tn),gs=ye(gs,-.088-.038*Pi+.005*Ir,tn);let Io=Je.glance*(1-Jt),xs=Je.peek*(1-Jt);ue.a=ye(ue.a,ye(Je.left,1,Jt*Je.drop),Je.weightL),ue.b=ye(ue.b,ye(Je.right,1,Jt*Je.drop),Je.weightR),ue.x=ye(ue.x,.09+.36*Math.sin(he-Be),Io),ue.y=ye(ue.y,-.31,Io),Ws-=.029*xs,gs-=.021*xs,si+=.034*xs*Ye(Math.sin(he-Be)*2,-1,1),ue.earL=ue.earL*$e+Po*(.042+.084*Je.stir+.012*Eo+en.ear*(.044-.032*en.side))+Je.startle*(.104-.074*Tr),ue.earR=ue.earR*$e+Po*(.056+.009*Eo+en.ear*(.044+.032*en.side))+Je.startle*(.104+.074*Tr),ue.earL+=.039*Io-.017*xs,ue.earR+=.023*xs+.053*Je.listen}}Be=It(Be,si,5.4),we=It(we,Ws,6.7),yn=It(yn,gs,5.5);let Na=1-Ie(ft/.33);T.setFromMatrix4(Xc.makeRotationFromEuler(Ku.set(we*Na,Be*Na,yn*Na)));let gf=.085*ii-.02*To+.015*Jt;S.set(gf*Math.sin(Co)+Jt*xi*.041,Jt*.027-.016*mf+.009*ii+.0035*Eo*Ne,gf*Math.cos(Co)),S.x+=.015*Math.sin(ms+.31)*ni,S.z+=.006*Math.cos(ms*2-.61)*ni,S.multiplyScalar(Na),Dn&&(S.set(-.032+.022*Jt*xi+.013*Dn.focus,-.01+Dn.dy+.0015*Ie((we-.216)/.028),.044+Dn.dz),tt&&(S.y+=.006*en.lean,S.z-=.117,S.x+=.027,S.y-=.065-.019*Dn.raise+.012*Dn.quiet),tn>0&&(S.x=ye(S.x,-.012+.014*xi*Jt,tn),S.y=ye(S.y,-.135+.0031*Ir+.007*Jt,tn)+.0038*Je.peek*(1-Jt),S.z=ye(S.z,-.139+.0019*Ir,tn)),U.restShadow.value.set(.012+S.x+.19*Math.sin(Be),it,Dn.raise,1));let Xs=ft,za=Ie(Xs/.39),Fp=Ie((Xs-.15)/.77),Ba=Ie((Xs-.4)/.52),qs=Ie((Xs-.26)/.46),vf=oe?Jt:0,xf=Ne*(.013*Math.sin(2.07*H)+.029*Math.sin(H*.89)),nh=vf*(.55+.45*Math.sin(H*4.2)),yf=2.28*Fp+Ba*(xf+.122*nh+.038*Jt)+.065*Math.sin(Math.PI*Ie((Xs-.6)/.39)),Np=Ie(Xs/.34);U.rollMix.value=Np,R.set(za,yf,Ba,Ba*(.175*Math.sin(2.4*H)+1*nh));let Oa=.246*yf;M.set(Oa,-.067*za-.273*Ie((Xs-.355)/.29)-.003*Ba);let zp=Ye(he,-1.23,.28),Bp=ye(-.48,zp-.015,qs)+(.067*Ge-.085*vf+.037*Math.cos(.98*H))*Ne,Op=ye(.057,-.565+.034*Yn,qs)+.042*mf-.09*ii+Jt*.091+vi*.074+.025*Math.sin(1.67*H)*Ne,kp=-1.44*qs-.065*nh+.072*Jt+xf*qs;L.setFromMatrix4(Xc.makeRotationFromEuler(Ku.set(Op,Bp,kp))),N.set(.015+.078*qs-.025*Jt-.04*ii,.34-.087*za-.277*qs+.018*Jt+.03*ii+.004*Eo*Ne,.727+.037*za+.026*qs+.019*ii);let Vp=Ie((ft-.52)/.12)*(1-Ie((ft-.7)/.12)),Ys=ft>.36?Math.max(mt?Vp:0,wn(H-dt,0,.15,.13,.25)):0;if(nt.visible=Ys>.001,nt.visible){let Yt=de(.013,.271-.006*Ys,.87+.022*Ys).sub(de(.014,.34,.727)).applyMatrix3(L).add(N);nt.position.copy(Yt).add(de(M.x,M.y,0)),nt.scale.set(.019*Ys,.0075*Ys,.024*Ys),nt.quaternion.setFromRotationMatrix(Xc),nt.rotateX(.22*Ys)}if(U.mood.value.set(Eo*Ne+.24*Jt,Jt,To+.45*ii,Ln),U.gaze.value.set(ue.x,ue.y,ue.depth,H*Ne),U.lids.value.set(ue.a,ue.b),!Z){let Yt=U.cheekEase.value;Yt.x=It(Yt.x,ue.a,ue.a>Yt.x?6.7:9.6),Yt.y=It(Yt.y,ue.b,ue.b>Yt.y?6.7:9.6)}U.blink.value=.5*(ue.a+ue.b),U.ears.value.set(ue.earL,ue.earR);let Ro=(.76*Math.sin(H*1.48+.44*Math.sin(.66*H))+.24*Math.sin(H*2.87+.67))*(.55+.28*Jt)*Ne;if(Ro=Ro*(1-.47*ni)+.79*ni*Math.sin(ms-.47),U.tail.value.set(-.133*Ro,.103*Ro),tt){let Yt=en.since,$e=(Ar+2.13)%23.68,Po=(.45*wn($e,.31,.74,.09,1.32)+.31*wn($e,8.4,.51,.09,1.22)+.58*wn($e,15.95,.45,.15,1.22)+.18*wn($e,17.02,.37,.04,.64))*Ne*Ie((Yt-2.15)/1.2)*(1-.92*tn),Io=en.tip?.94*wn(Yt,.018,.24,.045,.83)+.29*wn(Yt,.75,.24,.06,.64):.99*wn(Yt,.125,.361,.133,.86)+.39*wn(Yt,1.04,.29,.04,.71),xs=Math.max(Po,Io*Ne*(1-.56*tn),.36*Dn.raise*Ne*(1-tn)),Xp=en.tip?wn(Yt,0,.15,.06,.62):wn(Yt,.056,.306,.128,.76)+.32*wn(Yt,.99,.21,.06,.5);Ft=It(Ft,xs,xs>Ft?11.5:7.9),pt=It(pt,Math.max(Ne*Xp*(1-.64*tn),.72*Po,.28*Dn.raise*Ne*(1-tn)),11.8),U.tail.value.set(Ye(.019+.031*Ro+.303*Ft,-.01,.34),.691*pt)}E.set(Math.sin(he-.98),.91,Math.cos(he-.98)).normalize(),y.set(.26*Math.cos(he),-.26*Math.sin(he)),Sr&&!Z&&Oc(So),yr(Z?0:(.42+.49*Jt+.11*ii)*(1-.19*tn));let _f=Re<550?2.36:2.03,vs=ye(Math.max(_f,(1.84-.68*Yn)/xn,(.95+.76*Math.abs(Math.sin(he)))/xn),Math.max(.894,.65/xn),rt);vs=ye(vs,ye(Math.max(Re<550?1.95:1.77,(2.62-.35*Yn+.09*Math.abs(ln))/xn),Math.max(1.015,.747/xn),rt),Qe),vs+=Ht*(.175-.273*Ie((cn-.3)/2.47))*(1-.75*Yn)*(1-rt),K&&(vs=ye(Math.max(Re<570?1.08:.947,.856/xn),Math.max(Re<570?.911:.778,.635/xn),rt));let ka=Math.abs(Math.sin(he)),ri=Ie((.14-Math.cos(he))/.86);if(tt){let Yt=1.036+1.02*ka+.06*ri,$e=(Re<570?1.86:1.47)+.52*ri+(1.32+.41*ri)*Math.max(0,Pt-.242)*(1-.64*ka*ka)-.048*ka;vs=ye(Math.max($e,Yt/xn),Math.max(.855+.19*ri,(.7+.34*ri)/xn),rt)}let Gp=vs/(2*Math.tan(e.fov*Math.PI/360)),ih=tt?Pt+ri*.106-.062*rt*(1-ri):K?.096-.034*rt:ye(ye(.135,.067,rt),ye(.64,.38,rt),Qe),oi=de(.013,-.168-(Re<550?.045:0),.074).lerp(de(.014,.252,.718),rt);if(oi.y-=Math.max(0,vs-_f)*.05,yo=It(yo,.052*Math.sin(he)*(1-rt),5),oi.x+=yo*Math.cos(he),oi.z-=yo*Math.sin(he),oi.lerp(de(-.016,-.408-Math.max(0,vs-1.7)*.03,.07).lerp(de(.109,-.385,.801),rt),Qe),oi.x+=Oa*1.05,oi.y-=.084*Qe*(1-rt)*Ie((he+.71)/.51),oi.z+=Ht*(.21-.32*Ie((cn-.28)/2.65))*(1-rt)*(.95-Yn*.5),K&&oi.set(-.027+.014*rt,.245+.059*rt+.034*Dn.raise-.11*Yn+.06*rt*Yn,.733+.059*rt),tt){let Yt=.224+.028*Dn.raise-.101*tn,$e=ye(.661-.046*tn,-.56,ri),Pi=ye(.01,-.067,ri);oi.set(.012,.052-.017*tn*(1-ri)-.023*ri-.086*Yn,.008+.015*Math.cos(he)),oi.lerp(de(Pi,ye(Yt,-.062,ri),$e),rt)}e.position.set(Math.sin(he)*Math.cos(ih),Math.sin(ih),Math.cos(he)*Math.cos(ih)).multiplyScalar(Gp).add(oi),e.lookAt(oi),e.updateMatrixWorld(),Gi=ds(qc(Ju)),Vs=ds(qc(vp)),Yc=ds(de(Oa,-.03+M.y,.12)),Ct=ds(de(Oa-.19,.157+M.y,.05)),Wn=Math.max(8,Gi.y-ds(qc(Ju).add(de(0,.246,0))).y);let Hp=ds(de(-.435,it,.819)),Wp=ds(de(.465,it,.819));_p=ds(de(.015,it,.819)).y,xp=Hp.x,yp=Wp.x,Ua&&(k=jt,z=ee,$=It($,ht,14),st=It(st,yt,14)),lt=It(lt,Ua?1:0,Ua?13:4),k>=0&&U.brush.value.set(k/De*2-1,1-z/Re*2,Math.max(.074,Wn*.79/Re),lt*Ne),U.strokeDirection.value.set($,-st,.06).applyQuaternion(e.quaternion),!Xn&&xe>lf&&H-xe>.68&&H-xe<1.25&&(lf=xe,Cr="pet"),(vt||Cr)&&(Ee(),i.render(t,e)),Cr&&(Xn||_i.album.keep(Cr,_i.album.take()),Cr="")}let ff=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&Math.min(innerWidth,innerHeight)<850,df=-1;if(ff){let G=()=>{df=H+.65};for(let vt of["pointerdown","pointermove","pointerup"])hs.addEventListener(vt,G,{passive:!0})}function Lp(){return!ff||Xn||ut||H<df||Et>=0?60:pn?30:H-Qt<1.55||Math.abs(rt-Number(V))>.006?60:gt.sleeping&&U.drowse.value>.98?15:30}let Da;function th(G){if(document.hidden){Rt=G;return}(G-Lt>1e3/Lp()-1||gi)&&(uf(Math.max(0,Math.min(.09,(G-Rt)/1e3))),Lt=Rt=G),Da=requestAnimationFrame(th)}document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(Da),document.hidden||(Rt=performance.now(),Lt=-1,Da=requestAnimationFrame(th))}),he=-.7+.45*mi,Be=he*.675,ju(location.hash!=="#living",location.hash!=="#inside"),location.hash==="#nap"&&(U.lids.value.set(.648,.674),ps(!0,"button")),location.hash==="#back"&&(he=-Math.PI,ln=he-Gs(),Be=.04,We("\u6309\u4F4F\u80CC\u90E8\u518D\u6ED1\u52D5\uFF0C\u5E6B\u8E66\u8E66\u9806\u9806\u6BDB\u3002",4)),uf(.02),Mt("load").classList.add("done"),setTimeout(()=>Mt("load").remove(),800),Da=requestAnimationFrame(th)}Mt("shareGame").onclick=async()=>{let i=document.querySelector("link[rel=canonical]").href,t=Mt("shareMsg");try{if(navigator.share){await navigator.share({title:"\u8E66\u8E66\u65E5\u5E38",url:i});return}await navigator.clipboard.writeText(i),t.textContent="\u5DF2\u8907\u88FD\u8E66\u8E66\u7684\u7DB2\u5740\u3002"}catch(e){e.name!=="AbortError"&&(t.textContent=i)}};Ty().then(()=>Ay().catch(()=>mp("\u8ACB\u7528\u652F\u63F4 WebGL 2 \u7684 Safari \u6216 Chrome \u958B\u555F\u3002")),()=>mp("\u525B\u525B\u6C92\u80FD\u8F09\u5165\u5B8C\u6574\u7684\u756B\u9762\u3002\u8ACB\u78BA\u8A8D\u7DB2\u8DEF\u5F8C\u518D\u8A66\u4E00\u6B21\u3002"));})();
