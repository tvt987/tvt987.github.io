import{r as q,j as W}from"./react-BDmvAUEV.js";import{P as Oa,S as Yn,a as Xn,b as Te,C as V,B as rn,M as I,c as $n,d as Zn,D as De,T as Mt,e as Ba,R as za,U as Ua,f as Gn,L as Va,g as Qa,h as sn,N as jt,W as Ka,A as qa,i as ja,j as Ya,k as Xa,l as Jn,m as $a,n as ea,V as se,o as N,p as Za,I as xe,F as Ja,q as eo,r as wt,s as ft,t as to,O as no,H as ao,u as Yt,v as j,G as qe,w as $,x as me,y as je,Q as oo,z as Wn,E as Xt,J as so,K as yt,X as ie,Y as ro,Z as io,_ as co,$ as lo,a0 as uo,a1 as mo,a2 as ho}from"./three-zJwoI3t5.js";const fo=2654435769,po=2246822507,vo=3266489909,$t=1/4294967296;class cn{state;constructor(e){this.state=e>>>0}getState(){return this.state>>>0}nextUint32(){this.state=this.state+fo>>>0;let e=this.state;return e=Math.imul(e^e>>>16,po)>>>0,e=Math.imul(e^e>>>13,vo)>>>0,(e^e>>>16)>>>0}nextFloat64(){return this.nextUint32()*$t}nextRangeFloat(e,n){return e+(n-e)*this.nextFloat64()}nextRangeInt(e,n){if(n<=e)return e;const o=n-e+1>>>0;if(o<=1)return e;const s=this.nextUint32();return e+Math.floor(s*o*$t)}static generateParityBatch(e,n=1e3){const o=new cn(e),s=new Uint8Array(n*4),a=new DataView(s.buffer),c=[],l=[],r=[];let i=0;for(let m=0;m<n;m++){const h=o.nextUint32();a.setUint32(m*4,h,!0),i=(i^h)>>>0,m<5&&(c.push(h),r.push(h*$t)),m>=n-5&&l.push(h)}return{seed:e>>>0,count:n,first5Uint32:c,last5Uint32:l,first5Float64:r,checksumXor:i,bytePayload:s}}}const ta=`
struct TokamakUniforms {
  dt: f32,
  majorRadiusR0: f32,
  minorRadiusA: f32,
  safetyFactorQ: f32,
  toroidalOmega: f32,
  radialConfinement: f32,
  particleCount: u32,
  pad0: u32,
};

struct Particle {
  pos: vec4<f32>,
  vel: vec4<f32>,
};

@group(0) @binding(0) var<uniform> u: TokamakUniforms;
@group(0) @binding(1) var<storage, read> srcParticles: array<Particle>;
@group(0) @binding(2) var<storage, read_write> dstParticles: array<Particle>;

@compute @workgroup_size(128)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let idx = gid.x;
  if (idx >= u.particleCount) { return; }
  let p = srcParticles[idx];
  let phiNext = p.vel.x + u.toroidalOmega * u.dt;
  let thetaNext = p.vel.y + (u.toroidalOmega / max(0.5, u.safetyFactorQ)) * u.dt;
  let rMinor = clamp(p.vel.z * u.radialConfinement, 0.05 * u.minorRadiusA, u.minorRadiusA);
  let majorR = u.majorRadiusR0 + rMinor * cos(thetaNext);
  let nx = majorR * cos(phiNext);
  let ny = rMinor * sin(thetaNext);
  let nz = majorR * sin(phiNext);
  dstParticles[idx] = Particle(vec4<f32>(nx, ny, nz, p.pos.w), vec4<f32>(phiNext, thetaNext, rMinor, p.vel.w));
}
`,pt={id:"aurora-fusion-tokamak",maxParticlesOrRows:5e4,workgroupSize:128,uniformStructName:"TokamakUniforms",expectedUniformBytes:32,expectedBindings:[{group:0,binding:0,addressSpace:"uniform",name:"u"},{group:0,binding:1,addressSpace:"storage_read",name:"srcParticles"},{group:0,binding:2,addressSpace:"storage_read_write",name:"dstParticles"}],wgslSource:ta};async function go(t){const e=t!==void 0?t:typeof globalThis<"u"?globalThis.navigator??null:null;if(!e||!e.gpu||typeof e.gpu.requestAdapter!="function")return{backend:"webgl2-fallback",adapterLabel:"WebGL2 Deterministic Tier",reason:"navigator.gpu unavailable"};try{const n=await e.gpu.requestAdapter();return n?{backend:"webgpu",adapterLabel:typeof n.name=="string"&&n.name?n.name:"WebGPU Hardware Adapter",reason:"hardware WebGPU active"}:{backend:"webgl2-fallback",adapterLabel:"WebGL2 Deterministic Tier",reason:"requestAdapter returned null"}}catch{return{backend:"webgl2-fallback",adapterLabel:"WebGL2 Deterministic Tier",reason:"requestAdapter threw gracefully caught error"}}}const On=3.15,Mo=5e4;function re(t,e,n,o){return Number.isFinite(t)?t<e?e:t>n?n:t:o}function wo(t,e,n=.88){const o=re(t,.5,25,6.2),s=re(e,.15,o*.55,2),a=re(s/o,.24,.45,2/6.2),c=re(n,.2,1,.88);return{majorRadiusScene:On,minorRadiusScene:Math.fround(On*a*c)}}function yo(t,e,n,o,s){const a=new Float32Array(t),c=new Uint32Array(t),{majorRadiusScene:l,minorRadiusScene:r}=wo(e.majorRadiusM,e.minorRadiusM,.88),i=re(o,.001,.05,.016),m=re(n,.5,25,3),h=re(e.toroidalFieldT,1,25,5.3),f=re(e.kinkPerturbation,0,1,.14),g=Math.floor(re(s,0,Mo,0))>>>0;return a[0]=Math.fround(i),a[1]=Math.fround(l),a[2]=Math.fround(r),a[3]=Math.fround(m),a[4]=Math.fround(.45*h),a[5]=Math.fround(Math.max(.92,1-f*.04)),c[6]=g,c[7]=0,t}const F=Math.fround;function xo(t,e,n){return t<e?e:t>n?n:t}function na(t,e,n,o=539365893){const s=new cn(o),a=new Float32Array(t*8);for(let c=0;c<t;c++){const l=F(s.nextFloat64()*Math.PI*2),r=F(s.nextFloat64()*Math.PI*2),i=F((.2+.78*s.nextFloat64())*n),m=F(e+F(i*F(Math.cos(r)))),h=c*8;a[h+0]=F(m*F(Math.cos(l))),a[h+1]=F(i*F(Math.sin(r))),a[h+2]=F(m*F(Math.sin(l))),a[h+3]=F(.5+.5*s.nextFloat64()),a[h+4]=l,a[h+5]=r,a[h+6]=i,a[h+7]=F(.8+.6*s.nextFloat64())}return a}function bo(t,e,n,o,s=1){const a=F(n.toroidalOmega*n.dt),c=F(F(n.toroidalOmega/Math.max(.5,n.safetyFactorQ))*n.dt),l=F(.05*n.minorRadiusA),r=F(n.minorRadiusA);for(let i=0;i<e;i++){const m=i*8,h=F(t[m+4]+a),f=F(t[m+5]+c),g=xo(F(t[m+6]*n.radialConfinement),l,r),M=F(n.majorRadiusR0+F(g*F(Math.cos(f)))),w=F(M*F(Math.cos(h))),P=F(g*F(Math.sin(f))),b=F(M*F(Math.sin(h)));if(t[m+0]=w,t[m+1]=P,t[m+2]=b,t[m+4]=h,t[m+5]=f,t[m+6]=g,o){const x=i*3;o[x+0]=w,o[x+1]=P*s,o[x+2]=b}}}class ln{particleCount=pt.maxParticlesOrRows;workgroups=Math.ceil(pt.maxParticlesOrRows/pt.workgroupSize);device;pipeline;uniformBuffer;pingPongBuffers;bindGroups;uniformScratch=new ArrayBuffer(32);pingIndex=0;disposed=!1;constructor(e,n){this.device=e;const o=e.createShaderModule({code:ta});this.pipeline=e.createComputePipeline({layout:"auto",compute:{module:o,entryPoint:"main"}});const s=64,a=128,c=8,l=4;this.uniformBuffer=e.createBuffer({size:32,usage:s|c});const r=n.byteLength,i=e.createBuffer({size:r,usage:a|c|l}),m=e.createBuffer({size:r,usage:a|c|l});e.queue.writeBuffer(i,0,n),e.queue.writeBuffer(m,0,n),this.pingPongBuffers=[i,m];const h=this.pipeline.getBindGroupLayout(0);this.bindGroups=[e.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:this.uniformBuffer}},{binding:1,resource:{buffer:i}},{binding:2,resource:{buffer:m}}]}),e.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:this.uniformBuffer}},{binding:1,resource:{buffer:m}},{binding:2,resource:{buffer:i}}]})]}static async tryCreate(e,n){const o=typeof globalThis<"u"?globalThis.navigator??null:null;if(!o?.gpu?.requestAdapter)return null;try{const s=await o.gpu.requestAdapter();if(!s||typeof s.requestDevice!="function")return null;const a=await s.requestDevice();if(!a)return null;const c=na(pt.maxParticlesOrRows,e,n);return new ln(a,c)}catch{return null}}dispatchStep(e,n,o){if(this.disposed)return;yo(this.uniformScratch,e,n,o,this.particleCount),this.device.queue.writeBuffer(this.uniformBuffer,0,this.uniformScratch);const s=this.device.createCommandEncoder(),a=s.beginComputePass();a.setPipeline(this.pipeline),a.setBindGroup(0,this.bindGroups[this.pingIndex]),a.dispatchWorkgroups(this.workgroups),a.end(),this.device.queue.submit([s.finish()]),this.pingIndex=1-this.pingIndex}dispose(){this.disposed||(this.disposed=!0,this.uniformBuffer.destroy(),this.pingPongBuffers[0].destroy(),this.pingPongBuffers[1].destroy(),this.device.destroy())}}function Co(t,e,n,o,s,a=.025){const c=new Yn,l=[],r=new Xn(48,28,18),i=new Te({side:rn,depthWrite:!1,uniforms:{uZenith:{value:new V(e)},uHorizon:{value:new V(n)},uGround:{value:new V(o)}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      varying vec3 vWorldDir;
      void main() {
        float h = vWorldDir.y;
        vec3 col = h >= 0.0
          ? mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.55))
          : mix(uHorizon * 0.72, uGround, pow(clamp(-h, 0.0, 1.0), 0.45));
        gl_FragColor = vec4(col, 1.0);
      }
    `});c.add(new I(r,i)),l.push(r,i);const m=new $n(1,1);l.push(m);for(const f of s){const g=new V(f.colorHex).multiplyScalar(f.intensity),M=new Zn({color:g,side:De,toneMapped:!1}),w=new I(m,M);w.position.set(f.position[0],f.position[1],f.position[2]),w.scale.set(f.size[0],f.size[1],1),w.lookAt(f.lookAt[0],f.lookAt[1],f.lookAt[2]),c.add(w),l.push(M)}const h=t.fromScene(c,a);for(const f of l)f.dispose();return h}class To{target;defaultIntensity;isDisposed=!1;constructor(e){const n=new Oa(e);this.target=Co(n,"#110c21","#1f1734","#0b0814",[{position:[-8,22,2],lookAt:[-8,0,2],size:[3.6,26],colorHex:"#e6e8ff",intensity:4.9},{position:[8,22,-2],lookAt:[8,0,-2],size:[3.6,26],colorHex:"#d5f2ff",intensity:4.5},{position:[0,20,10],lookAt:[0,0,0],size:[18,4.2],colorHex:"#f5dcff",intensity:3.2},{position:[-20,8,-12],lookAt:[0,1,0],size:[18,5.5],colorHex:"#9d6bff",intensity:3.1},{position:[20,6,12],lookAt:[0,1,0],size:[16,4.8],colorHex:"#ff9c4a",intensity:2.7},{position:[0,-14,12],lookAt:[0,0,0],size:[22,10],colorHex:"#2498b8",intensity:1.15}],.022),n.dispose(),this.defaultIntensity=1.08}get texture(){return this.target.texture}applyToScene(e,n=this.defaultIntensity){this.isDisposed||(e.environment!==this.target.texture&&(e.environment=this.target.texture),e.environmentIntensity=n)}dispose(){this.isDisposed||(this.isDisposed=!0,this.target.dispose())}}class Po{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof Mt&&(this.trackedTextures+=1)),e}trackMany(e){for(const n of e)this.track(n)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function Ce(t,e,n,o){const s=(t%n+n)%n,a=(e%n+n)%n;let c=s*374761393+a*668265263+o*1442695041|0;return c=(c^c>>>13)*1274126177|0,c=c^c>>>16,(c>>>0)/4294967295}function Bn(t){return t*t*t*(t*(t*6-15)+10)}function aa(t,e,n,o){const s=Math.max(1,Math.round(n)),a=t*s,c=e*s,l=Math.floor(a),r=Math.floor(c),i=Bn(a-l),m=Bn(c-r),h=Ce(l,r,s,o),f=Ce(l+1,r,s,o),g=Ce(l,r+1,s,o),M=Ce(l+1,r+1,s,o),w=h+(f-h)*i,P=g+(M-g)*i;return w+(P-w)*m}function Le(t,e,n,o,s,a=.5){let c=0,l=.5,r=0,i=n;for(let m=0;m<o;m++)c+=l*aa(t,e,i,s+m*97),r+=l,i*=2,l*=a;return r>0?c/r:0}function A(t){const e=Math.round(t*255);return e<0?0:e>255?255:e}function O(t){return t<0?0:t>1?1:t}function Zt(t,e,n){return t+(e-t)*n}function B(t){return new Uint8Array(new ArrayBuffer(t*t*4))}function So(t,e,n){const o=Math.min(.65,Math.max(.05,n)),s=B(e),a=e-1,c=(e&a)===0,l=(r,i)=>{const m=c?r&a:(r%e+e)%e,h=c?i&a:(i%e+e)%e;return t[h*e+m]};for(let r=0;r<e;r++)for(let i=0;i<e;i++){const m=l(i-1,r-1),h=l(i,r-1),f=l(i+1,r-1),g=l(i-1,r),M=l(i+1,r),w=l(i-1,r+1),P=l(i,r+1),b=l(i+1,r+1),x=(f+2*M+b-(m+2*g+w))*o,k=(w+2*P+b-(m+2*h+f))*o,C=-x,p=-k,E=1,T=1/Math.hypot(C,p,E),y=(r*e+i)*4;s[y]=A(C*T*.5+.5),s[y+1]=A(p*T*.5+.5),s[y+2]=A(E*T*.5+.5),s[y+3]=255}return s}function Ye(t,e,n,o,s){const a=new Ba(t,e,e,za,Ua);return a.colorSpace=n,a.wrapS=Gn,a.wrapT=Gn,a.repeat.set(Math.max(.35,o),Math.max(.35,s)),a.magFilter=Va,a.minFilter=Qa,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function $e(t,e,n,o,s,a,c,l){const r=Math.max(.35,a.repeatX??1),i=Math.max(.35,a.repeatY??1),m=Math.min(.65,a.normalStrength??.55),h=So(o,e,m),f=Ye(n,e,sn,r,i),g=Ye(h,e,jt,r,i),M=Ye(s,e,jt,r,i),w=c?Ye(c,e,jt,r,i):void 0,P=l?Ye(l,e,sn,r,i):void 0,b=[f,g,M];w&&b.push(w),P&&b.push(P),a.registry&&a.registry.trackMany(b);const x={id:t,size:e,map:f,normalMap:g,roughnessMap:M,metalnessMap:w,emissiveMap:P,setRepeat(k,C){for(const p of b)p.repeat.set(Math.max(.35,k),Math.max(.35,C));return x},dispose(){for(const k of b)k.dispose()}};return x}function Io(t={}){const e=t.size??256,n=t.seed??202,o=B(e),s=B(e),a=new Float32Array(e*e),c=6;for(let l=0;l<e;l++){const r=l/e,i=Math.floor(r*c),m=r*c%1,h=Ce(i,3,64,n)*.06-.03,f=m<.022||m>.978?1:0;for(let g=0;g<e;g++){const M=g/e,w=Le(M,r,10,4,n+11,.55),P=Le(M,r,3,3,n+47,.5),b=(M*2+.25)%1-.5,x=(r*3+.5)%1-.5,k=Math.hypot(b,x*.65),C=k<.034?1-k/.034:0,p=.29+h+(P-.5)*.11+(w-.5)*.09,E=O(p-f*.09-C*.14),T=O(.55+(w-.5)*.2-f*.35-C*.48),y=O(.72+(1-w)*.16+f*.1),R=(l*e+g)*4;o[R]=A(E*.94),o[R+1]=A(E*.92),o[R+2]=A(E*1.06),o[R+3]=255;const S=A(y);s[R]=S,s[R+1]=S,s[R+2]=S,s[R+3]=255,a[l*e+g]=T}}return $e("cadarache-bioshield-concrete",e,o,a,s,{normalStrength:.58,...t})}function Jt(t={}){const e=t.size??256,n=t.seed??303,o=t.preset??"fluted-copper-nb3sn",s=t.flutedRibs??(o==="fluted-copper-nb3sn"?14:0),c={"fluted-copper-nb3sn":{base:[.76,.48,.3],metal:.93,roughBase:.25},"brushed-titanium":{base:[.56,.6,.68],metal:.91,roughBase:.28},"anodized-obsidian":{base:[.16,.15,.23],metal:.86,roughBase:.32}}[o],l=B(e),r=B(e),i=B(e),m=new Float32Array(e*e);for(let h=0;h<e;h++){const f=h/e;for(let g=0;g<e;g++){const M=g/e,w=Le(M*10,f*.4,6,3,n,.5),P=aa(M*32,f*2,4,n+41),b=s>0?.5+.5*Math.cos(M*s*Math.PI*2):.5,x=Le(M,f,4,3,n+83,.5),k=.86+w*.18+(b-.5)*.15-(1-x)*.06,C=(h*e+g)*4;l[C]=A(c.base[0]*k),l[C+1]=A(c.base[1]*k),l[C+2]=A(c.base[2]*k),l[C+3]=255;const p=O(c.roughBase+(w-.5)*.13+(P-.5)*.07+(1-b)*.08),E=A(p);r[C]=E,r[C+1]=E,r[C+2]=E,r[C+3]=255;const T=A(O(c.metal-(1-x)*.06));i[C]=T,i[C+1]=T,i[C+2]=T,i[C+3]=255,m[h*e+g]=O(.45+b*.4+(w-.5)*.14)}}return $e(`brushed-metal-${o}`,e,l,m,r,{normalStrength:s>0?.62:.45,...t},i)}function ko(t={}){const e=t.size??256,n=t.seed??505,o=B(e),s=B(e),a=B(e),c=new Float32Array(e*e),l=8,r=6;for(let i=0;i<e;i++){const m=i/e,h=Math.floor(m*r),f=m*r%1;for(let g=0;g<e;g++){const M=g/e,w=Math.floor(M*l),P=M*l%1,b=P<.055||P>.945||f<.06||f>.94?1:0,x=Ce(w,h,16,n)*.14,k=Le(M*4,m*4,8,3,n+19,.5),C=Math.hypot(P-.5,f-.5),p=C<.09?1-C/.09:0,E=O(.24+x+(k-.5)*.08-b*.18-p*.08),T=(i*e+g)*4;o[T]=A(E*.95),o[T+1]=A(E*.98),o[T+2]=A(E*1.12),o[T+3]=255;const y=A(O(.32+b*.35+(1-k)*.12));s[T]=y,s[T+1]=y,s[T+2]=y,s[T+3]=255;const R=A(O(.84-b*.4));a[T]=R,a[T+1]=R,a[T+2]=R,a[T+3]=255,c[i*e+g]=O(.68-b*.55-p*.25+(k-.5)*.08)}}return $e("beryllium-first-wall-blanket",e,o,c,s,{normalStrength:.6,...t},a)}function Ro(t={}){const e=t.size??256,n=t.seed??404,o=6,s=2,a=B(e),c=B(e),l=B(e),r=B(e),i=new Float32Array(e*e);for(let m=0;m<e;m++){const h=m/e,f=Math.floor(h*s),g=h*s%1;for(let M=0;M<e;M++){const w=M/e,P=Math.floor(w*o),b=w*o%1,x=b<.06||b>.94||g<.08||g>.92,k=Ce(P,f,16,n+61),C=k>.28,p=(m*e+M)*4;if(x)a[p]=A(.14),a[p+1]=A(.13),a[p+2]=A(.2),a[p+3]=255,c[p]=c[p+1]=c[p+2]=A(.32),c[p+3]=255,l[p]=l[p+1]=l[p+2]=A(.86),l[p+3]=255,r[p]=r[p+1]=r[p+2]=0,r[p+3]=255,i[m*e+M]=.85;else if(a[p]=A(.11),a[p+1]=A(.14),a[p+2]=A(.24),a[p+3]=255,c[p]=c[p+1]=c[p+2]=A(.1),c[p+3]=255,l[p]=l[p+1]=l[p+2]=A(.2),l[p+3]=255,i[m*e+M]=.3,C){const E=.45+.55*g,T=k>.68;r[p]=A(Zt(.45,T?.98:.56,E)),r[p+1]=A(Zt(.32,T?.62:.78,E)),r[p+2]=A(Zt(.68,T?.34:.96,E)),r[p+3]=255}else r[p]=r[p+1]=r[p+2]=0,r[p+3]=255}}return $e("control-gallery-glazing",e,a,i,c,{normalStrength:.52,...t},l,r)}function Ao(t={}){const e=t.size??256,n=t.seed??707,o=B(e),s=B(e),a=B(e),c=new Float32Array(e*e),l=6;for(let r=0;r<e;r++){const i=r/e,m=i*l%1;for(let h=0;h<e;h++){const f=h/e,g=f*l%1,M=g<.025||g>.975||m<.025||m>.975?1:0,w=Le(f*4,i*4,8,3,n,.5),P=.5+.5*Math.sin((f+i)*96)*Math.sin((f-i)*96),b=.16+(w-.5)*.06+P*.025-M*.08,x=(r*e+h)*4;o[x]=A(O(b*.96)),o[x+1]=A(O(b*.94)),o[x+2]=A(O(b*1.15)),o[x+3]=255;const k=A(O(.42+(1-w)*.16+M*.28));s[x]=s[x+1]=s[x+2]=k,s[x+3]=255;const C=A(O(.72-M*.35));a[x]=a[x+1]=a[x+2]=C,a[x+3]=255,c[r*e+h]=O(.55+P*.15-M*.45)}}return $e("diagnostic-floor-deck",e,o,c,s,{normalStrength:.48,...t},a)}const zn=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function Eo(t){let e="unknown",n="unknown";if(t)try{const s=t.getExtension("WEBGL_debug_renderer_info");if(s){const a=t.getParameter(s.UNMASKED_RENDERER_WEBGL),c=t.getParameter(s.UNMASKED_VENDOR_WEBGL);typeof a=="string"&&(e=a),typeof c=="string"&&(n=c)}else{const a=t.getParameter(t.RENDERER),c=t.getParameter(t.VENDOR);typeof a=="string"&&(e=a),typeof c=="string"&&(n=c)}}catch{}return!t||zn.test(e)||zn.test(n)?{tier:"balanced-swiftshader",rendererString:e,vendorString:n,maxDpr:1,shadowMapSize:512,minFrameIntervalMs:145,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:n,maxDpr:2,shadowMapSize:2048,minFrameIntervalMs:0,shadowAutoUpdate:!1}}function Fo(){return{vec3A:new N,vec3B:new N,vec3C:new N,vec2A:new se,mat4A:new ea,colorA:new V,raycaster:new $a}}function Do(t,e=.05){return!Number.isFinite(t)||t<=0?0:t>e?e:t}function Lo(t,e){return 1-Math.exp(-Math.max(0,t)*Math.max(0,e))}function en(t,e,n,o){return t+(e-t)*Lo(n,o)}const oa=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap"];function _o(t){const e=t.getIndex();if(e)return Math.floor(e.count/3);const n=t.getAttribute("position");return n?Math.floor(n.count/3):0}function No(t,e,n){const o=new Set,s=new Set;let a=0,c=!1;t.environment instanceof Mt&&s.add(t.environment.uuid),t.traverse(i=>{if(i.visible&&(i instanceof Za&&i.castShadow&&(c=!0),i instanceof I)){(i.castShadow||i.receiveShadow)&&(c=!0);const m=_o(i.geometry);a+=i instanceof xe?m*i.count:m;const h=Array.isArray(i.material)?i.material:[i.material];for(const f of h){if(!f)continue;if(f instanceof Te||f.userData?.tvtCustomShader){const M=typeof f.userData?.tvtCustomShader=="string"?f.userData.tvtCustomShader:f.uuid;o.add(M)}const g=f;for(const M of oa){const w=g[M];w instanceof Mt&&s.add(w.uuid)}}}});const l=e.info.render.triangles,r=e.info.render.calls;return{mode:n.mode??"threejs",sceneHasEnvironment:t.environment!==null&&t.environment!==void 0,totalTriangles:l>0?l:a,drawCalls:r,activeCustomShaders:o.size,pbrTextureCount:s.size,hasShadows:e.shadowMap.enabled&&c,hasRaycast:n.hasRaycast,renderTier:n.renderTier,fpsRolling:Math.min(60,Math.round(n.fpsRolling*10)/10),disposed:n.disposed}}function Ho(t){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=t)}class Go{container;scene;camera;renderer;tierProfile;registry=new Po;scratch=Fo();swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;onFrameMetrics;activeTier;hasRaycast;rafId=null;paceTimerId=null;pendingSync=null;frameCallback=null;lastTimestampMs=0;elapsedSec=0;frameCounter=0;fpsEma=60;cpuRenderMsEma=2;isDocumentHidden=!1;isInViewport=!0;isDisposed=!1;resizeObserver=null;intersectionObserver=null;constructor(e){this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??145,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??1,this.onResizeCallback=e.onResize,this.onFrameMetrics=e.onFrameMetrics,this.renderer=new Ka({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});const n=this.renderer.getContext();this.tierProfile=Eo(n),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=sn,this.renderer.toneMapping=qa,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="balanced-swiftshader"?ja:Ya,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.style.display="block",o.style.width="100%",o.style.height="100%",this.container.replaceChildren(o),this.resize(),this.attachLifecycleObservers()}get renderTier(){return this.activeTier}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),n=Math.max(1,Math.floor(e.width||this.container.clientWidth||960)),o=Math.max(1,Math.floor(e.height||this.container.clientHeight||600)),s=typeof window<"u"&&window.devicePixelRatio||1,a=this.activeTier==="high-gpu"?Math.min(s,this.tierProfile.maxDpr):Math.min(s,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(a),this.renderer.setSize(n,o,!1),this.invalidateShadows(),this.camera.aspect=n/o,this.camera.updateProjectionMatrix(),this.onResizeCallback?.(n,o,a)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0))}publishTelemetrySnapshot(){const e=No(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:Math.min(60,this.fpsEma),disposed:this.isDisposed,mode:"threejs"});return Ho(e),e}getWebGL2(){const e=this.renderer.getContext();return typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext||e&&typeof e.fenceSync=="function"?e:null}handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const n=e[0];n&&(this.isInViewport=n.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(e){this.isDisposed||this.rafId!==null||this.paceTimerId!==null||(e>0?this.paceTimerId=window.setTimeout(()=>{this.paceTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&(this.rafId=requestAnimationFrame(this.tick))},e):this.rafId=requestAnimationFrame(this.tick))}tick=e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;const n=this.activeTier==="balanced-swiftshader"?this.getWebGL2():null;if(n&&this.pendingSync!==null){if(n.clientWaitSync(this.pendingSync,0,0)===n.TIMEOUT_EXPIRED){this.scheduleNextFrame(28);return}n.deleteSync(this.pendingSync),this.pendingSync=null}const o=e-this.lastTimestampMs;this.lastTimestampMs=e;const s=Do(o*.001,.05);this.elapsedSec+=s,this.frameCallback?.(s,this.elapsedSec,this.scratch);const a=performance.now();this.renderer.render(this.scene,this.camera);const c=Math.max(.1,performance.now()-a);n&&(this.pendingSync=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),n.flush()),this.cpuRenderMsEma=this.cpuRenderMsEma*.82+c*.18;const l=this.activeTier==="balanced-swiftshader"?Math.min(60,1e3/Math.max(this.cpuRenderMsEma,16.67)):Math.min(60,1e3/Math.max(o>1?o:16.67,16.67));this.fpsEma=this.fpsEma*.85+l*.15,this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%12===0)&&(this.publishTelemetrySnapshot(),this.onFrameMetrics?.(Math.min(60,Math.round(this.fpsEma)),Math.round(this.cpuRenderMsEma*10)/10,this.activeTier));const r=this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2?this.swiftshaderMinFrameIntervalMs:0;this.scheduleNextFrame(r)};dispose(){if(this.isDisposed)return;this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.paceTimerId!==null&&(clearTimeout(this.paceTimerId),this.paceTimerId=null);const e=this.getWebGL2();e&&this.pendingSync!==null&&(e.deleteSync(this.pendingSync),this.pendingSync=null),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.registry.disposeAll(),this.scene.traverse(o=>{if(o instanceof I||o instanceof Xa||o instanceof Jn){o.geometry?.dispose();const s=Array.isArray(o.material)?o.material:[o.material];for(const a of s){if(!a)continue;const c=a;for(const l of oa){const r=c[l];r instanceof Mt&&r.dispose()}a.dispose()}}}),this.renderer.dispose();const n=this.renderer.domElement;n.parentElement===this.container&&this.container.removeChild(n),this.publishTelemetrySnapshot()}}function Wo(t,e,n,o,s,a=16){s.set(t[0],t[1],t[2]);const c=e.position.distanceTo(s);s.project(e);const l=s.z>1||s.z<-1,r=(s.x*.5+.5)*n,i=(-s.y*.5+.5)*o,m=!l&&r>=-a&&r<=n+a&&i>=-a&&i<=o+a;return{x:r,y:i,visible:m,behindCamera:l,distanceM:c}}class Oo{scratch=new N;projectActivePin(e,n,o,s,a=224,c=62,l=12){if(!e)return null;const r=Wo(e.worldPos,n,o,s,this.scratch);if(!r.visible)return null;const i=Math.min(Math.max(r.x+14,l),Math.max(l,o-a-l)),m=Math.min(Math.max(r.y-c-12,l),Math.max(l,s-c-l));return{id:e.id,cardX:i,cardY:m,visible:!0,title:e.title,subtitle:e.subtitle,badge:e.badge}}}const Bo=`
  uniform float uTime;
  uniform float uKinkAmp;
  uniform float uElmAmp;
  uniform float uSafetyFactorQ;
  uniform float uQuenchWave;

  attribute float aPhi;
  attribute float aTheta;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vPhi;
  varying float vTheta;
  varying float vKinkField;
  varying float vElmBurst;

  void main() {
    vPhi = aPhi;
    vTheta = aTheta;

    float safeQ = max(1.2, uSafetyFactorQ);
    // Coupled m/n = 2/1 external kink + 3/2 tearing helical mode
    float m21 = sin(2.0 * aTheta - aPhi - uTime * 4.4);
    float m32 = cos(3.0 * aTheta - 2.0 * aPhi + uTime * 3.1);
    float kink = (0.68 * m21 + 0.32 * m32) * uKinkAmp;

    // Edge-Localized Mode (ELM) high-n ballooning ripple localized on outboard midplane
    float outboardMask = smoothstep(-0.15, 0.85, cos(aTheta));
    float elm = sin(10.0 * aTheta - 3.0 * aPhi - uTime * 8.2) * outboardMask * uElmAmp;

    vKinkField = kink;
    vElmBurst = max(0.0, elm);

    float breathe = 1.0 + 0.015 * sin(uTime * 3.1 + aPhi * 2.0) * (1.0 - 0.5 * uQuenchWave);
    vec3 displaced = position * breathe;

    vec2 radDir = vec2(cos(aPhi), sin(aPhi));
    float radialShift = kink * 0.42 + elm * 0.19;
    displaced.x += radialShift * radDir.x;
    displaced.z += radialShift * radDir.y;
    displaced.y += kink * 0.28 * cos(2.0 * aTheta - aPhi - uTime * 4.1);

    // Subtle helical pitch ripple modulated by q95
    float pitchRip = 0.012 * sin(aPhi * safeQ - aTheta * 2.0 - uTime * 2.6);
    displaced += normal * pitchRip;

    vec4 wp = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,zo=`
  uniform float uTime;
  uniform float uSafetyFactorQ;
  uniform float uKinkAmp;
  uniform float uElmAmp;
  uniform float uQuenchWave;
  uniform float uTempNorm;
  uniform float uCoreLayer;
  uniform float uOpacity;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vPhi;
  varying float vTheta;
  varying float vKinkField;
  varying float vElmBurst;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndv = abs(dot(N, V));
    float fresnel = pow(1.0 - ndv, 2.05);
    float coreDensity = pow(ndv, 1.15);

    float safeQ = max(1.2, uSafetyFactorQ);
    // Exact q95 helical magnetic flux-surface striations
    float helicalPhase1 = vTheta * safeQ - vPhi + uTime * 2.1;
    float helicalPhase2 = vTheta * (safeQ * 1.5) - vPhi * 2.0 - uTime * 3.2;
    float filament1 = pow(0.5 + 0.5 * sin(helicalPhase1 * 4.0), 2.4);
    float filament2 = pow(0.5 + 0.5 * sin(helicalPhase2 * 3.0), 3.0);
    float fluxBands = filament1 * 0.65 + filament2 * 0.35;

    // 18.2 keV Burning D-T Cherenkov-Violet -> Electric Magenta -> Warm Gold Filament palette
    vec3 colDeepPlum    = vec3(0.20, 0.08, 0.48);
    vec3 colOuterViolet = vec3(0.48, 0.22, 0.96);
    vec3 colBurnMagenta = vec3(0.95, 0.24, 0.62);
    vec3 colCoreGold    = vec3(1.00, 0.74, 0.36);
    vec3 colAlertOrange = vec3(1.00, 0.42, 0.12);

    // Radiative Neon MGI/SPI cryogenic quench palette (emerald-cyan shock front)
    vec3 colQuenchCyan    = vec3(0.06, 0.84, 0.90);
    vec3 colQuenchEmerald = vec3(0.14, 0.94, 0.64);

    float heatMix = clamp(uTempNorm * 0.48 + coreDensity * 0.28 * uCoreLayer + fluxBands * 0.42, 0.0, 1.0);
    vec3 plasmaCol = mix(colDeepPlum, colOuterViolet, smoothstep(0.05, 0.38, heatMix + fresnel * 0.28));
    plasmaCol = mix(plasmaCol, colBurnMagenta, smoothstep(0.32, 0.74, heatMix));
    plasmaCol = mix(plasmaCol, colCoreGold, smoothstep(0.68, 0.98, fluxBands * 0.72 + coreDensity * 0.35) * uCoreLayer);

    // MHD kink fault shifts edge hot-spots toward tungsten-orange/crimson flare
    float faultGlow = clamp(abs(vKinkField) * 1.35 + uKinkAmp * 0.42 + vElmBurst * 1.6, 0.0, 1.0);
    plasmaCol = mix(plasmaCol, colAlertOrange, faultGlow * 0.68);

    // Radiative Neon MGI/SPI sweeping quench wave along toroidal angle phi
    float waveFront = 0.5 + 0.5 * sin(vPhi * 2.0 - uTime * 3.4);
    float quenchMix = clamp(uQuenchWave * (0.72 + 0.28 * waveFront), 0.0, 1.0);
    vec3 neonRadCol = mix(colQuenchCyan, colQuenchEmerald, 0.35 + 0.65 * fluxBands);
    plasmaCol = mix(plasmaCol, neonRadCol, quenchMix);

    // Balanced sculptural HDR response (never blows out into flat white!)
    float isCore = step(0.65, uCoreLayer);
    float coreGain = 0.62 + fluxBands * 0.56 + fresnel * 0.48 + vElmBurst * 0.55;
    float haloGain = 0.44 + fluxBands * 0.46 + fresnel * 0.68 + vElmBurst * 0.45;
    vec3 finalCol = plasmaCol * mix(haloGain, coreGain, isCore);

    float coreAlpha = clamp((0.40 + fresnel * 0.32 + fluxBands * 0.26) * uOpacity, 0.24, 0.82);
    float haloAlpha = clamp((0.06 + fresnel * 0.30 + fluxBands * 0.16) * uOpacity, 0.04, 0.42);
    float alpha = mix(haloAlpha, coreAlpha, isCore);

    gl_FragColor = vec4(finalCol, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Un(t={}){const e=(t.coreLayer??1)>=.65,n=new Te({transparent:!0,depthWrite:!1,blending:e?eo:wt,side:Ja,vertexShader:Bo,fragmentShader:zo,uniforms:{uTime:{value:0},uSafetyFactorQ:{value:3},uKinkAmp:{value:.14},uElmAmp:{value:.12},uQuenchWave:{value:0},uTempNorm:{value:.72},uCoreLayer:{value:t.coreLayer??1},uOpacity:{value:t.opacity??(e?.86:.62)}}});return n.userData.tvtCustomShader=t.shaderTag??"TokamakMhdPlasmaGLSL",n}const Uo=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 localPos = vec4(position, 1.0);
    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      vec3 transformedNormal = mat3(instanceMatrix) * normal;
    #else
      vec3 transformedNormal = normal;
    #endif
    vec4 wp = modelMatrix * localPos;
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * transformedNormal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Vo=`
  uniform float uTime;
  uniform float uDivertorHeat;
  uniform float uLimitHeat;
  uniform float uQuenchWave;
  uniform vec3 uKeyDir;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uKeyDir);

    // Machined tungsten monoblock tile grid
    vec2 tile = fract(vUv * vec2(8.0, 5.0));
    float seam = step(0.06, tile.x) * step(tile.x, 0.94) * step(0.08, tile.y) * step(tile.y, 0.92);

    float diff = max(dot(N, L), 0.0);
    vec3 H = normalize(V + L);
    float spec = pow(max(dot(N, H), 0.0), 48.0) * 0.55;
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

    // Base dark sintered tungsten alloy metallic response
    vec3 tungstenBase = vec3(0.22, 0.24, 0.29) * (0.45 + 0.65 * diff) * (0.72 + 0.28 * seam);
    tungstenBase += vec3(0.75, 0.78, 0.88) * spec + vec3(0.32, 0.24, 0.48) * fresnel * 0.45;

    // Dual inner/outer X-point strike-point Gaussian heat bands
    float strikeInner = exp(-pow((vUv.y - 0.34) * 7.5, 2.0));
    float strikeOuter = exp(-pow((vUv.y - 0.68) * 7.0, 2.0));
    float strikeMask = clamp(strikeInner * 0.85 + strikeOuter * 1.0, 0.0, 1.0);

    float heatNorm = clamp(uDivertorHeat / max(uLimitHeat, 1.0), 0.0, 2.0);
    float pulse = 0.92 + 0.08 * sin(uTime * 4.5 + atan(vWorldPos.z, vWorldPos.x) * 6.0);

    vec3 glowWarm   = vec3(1.00, 0.46, 0.10);
    vec3 glowHot    = vec3(1.00, 0.20, 0.12);
    vec3 glowShield = vec3(0.10, 0.86, 0.92);

    vec3 thermalCol = mix(glowWarm, glowHot, smoothstep(0.75, 1.45, heatNorm));
    thermalCol = mix(thermalCol, glowShield, uQuenchWave * 0.78);

    float thermalAmp = strikeMask * (0.35 + heatNorm * 1.15) * pulse * (0.75 + 0.25 * seam);
    vec3 col = tungstenBase + thermalCol * thermalAmp;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Qo(){const t=new Te({vertexShader:Uo,fragmentShader:Vo,uniforms:{uTime:{value:0},uDivertorHeat:{value:2.2},uLimitHeat:{value:10},uQuenchWave:{value:0},uKeyDir:{value:new N(.55,.78,.42).normalize()}}});return t.userData.tvtCustomShader="TungstenDivertorThermalGLSL",t}const Ko=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,qo=`
  uniform float uTime;
  uniform int uFieldMode;
  uniform vec3 uPrimaryColor;
  uniform vec3 uAccentColor;
  uniform float uOpacity;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - abs(dot(N, V)), 2.2);

    vec3 col = uPrimaryColor;
    float alpha = uOpacity;

    if (uFieldMode == 0) {
      // NBI 1 MeV neutral beam / MGI cryogenic plume flow stream
      float stream = fract(vUv.y * 2.5 - uTime * 2.1);
      float pulse = smoothstep(0.0, 0.65, stream) * smoothstep(1.0, 0.78, stream);
      float edgeFade = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159);
      col = mix(uPrimaryColor, uAccentColor, pulse * 0.75 + fresnel * 0.35) * (0.95 + pulse * 1.4);
      alpha = clamp(edgeFade * (0.28 + pulse * 0.58 + fresnel * 0.25) * uOpacity, 0.0, 0.92);
    } else {
      // Magnetic flux-surface separatrix Fresnel energy cage
      float lattice = 0.5 + 0.5 * sin(vUv.x * 56.548 + vUv.y * 18.849 - uTime * 2.8);
      float scan = pow(lattice, 3.0);
      col = mix(uPrimaryColor, uAccentColor, fresnel * 0.65 + scan * 0.45) * (0.9 + scan * 1.15);
      alpha = clamp((fresnel * 0.72 + scan * 0.28) * uOpacity, 0.05, 0.85);
    }

    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function tn(t){const e=new Te({transparent:!0,depthWrite:!1,side:De,blending:wt,vertexShader:Ko,fragmentShader:qo,uniforms:{uTime:{value:0},uFieldMode:{value:t.mode==="beam"?0:1},uPrimaryColor:{value:new V(t.primaryColorHex)},uAccentColor:{value:new V(t.accentColorHex)},uOpacity:{value:t.opacity??.72}}});return e.userData.tvtCustomShader=`VolumetricFieldGLSL:${t.mode}`,e}const jo=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Yo=`
  uniform vec3 uBaseColor;
  uniform vec3 uRimColor;
  uniform vec3 uKeyDir;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uKeyDir);

    // Precision CAD engineering 45-degree diagonal section hatching
    float hatch = 0.88 + 0.12 * smoothstep(0.35, 0.65, sin((vWorldPos.x + vWorldPos.y + vWorldPos.z) * 26.0));
    float edgeU = min(vUv.x, 1.0 - vUv.x);
    float edgeV = min(vUv.y, 1.0 - vUv.y);
    float border = 1.0 - smoothstep(0.0, 0.11, min(edgeU, edgeV));

    float diff = max(dot(N, L), 0.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

    vec3 poche = uBaseColor * hatch * (0.52 + 0.58 * diff);
    vec3 col = mix(poche, uRimColor * (1.05 + 0.4 * fresnel), border * 0.92);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Xo(t={}){const e=new Te({side:De,vertexShader:jo,fragmentShader:Yo,uniforms:{uBaseColor:{value:new V(t.baseColorHex??"#261f3a")},uRimColor:{value:new V(t.rimColorHex??"#ff9447")},uKeyDir:{value:new N(.55,.78,.42).normalize()}}});return e.userData.tvtCustomShader="CryostatPocheCutawayGLSL",e}const $o=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Zo=`
  uniform vec3 uZenithColor;
  uniform vec3 uWallColor;
  uniform vec3 uRingColor;
  uniform float uInspectionBoost;

  varying vec3 vDir;

  void main() {
    vec3 d = normalize(vDir);
    float y = clamp(d.y, -1.0, 1.0);
    vec3 base = mix(uWallColor, uZenithColor, smoothstep(-0.1, 0.78, y));

    // Overhead Tokamak Hall polar-crane skylight halo
    float ringBand = exp(-pow((y - 0.56) * 7.5, 2.0));
    float azRibs = 0.72 + 0.28 * cos(atan(d.z, d.x) * 12.0);
    base += uRingColor * ringBand * azRibs * (0.34 + 0.42 * uInspectionBoost);

    // Subtle plasma bounce near equatorial horizon
    float eqGlow = exp(-pow(y * 5.2, 2.0));
    base += vec3(0.24, 0.12, 0.36) * eqGlow * (0.28 + 0.2 * uInspectionBoost);

    gl_FragColor = vec4(base, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Jo(){const t=new Te({side:rn,depthWrite:!1,vertexShader:$o,fragmentShader:Zo,uniforms:{uZenithColor:{value:new V("#130d24")},uWallColor:{value:new V("#1d1530")},uRingColor:{value:new V("#9c78ff")},uInspectionBoost:{value:0}}});return t.userData.tvtCustomShader="BioshieldHallDomeGLSL",t}const z=3.15,vt=18,nn=54,be=Math.PI*.45,Xe=Math.PI*1.5,Vn=be+Xe,Qn=Math.PI*.55,an=Math.PI*1.5,es=Math.PI*.05;function gt(t,e,n,o,s,a,c,l=0,r=Math.PI*2){const i=(a+1)*(c+1),m=new Float32Array(i*3),h=new Float32Array(i*2),f=new Float32Array(i),g=new Float32Array(i),M=[],w=e*s,P=Math.asin(Math.min(.88,o));let b=0;for(let C=0;C<=a;C++){const p=C/a,E=l+p*r,T=Math.cos(E),y=Math.sin(E);for(let R=0;R<=c;R++){const S=R/c,he=S*Math.PI*2,Pe=Math.sin(he),Q=t+w*Math.cos(he+P*Pe);let _e=n*w*Pe;if(Pe<-.65){const Z=Math.pow((-Pe-.65)/.35,1.55);_e-=.14*w*Z}const D=b*3;m[D]=Q*T,m[D+1]=_e,m[D+2]=Q*y;const _=b*2;h[_]=p*6,h[_+1]=S*2,f[b]=E,g[b]=he,b++}}const x=c+1;for(let C=0;C<a;C++)for(let p=0;p<c;p++){const E=C*x+p,T=(C+1)*x+p,y=(C+1)*x+(p+1),R=C*x+(p+1);M.push(E,T,R),M.push(T,y,R)}const k=new yt;return k.setAttribute("position",new ie(m,3)),k.setAttribute("uv",new ie(h,2)),k.setAttribute("aPhi",new ie(f,1)),k.setAttribute("aTheta",new ie(g,1)),k.setIndex(M),k.computeVertexNormals(),k}function Kn(t,e,n,o,s,a,c,l=1){const r=[],i=e*1.44*l,m=n*1.14,h=Math.asin(Math.min(.85,o*1.08)),f=36;for(let M=0;M<f;M++){const w=M/f*Math.PI*2,P=Math.sin(w);let b=t+i*Math.cos(w+h*P);const x=Math.max(.92,t-i*.85);b<x&&(b=x);const k=m*i*P;r.push(new N(b,k,0))}const g=new lo(r,!0,"centripetal",.35);return new uo(g,a,s,c,!0)}function qn(t,e,n,o,s){const c=Math.asin(Math.min(.85,o)),l=Math.cos(s),r=Math.sin(s),i=1.18,m=1.34,h=new Float32Array(246),f=new Float32Array(164),g=[];for(let w=0;w<=40;w++){const P=w/40,b=P*Math.PI*2,x=Math.sin(b),k=Math.cos(b+c*x),C=t+e*i*k,p=n*e*i*x,E=t+e*m*k,T=n*e*m*x,y=w*2;h[y*3]=C*l,h[y*3+1]=p,h[y*3+2]=C*r,f[y*2]=P,f[y*2+1]=0,h[(y+1)*3]=E*l,h[(y+1)*3+1]=T,h[(y+1)*3+2]=E*r,f[(y+1)*2]=P,f[(y+1)*2+1]=1,w<40&&(g.push(y,y+1,y+2),g.push(y+1,y+3,y+2))}const M=new yt;return M.setAttribute("position",new ie(h,3)),M.setAttribute("uv",new ie(f,2)),M.setIndex(g),M.computeVertexNormals(),M}function ts(){const t=new mo;t.moveTo(-.52,.34),t.lineTo(-.36,-.22),t.lineTo(-.14,-.28),t.lineTo(0,-.08),t.lineTo(.14,-.28),t.lineTo(.38,-.22),t.lineTo(.54,.36),t.lineTo(.64,.3),t.lineTo(.46,-.34),t.lineTo(-.44,-.34),t.lineTo(-.62,.28),t.closePath();const e=new ho(t,{depth:.24,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.02,bevelThickness:.02});return e.translate(0,0,-.12),e.computeVertexNormals(),e}function jn(t,e,n,o,s,a,c){const l=[0,Math.PI*.5,Math.PI,Math.PI*1.5],r=Math.asin(Math.min(.85,s)),i=Math.max(2,Math.min(4.5,a)),m=Math.max(1.2,a),h=n*1.04;let f=0;for(let g=0;g<l.length;g++){const M=l[g];let w=0,P=0,b=0;for(let x=0;x<=c;x++){const C=x/c*Math.PI*2*i,p=M+C/m,E=Math.sin(p),T=e+h*Math.cos(p+r*E),y=T*Math.cos(C),R=o*h*E,S=T*Math.sin(C);x>0&&(t[f++]=w,t[f++]=P,t[f++]=b,t[f++]=y,t[f++]=R,t[f++]=S),w=y,P=R,b=S}}}function on(t){switch(t){case"POLOIDAL":return{pos:new N(7.3,1.4,5.4),look:new N(1.55,-.15,1.15)};case"DIVERTOR":return{pos:new N(6.3,-.45,4.6),look:new N(2.1,-1.85,1.55)};case"NBI_TOP":return{pos:new N(4.8,10.6,6.2),look:new N(0,-.2,0)};case"HERO":default:return{pos:new N(8.9,4.7,6.6),look:new N(-.15,-.2,-.1)}}}const os=({params:t,result:e,cameraPreset:n,visualMode:o,lightingPreset:s,cryostatCutaway:a,isPlaying:c,resetCameraToken:l,zoomStepToken:r=0,zoomStepDir:i=0,fpsRef:m,computeBadgeRef:h,onPickComponent:f,t:g})=>{const M=q.useRef(null),w=q.useRef(null),P=q.useRef(null),b=q.useRef(null),x=q.useRef(null),[k,C]=q.useState(!1),p=q.useRef(c);p.current=c;const E=q.useRef(f);E.current=f;const T=q.useRef(!1);q.useEffect(()=>{const R=typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null;if(!R)return;T.current=R.matches;const S=he=>{T.current=he.matches};return R.addEventListener?.("change",S),()=>R.removeEventListener?.("change",S)},[]);const y=q.useRef({params:t,result:e,cameraPreset:n,visualMode:o,lightingPreset:s,cryostatCutaway:a,resetCameraToken:l,zoomStepToken:r,zoomStepDir:i,wobbleCurrent:e.kinkWobbleAmplitude,quenchCurrent:o==="MGI_QUENCH"?1:0,elmCurrent:o==="ELM_INSTABILITY"?1:.14,dirty:!0,hoveredId:null,selectedId:"plasma"});return q.useEffect(()=>{y.current.params=t,y.current.result=e,y.current.cameraPreset=n,y.current.visualMode=o,y.current.lightingPreset=s,y.current.cryostatCutaway=a,y.current.resetCameraToken=l,y.current.zoomStepToken=r,y.current.zoomStepDir=i,y.current.dirty=!0},[t,e,n,o,s,a,l,r,i]),q.useEffect(()=>{const R=M.current;if(!R)return;const S=new Yn;S.background=new V(788756),S.fog=new ft(920089,.018);const he=Math.max(300,R.clientWidth||960),Pe=Math.max(320,R.clientHeight||600),Q=new to(40,he/Pe,.15,110),_e=on(y.current.cameraPreset);Q.position.copy(_e.pos);let D;try{D=new Go({container:R,scene:S,camera:Q,hasRaycast:!0,swiftshaderMinFrameIntervalMs:145,swiftshaderMaxDpr:1,onFrameMetrics:(u,v,d)=>{if(m?.current){const U=d==="balanced-swiftshader"?"SW":"GPU";m.current.textContent=p.current?`${u} FPS · ${v.toFixed(1)}ms | ${U}`:`0 FPS · PAUSED | ${U}`}}})}catch{R.replaceChildren(),C(!0);return}const{renderer:_,registry:Z}=D,xt=D.renderTier==="balanced-swiftshader",Ne=new To(_);Z.track(Ne),Ne.applyToScene(S,1.08);const H=new no(Q,_.domElement);H.enableDamping=!0,H.dampingFactor=.08,H.enableZoom=!1,H.minDistance=4.2,H.maxDistance=13.8,H.maxPolarAngle=Math.PI*.84,H.target.copy(_e.look),H.update();const un=u=>{D.scratch.vec3A.copy(Q.position).sub(H.target);const v=D.scratch.vec3A.length(),d=Math.min(13.8,Math.max(4.2,v*u));D.scratch.vec3A.setLength(d),Q.position.copy(H.target).add(D.scratch.vec3A),H.update()},dn=u=>{(u.ctrlKey||u.metaKey||u.altKey)&&(u.preventDefault(),un(u.deltaY>0?1.1:.91))};_.domElement.addEventListener("wheel",dn,{passive:!1});const J=new ao(12164351,1774633,.95);S.add(J);const G=new Yt(16180991,2.35);G.position.set(8.5,11.5,7.5),G.castShadow=!0,G.shadow.mapSize.set(D.tierProfile.shadowMapSize,D.tierProfile.shadowMapSize),G.shadow.camera.near=2,G.shadow.camera.far=30,G.shadow.camera.left=-9.5,G.shadow.camera.right=9.5,G.shadow.camera.top=9.5,G.shadow.camera.bottom=-9.5,G.shadow.bias=-8e-4,S.add(G);const ce=new Yt(3725803,1.45);ce.position.set(-9,5.5,-8.5),S.add(ce);const le=new Yt(16747586,.95);le.position.set(5,-2.5,9),S.add(le);const Se=Io({size:256,repeatX:6,repeatY:2,registry:Z}),Ze=Jt({preset:"fluted-copper-nb3sn",size:256,flutedRibs:14,repeatX:4,repeatY:1,registry:Z}),Je=Jt({preset:"brushed-titanium",size:256,repeatX:3,repeatY:1.5,registry:Z}),et=Jt({preset:"anodized-obsidian",size:256,repeatX:2,repeatY:2,registry:Z}),tt=ko({size:256,repeatX:4,repeatY:2,registry:Z}),He=Ro({size:256,repeatX:4,repeatY:1,registry:Z}),nt=Ao({size:256,repeatX:5,repeatY:5,registry:Z}),sa=new j({map:Se.map,normalMap:Se.normalMap,normalScale:new se(.24,.24),roughnessMap:Se.roughnessMap,roughness:.88,metalness:.06,side:rn}),mn=new j({map:Se.map,normalMap:Se.normalMap,normalScale:new se(.24,.24),roughnessMap:Se.roughnessMap,roughness:.85,metalness:.08}),bt=new j({map:Ze.map,normalMap:Ze.normalMap,normalScale:new se(.24,.24),roughnessMap:Ze.roughnessMap,metalnessMap:Ze.metalnessMap,metalness:.92,roughness:.28}),Ie=new j({map:Je.map,normalMap:Je.normalMap,normalScale:new se(.22,.22),roughnessMap:Je.roughnessMap,metalnessMap:Je.metalnessMap,metalness:.86,roughness:.34,side:De}),ne=new j({map:et.map,normalMap:et.normalMap,normalScale:new se(.22,.22),roughnessMap:et.roughnessMap,metalnessMap:et.metalnessMap,metalness:.84,roughness:.36}),ra=new j({map:tt.map,normalMap:tt.normalMap,normalScale:new se(.26,.26),roughnessMap:tt.roughnessMap,metalnessMap:tt.metalnessMap,metalness:.78,roughness:.4,side:De}),ia=new j({map:He.map,normalMap:He.normalMap,normalScale:new se(.2,.2),roughnessMap:He.roughnessMap,metalnessMap:He.metalnessMap,emissiveMap:He.emissiveMap,emissive:new V(13149439),emissiveIntensity:.9,metalness:.5,roughness:.22,side:De}),ca=new j({map:nt.map,normalMap:nt.normalMap,normalScale:new se(.22,.22),roughnessMap:nt.roughnessMap,metalnessMap:nt.metalnessMap,metalness:.68,roughness:.46}),Y=new qe;S.add(Y);const ee=Jo(),la=new I(new Xn(32,20,14),ee);Y.add(la);const Ct=new I(new $(16,16,14,40,1,!0),sa);Ct.position.y=3.65,Ct.receiveShadow=!0,Y.add(Ct);const Tt=new I(new me(15.7,.52,8,40),mn);Tt.rotation.x=Math.PI/2,Tt.position.y=7.4,Y.add(Tt);const Pt=new I(new me(14.9,.24,8,40),ne);Pt.rotation.x=Math.PI/2,Pt.position.y=6.6,Y.add(Pt);const ua=new j({color:15129855,emissive:13678847,emissiveIntensity:1.5,roughness:.2,metalness:.2}),St=new I(new me(10.6,.1,6,40),ua);St.rotation.x=Math.PI/2,St.position.y=7.8,Y.add(St);const da=new je(.75,12.6,.92),at=new xe(da,mn,12);at.receiveShadow=!0;const fe=new ea,ke=new oo,Re=new N,Ge=new N(1,1,1),hn=new N(0,1,0);for(let u=0;u<12;u++){const v=u/12*Math.PI*2+.14;Re.set(Math.cos(v)*15.4,2.95,Math.sin(v)*15.4),ke.setFromAxisAngle(hn,-v),fe.compose(Re,ke,Ge),at.setMatrixAt(u,fe)}at.instanceMatrix.needsUpdate=!0,Y.add(at);const fn=new I(new $(14.9,14.9,2.1,32,1,!0,Math.PI*.72,Math.PI*1.1),ia);fn.position.y=3.8,Y.add(fn);const ot=new I(new Wn(16.2,48),ca);ot.rotation.x=-Math.PI/2,ot.position.y=-3.35,ot.receiveShadow=!0,Y.add(ot);const ma=new j({color:16747576,emissive:16738842,emissiveIntensity:.42,roughness:.45,metalness:.3}),It=new I(new Xt(6.18,6.42,64),ma);It.rotation.x=-Math.PI/2,It.position.y=-3.33,Y.add(It);const ha=new Zn({color:328458,transparent:!0,opacity:.62,depthWrite:!1}),kt=new I(new Wn(6.12,48),ha);kt.rotation.x=-Math.PI/2,kt.position.y=-3.34,Y.add(kt);const L=new qe;S.add(L);const ue=[],Rt=Xo({baseColorHex:"#2a2240",rimColorHex:"#ff9240"}),ae=5.95,st=5.64,rt=6.62,it=.02,ct=new I(new $(ae,ae,rt,36,1,!0,Qn,an),Ie);ct.position.y=it,ct.castShadow=!0,ct.receiveShadow=!0,L.add(ct);const pn=new I(new $(st,st,rt,36,1,!0,Qn,an),ne);pn.position.y=it,L.add(pn);for(const u of[-3.06,-1.35,1.45,3.22]){const v=new I(new me(ae+.08,.1,8,36,Xe),ne);v.rotation.x=Math.PI/2,v.rotation.z=be,v.position.y=u,L.add(v)}const lt=new I(new Xt(1.18,ae+.06,36,1,es,an),Ie);lt.rotation.x=-Math.PI/2,lt.position.y=3.33,lt.receiveShadow=!0,L.add(lt);const At=new I(new $(5.9,6.18,.34,44),ne);At.position.y=-3.18,At.receiveShadow=!0,L.add(At);const fa=new $n(ae-st+.06,rt);for(const u of[be,Vn]){const v=(ae+st)*.5,d=new I(fa,Rt);d.position.set(Math.cos(u)*v,it,Math.sin(u)*v),d.rotation.y=-u,L.add(d)}const We=new qe,vn=new I(new $(ae+.02,ae+.02,rt,16,1,!0,Math.PI*.05,Math.PI*.5),Ie);vn.position.y=it,We.add(vn);const Et=new I(new Xt(1.18,ae+.06,16,1,Math.PI*1.55,Math.PI*.5),Ie);Et.rotation.x=-Math.PI/2,Et.position.y=3.33,We.add(Et),We.visible=!y.current.cryostatCutaway,L.add(We);const pa=Math.min(.45,Math.max(.24,t.minorRadiusM/t.majorRadiusM)),K=z*pa,va=gt(z,K,t.elongation,t.triangularity,1.2,40,18,be,Xe),ga=new I(va,ra);L.add(ga);const Ma=new I(qn(z,K,t.elongation,t.triangularity,be),Rt),wa=new I(qn(z,K,t.elongation,t.triangularity,Vn),Rt);L.add(Ma,wa);const ya=Kn(z,K,t.elongation,t.triangularity,.11,36,8,1),pe=new xe(ya,bt,vt);pe.castShadow=!0,pe.receiveShadow=!0,pe.userData.pickId="tf_coils",ue.push(pe),L.add(pe);const xa=new j({color:2546152,emissive:959942,emissiveIntensity:.95,metalness:.45,roughness:.22}),ba=Kn(z,K,t.elongation*.97,t.triangularity,.028,28,5,.94),Ft=new xe(ba,xa,vt);L.add(Ft);const gn=u=>{for(let v=0;v<vt;v++){const d=v/vt*Math.PI*2,U=d>.16&&d<1.18,X=u&&U?1e-4:1;Re.set(0,0,0),ke.setFromAxisAngle(hn,-d),Ge.set(X,X,X),fe.compose(Re,ke,Ge),pe.setMatrixAt(v,fe),Ft.setMatrixAt(v,fe)}pe.instanceMatrix.needsUpdate=!0,Ft.instanceMatrix.needsUpdate=!0};gn(!1);const Mn=new I(new $(.74,.74,5.7,24),ne);Mn.castShadow=!0,L.add(Mn);const wn=new me(.81,.06,8,32);wn.rotateX(Math.PI/2);const Dt=new xe(wn,bt,7);for(let u=0;u<7;u++)Re.set(0,(u-3)*.72,0),ke.identity(),Ge.set(1,1,1),fe.compose(Re,ke,Ge),Dt.setMatrixAt(u,fe);Dt.instanceMatrix.needsUpdate=!0,L.add(Dt);const Ca=[{r:2.35,y:2.75,tube:.09},{r:4.55,y:2.25,tube:.1},{r:5.32,y:1.05,tube:.11},{r:5.32,y:-1.05,tube:.11},{r:4.55,y:-2.25,tube:.1},{r:2.35,y:-2.75,tube:.09}];for(const u of Ca){const v=new I(new me(u.r,u.tube,8,36,Xe+.12),ne);v.rotation.x=Math.PI/2,v.rotation.z=be-.06,v.position.y=u.y,L.add(v)}const Lt=new j({color:2546152,emissive:440020,emissiveIntensity:1.1,metalness:.5,roughness:.2}),Ta=new me(.54,.042,8,24),_t=new xe(Ta,Lt,6),oe=new so;for(let u=0;u<6;u++){const v=be+.16+u/5*(Xe-.32);oe.position.set(Math.cos(v)*4.92,0,Math.sin(v)*4.92),oe.lookAt(0,0,0),oe.updateMatrix(),_t.setMatrixAt(u,oe.matrix)}_t.instanceMatrix.needsUpdate=!0,L.add(_t);const Oe=Qo(),Pa=ts(),Be=new xe(Pa,Oe,nn);for(let u=0;u<nn;u++){const v=u/nn*Math.PI*2,d=z*.93;oe.position.set(Math.cos(v)*d,-2.02,Math.sin(v)*d),oe.rotation.set(0,-v,0),oe.scale.set(.85,.85,.85),oe.updateMatrix(),Be.setMatrixAt(u,oe.matrix)}Be.instanceMatrix.needsUpdate=!0,Be.userData.pickId="divertor",ue.push(Be),L.add(Be);const ve=Un({coreLayer:1,opacity:.96,shaderTag:"TokamakMhdPlasmaGLSL"}),ge=Un({coreLayer:.3,opacity:.68,shaderTag:"TokamakMhdPlasmaGLSL"}),Nt=tn({mode:"separatrix",primaryColorHex:"#9b6dff",accentColorHex:"#26d9e8",opacity:.28}),Ht=new I(gt(z,K,t.elongation,t.triangularity,.64,56,20),ve),Gt=new I(gt(z,K,t.elongation,t.triangularity,.98,60,22),ge);Gt.userData.pickId="plasma",Ht.userData.pickId="plasma",ue.push(Gt,Ht);const Sa=new I(gt(z,K,t.elongation,t.triangularity,1.08,48,16),Nt);L.add(Ht,Gt,Sa);const Wt=160,Ot=new Float32Array(4*Wt*2*3);jn(Ot,z,K,t.elongation,t.triangularity,e.safetyFactorQ95,Wt);const Bt=new yt;Bt.setAttribute("position",new ie(Ot,3));const yn=new ro({color:3729663,transparent:!0,opacity:.78,blending:wt}),Ia=new io(Bt,yn);L.add(Ia);const ka=114*Math.PI/180,Ae=new qe;Ae.rotation.y=-ka;const xn=new I(new je(.36,1.56,1.48),ne);xn.position.set(5.96,.05,0),Ae.add(xn);const ze=new I(new je(2.75,1.18,1.08),Ie);ze.position.set(7.35,.05,0),ze.castShadow=!0,ze.userData.pickId="nbi_port",ue.push(ze),Ae.add(ze);const bn=new I(new je(.48,2.86,.88),ne);bn.position.set(7.85,-1.92,0),Ae.add(bn);const zt=tn({mode:"beam",primaryColorHex:"#ff9b42",accentColorHex:"#f45d9b",opacity:.76}),Ut=new I(new $(.18,.34,3.6,14,1,!0),zt);Ut.position.set(4.35,.05,0),Ut.rotation.z=Math.PI/2,Ae.add(Ut),L.add(Ae);const Ra=-26*Math.PI/180,Me=new qe;Me.rotation.y=-Ra;const Cn=new I(new je(.3,1.02,1.02),ne);Cn.position.set(5.94,1.52,0),Me.add(Cn);const Ue=new I(new $(.32,.4,1.18,18),Ie);Ue.position.set(6.34,1.66,0),Ue.rotation.z=Math.PI*.36,Ue.userData.pickId="mgi_valve",ue.push(Ue),Me.add(Ue);const Tn=new j({color:2546152,emissive:2546152,emissiveIntensity:1.35,roughness:.2,metalness:.5}),Ve=new I(new me(.44,.058,8,22),Tn);Ve.rotation.y=Math.PI/2,Ve.position.set(6.05,1.54,0),Ve.userData.pickId="mgi_valve",ue.push(Ve),Me.add(Ve);const ut=new I(new $(.24,.24,.94,14),bt);ut.position.set(6.78,2.08,0),ut.userData.pickId="mgi_valve",ue.push(ut),Me.add(ut);const Vt=tn({mode:"beam",primaryColorHex:"#14e8d2",accentColorHex:"#2ef2a4",opacity:0}),Qt=new I(new $(.78,.14,2.7,14,1,!0),Vt);Qt.position.set(4.65,.92,0),Qt.rotation.z=Math.PI*.36,Me.add(Qt),L.add(Me);const Ee=xt?320:2400,dt=na(Ee,z,K*.88,539365893),Qe=new Float32Array(Ee*3),te=new Float32Array(Ee*3);for(let u=0;u<Ee;u++){const v=u*8;Qe[u*3]=dt[v],Qe[u*3+1]=dt[v+1]*t.elongation,Qe[u*3+2]=dt[v+2];const d=u%3;d===0?(te[u*3]=.96,te[u*3+1]=.36,te[u*3+2]=.62):d===1?(te[u*3]=.68,te[u*3+1]=.45,te[u*3+2]=1):(te[u*3]=.15,te[u*3+1]=.88,te[u*3+2]=.92)}const Kt=new yt,Pn=new ie(Qe,3);Kt.setAttribute("position",Pn),Kt.setAttribute("color",new ie(te,3));const Aa=new co({size:.11,vertexColors:!0,transparent:!0,opacity:.9,blending:wt,depthWrite:!1}),Ea=new Jn(Kt,Aa);L.add(Ea);let Ke=null,qt=!1;h?.current&&(h.current.textContent="WebGL2 · Fallback"),go().then(async u=>{if(!qt){if(u.backend==="webgpu"&&!xt){const v=await ln.tryCreate(z,K*.88);if(qt){v?.dispose();return}if(v){Ke=v,h?.current&&(h.current.textContent="WebGPU · 50K MHD");return}}h?.current&&(h.current.textContent=`WebGL2 · ${Ee} MHD`)}});const Fa=new Oo,Da=u=>{const v=y.current,d=v.result,U=v.params;switch(u){case"mgi_valve":return{id:u,worldPos:[5.71,2.35,-2.78],title:"Neon MGI / SPI Valve",subtitle:`Mode ${U.mitigationMode.replace(/_/g," ")} · Risk ${d.disruptionRiskScore.toFixed(0)}%`,badge:"CLICK TO QUENCH"};case"divertor":return{id:u,worldPos:[2.36,-1.96,1.72],title:"Tungsten Divertor (54x)",subtitle:`q_div ${d.divertorHeatLoadMwM2.toFixed(2)} / 10.0 MW/m^2 · X-Point`,badge:d.divertorHeatLoadMwM2>10?"OVER LIMIT":"NOMINAL"};case"nbi_port":return{id:u,worldPos:[-2.77,.95,6.21],title:"1 MeV D0 Neutral Beam",subtitle:`P_aux ${U.auxHeatingMw.toFixed(0)} MW · P_fus ${d.fusionPowerMw.toFixed(0)} MW`,badge:"NBI PORT"};case"tf_coils":return{id:u,worldPos:[3.5,2.35,-.75],title:"18x Nb3Sn D-Coils (4.5K)",subtitle:`B_T ${U.toroidalFieldT.toFixed(1)} T · q95 = ${d.safetyFactorQ95.toFixed(2)}`,badge:"SUPERCONDUCTOR"};case"plasma":default:return{id:"plasma",worldPos:[2.55,.58,1.85],title:"D-T Burning Plasma Core",subtitle:`Q=${d.energyGainQ.toFixed(2)} · T_i=${U.coreTempKev.toFixed(1)} keV · f_G=${d.greenwaldFraction.toFixed(2)}`,badge:d.mhdStabilityStatus.replace(/_/g," ")}}},Sn=u=>{const v=_.domElement.getBoundingClientRect();if(v.width<=0||v.height<=0)return null;D.scratch.vec2A.set((u.clientX-v.left)/v.width*2-1,-((u.clientY-v.top)/v.height)*2+1),D.scratch.raycaster.setFromCamera(D.scratch.vec2A,Q);const d=D.scratch.raycaster.intersectObjects(ue,!1);return d.length===0?null:d[0].object.userData.pickId??null};let In=0,kn=0;const Rn=u=>{In=u.clientX,kn=u.clientY},An=u=>{const v=Sn(u);y.current.hoveredId=v,_.domElement.style.cursor=v?"pointer":"grab"},En=u=>{if(Math.hypot(u.clientX-In,u.clientY-kn)>7)return;const v=Sn(u);v&&(y.current.selectedId=v,E.current?.(v))},Fn=()=>{y.current.hoveredId=null};_.domElement.addEventListener("pointerdown",Rn),_.domElement.addEventListener("pointermove",An),_.domElement.addEventListener("pointerup",En),_.domElement.addEventListener("pointerleave",Fn);let mt=y.current.cameraPreset,Dn=y.current.resetCameraToken,Ln=y.current.zoomStepToken,_n=e.safetyFactorQ95,Fe=!1,we=on(mt);H.addEventListener("start",()=>{Fe=!1});const Nn=()=>{const u=y.current,v=u.result,d=u.params;We.visible=!u.cryostatCutaway,gn(u.cameraPreset==="POLOIDAL"||u.cameraPreset==="DIVERTOR"),u.lightingPreset==="HALL_INSPECTION"?(S.background=D.scratch.colorA.setHex(2630719),S.fog instanceof ft&&(S.fog.color.setHex(2893637),S.fog.density=.008),G.color.setHex(16777215),G.intensity=4.2,ce.color.setHex(12901887),ce.intensity=2.45,le.color.setHex(16760954),le.intensity=1.65,J.color.setHex(15266047),J.groundColor.setHex(4931942),J.intensity=2,Ne.applyToScene(S,1.52),_.toneMappingExposure=1.38,ee.uniforms.uZenithColor.value.set("#363058"),ee.uniforms.uWallColor.value.set("#4c4270"),ee.uniforms.uInspectionBoost.value=1):u.lightingPreset==="CRYO_QUENCH"?(S.background=D.scratch.colorA.setHex(399652),S.fog instanceof ft&&(S.fog.color.setHex(532526),S.fog.density=.015),G.color.setHex(9434879),G.intensity=2.95,ce.color.setHex(2552e3),ce.intensity=2.65,le.color.setHex(3718648),le.intensity=1.35,J.color.setHex(9106940),J.groundColor.setHex(862262),J.intensity=1.35,Ne.applyToScene(S,1.24),_.toneMappingExposure=1.22,ee.uniforms.uZenithColor.value.set("#082430"),ee.uniforms.uWallColor.value.set("#0d3444"),ee.uniforms.uInspectionBoost.value=.6):(S.background=D.scratch.colorA.setHex(788756),S.fog instanceof ft&&(S.fog.color.setHex(920089),S.fog.density=.017),G.color.setHex(16180991),G.intensity=2.45,ce.color.setHex(3725803),ce.intensity=1.55,le.color.setHex(16747586),le.intensity=1.05,J.color.setHex(12164351),J.groundColor.setHex(1774633),J.intensity=1.02,Ne.applyToScene(S,1.12),_.toneMappingExposure=1.15,ee.uniforms.uZenithColor.value.set("#130d24"),ee.uniforms.uWallColor.value.set("#1d1530"),ee.uniforms.uInspectionBoost.value=0),Math.abs(_n-v.safetyFactorQ95)>.05&&(_n=v.safetyFactorQ95,jn(Ot,z,K,d.elongation,d.triangularity,v.safetyFactorQ95,Wt),Bt.getAttribute("position").needsUpdate=!0);const U=d.mitigationMode==="MAGNETIC_FEEDBACK"||d.mitigationMode==="HYBRID_AI_MGI";Lt.emissiveIntensity=U?1.4:.14,Lt.color.setHex(U?2546152:3880532);const X=u.visualMode==="FLUX_SURFACES";Nt.uniforms.uOpacity.value=X?.62:.18,yn.opacity=X?.98:.62,Oe.uniforms.uDivertorHeat.value=v.divertorHeatLoadMwM2,Oe.uniforms.uLimitHeat.value=v.divertorLimitMwM2,zt.uniforms.uOpacity.value=Math.min(.9,.35+d.auxHeatingMw/100*.55);const ht=Math.min(1,Math.max(.15,(d.coreTempKev-4)/22));ve.uniforms.uSafetyFactorQ.value=v.safetyFactorQ95,ge.uniforms.uSafetyFactorQ.value=v.safetyFactorQ95,ve.uniforms.uTempNorm.value=ht,ge.uniforms.uTempNorm.value=ht,D.invalidateShadows(),u.dirty=!1};Nn();let de=0;return D.start((u,v)=>{const d=y.current;(d.cameraPreset!==mt||d.resetCameraToken!==Dn)&&(mt=d.cameraPreset,Dn=d.resetCameraToken,we=on(mt),xt?(Q.position.copy(we.pos),H.target.copy(we.look),Fe=!1):Fe=!0,d.dirty=!0),d.zoomStepToken!==Ln&&(Ln=d.zoomStepToken,Fe=!1,un(d.zoomStepDir>0?.85:1.18)),d.dirty&&Nn();const U=T.current?.18:1,X=p.current?u*U:0;if(de+=X,Fe){const Hn=1-Math.exp(-5.4*u);Q.position.lerp(we.pos,Hn),H.target.lerp(we.look,Hn),Q.position.distanceTo(we.pos)<.04&&H.target.distanceTo(we.look)<.04&&(Fe=!1)}H.update();const ht=d.visualMode==="ELM_INSTABILITY"?Math.max(.65,d.result.kinkWobbleAmplitude):d.result.kinkWobbleAmplitude,La=d.visualMode==="ELM_INSTABILITY"?.95:d.result.disruptionRiskScore>45?.45:.1,_a=d.visualMode==="MGI_QUENCH"||d.lightingPreset==="CRYO_QUENCH"||d.params.mitigationMode==="MGI_SHATTERED_PELLET"||d.params.mitigationMode==="HYBRID_AI_MGI"&&d.result.disruptionRiskScore>25,Na=d.visualMode==="MGI_QUENCH"||d.lightingPreset==="CRYO_QUENCH"?1:_a?.58:0;d.wobbleCurrent=en(d.wobbleCurrent,ht,4.5,u),d.elmCurrent=en(d.elmCurrent,La,4.5,u),d.quenchCurrent=en(d.quenchCurrent,Na,4.2,u),ve.uniforms.uTime.value=de,ve.uniforms.uKinkAmp.value=d.wobbleCurrent,ve.uniforms.uElmAmp.value=d.elmCurrent,ve.uniforms.uQuenchWave.value=d.quenchCurrent,ge.uniforms.uTime.value=de,ge.uniforms.uKinkAmp.value=d.wobbleCurrent,ge.uniforms.uElmAmp.value=d.elmCurrent,ge.uniforms.uQuenchWave.value=d.quenchCurrent,Oe.uniforms.uTime.value=de,Oe.uniforms.uQuenchWave.value=d.quenchCurrent,Nt.uniforms.uTime.value=de,zt.uniforms.uTime.value=de,Vt.uniforms.uTime.value=de,Vt.uniforms.uOpacity.value=d.quenchCurrent*.85,Tn.emissiveIntensity=.8+d.quenchCurrent*1.4+.25*Math.sin(de*4),X>0&&(Ke&&Ke.dispatchStep({majorRadiusM:d.params.majorRadiusM,minorRadiusM:d.params.minorRadiusM,toroidalFieldT:d.params.toroidalFieldT,kinkPerturbation:d.wobbleCurrent},d.result.safetyFactorQ95,X),bo(dt,Ee,{dt:X,majorRadiusR0:z,minorRadiusA:K*.88,safetyFactorQ:d.result.safetyFactorQ95,toroidalOmega:.45*Math.max(1,d.params.toroidalFieldT),radialConfinement:Math.max(.97,1-d.wobbleCurrent*.02)},Qe,d.params.elongation),Pn.needsUpdate=!0);const Ha=d.hoveredId??d.selectedId,Ga=R.clientWidth||960,Wa=R.clientHeight||600,ye=Fa.projectActivePin(Da(Ha),Q,Ga,Wa);w.current&&(ye&&ye.visible?(w.current.style.opacity="1",w.current.style.transform=`translate3d(${ye.cardX.toFixed(0)}px, ${ye.cardY.toFixed(0)}px, 0)`,P.current&&(P.current.textContent=ye.title),b.current&&(b.current.textContent=ye.subtitle),x.current&&(x.current.textContent=ye.badge)):w.current.style.opacity="0")}),()=>{qt=!0,Ke?.dispose(),Ke=null,_.domElement.removeEventListener("wheel",dn),_.domElement.removeEventListener("pointerdown",Rn),_.domElement.removeEventListener("pointermove",An),_.domElement.removeEventListener("pointerup",En),_.domElement.removeEventListener("pointerleave",Fn),H.dispose(),D.dispose()}},[]),k?W.jsx("div",{className:"tokamak-fallback",role:"img","aria-label":g.sceneHud.fallbackTitle,children:W.jsxs("div",{className:"fallback-copy",children:[W.jsx("strong",{children:g.sceneHud.fallbackTitle}),W.jsx("span",{children:g.sceneHud.fallbackSub})]})}):W.jsxs("div",{className:"tokamak-canvas-shell",children:[W.jsx("div",{ref:M,className:"tokamak-canvas-mount"}),W.jsxs("div",{ref:w,className:"stage-callout-card","aria-live":"polite",children:[W.jsxs("div",{className:"callout-head",children:[W.jsx("div",{ref:P,className:"callout-title",children:"D-T Burning Plasma Core"}),W.jsx("span",{ref:x,className:"callout-badge",children:"MHD STABLE"})]}),W.jsxs("div",{ref:b,className:"callout-sub mono",children:["Q=",e.energyGainQ.toFixed(2)," | T_i=",t.coreTempKev.toFixed(1)," keV"]})]}),W.jsxs("div",{className:"tokamak-hud-bottom",children:[W.jsxs("span",{className:"hud-chip hud-chip-violet",children:[g.sceneHud.helicalPitch,": ",e.safetyFactorQ95.toFixed(2)]}),W.jsxs("span",{className:"hud-chip hud-chip-orange",children:["q_div: ",e.divertorHeatLoadMwM2.toFixed(2)," MW/m^2"]}),W.jsx("span",{className:"hud-chip hud-chip-cyan",children:g.sceneHud.coilsLabel}),W.jsx("span",{className:"hud-chip hud-chip-muted",children:g.sceneHud.dragHint})]})]})};export{os as TokamakScene3D,os as default};
