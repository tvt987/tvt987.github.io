import{r as X,j as B}from"./react-BDmvAUEV.js";import{P as Va,S as Jn,a as ea,b as Se,C as K,B as He,M as S,c as ta,d as na,D as Ge,T as bt,e as Qa,R as Ka,U as qa,f as zn,L as ja,g as Ya,h as ln,N as $t,W as Xa,A as $a,i as Za,j as Ja,k as eo,l as aa,m as to,n as oa,V as oe,o as H,p as no,I as pe,F as Ne,q as ao,r as Tt,s as gt,t as oo,O as so,H as ro,u as Zt,v as Q,G as Je,w as J,x as fe,y as _e,Q as io,z as Un,E as Jt,J as co,K as Ct,X as ce,Y as lo,Z as uo,_ as mo,$ as ho,a0 as fo,a1 as po,a2 as vo}from"./three-zJwoI3t5.js";const Mo=2654435769,go=2246822507,wo=3266489909,en=1/4294967296;class un{state;constructor(e){this.state=e>>>0}getState(){return this.state>>>0}nextUint32(){this.state=this.state+Mo>>>0;let e=this.state;return e=Math.imul(e^e>>>16,go)>>>0,e=Math.imul(e^e>>>13,wo)>>>0,(e^e>>>16)>>>0}nextFloat64(){return this.nextUint32()*en}nextRangeFloat(e,n){return e+(n-e)*this.nextFloat64()}nextRangeInt(e,n){if(n<=e)return e;const o=n-e+1>>>0;if(o<=1)return e;const s=this.nextUint32();return e+Math.floor(s*o*en)}static generateParityBatch(e,n=1e3){const o=new un(e),s=new Uint8Array(n*4),a=new DataView(s.buffer),c=[],l=[],r=[];let i=0;for(let d=0;d<n;d++){const h=o.nextUint32();a.setUint32(d*4,h,!0),i=(i^h)>>>0,d<5&&(c.push(h),r.push(h*en)),d>=n-5&&l.push(h)}return{seed:e>>>0,count:n,first5Uint32:c,last5Uint32:l,first5Float64:r,checksumXor:i,bytePayload:s}}}const sa=`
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
`,wt={id:"aurora-fusion-tokamak",maxParticlesOrRows:5e4,workgroupSize:128,uniformStructName:"TokamakUniforms",expectedUniformBytes:32,expectedBindings:[{group:0,binding:0,addressSpace:"uniform",name:"u"},{group:0,binding:1,addressSpace:"storage_read",name:"srcParticles"},{group:0,binding:2,addressSpace:"storage_read_write",name:"dstParticles"}],wgslSource:sa};async function yo(t){const e=t!==void 0?t:typeof globalThis<"u"?globalThis.navigator??null:null;if(!e||!e.gpu||typeof e.gpu.requestAdapter!="function")return{backend:"webgl2-fallback",adapterLabel:"WebGL2 Deterministic Tier",reason:"navigator.gpu unavailable"};try{const n=await e.gpu.requestAdapter();return n?{backend:"webgpu",adapterLabel:typeof n.name=="string"&&n.name?n.name:"WebGPU Hardware Adapter",reason:"hardware WebGPU active"}:{backend:"webgl2-fallback",adapterLabel:"WebGL2 Deterministic Tier",reason:"requestAdapter returned null"}}catch{return{backend:"webgl2-fallback",adapterLabel:"WebGL2 Deterministic Tier",reason:"requestAdapter threw gracefully caught error"}}}const Vn=3.15,xo=5e4;function ie(t,e,n,o){return Number.isFinite(t)?t<e?e:t>n?n:t:o}function bo(t,e,n=.88){const o=ie(t,.5,25,6.2),s=ie(e,.15,o*.55,2),a=ie(s/o,.24,.45,2/6.2),c=ie(n,.2,1,.88);return{majorRadiusScene:Vn,minorRadiusScene:Math.fround(Vn*a*c)}}function To(t,e,n,o,s){const a=new Float32Array(t),c=new Uint32Array(t),{majorRadiusScene:l,minorRadiusScene:r}=bo(e.majorRadiusM,e.minorRadiusM,.88),i=ie(o,.001,.05,.016),d=ie(n,.5,25,3),h=ie(e.toroidalFieldT,1,25,5.3),f=ie(e.kinkPerturbation,0,1,.14),M=Math.floor(ie(s,0,xo,0))>>>0;return a[0]=Math.fround(i),a[1]=Math.fround(l),a[2]=Math.fround(r),a[3]=Math.fround(d),a[4]=Math.fround(.45*h),a[5]=Math.fround(Math.max(.92,1-f*.04)),c[6]=M,c[7]=0,t}const F=Math.fround;function Co(t,e,n){return t<e?e:t>n?n:t}function ra(t,e,n,o=539365893){const s=new un(o),a=new Float32Array(t*8);for(let c=0;c<t;c++){const l=F(s.nextFloat64()*Math.PI*2),r=F(s.nextFloat64()*Math.PI*2),i=F((.2+.78*s.nextFloat64())*n),d=F(e+F(i*F(Math.cos(r)))),h=c*8;a[h+0]=F(d*F(Math.cos(l))),a[h+1]=F(i*F(Math.sin(r))),a[h+2]=F(d*F(Math.sin(l))),a[h+3]=F(.5+.5*s.nextFloat64()),a[h+4]=l,a[h+5]=r,a[h+6]=i,a[h+7]=F(.8+.6*s.nextFloat64())}return a}function Po(t,e,n,o,s=1){const a=F(n.toroidalOmega*n.dt),c=F(F(n.toroidalOmega/Math.max(.5,n.safetyFactorQ))*n.dt),l=F(.05*n.minorRadiusA),r=F(n.minorRadiusA);for(let i=0;i<e;i++){const d=i*8,h=F(t[d+4]+a),f=F(t[d+5]+c),M=Co(F(t[d+6]*n.radialConfinement),l,r),g=F(n.majorRadiusR0+F(M*F(Math.cos(f)))),w=F(g*F(Math.cos(h))),P=F(M*F(Math.sin(f))),b=F(g*F(Math.sin(h)));if(t[d+0]=w,t[d+1]=P,t[d+2]=b,t[d+4]=h,t[d+5]=f,t[d+6]=M,o){const x=i*3;o[x+0]=w,o[x+1]=P*s,o[x+2]=b}}}class dn{particleCount=wt.maxParticlesOrRows;workgroups=Math.ceil(wt.maxParticlesOrRows/wt.workgroupSize);device;pipeline;uniformBuffer;pingPongBuffers;bindGroups;uniformScratch=new ArrayBuffer(32);pingIndex=0;disposed=!1;constructor(e,n){this.device=e;const o=e.createShaderModule({code:sa});this.pipeline=e.createComputePipeline({layout:"auto",compute:{module:o,entryPoint:"main"}});const s=64,a=128,c=8,l=4;this.uniformBuffer=e.createBuffer({size:32,usage:s|c});const r=n.byteLength,i=e.createBuffer({size:r,usage:a|c|l}),d=e.createBuffer({size:r,usage:a|c|l});e.queue.writeBuffer(i,0,n),e.queue.writeBuffer(d,0,n),this.pingPongBuffers=[i,d];const h=this.pipeline.getBindGroupLayout(0);this.bindGroups=[e.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:this.uniformBuffer}},{binding:1,resource:{buffer:i}},{binding:2,resource:{buffer:d}}]}),e.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:this.uniformBuffer}},{binding:1,resource:{buffer:d}},{binding:2,resource:{buffer:i}}]})]}static async tryCreate(e,n){const o=typeof globalThis<"u"?globalThis.navigator??null:null;if(!o?.gpu?.requestAdapter)return null;try{const s=await o.gpu.requestAdapter();if(!s||typeof s.requestDevice!="function")return null;const a=await s.requestDevice();if(!a)return null;const c=ra(wt.maxParticlesOrRows,e,n);return new dn(a,c)}catch{return null}}dispatchStep(e,n,o){if(this.disposed)return;To(this.uniformScratch,e,n,o,this.particleCount),this.device.queue.writeBuffer(this.uniformBuffer,0,this.uniformScratch);const s=this.device.createCommandEncoder(),a=s.beginComputePass();a.setPipeline(this.pipeline),a.setBindGroup(0,this.bindGroups[this.pingIndex]),a.dispatchWorkgroups(this.workgroups),a.end(),this.device.queue.submit([s.finish()]),this.pingIndex=1-this.pingIndex}dispose(){this.disposed||(this.disposed=!0,this.uniformBuffer.destroy(),this.pingPongBuffers[0].destroy(),this.pingPongBuffers[1].destroy(),this.device.destroy())}}function So(t,e,n,o,s,a=.025){const c=new Jn,l=[],r=new ea(48,28,18),i=new Se({side:He,depthWrite:!1,uniforms:{uZenith:{value:new K(e)},uHorizon:{value:new K(n)},uGround:{value:new K(o)}},vertexShader:`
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
    `});c.add(new S(r,i)),l.push(r,i);const d=new ta(1,1);l.push(d);for(const f of s){const M=new K(f.colorHex).multiplyScalar(f.intensity),g=new na({color:M,side:Ge,toneMapped:!1}),w=new S(d,g);w.position.set(f.position[0],f.position[1],f.position[2]),w.scale.set(f.size[0],f.size[1],1),w.lookAt(f.lookAt[0],f.lookAt[1],f.lookAt[2]),c.add(w),l.push(g)}const h=t.fromScene(c,a);for(const f of l)f.dispose();return h}class Io{target;defaultIntensity;isDisposed=!1;constructor(e){const n=new Va(e);this.target=So(n,"#110c21","#1f1734","#0b0814",[{position:[-8,22,2],lookAt:[-8,0,2],size:[3.6,26],colorHex:"#e6e8ff",intensity:4.9},{position:[8,22,-2],lookAt:[8,0,-2],size:[3.6,26],colorHex:"#d5f2ff",intensity:4.5},{position:[0,20,10],lookAt:[0,0,0],size:[18,4.2],colorHex:"#f5dcff",intensity:3.2},{position:[-20,8,-12],lookAt:[0,1,0],size:[18,5.5],colorHex:"#9d6bff",intensity:3.1},{position:[20,6,12],lookAt:[0,1,0],size:[16,4.8],colorHex:"#ff9c4a",intensity:2.7},{position:[0,-14,12],lookAt:[0,0,0],size:[22,10],colorHex:"#2498b8",intensity:1.15}],.022),n.dispose(),this.defaultIntensity=1.08}get texture(){return this.target.texture}applyToScene(e,n=this.defaultIntensity){this.isDisposed||(e.environment!==this.target.texture&&(e.environment=this.target.texture),e.environmentIntensity=n)}dispose(){this.isDisposed||(this.isDisposed=!0,this.target.dispose())}}class ko{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof bt&&(this.trackedTextures+=1)),e}trackMany(e){for(const n of e)this.track(n)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function Pe(t,e,n,o){const s=(t%n+n)%n,a=(e%n+n)%n;let c=s*374761393+a*668265263+o*1442695041|0;return c=(c^c>>>13)*1274126177|0,c=c^c>>>16,(c>>>0)/4294967295}function Qn(t){return t*t*t*(t*(t*6-15)+10)}function ia(t,e,n,o){const s=Math.max(1,Math.round(n)),a=t*s,c=e*s,l=Math.floor(a),r=Math.floor(c),i=Qn(a-l),d=Qn(c-r),h=Pe(l,r,s,o),f=Pe(l+1,r,s,o),M=Pe(l,r+1,s,o),g=Pe(l+1,r+1,s,o),w=h+(f-h)*i,P=M+(g-M)*i;return w+(P-w)*d}function We(t,e,n,o,s,a=.5){let c=0,l=.5,r=0,i=n;for(let d=0;d<o;d++)c+=l*ia(t,e,i,s+d*97),r+=l,i*=2,l*=a;return r>0?c/r:0}function R(t){const e=Math.round(t*255);return e<0?0:e>255?255:e}function O(t){return t<0?0:t>1?1:t}function tn(t,e,n){return t+(e-t)*n}function z(t){return new Uint8Array(new ArrayBuffer(t*t*4))}function Ao(t,e,n){const o=Math.min(.65,Math.max(.05,n)),s=z(e),a=e-1,c=(e&a)===0,l=(r,i)=>{const d=c?r&a:(r%e+e)%e,h=c?i&a:(i%e+e)%e;return t[h*e+d]};for(let r=0;r<e;r++)for(let i=0;i<e;i++){const d=l(i-1,r-1),h=l(i,r-1),f=l(i+1,r-1),M=l(i-1,r),g=l(i+1,r),w=l(i-1,r+1),P=l(i,r+1),b=l(i+1,r+1),x=(f+2*g+b-(d+2*M+w))*o,k=(w+2*P+b-(d+2*h+f))*o,T=-x,v=-k,E=1,C=1/Math.hypot(T,v,E),y=(r*e+i)*4;s[y]=R(T*C*.5+.5),s[y+1]=R(v*C*.5+.5),s[y+2]=R(E*C*.5+.5),s[y+3]=255}return s}function et(t,e,n,o,s){const a=new Qa(t,e,e,Ka,qa);return a.colorSpace=n,a.wrapS=zn,a.wrapT=zn,a.repeat.set(Math.max(.35,o),Math.max(.35,s)),a.magFilter=ja,a.minFilter=Ya,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function nt(t,e,n,o,s,a,c,l){const r=Math.max(.35,a.repeatX??1),i=Math.max(.35,a.repeatY??1),d=Math.min(.65,a.normalStrength??.55),h=Ao(o,e,d),f=et(n,e,ln,r,i),M=et(h,e,$t,r,i),g=et(s,e,$t,r,i),w=c?et(c,e,$t,r,i):void 0,P=l?et(l,e,ln,r,i):void 0,b=[f,M,g];w&&b.push(w),P&&b.push(P),a.registry&&a.registry.trackMany(b);const x={id:t,size:e,map:f,normalMap:M,roughnessMap:g,metalnessMap:w,emissiveMap:P,setRepeat(k,T){for(const v of b)v.repeat.set(Math.max(.35,k),Math.max(.35,T));return x},dispose(){for(const k of b)k.dispose()}};return x}function Ro(t={}){const e=t.size??256,n=t.seed??202,o=z(e),s=z(e),a=new Float32Array(e*e),c=6;for(let l=0;l<e;l++){const r=l/e,i=Math.floor(r*c),d=r*c%1,h=Pe(i,3,64,n)*.06-.03,f=d<.022||d>.978?1:0;for(let M=0;M<e;M++){const g=M/e,w=We(g,r,10,4,n+11,.55),P=We(g,r,3,3,n+47,.5),b=(g*2+.25)%1-.5,x=(r*3+.5)%1-.5,k=Math.hypot(b,x*.65),T=k<.034?1-k/.034:0,v=.29+h+(P-.5)*.11+(w-.5)*.09,E=O(v-f*.09-T*.14),C=O(.55+(w-.5)*.2-f*.35-T*.48),y=O(.72+(1-w)*.16+f*.1),A=(l*e+M)*4;o[A]=R(E*.94),o[A+1]=R(E*.92),o[A+2]=R(E*1.06),o[A+3]=255;const I=R(y);s[A]=I,s[A+1]=I,s[A+2]=I,s[A+3]=255,a[l*e+M]=C}}return nt("cadarache-bioshield-concrete",e,o,a,s,{normalStrength:.58,...t})}function nn(t={}){const e=t.size??256,n=t.seed??303,o=t.preset??"fluted-copper-nb3sn",s=t.flutedRibs??(o==="fluted-copper-nb3sn"?14:0),c={"fluted-copper-nb3sn":{base:[.76,.48,.3],metal:.93,roughBase:.25},"brushed-titanium":{base:[.56,.6,.68],metal:.91,roughBase:.28},"anodized-obsidian":{base:[.16,.15,.23],metal:.86,roughBase:.32}}[o],l=z(e),r=z(e),i=z(e),d=new Float32Array(e*e);for(let h=0;h<e;h++){const f=h/e;for(let M=0;M<e;M++){const g=M/e,w=We(g*10,f*.4,6,3,n,.5),P=ia(g*32,f*2,4,n+41),b=s>0?.5+.5*Math.cos(g*s*Math.PI*2):.5,x=We(g,f,4,3,n+83,.5),k=.86+w*.18+(b-.5)*.15-(1-x)*.06,T=(h*e+M)*4;l[T]=R(c.base[0]*k),l[T+1]=R(c.base[1]*k),l[T+2]=R(c.base[2]*k),l[T+3]=255;const v=O(c.roughBase+(w-.5)*.13+(P-.5)*.07+(1-b)*.08),E=R(v);r[T]=E,r[T+1]=E,r[T+2]=E,r[T+3]=255;const C=R(O(c.metal-(1-x)*.06));i[T]=C,i[T+1]=C,i[T+2]=C,i[T+3]=255,d[h*e+M]=O(.45+b*.4+(w-.5)*.14)}}return nt(`brushed-metal-${o}`,e,l,d,r,{normalStrength:s>0?.62:.45,...t},i)}function Eo(t={}){const e=t.size??256,n=t.seed??505,o=z(e),s=z(e),a=z(e),c=new Float32Array(e*e),l=8,r=6;for(let i=0;i<e;i++){const d=i/e,h=Math.floor(d*r),f=d*r%1;for(let M=0;M<e;M++){const g=M/e,w=Math.floor(g*l),P=g*l%1,b=P<.055||P>.945||f<.06||f>.94?1:0,x=Pe(w,h,16,n)*.14,k=We(g*4,d*4,8,3,n+19,.5),T=Math.hypot(P-.5,f-.5),v=T<.09?1-T/.09:0,E=O(.24+x+(k-.5)*.08-b*.18-v*.08),C=(i*e+M)*4;o[C]=R(E*.95),o[C+1]=R(E*.98),o[C+2]=R(E*1.12),o[C+3]=255;const y=R(O(.32+b*.35+(1-k)*.12));s[C]=y,s[C+1]=y,s[C+2]=y,s[C+3]=255;const A=R(O(.84-b*.4));a[C]=A,a[C+1]=A,a[C+2]=A,a[C+3]=255,c[i*e+M]=O(.68-b*.55-v*.25+(k-.5)*.08)}}return nt("beryllium-first-wall-blanket",e,o,c,s,{normalStrength:.6,...t},a)}function Fo(t={}){const e=t.size??256,n=t.seed??404,o=6,s=2,a=z(e),c=z(e),l=z(e),r=z(e),i=new Float32Array(e*e);for(let d=0;d<e;d++){const h=d/e,f=Math.floor(h*s),M=h*s%1;for(let g=0;g<e;g++){const w=g/e,P=Math.floor(w*o),b=w*o%1,x=b<.06||b>.94||M<.08||M>.92,k=Pe(P,f,16,n+61),T=k>.28,v=(d*e+g)*4;if(x)a[v]=R(.14),a[v+1]=R(.13),a[v+2]=R(.2),a[v+3]=255,c[v]=c[v+1]=c[v+2]=R(.32),c[v+3]=255,l[v]=l[v+1]=l[v+2]=R(.86),l[v+3]=255,r[v]=r[v+1]=r[v+2]=0,r[v+3]=255,i[d*e+g]=.85;else if(a[v]=R(.11),a[v+1]=R(.14),a[v+2]=R(.24),a[v+3]=255,c[v]=c[v+1]=c[v+2]=R(.1),c[v+3]=255,l[v]=l[v+1]=l[v+2]=R(.2),l[v+3]=255,i[d*e+g]=.3,T){const E=.45+.55*M,C=k>.68;r[v]=R(tn(.45,C?.98:.56,E)),r[v+1]=R(tn(.32,C?.62:.78,E)),r[v+2]=R(tn(.68,C?.34:.96,E)),r[v+3]=255}else r[v]=r[v+1]=r[v+2]=0,r[v+3]=255}}return nt("control-gallery-glazing",e,a,i,c,{normalStrength:.52,...t},l,r)}function Do(t={}){const e=t.size??256,n=t.seed??707,o=z(e),s=z(e),a=z(e),c=new Float32Array(e*e),l=6;for(let r=0;r<e;r++){const i=r/e,d=i*l%1;for(let h=0;h<e;h++){const f=h/e,M=f*l%1,g=M<.025||M>.975||d<.025||d>.975?1:0,w=We(f*4,i*4,8,3,n,.5),P=.5+.5*Math.sin((f+i)*96)*Math.sin((f-i)*96),b=.16+(w-.5)*.06+P*.025-g*.08,x=(r*e+h)*4;o[x]=R(O(b*.96)),o[x+1]=R(O(b*.94)),o[x+2]=R(O(b*1.15)),o[x+3]=255;const k=R(O(.42+(1-w)*.16+g*.28));s[x]=s[x+1]=s[x+2]=k,s[x+3]=255;const T=R(O(.72-g*.35));a[x]=a[x+1]=a[x+2]=T,a[x+3]=255,c[r*e+h]=O(.55+P*.15-g*.45)}}return nt("diagnostic-floor-deck",e,o,c,s,{normalStrength:.48,...t},a)}const Kn=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function Lo(t){let e="unknown",n="unknown";if(t)try{const s=t.getExtension("WEBGL_debug_renderer_info");if(s){const a=t.getParameter(s.UNMASKED_RENDERER_WEBGL),c=t.getParameter(s.UNMASKED_VENDOR_WEBGL);typeof a=="string"&&(e=a),typeof c=="string"&&(n=c)}else{const a=t.getParameter(t.RENDERER),c=t.getParameter(t.VENDOR);typeof a=="string"&&(e=a),typeof c=="string"&&(n=c)}}catch{}return!t||Kn.test(e)||Kn.test(n)?{tier:"balanced-swiftshader",rendererString:e,vendorString:n,maxDpr:1,shadowMapSize:512,minFrameIntervalMs:130,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:n,maxDpr:2,shadowMapSize:2048,minFrameIntervalMs:0,shadowAutoUpdate:!1}}function _o(){return{vec3A:new H,vec3B:new H,vec3C:new H,vec2A:new oe,mat4A:new oa,colorA:new K,raycaster:new to}}function No(t,e=.05){return!Number.isFinite(t)||t<=0?0:t>e?e:t}function Ho(t,e){return 1-Math.exp(-Math.max(0,t)*Math.max(0,e))}function an(t,e,n,o){return t+(e-t)*Ho(n,o)}function Go(t){const e=Math.max(.1,Number.isFinite(t)?t:16.67);return Math.min(60,Math.max(1,Math.round(1e3/Math.max(e,16.67))))}const ca=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap"];function Wo(t){const e=t.getIndex();if(e)return Math.floor(e.count/3);const n=t.getAttribute("position");return n?Math.floor(n.count/3):0}function Bo(t,e,n){const o=new Set,s=new Set;let a=0,c=!1;t.environment instanceof bt&&s.add(t.environment.uuid),t.traverse(i=>{if(i.visible&&(i instanceof no&&i.castShadow&&(c=!0),i instanceof S)){(i.castShadow||i.receiveShadow)&&(c=!0);const d=Wo(i.geometry);a+=i instanceof pe?d*i.count:d;const h=Array.isArray(i.material)?i.material:[i.material];for(const f of h){if(!f)continue;if(f instanceof Se||f.userData?.tvtCustomShader){const g=typeof f.userData?.tvtCustomShader=="string"?f.userData.tvtCustomShader:f.uuid;o.add(g)}const M=f;for(const g of ca){const w=M[g];w instanceof bt&&s.add(w.uuid)}}}});const l=e.info.render.triangles,r=e.info.render.calls;return{mode:n.mode??"threejs",sceneHasEnvironment:t.environment!==null&&t.environment!==void 0,totalTriangles:l>0?l:a,drawCalls:r,activeCustomShaders:o.size,pbrTextureCount:s.size,hasShadows:e.shadowMap.enabled&&c,hasRaycast:n.hasRaycast,renderTier:n.renderTier,fpsRolling:Math.min(60,Math.round(n.fpsRolling*10)/10),disposed:n.disposed}}function Oo(t){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=t)}class zo{container;scene;camera;renderer;tierProfile;registry=new ko;scratch=_o();swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;onFrameMetrics;activeTier;hasRaycast;rafId=null;paceTimerId=null;pendingSync=null;fenceIssuedAtMs=0;scrollingUntilMs=0;frameCallback=null;lastTimestampMs=0;elapsedSec=0;frameCounter=0;fpsEma=60;cpuRenderMsEma=2;isDocumentHidden=!1;isInViewport=!0;isDisposed=!1;lastWidth=0;lastHeight=0;lastDpr=0;resizeObserver=null;intersectionObserver=null;constructor(e){this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??130,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??1,this.onResizeCallback=e.onResize,this.onFrameMetrics=e.onFrameMetrics,this.renderer=new Xa({antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});const n=this.renderer.getContext();this.tierProfile=Lo(n),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=ln,this.renderer.toneMapping=$a,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="balanced-swiftshader"?Za:Ja,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.style.display="block",o.style.width="100%",o.style.height="100%",this.container.replaceChildren(o),this.resize(),this.attachLifecycleObservers()}get renderTier(){return this.activeTier}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),n=Math.max(1,Math.floor(e.width||this.container.clientWidth||960)),o=Math.max(1,Math.floor(e.height||this.container.clientHeight||600)),s=typeof window<"u"&&window.devicePixelRatio||1,a=this.activeTier==="high-gpu"?Math.min(s,this.tierProfile.maxDpr):Math.min(s,this.swiftshaderMaxDpr);n===this.lastWidth&&o===this.lastHeight&&a===this.lastDpr||(this.lastWidth=n,this.lastHeight=o,this.lastDpr=a,this.renderer.setPixelRatio(a),this.renderer.setSize(n,o,!1),this.invalidateShadows(),this.camera.aspect=n/o,this.camera.updateProjectionMatrix(),this.onResizeCallback?.(n,o,a))}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0))}publishTelemetrySnapshot(){const e=Bo(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:Math.min(60,this.fpsEma),disposed:this.isDisposed,mode:"threejs"});return Oo(e),e}getWebGL2(){const e=this.renderer.getContext();return typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext||e&&typeof e.fenceSync=="function"?e:null}handleScrollBurst=()=>{this.scrollingUntilMs=performance.now()+240};handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&(window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0})),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const n=e[0];n&&(this.isInViewport=n.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(e){this.isDisposed||this.rafId!==null||this.paceTimerId!==null||(e>0?this.paceTimerId=window.setTimeout(()=>{this.paceTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&(this.rafId=requestAnimationFrame(this.tick))},e):this.rafId=requestAnimationFrame(this.tick))}tick=e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.frameCounter>=2&&e<this.scrollingUntilMs){this.lastTimestampMs=e;const d=Math.max(16,Math.ceil(this.scrollingUntilMs-e));this.scheduleNextFrame(this.activeTier==="balanced-swiftshader"?Math.min(this.swiftshaderMinFrameIntervalMs,Math.max(32,d)):0);return}const n=this.activeTier==="balanced-swiftshader"?this.getWebGL2():null;if(n&&this.pendingSync!==null){if(n.clientWaitSync(this.pendingSync,0,0)===n.TIMEOUT_EXPIRED){if(!(e-this.fenceIssuedAtMs>180)){this.scheduleNextFrame(48);return}n.deleteSync(this.pendingSync),this.pendingSync=null,this.scheduleNextFrame(Math.max(260,this.swiftshaderMinFrameIntervalMs*2));return}n.deleteSync(this.pendingSync),this.pendingSync=null}const o=e-this.lastTimestampMs;this.lastTimestampMs=e;const s=No(o*.001,.05);this.elapsedSec+=s,this.frameCallback?.(s,this.elapsedSec,this.scratch);const a=performance.now();this.renderer.render(this.scene,this.camera);const c=Math.max(.1,performance.now()-a);n&&(this.pendingSync=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0),this.fenceIssuedAtMs=e,n.flush()),this.frameCounter<=2?this.cpuRenderMsEma=c:this.cpuRenderMsEma=this.cpuRenderMsEma*.65+c*.35;const l=Math.max(.1,Math.round(this.cpuRenderMsEma*10)/10),r=Go(l);this.fpsEma=r,this.frameCounter+=1,(this.frameCounter<=6||this.frameCounter%8===0)&&(this.publishTelemetrySnapshot(),this.onFrameMetrics?.(r,l,this.activeTier));const i=this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2?this.swiftshaderMinFrameIntervalMs:0;this.scheduleNextFrame(i)};dispose(){if(this.isDisposed)return;this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.paceTimerId!==null&&(clearTimeout(this.paceTimerId),this.paceTimerId=null);const e=this.getWebGL2();e&&this.pendingSync!==null&&(e.deleteSync(this.pendingSync),this.pendingSync=null),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&(window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst)),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.registry.disposeAll(),this.scene.traverse(o=>{if(o instanceof S||o instanceof eo||o instanceof aa){o.geometry?.dispose();const s=Array.isArray(o.material)?o.material:[o.material];for(const a of s){if(!a)continue;const c=a;for(const l of ca){const r=c[l];r instanceof bt&&r.dispose()}a.dispose()}}}),this.renderer.dispose();const n=this.renderer.domElement;n.parentElement===this.container&&this.container.removeChild(n),this.publishTelemetrySnapshot()}}function Uo(t,e,n,o,s,a=16){s.set(t[0],t[1],t[2]);const c=e.position.distanceTo(s);s.project(e);const l=s.z>1||s.z<-1,r=(s.x*.5+.5)*n,i=(-s.y*.5+.5)*o,d=!l&&r>=-a&&r<=n+a&&i>=-a&&i<=o+a;return{x:r,y:i,visible:d,behindCamera:l,distanceM:c}}class Vo{scratch=new H;projectActivePin(e,n,o,s,a=224,c=62,l=12){if(!e)return null;const r=Uo(e.worldPos,n,o,s,this.scratch);if(!r.visible)return null;const i=Math.min(Math.max(r.x+14,l),Math.max(l,o-a-l)),d=Math.min(Math.max(r.y-c-12,l),Math.max(l,s-c-l));return{id:e.id,cardX:i,cardY:d,visible:!0,title:e.title,subtitle:e.subtitle,badge:e.badge}}}const Qo=`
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
`,Ko=`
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
    float safeQ = max(1.2, uSafetyFactorQ);
    #ifdef SW_FAST_TIER
      float invNdv = 1.0 - ndv;
      float fresnel = invNdv * invNdv;
      float coreDensity = ndv;
      // Halved helical filament octave on software rasterizer (single harmonic, no pow())
      float helicalPhase1 = vTheta * safeQ - vPhi + uTime * 2.1;
      float s1 = 0.5 + 0.5 * sin(helicalPhase1 * 4.0);
      float fluxBands = s1 * s1;
    #else
      float fresnel = pow(1.0 - ndv, 2.05);
      float coreDensity = pow(ndv, 1.15);
      // Exact q95 helical magnetic flux-surface striations
      float helicalPhase1 = vTheta * safeQ - vPhi + uTime * 2.1;
      float helicalPhase2 = vTheta * (safeQ * 1.5) - vPhi * 2.0 - uTime * 3.2;
      float filament1 = pow(0.5 + 0.5 * sin(helicalPhase1 * 4.0), 2.4);
      float filament2 = pow(0.5 + 0.5 * sin(helicalPhase2 * 3.0), 3.0);
      float fluxBands = filament1 * 0.65 + filament2 * 0.35;
    #endif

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
`;function qn(t={}){const e=(t.coreLayer??1)>=.65,n=new Se({transparent:!0,depthWrite:!1,blending:e?ao:Tt,side:Ne,defines:t.lowCostTier?{SW_FAST_TIER:1}:void 0,vertexShader:Qo,fragmentShader:Ko,uniforms:{uTime:{value:0},uSafetyFactorQ:{value:3},uKinkAmp:{value:.14},uElmAmp:{value:.12},uQuenchWave:{value:0},uTempNorm:{value:.72},uCoreLayer:{value:t.coreLayer??1},uOpacity:{value:t.opacity??(e?.86:.62)}}});return n.userData.tvtCustomShader=t.shaderTag??"TokamakMhdPlasmaGLSL",n}const qo=`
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
`,jo=`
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
`;function Yo(){const t=new Se({vertexShader:qo,fragmentShader:jo,uniforms:{uTime:{value:0},uDivertorHeat:{value:2.2},uLimitHeat:{value:10},uQuenchWave:{value:0},uKeyDir:{value:new H(.55,.78,.42).normalize()}}});return t.userData.tvtCustomShader="TungstenDivertorThermalGLSL",t}const Xo=`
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
`,$o=`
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
`;function on(t){const e=new Se({transparent:!0,depthWrite:!1,side:t.side??Ge,blending:Tt,vertexShader:Xo,fragmentShader:$o,uniforms:{uTime:{value:0},uFieldMode:{value:t.mode==="beam"?0:1},uPrimaryColor:{value:new K(t.primaryColorHex)},uAccentColor:{value:new K(t.accentColorHex)},uOpacity:{value:t.opacity??.72}}});return e.userData.tvtCustomShader=`VolumetricFieldGLSL:${t.mode}`,e}const Zo=`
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
`,Jo=`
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
`;function es(t={}){const e=new Se({side:Ge,vertexShader:Zo,fragmentShader:Jo,uniforms:{uBaseColor:{value:new K(t.baseColorHex??"#261f3a")},uRimColor:{value:new K(t.rimColorHex??"#ff9447")},uKeyDir:{value:new H(.55,.78,.42).normalize()}}});return e.userData.tvtCustomShader="CryostatPocheCutawayGLSL",e}const ts=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ns=`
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
`;function as(){const t=new Se({side:He,depthWrite:!1,vertexShader:ts,fragmentShader:ns,uniforms:{uZenithColor:{value:new K("#130d24")},uWallColor:{value:new K("#1d1530")},uRingColor:{value:new K("#9c78ff")},uInspectionBoost:{value:0}}});return t.userData.tvtCustomShader="BioshieldHallDomeGLSL",t}const U=3.15,yt=18,sn=54,Ce=Math.PI*.45,tt=Math.PI*1.5,jn=Ce+tt,Yn=Math.PI*.55,rn=Math.PI*1.5,os=Math.PI*.05;function xt(t,e,n,o,s,a,c,l=0,r=Math.PI*2){const i=(a+1)*(c+1),d=new Float32Array(i*3),h=new Float32Array(i*2),f=new Float32Array(i),M=new Float32Array(i),g=[],w=e*s,P=Math.asin(Math.min(.88,o));let b=0;for(let T=0;T<=a;T++){const v=T/a,E=l+v*r,C=Math.cos(E),y=Math.sin(E);for(let A=0;A<=c;A++){const I=A/c,ve=I*Math.PI*2,Ie=Math.sin(ve),q=t+w*Math.cos(ve+P*Ie);let Be=n*w*Ie;if(Ie<-.65){const ee=Math.pow((-Ie-.65)/.35,1.55);Be-=.14*w*ee}const L=b*3;d[L]=q*C,d[L+1]=Be,d[L+2]=q*y;const N=b*2;h[N]=v*6,h[N+1]=I*2,f[b]=E,M[b]=ve,b++}}const x=c+1;for(let T=0;T<a;T++)for(let v=0;v<c;v++){const E=T*x+v,C=(T+1)*x+v,y=(T+1)*x+(v+1),A=T*x+(v+1);g.push(E,C,A),g.push(C,y,A)}const k=new Ct;return k.setAttribute("position",new ce(d,3)),k.setAttribute("uv",new ce(h,2)),k.setAttribute("aPhi",new ce(f,1)),k.setAttribute("aTheta",new ce(M,1)),k.setIndex(g),k.computeVertexNormals(),k}function Xn(t,e,n,o,s,a,c,l=1){const r=[],i=e*1.44*l,d=n*1.14,h=Math.asin(Math.min(.85,o*1.08)),f=36;for(let g=0;g<f;g++){const w=g/f*Math.PI*2,P=Math.sin(w);let b=t+i*Math.cos(w+h*P);const x=Math.max(.92,t-i*.85);b<x&&(b=x);const k=d*i*P;r.push(new H(b,k,0))}const M=new ho(r,!0,"centripetal",.35);return new fo(M,a,s,c,!0)}function $n(t,e,n,o,s){const c=Math.asin(Math.min(.85,o)),l=Math.cos(s),r=Math.sin(s),i=1.18,d=1.34,h=new Float32Array(246),f=new Float32Array(164),M=[];for(let w=0;w<=40;w++){const P=w/40,b=P*Math.PI*2,x=Math.sin(b),k=Math.cos(b+c*x),T=t+e*i*k,v=n*e*i*x,E=t+e*d*k,C=n*e*d*x,y=w*2;h[y*3]=T*l,h[y*3+1]=v,h[y*3+2]=T*r,f[y*2]=P,f[y*2+1]=0,h[(y+1)*3]=E*l,h[(y+1)*3+1]=C,h[(y+1)*3+2]=E*r,f[(y+1)*2]=P,f[(y+1)*2+1]=1,w<40&&(M.push(y,y+1,y+2),M.push(y+1,y+3,y+2))}const g=new Ct;return g.setAttribute("position",new ce(h,3)),g.setAttribute("uv",new ce(f,2)),g.setIndex(M),g.computeVertexNormals(),g}function ss(t=!0){const e=new po;e.moveTo(-.52,.34),e.lineTo(-.36,-.22),e.lineTo(-.14,-.28),e.lineTo(0,-.08),e.lineTo(.14,-.28),e.lineTo(.38,-.22),e.lineTo(.54,.36),e.lineTo(.64,.3),e.lineTo(.46,-.34),e.lineTo(-.44,-.34),e.lineTo(-.62,.28),e.closePath();const n=new vo(e,{depth:.24,bevelEnabled:t,bevelSegments:1,steps:1,bevelSize:.02,bevelThickness:.02});return n.translate(0,0,-.12),n.computeVertexNormals(),n}function Zn(t,e,n,o,s,a,c){const l=[0,Math.PI*.5,Math.PI,Math.PI*1.5],r=Math.asin(Math.min(.85,s)),i=Math.max(2,Math.min(4.5,a)),d=Math.max(1.2,a),h=n*1.04;let f=0;for(let M=0;M<l.length;M++){const g=l[M];let w=0,P=0,b=0;for(let x=0;x<=c;x++){const T=x/c*Math.PI*2*i,v=g+T/d,E=Math.sin(v),C=e+h*Math.cos(v+r*E),y=C*Math.cos(T),A=o*h*E,I=C*Math.sin(T);x>0&&(t[f++]=w,t[f++]=P,t[f++]=b,t[f++]=y,t[f++]=A,t[f++]=I),w=y,P=A,b=I}}}function cn(t){switch(t){case"POLOIDAL":return{pos:new H(7.3,1.4,5.4),look:new H(1.55,-.15,1.15)};case"DIVERTOR":return{pos:new H(6.3,-.45,4.6),look:new H(2.1,-1.85,1.55)};case"NBI_TOP":return{pos:new H(4.8,10.6,6.2),look:new H(0,-.2,0)};case"HERO":default:return{pos:new H(8.9,4.7,6.6),look:new H(-.15,-.2,-.1)}}}const cs=({params:t,result:e,cameraPreset:n,visualMode:o,lightingPreset:s,cryostatCutaway:a,isPlaying:c,resetCameraToken:l,zoomStepToken:r=0,zoomStepDir:i=0,fpsRef:d,computeBadgeRef:h,onPickComponent:f,t:M})=>{const g=X.useRef(null),w=X.useRef(null),P=X.useRef(null),b=X.useRef(null),x=X.useRef(null),[k,T]=X.useState(!1),v=X.useRef(c);v.current=c;const E=X.useRef(f);E.current=f;const C=X.useRef(!1);X.useEffect(()=>{const A=typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null;if(!A)return;C.current=A.matches;const I=ve=>{C.current=ve.matches};return A.addEventListener?.("change",I),()=>A.removeEventListener?.("change",I)},[]);const y=X.useRef({params:t,result:e,cameraPreset:n,visualMode:o,lightingPreset:s,cryostatCutaway:a,resetCameraToken:l,zoomStepToken:r,zoomStepDir:i,wobbleCurrent:e.kinkWobbleAmplitude,quenchCurrent:o==="MGI_QUENCH"?1:0,elmCurrent:o==="ELM_INSTABILITY"?1:.14,dirty:!0,hoveredId:null,selectedId:"plasma"});return X.useEffect(()=>{y.current.params=t,y.current.result=e,y.current.cameraPreset=n,y.current.visualMode=o,y.current.lightingPreset=s,y.current.cryostatCutaway=a,y.current.resetCameraToken=l,y.current.zoomStepToken=r,y.current.zoomStepDir=i,y.current.dirty=!0},[t,e,n,o,s,a,l,r,i]),X.useEffect(()=>{const A=g.current;if(!A)return;const I=new Jn;I.background=new K(788756),I.fog=new gt(920089,.018);const ve=Math.max(300,A.clientWidth||960),Ie=Math.max(320,A.clientHeight||600),q=new oo(40,ve/Ie,.15,110),Be=cn(y.current.cameraPreset);q.position.copy(Be.pos);let L;try{L=new zo({container:A,scene:I,camera:q,hasRaycast:!0,swiftshaderMinFrameIntervalMs:130,swiftshaderMaxDpr:1,onFrameMetrics:(u,p,m)=>{if(d?.current){const V=m==="balanced-swiftshader"?"SW":"GPU";d.current.textContent=v.current?`${u} FPS · ${p.toFixed(1)}ms | ${V}`:`0 FPS · PAUSED | ${V}`}}})}catch{A.replaceChildren(),T(!0);return}const{renderer:N,registry:ee}=L,D=L.renderTier==="balanced-swiftshader",Oe=new Io(N);ee.track(Oe),Oe.applyToScene(I,1.08);const G=new so(q,N.domElement);G.enableDamping=!0,G.dampingFactor=.08,G.enableZoom=!1,G.minDistance=4.2,G.maxDistance=13.8,G.maxPolarAngle=Math.PI*.84,G.target.copy(Be.look),G.update();const mn=u=>{L.scratch.vec3A.copy(q.position).sub(G.target);const p=L.scratch.vec3A.length(),m=Math.min(13.8,Math.max(4.2,p*u));L.scratch.vec3A.setLength(m),q.position.copy(G.target).add(L.scratch.vec3A),G.update()},hn=u=>{(u.ctrlKey||u.metaKey||u.altKey)&&(u.preventDefault(),mn(u.deltaY>0?1.1:.91))};N.domElement.addEventListener("wheel",hn,{passive:!1});const te=new ro(12164351,1774633,.95);I.add(te);const W=new Zt(16180991,2.35);W.position.set(8.5,11.5,7.5),W.castShadow=!0,W.shadow.mapSize.set(L.tierProfile.shadowMapSize,L.tierProfile.shadowMapSize),W.shadow.camera.near=2,W.shadow.camera.far=30,W.shadow.camera.left=-9.5,W.shadow.camera.right=9.5,W.shadow.camera.top=9.5,W.shadow.camera.bottom=-9.5,W.shadow.bias=-8e-4,I.add(W);const le=new Zt(3725803,1.45);le.position.set(-9,5.5,-8.5),I.add(le);const ue=new Zt(16747586,.95);ue.position.set(5,-2.5,9),I.add(ue);const ke=Ro({size:256,repeatX:6,repeatY:2,registry:ee}),at=nn({preset:"fluted-copper-nb3sn",size:256,flutedRibs:14,repeatX:4,repeatY:1,registry:ee}),ot=nn({preset:"brushed-titanium",size:256,repeatX:3,repeatY:1.5,registry:ee}),de=nn({preset:"anodized-obsidian",size:256,repeatX:2,repeatY:2,registry:ee}),st=Eo({size:256,repeatX:4,repeatY:2,registry:ee}),ze=Fo({size:256,repeatX:4,repeatY:1,registry:ee}),rt=Do({size:256,repeatX:5,repeatY:5,registry:ee}),la=new Q({map:ke.map,normalMap:ke.normalMap,normalScale:new oe(.24,.24),roughnessMap:ke.roughnessMap,roughness:.88,metalness:.06,side:He}),fn=new Q({map:ke.map,normalMap:ke.normalMap,normalScale:new oe(.24,.24),roughnessMap:ke.roughnessMap,roughness:.85,metalness:.08}),Pt=new Q({map:at.map,normalMap:at.normalMap,normalScale:new oe(.24,.24),roughnessMap:at.roughnessMap,metalnessMap:at.metalnessMap,metalness:.92,roughness:.28}),Ae=new Q({map:ot.map,normalMap:ot.normalMap,normalScale:new oe(.22,.22),roughnessMap:ot.roughnessMap,metalnessMap:ot.metalnessMap,metalness:.86,roughness:.34,side:Ne}),se=new Q({map:de.map,normalMap:de.normalMap,normalScale:new oe(.22,.22),roughnessMap:de.roughnessMap,metalnessMap:de.metalnessMap,metalness:.84,roughness:.36}),ua=new Q({map:de.map,normalMap:de.normalMap,normalScale:new oe(.22,.22),roughnessMap:de.roughnessMap,metalnessMap:de.metalnessMap,metalness:.84,roughness:.38,side:He}),pn=new Q({map:st.map,normalMap:st.normalMap,normalScale:new oe(.26,.26),roughnessMap:st.roughnessMap,metalnessMap:st.metalnessMap,metalness:.78,roughness:.4,side:Ne}),da=new Q({map:ze.map,normalMap:ze.normalMap,normalScale:new oe(.2,.2),roughnessMap:ze.roughnessMap,metalnessMap:ze.metalnessMap,emissiveMap:ze.emissiveMap,emissive:new K(13149439),emissiveIntensity:.9,metalness:.5,roughness:.22,side:He}),ma=new Q({map:rt.map,normalMap:rt.normalMap,normalScale:new oe(.22,.22),roughnessMap:rt.roughnessMap,metalnessMap:rt.metalnessMap,metalness:.68,roughness:.46}),$=new Je;I.add($);const ne=as(),ha=new S(new ea(32,20,14),ne);$.add(ha);const St=new S(new J(16,16,14,40,1,!0),la);St.position.y=3.65,St.receiveShadow=!0,$.add(St);const It=new S(new fe(15.7,.52,8,40),fn);It.rotation.x=Math.PI/2,It.position.y=7.4,$.add(It);const kt=new S(new fe(14.9,.24,8,40),se);kt.rotation.x=Math.PI/2,kt.position.y=6.6,$.add(kt);const fa=new Q({color:15129855,emissive:13678847,emissiveIntensity:1.5,roughness:.2,metalness:.2}),At=new S(new fe(10.6,.1,6,40),fa);At.rotation.x=Math.PI/2,At.position.y=7.8,$.add(At);const pa=new _e(.75,12.6,.92),it=new pe(pa,fn,12);it.receiveShadow=!0;const Me=new oa,Re=new io,Ee=new H,Ue=new H(1,1,1),vn=new H(0,1,0);for(let u=0;u<12;u++){const p=u/12*Math.PI*2+.14;Ee.set(Math.cos(p)*15.4,2.95,Math.sin(p)*15.4),Re.setFromAxisAngle(vn,-p),Me.compose(Ee,Re,Ue),it.setMatrixAt(u,Me)}it.instanceMatrix.needsUpdate=!0,$.add(it);const Mn=new S(new J(14.9,14.9,2.1,32,1,!0,Math.PI*.72,Math.PI*1.1),da);Mn.position.y=3.8,$.add(Mn);const ct=new S(new Un(16.2,48),ma);ct.rotation.x=-Math.PI/2,ct.position.y=-3.35,ct.receiveShadow=!0,$.add(ct);const va=new Q({color:16747576,emissive:16738842,emissiveIntensity:.42,roughness:.45,metalness:.3}),Rt=new S(new Jt(6.18,6.42,64),va);Rt.rotation.x=-Math.PI/2,Rt.position.y=-3.33,$.add(Rt);const Ma=new na({color:328458,transparent:!0,opacity:.62,depthWrite:!1}),Et=new S(new Un(6.12,48),Ma);Et.rotation.x=-Math.PI/2,Et.position.y=-3.34,$.add(Et);const _=new Je;I.add(_);const me=[],Ft=es({baseColorHex:"#2a2240",rimColorHex:"#ff9240"}),re=5.95,lt=5.64,ut=6.62,dt=.02,mt=new S(new J(re,re,ut,36,1,!0,Yn,rn),Ae);mt.position.y=dt,mt.castShadow=!0,mt.receiveShadow=!0,_.add(mt);const gn=new S(new J(lt,lt,ut,D?28:36,1,!0,Yn,rn),ua);gn.position.y=dt,_.add(gn);for(const u of[-3.06,-1.35,1.45,3.22]){const p=new S(new fe(re+.08,.1,D?6:8,D?24:36,tt),se);p.rotation.x=Math.PI/2,p.rotation.z=Ce,p.position.y=u,_.add(p)}const ht=new S(new Jt(1.18,re+.06,36,1,os,rn),Ae);ht.rotation.x=-Math.PI/2,ht.position.y=3.33,ht.receiveShadow=!0,_.add(ht);const Dt=new S(new J(5.9,6.18,.34,44),se);Dt.position.y=-3.18,Dt.receiveShadow=!0,_.add(Dt);const ga=new ta(re-lt+.06,ut);for(const u of[Ce,jn]){const p=(re+lt)*.5,m=new S(ga,Ft);m.position.set(Math.cos(u)*p,dt,Math.sin(u)*p),m.rotation.y=-u,_.add(m)}const Ve=new Je,wn=new S(new J(re+.02,re+.02,ut,16,1,!0,Math.PI*.05,Math.PI*.5),Ae);wn.position.y=dt,Ve.add(wn);const Lt=new S(new Jt(1.18,re+.06,16,1,Math.PI*1.55,Math.PI*.5),Ae);Lt.rotation.x=-Math.PI/2,Lt.position.y=3.33,Ve.add(Lt),Ve.visible=!y.current.cryostatCutaway,_.add(Ve);const wa=Math.min(.45,Math.max(.24,t.minorRadiusM/t.majorRadiusM)),j=U*wa,yn=xt(U,j,t.elongation,t.triangularity,1.2,D?28:40,D?14:18,Ce,tt),ya=new S(yn,pn);if(_.add(ya),!D){const u=pn.clone();u.side=He;const p=new S(yn,u);_.add(p)}const xa=new S($n(U,j,t.elongation,t.triangularity,Ce),Ft),ba=new S($n(U,j,t.elongation,t.triangularity,jn),Ft);_.add(xa,ba);const Ta=Xn(U,j,t.elongation,t.triangularity,.11,D?24:36,D?6:8,1),ge=new pe(Ta,Pt,yt);ge.castShadow=!0,ge.receiveShadow=!0,ge.userData.pickId="tf_coils",me.push(ge),_.add(ge);const Ca=new Q({color:2546152,emissive:959942,emissiveIntensity:.95,metalness:.45,roughness:.22}),Pa=Xn(U,j,t.elongation*.97,t.triangularity,.028,D?20:28,D?4:5,.94),_t=new pe(Pa,Ca,yt);_.add(_t);const xn=u=>{for(let p=0;p<yt;p++){const m=p/yt*Math.PI*2,V=m>.16&&m<1.18,Z=u&&V?1e-4:1;Ee.set(0,0,0),Re.setFromAxisAngle(vn,-m),Ue.set(Z,Z,Z),Me.compose(Ee,Re,Ue),ge.setMatrixAt(p,Me),_t.setMatrixAt(p,Me)}ge.instanceMatrix.needsUpdate=!0,_t.instanceMatrix.needsUpdate=!0};xn(!1);const bn=new S(new J(.74,.74,5.7,24),se);bn.castShadow=!0,_.add(bn);const Tn=new fe(.81,.06,D?6:8,D?20:32);Tn.rotateX(Math.PI/2);const Nt=new pe(Tn,Pt,7);for(let u=0;u<7;u++)Ee.set(0,(u-3)*.72,0),Re.identity(),Ue.set(1,1,1),Me.compose(Ee,Re,Ue),Nt.setMatrixAt(u,Me);Nt.instanceMatrix.needsUpdate=!0,_.add(Nt);const Sa=[{r:2.35,y:2.75,tube:.09},{r:4.55,y:2.25,tube:.1},{r:5.32,y:1.05,tube:.11},{r:5.32,y:-1.05,tube:.11},{r:4.55,y:-2.25,tube:.1},{r:2.35,y:-2.75,tube:.09}];for(const u of Sa){const p=new S(new fe(u.r,u.tube,D?6:8,D?24:36,tt+.12),se);p.rotation.x=Math.PI/2,p.rotation.z=Ce-.06,p.position.y=u.y,_.add(p)}const Ht=new Q({color:2546152,emissive:440020,emissiveIntensity:1.1,metalness:.5,roughness:.2}),Ia=new fe(.48,.042,8,D?18:24),Gt=new pe(Ia,Ht,6),ka=new _e(.11,.14,.96),Wt=new pe(ka,se,6),Y=new co;for(let u=0;u<6;u++){const p=Ce+.16+u/5*(tt-.32);Y.position.set(Math.cos(p)*4.72,0,Math.sin(p)*4.72),Y.lookAt(0,0,0),Y.updateMatrix(),Gt.setMatrixAt(u,Y.matrix),Y.position.set(Math.cos(p)*5.18,0,Math.sin(p)*5.18),Y.lookAt(0,0,0),Y.updateMatrix(),Wt.setMatrixAt(u,Y.matrix)}Gt.instanceMatrix.needsUpdate=!0,Wt.instanceMatrix.needsUpdate=!0,_.add(Gt,Wt);const Qe=Yo(),Aa=ss(!D),Ke=new pe(Aa,Qe,sn);for(let u=0;u<sn;u++){const p=u/sn*Math.PI*2,m=U*.93;Y.position.set(Math.cos(p)*m,-2.02,Math.sin(p)*m),Y.rotation.set(0,-p,0),Y.scale.set(.85,.85,.85),Y.updateMatrix(),Ke.setMatrixAt(u,Y.matrix)}Ke.instanceMatrix.needsUpdate=!0,Ke.userData.pickId="divertor",me.push(Ke),_.add(Ke);const we=qn({coreLayer:1,opacity:.96,shaderTag:"TokamakMhdPlasmaGLSL",lowCostTier:D}),ye=qn({coreLayer:.3,opacity:.68,shaderTag:"TokamakMhdPlasmaGLSL",lowCostTier:D}),Bt=on({mode:"separatrix",primaryColorHex:"#9b6dff",accentColorHex:"#26d9e8",opacity:.28,side:D?Ne:Ge}),Ot=new S(xt(U,j,t.elongation,t.triangularity,.64,D?36:56,D?14:20),we),zt=new S(xt(U,j,t.elongation,t.triangularity,.98,D?40:60,D?16:22),ye);zt.userData.pickId="plasma",Ot.userData.pickId="plasma",me.push(zt,Ot);const Ra=new S(xt(U,j,t.elongation,t.triangularity,1.08,D?32:48,D?12:16),Bt);_.add(Ot,zt,Ra);const Ut=160,Vt=new Float32Array(4*Ut*2*3);Zn(Vt,U,j,t.elongation,t.triangularity,e.safetyFactorQ95,Ut);const Qt=new Ct;Qt.setAttribute("position",new ce(Vt,3));const Cn=new lo({color:3729663,transparent:!0,opacity:.78,blending:Tt}),Ea=new uo(Qt,Cn);_.add(Ea);const Fa=114*Math.PI/180,Fe=new Je;Fe.rotation.y=-Fa;const Pn=new S(new _e(.36,1.56,1.48),se);Pn.position.set(5.96,.05,0),Fe.add(Pn);const qe=new S(new _e(2.75,1.18,1.08),Ae);qe.position.set(7.35,.05,0),qe.castShadow=!0,qe.userData.pickId="nbi_port",me.push(qe),Fe.add(qe);const Sn=new S(new _e(.48,2.86,.88),se);Sn.position.set(7.85,-1.92,0),Fe.add(Sn);const Kt=on({mode:"beam",primaryColorHex:"#ff9b42",accentColorHex:"#f45d9b",opacity:.76,side:D?Ne:Ge}),qt=new S(new J(.18,.34,3.6,14,1,!0),Kt);qt.position.set(4.35,.05,0),qt.rotation.z=Math.PI/2,Fe.add(qt),_.add(Fe);const Da=-26*Math.PI/180,xe=new Je;xe.rotation.y=-Da;const In=new S(new _e(.3,1.02,1.02),se);In.position.set(5.94,1.52,0),xe.add(In);const je=new S(new J(.32,.4,1.18,18),Ae);je.position.set(6.34,1.66,0),je.rotation.z=Math.PI*.36,je.userData.pickId="mgi_valve",me.push(je),xe.add(je);const kn=new Q({color:2546152,emissive:2546152,emissiveIntensity:1.35,roughness:.2,metalness:.5}),Ye=new S(new fe(.44,.058,8,22),kn);Ye.rotation.y=Math.PI/2,Ye.position.set(6.05,1.54,0),Ye.userData.pickId="mgi_valve",me.push(Ye),xe.add(Ye);const ft=new S(new J(.24,.24,.94,14),Pt);ft.position.set(6.78,2.08,0),ft.userData.pickId="mgi_valve",me.push(ft),xe.add(ft);const jt=on({mode:"beam",primaryColorHex:"#14e8d2",accentColorHex:"#2ef2a4",opacity:0,side:D?Ne:Ge}),Xe=new S(new J(.78,.14,2.7,14,1,!0),jt);Xe.visible=!1,Xe.position.set(4.65,.92,0),Xe.rotation.z=Math.PI*.36,xe.add(Xe),_.add(xe);const De=D?320:2400,pt=ra(De,U,j*.88,539365893),$e=new Float32Array(De*3),ae=new Float32Array(De*3);for(let u=0;u<De;u++){const p=u*8;$e[u*3]=pt[p],$e[u*3+1]=pt[p+1]*t.elongation,$e[u*3+2]=pt[p+2];const m=u%3;m===0?(ae[u*3]=.96,ae[u*3+1]=.36,ae[u*3+2]=.62):m===1?(ae[u*3]=.68,ae[u*3+1]=.45,ae[u*3+2]=1):(ae[u*3]=.15,ae[u*3+1]=.88,ae[u*3+2]=.92)}const Yt=new Ct,An=new ce($e,3);Yt.setAttribute("position",An),Yt.setAttribute("color",new ce(ae,3));const La=new mo({size:.11,vertexColors:!0,transparent:!0,opacity:.9,blending:Tt,depthWrite:!1}),_a=new aa(Yt,La);_.add(_a);let Ze=null,Xt=!1;h?.current&&(h.current.textContent="WebGL2 · Fallback"),yo().then(async u=>{if(!Xt){if(u.backend==="webgpu"&&!D){const p=await dn.tryCreate(U,j*.88);if(Xt){p?.dispose();return}if(p){Ze=p,h?.current&&(h.current.textContent="WebGPU · 50K MHD");return}}h?.current&&(h.current.textContent=`WebGL2 · ${De} MHD`)}});const Na=new Vo,Ha=u=>{const p=y.current,m=p.result,V=p.params;switch(u){case"mgi_valve":return{id:u,worldPos:[5.71,2.35,-2.78],title:"Neon MGI / SPI Valve",subtitle:`Mode ${V.mitigationMode.replace(/_/g," ")} · Risk ${m.disruptionRiskScore.toFixed(0)}%`,badge:"CLICK TO QUENCH"};case"divertor":return{id:u,worldPos:[2.36,-1.96,1.72],title:"Tungsten Divertor (54x)",subtitle:`q_div ${m.divertorHeatLoadMwM2.toFixed(2)} / 10.0 MW/m^2 · X-Point`,badge:m.divertorHeatLoadMwM2>10?"OVER LIMIT":"NOMINAL"};case"nbi_port":return{id:u,worldPos:[-2.77,.95,6.21],title:"1 MeV D0 Neutral Beam",subtitle:`P_aux ${V.auxHeatingMw.toFixed(0)} MW · P_fus ${m.fusionPowerMw.toFixed(0)} MW`,badge:"NBI PORT"};case"tf_coils":return{id:u,worldPos:[3.5,2.35,-.75],title:"18x Nb3Sn D-Coils (4.5K)",subtitle:`B_T ${V.toroidalFieldT.toFixed(1)} T · q95 = ${m.safetyFactorQ95.toFixed(2)}`,badge:"SUPERCONDUCTOR"};case"plasma":default:return{id:"plasma",worldPos:[2.55,.58,1.85],title:"D-T Burning Plasma Core",subtitle:`Q=${m.energyGainQ.toFixed(2)} · T_i=${V.coreTempKev.toFixed(1)} keV · f_G=${m.greenwaldFraction.toFixed(2)}`,badge:m.mhdStabilityStatus.replace(/_/g," ")}}},Rn=u=>{const p=N.domElement.getBoundingClientRect();if(p.width<=0||p.height<=0)return null;L.scratch.vec2A.set((u.clientX-p.left)/p.width*2-1,-((u.clientY-p.top)/p.height)*2+1),L.scratch.raycaster.setFromCamera(L.scratch.vec2A,q);const m=L.scratch.raycaster.intersectObjects(me,!1);return m.length===0?null:m[0].object.userData.pickId??null};let En=0,Fn=0;const Dn=u=>{En=u.clientX,Fn=u.clientY},Ln=u=>{const p=Rn(u);y.current.hoveredId=p,N.domElement.style.cursor=p?"pointer":"grab"},_n=u=>{if(Math.hypot(u.clientX-En,u.clientY-Fn)>7)return;const p=Rn(u);p&&(y.current.selectedId=p,E.current?.(p))},Nn=()=>{y.current.hoveredId=null};N.domElement.addEventListener("pointerdown",Dn),N.domElement.addEventListener("pointermove",Ln),N.domElement.addEventListener("pointerup",_n),N.domElement.addEventListener("pointerleave",Nn);let vt=y.current.cameraPreset,Hn=y.current.resetCameraToken,Gn=y.current.zoomStepToken,Wn=e.safetyFactorQ95,Le=!1,be=cn(vt);G.addEventListener("start",()=>{Le=!1});const Bn=()=>{const u=y.current,p=u.result,m=u.params;Ve.visible=!u.cryostatCutaway,xn(u.cameraPreset==="POLOIDAL"||u.cameraPreset==="DIVERTOR"),u.lightingPreset==="HALL_INSPECTION"?(I.background=L.scratch.colorA.setHex(2630719),I.fog instanceof gt&&(I.fog.color.setHex(2893637),I.fog.density=.008),W.color.setHex(16777215),W.intensity=4.2,le.color.setHex(12901887),le.intensity=2.45,ue.color.setHex(16760954),ue.intensity=1.65,te.color.setHex(15266047),te.groundColor.setHex(4931942),te.intensity=2,Oe.applyToScene(I,1.52),N.toneMappingExposure=1.38,ne.uniforms.uZenithColor.value.set("#363058"),ne.uniforms.uWallColor.value.set("#4c4270"),ne.uniforms.uInspectionBoost.value=1):u.lightingPreset==="CRYO_QUENCH"?(I.background=L.scratch.colorA.setHex(399652),I.fog instanceof gt&&(I.fog.color.setHex(532526),I.fog.density=.015),W.color.setHex(9434879),W.intensity=2.95,le.color.setHex(2552e3),le.intensity=2.65,ue.color.setHex(3718648),ue.intensity=1.35,te.color.setHex(9106940),te.groundColor.setHex(862262),te.intensity=1.35,Oe.applyToScene(I,1.24),N.toneMappingExposure=1.22,ne.uniforms.uZenithColor.value.set("#082430"),ne.uniforms.uWallColor.value.set("#0d3444"),ne.uniforms.uInspectionBoost.value=.6):(I.background=L.scratch.colorA.setHex(788756),I.fog instanceof gt&&(I.fog.color.setHex(920089),I.fog.density=.017),W.color.setHex(16180991),W.intensity=2.45,le.color.setHex(3725803),le.intensity=1.55,ue.color.setHex(16747586),ue.intensity=1.05,te.color.setHex(12164351),te.groundColor.setHex(1774633),te.intensity=1.02,Oe.applyToScene(I,1.12),N.toneMappingExposure=1.15,ne.uniforms.uZenithColor.value.set("#130d24"),ne.uniforms.uWallColor.value.set("#1d1530"),ne.uniforms.uInspectionBoost.value=0),Math.abs(Wn-p.safetyFactorQ95)>.05&&(Wn=p.safetyFactorQ95,Zn(Vt,U,j,m.elongation,m.triangularity,p.safetyFactorQ95,Ut),Qt.getAttribute("position").needsUpdate=!0);const V=m.mitigationMode==="MAGNETIC_FEEDBACK"||m.mitigationMode==="HYBRID_AI_MGI";Ht.emissiveIntensity=V?1.4:.14,Ht.color.setHex(V?2546152:3880532);const Z=u.visualMode==="FLUX_SURFACES";Bt.uniforms.uOpacity.value=Z?.62:.18,Cn.opacity=Z?.98:.62,Qe.uniforms.uDivertorHeat.value=p.divertorHeatLoadMwM2,Qe.uniforms.uLimitHeat.value=p.divertorLimitMwM2,Kt.uniforms.uOpacity.value=Math.min(.9,.35+m.auxHeatingMw/100*.55);const Mt=Math.min(1,Math.max(.15,(m.coreTempKev-4)/22));we.uniforms.uSafetyFactorQ.value=p.safetyFactorQ95,ye.uniforms.uSafetyFactorQ.value=p.safetyFactorQ95,we.uniforms.uTempNorm.value=Mt,ye.uniforms.uTempNorm.value=Mt,L.invalidateShadows(),u.dirty=!1};Bn();let he=0;return L.start((u,p)=>{const m=y.current;(m.cameraPreset!==vt||m.resetCameraToken!==Hn)&&(vt=m.cameraPreset,Hn=m.resetCameraToken,be=cn(vt),D?(q.position.copy(be.pos),G.target.copy(be.look),Le=!1):Le=!0,m.dirty=!0),m.zoomStepToken!==Gn&&(Gn=m.zoomStepToken,Le=!1,mn(m.zoomStepDir>0?.85:1.18)),m.dirty&&Bn();const V=C.current?.18:1,Z=v.current?u*V:0;if(he+=Z,Le){const On=1-Math.exp(-5.4*u);q.position.lerp(be.pos,On),G.target.lerp(be.look,On),q.position.distanceTo(be.pos)<.04&&G.target.distanceTo(be.look)<.04&&(Le=!1)}G.update();const Mt=m.visualMode==="ELM_INSTABILITY"?Math.max(.65,m.result.kinkWobbleAmplitude):m.result.kinkWobbleAmplitude,Ga=m.visualMode==="ELM_INSTABILITY"?.95:m.result.disruptionRiskScore>45?.45:.1,Wa=m.visualMode==="MGI_QUENCH"||m.lightingPreset==="CRYO_QUENCH"||m.params.mitigationMode==="MGI_SHATTERED_PELLET"||m.params.mitigationMode==="HYBRID_AI_MGI"&&m.result.disruptionRiskScore>25,Ba=m.visualMode==="MGI_QUENCH"||m.lightingPreset==="CRYO_QUENCH"?1:Wa?.58:0;m.wobbleCurrent=an(m.wobbleCurrent,Mt,4.5,u),m.elmCurrent=an(m.elmCurrent,Ga,4.5,u),m.quenchCurrent=an(m.quenchCurrent,Ba,4.2,u),we.uniforms.uTime.value=he,we.uniforms.uKinkAmp.value=m.wobbleCurrent,we.uniforms.uElmAmp.value=m.elmCurrent,we.uniforms.uQuenchWave.value=m.quenchCurrent,ye.uniforms.uTime.value=he,ye.uniforms.uKinkAmp.value=m.wobbleCurrent,ye.uniforms.uElmAmp.value=m.elmCurrent,ye.uniforms.uQuenchWave.value=m.quenchCurrent,Qe.uniforms.uTime.value=he,Qe.uniforms.uQuenchWave.value=m.quenchCurrent,Bt.uniforms.uTime.value=he,Kt.uniforms.uTime.value=he,jt.uniforms.uTime.value=he,jt.uniforms.uOpacity.value=m.quenchCurrent*.85,Xe.visible=m.quenchCurrent>.01,kn.emissiveIntensity=.8+m.quenchCurrent*1.4+.25*Math.sin(he*4),Z>0&&(Ze&&Ze.dispatchStep({majorRadiusM:m.params.majorRadiusM,minorRadiusM:m.params.minorRadiusM,toroidalFieldT:m.params.toroidalFieldT,kinkPerturbation:m.wobbleCurrent},m.result.safetyFactorQ95,Z),Po(pt,De,{dt:Z,majorRadiusR0:U,minorRadiusA:j*.88,safetyFactorQ:m.result.safetyFactorQ95,toroidalOmega:.45*Math.max(1,m.params.toroidalFieldT),radialConfinement:Math.max(.97,1-m.wobbleCurrent*.02)},$e,m.params.elongation),An.needsUpdate=!0);const Oa=m.hoveredId??m.selectedId,za=A.clientWidth||960,Ua=A.clientHeight||600,Te=Na.projectActivePin(Ha(Oa),q,za,Ua);w.current&&(Te&&Te.visible?(w.current.style.opacity="1",w.current.style.transform=`translate3d(${Te.cardX.toFixed(0)}px, ${Te.cardY.toFixed(0)}px, 0)`,P.current&&(P.current.textContent=Te.title),b.current&&(b.current.textContent=Te.subtitle),x.current&&(x.current.textContent=Te.badge)):w.current.style.opacity="0")}),()=>{Xt=!0,Ze?.dispose(),Ze=null,N.domElement.removeEventListener("wheel",hn),N.domElement.removeEventListener("pointerdown",Dn),N.domElement.removeEventListener("pointermove",Ln),N.domElement.removeEventListener("pointerup",_n),N.domElement.removeEventListener("pointerleave",Nn),G.dispose(),L.dispose()}},[]),k?B.jsx("div",{className:"tokamak-fallback",role:"img","aria-label":M.sceneHud.fallbackTitle,children:B.jsxs("div",{className:"fallback-copy",children:[B.jsx("strong",{children:M.sceneHud.fallbackTitle}),B.jsx("span",{children:M.sceneHud.fallbackSub})]})}):B.jsxs("div",{className:"tokamak-canvas-shell",children:[B.jsx("div",{ref:g,className:"tokamak-canvas-mount"}),B.jsxs("div",{ref:w,className:"stage-callout-card","aria-live":"polite",children:[B.jsxs("div",{className:"callout-head",children:[B.jsx("div",{ref:P,className:"callout-title",children:"D-T Burning Plasma Core"}),B.jsx("span",{ref:x,className:"callout-badge",children:"MHD STABLE"})]}),B.jsxs("div",{ref:b,className:"callout-sub mono",children:["Q=",e.energyGainQ.toFixed(2)," | T_i=",t.coreTempKev.toFixed(1)," keV"]})]}),B.jsxs("div",{className:"tokamak-hud-bottom",children:[B.jsxs("span",{className:"hud-chip hud-chip-violet",children:[M.sceneHud.helicalPitch,": ",e.safetyFactorQ95.toFixed(2)]}),B.jsxs("span",{className:"hud-chip hud-chip-orange",children:["q_div: ",e.divertorHeatLoadMwM2.toFixed(2)," MW/m^2"]}),B.jsx("span",{className:"hud-chip hud-chip-cyan",children:M.sceneHud.coilsLabel}),B.jsx("span",{className:"hud-chip hud-chip-muted",children:M.sceneHud.dragHint})]})]})};export{cs as TokamakScene3D,cs as default};
