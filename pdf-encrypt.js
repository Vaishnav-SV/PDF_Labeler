/* esm.sh - @pdfsmaller/pdf-encrypt-lite@1.0.2 */
import*as __0$ from"/pdf-lib@^1.17.1?target=es2022";var require=n=>{const e=m=>typeof m.default<"u"?m.default:m,c=m=>Object.assign({__esModule:true},m);switch(n){case"pdf-lib":return c(__0$);default:console.error('module "'+n+'" not found');return null;}};
var Z=Object.create;var O=Object.defineProperty;var K=Object.getOwnPropertyDescriptor;var tt=Object.getOwnPropertyNames;var et=Object.getPrototypeOf,nt=Object.prototype.hasOwnProperty;var st=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,s)=>(typeof require<"u"?require:t)[s]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var rt=(e,t)=>()=>(e&&(t=e(e=0)),t);var q=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),ct=(e,t)=>{for(var s in t)O(e,s,{get:t[s],enumerable:!0})},G=(e,t,s,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of tt(t))!nt.call(e,r)&&r!==s&&O(e,r,{get:()=>t[r],enumerable:!(n=K(t,r))||n.enumerable});return e};var $=(e,t,s)=>(s=e!=null?Z(et(e)):{},G(t||!e||!e.__esModule?O(s,"default",{value:e,enumerable:!0}):s,e)),it=e=>G(O({},"__esModule",{value:!0}),e);var N={};ct(N,{RC4:()=>k,bytesToHex:()=>ot,hexToBytes:()=>xt,md5:()=>ft});function ft(e){let t=typeof e=="string"?new TextEncoder().encode(e):e,s=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],n=new Uint32Array([3614090360,3905402710,606105819,3250441966,4118548399,1200080426,2821735955,4249261313,1770035416,2336552879,4294925233,2304563134,1804603682,4254626195,2792965006,1236535329,4129170786,3225465664,643717713,3921069994,3593408605,38016083,3634488961,3889429448,568446438,3275163606,4107603335,1163531501,2850285829,4243563512,1735328473,2368359562,4294588738,2272392833,1839030562,4259657740,2763975236,1272893353,4139469664,3200236656,681279174,3936430074,3572445317,76029189,3654602809,3873151461,530742520,3299628645,4096336452,1126891415,2878612391,4237533241,1700485571,2399980690,4293915773,2240044497,1873313359,4264355552,2734768916,1309151649,4149444226,3174756917,718787259,3951481745]),r=1732584193,c=4023233417,i=2562383102,x=271733878,b=t.length,y=b*8,h=b+9+63&-64,g=new Uint8Array(h);g.set(t),g[b]=128;let A=new DataView(g.buffer);A.setUint32(h-8,y,!0),A.setUint32(h-4,0,!0);for(let m=0;m<h;m+=64){let p=new Uint32Array(g.buffer,m,16),d=r,o=c,l=i,a=x;for(let f=0;f<64;f++){let u,w;f<16?(u=o&l|~o&a,w=f):f<32?(u=a&o|~a&l,w=(5*f+1)%16):f<48?(u=o^l^a,w=(3*f+5)%16):(u=l^(o|~a),w=7*f%16),u=u+d+n[f]+p[w]>>>0,d=a,a=l,l=o,o=o+(u<<s[f]|u>>>32-s[f])>>>0}r=r+d>>>0,c=c+o>>>0,i=i+l>>>0,x=x+a>>>0}let D=new Uint8Array(16),F=new DataView(D.buffer);return F.setUint32(0,r,!0),F.setUint32(4,c,!0),F.setUint32(8,i,!0),F.setUint32(12,x,!0),D}function xt(e){let t=new Uint8Array(e.length/2);for(let s=0;s<t.length;s++)t[s]=parseInt(e.substr(s*2,2),16);return t}function ot(e){return Array.from(e).map(t=>t.toString(16).padStart(2,"0")).join("")}var k,W=rt(()=>{k=class{constructor(t){this.s=new Uint8Array(256),this.i=0,this.j=0;for(let n=0;n<256;n++)this.s[n]=n;let s=0;for(let n=0;n<256;n++)s=s+this.s[n]+t[n%t.length]&255,[this.s[n],this.s[s]]=[this.s[s],this.s[n]]}process(t){let s=new Uint8Array(t.length);for(let n=0;n<t.length;n++){this.i=this.i+1&255,this.j=this.j+this.s[this.i]&255,[this.s[this.i],this.s[this.j]]=[this.s[this.j],this.s[this.i]];let r=this.s[this.i]+this.s[this.j]&255;s[n]=t[n]^this.s[r]}return s}}});var J=q(U=>{var{PDFDocument:at,PDFName:v,PDFHexString:P,PDFString:dt,PDFDict:X,PDFArray:lt,PDFRawStream:C,PDFNumber:T}=st("pdf-lib"),{md5:S,RC4:R,hexToBytes:ht,bytesToHex:E}=(W(),it(N)),I=new Uint8Array([40,191,78,94,78,117,138,65,100,0,78,86,255,250,1,8,46,46,0,182,208,104,62,128,47,12,169,254,100,83,105,122]);function V(e){let t=new TextEncoder().encode(e),s=new Uint8Array(32);return t.length>=32?s.set(t.slice(0,32)):(s.set(t),s.set(I.slice(0,32-t.length),t.length)),s}function Y(e,t,s,n){let r=V(e),c=new Uint8Array(r.length+t.length+4+n.length),i=0;c.set(r,i),i+=r.length,c.set(t,i),i+=t.length,c[i++]=s&255,c[i++]=s>>8&255,c[i++]=s>>16&255,c[i++]=s>>24&255,c.set(n,i);let x=S(c);for(let b=0;b<50;b++)x=S(x.slice(0,16));return x.slice(0,16)}function _(e,t){let s=V(e||t),n=S(s);for(let i=0;i<50;i++)n=S(n);let r=V(t),c=new Uint8Array(r);for(let i=0;i<20;i++){let x=new Uint8Array(n.length);for(let y=0;y<n.length;y++)x[y]=n[y]^i;c=new R(x.slice(0,16)).process(c)}return c}function z(e,t){let s=new Uint8Array(I.length+t.length);s.set(I),s.set(t,I.length);let n=S(s),c=new R(e).process(n);for(let x=1;x<=19;x++){let b=new Uint8Array(e.length);for(let h=0;h<e.length;h++)b[h]=e[h]^x;c=new R(b).process(c)}let i=new Uint8Array(32);return i.set(c),i.set(new Uint8Array(16),16),i}function H(e,t,s,n){let r=new Uint8Array(n.length+5);r.set(n),r[n.length]=t&255,r[n.length+1]=t>>8&255,r[n.length+2]=t>>16&255,r[n.length+3]=s&255,r[n.length+4]=s>>8&255;let c=S(r);return new R(c.slice(0,Math.min(n.length+5,16))).process(e)}function B(e,t,s,n){if(e){if(e instanceof dt){let r=e.asBytes(),c=H(r,t,s,n);e.value=Array.from(c).map(i=>String.fromCharCode(i)).join("")}else if(e instanceof P){let r=e.asBytes(),c=H(r,t,s,n);e.value=E(c)}else if(e instanceof X){let r=e.entries();for(let[c,i]of r){let x=c.asString();x!=="/Length"&&x!=="/Filter"&&x!=="/DecodeParms"&&B(i,t,s,n)}}else if(e instanceof lt){let r=e.asArray();for(let c of r)B(c,t,s,n)}}}async function bt(e,t,s=null){try{let n=await at.load(e,{ignoreEncryption:!0,updateMetadata:!1}),r=n.context,c,i=r.trailerInfo,x=i.ID;if(x&&Array.isArray(x)&&x.length>0){let d=x[0].toString().replace(/^<|>$/g,"");c=ht(d)}else{let p=new Uint8Array(16);if(typeof crypto<"u"&&crypto.getRandomValues)crypto.getRandomValues(p);else for(let l=0;l<16;l++)p[l]=Math.floor(Math.random()*256);c=p;let d=P.of(E(c)),o=P.of(E(c));i.ID=[d,o]}let b=4294967292,y=_(s,t),h=Y(t,y,b,c),g=z(h,c),A=r.enumerateIndirectObjects();for(let[p,d]of A){let o=p.objectNumber,l=p.generationNumber||0;if(d instanceof X){let a=d.get(v.of("Filter"));if(a&&a.asString()==="/Standard")continue}if(d instanceof C&&d.dict){let a=d.dict.get(v.of("Type"));if(a){let f=a.toString();if(f==="/XRef"||f==="/Sig")continue}}if(d instanceof C){let a=d.contents,f=H(a,o,l,h);d.contents=f,d.dict&&B(d.dict,o,l,h)}d instanceof C||B(d,o,l,h)}let D=r.obj({Filter:v.of("Standard"),V:T.of(2),R:T.of(3),Length:T.of(128),P:T.of(b),O:P.of(E(y)),U:P.of(E(g))}),F=r.register(D);return i.Encrypt=F,await n.save({useObjectStreams:!1})}catch(n){throw console.error("PDF encryption error:",n),new Error(`Failed to encrypt PDF: ${n.message}`)}}U.padPassword=V;U.computeEncryptionKey=Y;U.computeOwnerKey=_;U.computeUserKey=z;U.encryptObject=H;U.encryptStringsInObject=B;U.encryptPDF=bt});var Q=q(j=>{function ut(e){let t=typeof e=="string"?new TextEncoder().encode(e):e,s=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],n=new Uint32Array([3614090360,3905402710,606105819,3250441966,4118548399,1200080426,2821735955,4249261313,1770035416,2336552879,4294925233,2304563134,1804603682,4254626195,2792965006,1236535329,4129170786,3225465664,643717713,3921069994,3593408605,38016083,3634488961,3889429448,568446438,3275163606,4107603335,1163531501,2850285829,4243563512,1735328473,2368359562,4294588738,2272392833,1839030562,4259657740,2763975236,1272893353,4139469664,3200236656,681279174,3936430074,3572445317,76029189,3654602809,3873151461,530742520,3299628645,4096336452,1126891415,2878612391,4237533241,1700485571,2399980690,4293915773,2240044497,1873313359,4264355552,2734768916,1309151649,4149444226,3174756917,718787259,3951481745]),r=1732584193,c=4023233417,i=2562383102,x=271733878,b=t.length,y=b*8,h=b+9+63&-64,g=new Uint8Array(h);g.set(t),g[b]=128;let A=new DataView(g.buffer);A.setUint32(h-8,y,!0),A.setUint32(h-4,0,!0);for(let m=0;m<h;m+=64){let p=new Uint32Array(g.buffer,m,16),d=r,o=c,l=i,a=x;for(let f=0;f<64;f++){let u,w;f<16?(u=o&l|~o&a,w=f):f<32?(u=a&o|~a&l,w=(5*f+1)%16):f<48?(u=o^l^a,w=(3*f+5)%16):(u=l^(o|~a),w=7*f%16),u=u+d+n[f]+p[w]>>>0,d=a,a=l,l=o,o=o+(u<<s[f]|u>>>32-s[f])>>>0}r=r+d>>>0,c=c+o>>>0,i=i+l>>>0,x=x+a>>>0}let D=new Uint8Array(16),F=new DataView(D.buffer);return F.setUint32(0,r,!0),F.setUint32(4,c,!0),F.setUint32(8,i,!0),F.setUint32(12,x,!0),D}var M=class{constructor(t){this.s=new Uint8Array(256),this.i=0,this.j=0;for(let n=0;n<256;n++)this.s[n]=n;let s=0;for(let n=0;n<256;n++)s=s+this.s[n]+t[n%t.length]&255,[this.s[n],this.s[s]]=[this.s[s],this.s[n]]}process(t){let s=new Uint8Array(t.length);for(let n=0;n<t.length;n++){this.i=this.i+1&255,this.j=this.j+this.s[this.i]&255,[this.s[this.i],this.s[this.j]]=[this.s[this.j],this.s[this.i]];let r=this.s[this.i]+this.s[this.j]&255;s[n]=t[n]^this.s[r]}return s}};function yt(e){let t=new Uint8Array(e.length/2);for(let s=0;s<t.length;s++)t[s]=parseInt(e.substr(s*2,2),16);return t}function gt(e){return Array.from(e).map(t=>t.toString(16).padStart(2,"0")).join("")}j.md5=ut;j.hexToBytes=yt;j.bytesToHex=gt;j.RC4=M});var Ft=$(J(),1),L=$(Q(),1);var Ut="1.0.0",At="https://pdfsmaller.com",Dt="PDFSmaller.com";var export_RC4=L.RC4;var export_bytesToHex=L.bytesToHex;var export_encryptPDF=Ft.encryptPDF;var export_hexToBytes=L.hexToBytes;var export_md5=L.md5;export{At as HOMEPAGE,Dt as POWERED_BY,export_RC4 as RC4,Ut as VERSION,export_bytesToHex as bytesToHex,export_encryptPDF as encryptPDF,export_hexToBytes as hexToBytes,export_md5 as md5};
/*! Bundled license information:

@pdfsmaller/pdf-encrypt-lite/dist/crypto-minimal.mjs:
@pdfsmaller/pdf-encrypt-lite/dist/crypto-minimal.js:
  (**
   * pdf-encrypt-lite - Ultra-lightweight PDF encryption library
   * Powers PDFSmaller.com's PDF encryption tool
   * 
   * @author PDFSmaller.com (https://pdfsmaller.com)
   * @license MIT
   * @see https://pdfsmaller.com/protect-pdf - Try it online!
   * 
   * This minimal cryptographic implementation was built to solve the "impossible" 
   * problem of real PDF encryption within Cloudflare Workers' 1MB limit.
   * Total size: ~7KB for complete PDF encryption!
   *)

@pdfsmaller/pdf-encrypt-lite/dist/pdf-encrypt.js:
  (**
   * pdf-encrypt-lite - Ultra-lightweight PDF encryption library
   * Powers PDFSmaller.com's PDF encryption tool
   * 
   * @author PDFSmaller.com (https://pdfsmaller.com)
   * @license MIT
   * @see https://pdfsmaller.com/protect-pdf - Try it online!
   * 
   * This module implements PDF Standard Security Handler (Algorithm 2 & 3 from PDF spec)
   * Built to solve the "impossible" problem of real PDF encryption within edge constraints
   * 
   * Total size with crypto: ~7KB - when others are 2-20MB!
   * Battle-tested on thousands of PDFs at PDFSmaller.com
   *)

@pdfsmaller/pdf-encrypt-lite/dist/index.mjs:
  (**
   * pdf-encrypt-lite - Ultra-lightweight PDF encryption library (7KB!)
   * 
   * Built by PDFSmaller.com - Your free PDF toolkit
   * Try it online at https://pdfsmaller.com/protect-pdf
   * 
   * @author PDFSmaller.com (https://pdfsmaller.com)
   * @license MIT
   * 
   * Why we built this:
   * - Existing libraries are 2-20MB (too large for edge environments)
   * - Cloudflare Workers has a 1MB limit
   * - We needed real PDF encryption that actually works
   * - Everyone said it was impossible... we proved them wrong!
   * 
   * Features:
   * - Real RC4 128-bit encryption
   * - Only ~7KB total size
   * - Works in browsers and edge environments
   * - PDF Standard compliant
   * - Zero dependencies (except pdf-lib)
   * 
   * This is the exact same encryption engine that powers PDFSmaller.com!
   * Battle-tested on thousands of PDFs daily.
   * 
   * @example
   * import { encryptPDF } from 'pdf-encrypt-lite';
   * 
   * const encryptedPdf = await encryptPDF(pdfBytes, 'password123');
   * 
   * // With separate owner password
   * const encryptedPdf = await encryptPDF(pdfBytes, 'user123', 'owner456');
   * 
   * @see https://pdfsmaller.com - Free PDF tools powered by this library
   * @see https://github.com/pdfsmaller/pdf-encrypt-lite - GitHub repo
   *)
*/
//# sourceMappingURL=pdf-encrypt-lite.bundle.mjs.map