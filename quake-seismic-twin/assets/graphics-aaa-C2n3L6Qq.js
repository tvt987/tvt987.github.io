import{R as Yo,r as Z,j as B}from"./react-vendor-pcoHEaBX.js";import{P as Zo,F as zo,S as ho,a as ue,b as $e,C as R,B as uo,M as p,c as Mt,d as Ie,D as ot,T as Ft,e as no,R as io,U as ro,f as Ot,L as Nt,g as lo,h as Xt,N as Bt,V as O,i as Gt,A as wt,j as Ko,k as Xe,l as mo,W as jo,m as $o,n as qo,o as Qo,p as Fo,q as Jo,r as es,s as ts,t as os,u as ss,Q as po,v as Yt,E as as,w as ns,x as is,O as rs,I as ke,y as ls,G as pe,z as E,H as cs,J as lt,K as A,X as ae,Y as fo,Z as Qt,_ as Bo,$ as Kt,a0 as Qe,a1 as jt,a2 as $t,a3 as hs,a4 as ds,a5 as No,a6 as vo,a7 as us,a8 as wo,a9 as Mo,aa as ps,ab as bo,ac as ms}from"./three-vendor-BROhaZlw.js";const Jt={dawnToNoon:8.5,noonToGolden:16,goldenToNight:18.75},fs={dawn:6,noon:12.5,golden:17.25,night:20.5},vs={vernal:0,summer:21.5,autumnal:-2,winter:-21.5};function g(n){const e=n.replace("#",""),t=parseInt(e,16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function tt(n){const e=Math.round(qe(n.r)*255),t=Math.round(qe(n.g)*255),o=Math.round(qe(n.b)*255);return`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function qe(n){return n<0?0:n>1?1:n}function Lo(n){const e=qe(n);return e*e*(3-2*e)}function gt(n,e,t){return n+(e-n)*t}function it(n,e,t){return{r:n.r+(e.r-n.r)*t,g:n.g+(e.g-n.g)*t,b:n.b+(e.b-n.b)*t}}function ze(n,e,t){return e===n?t<n?0:1:Lo((t-n)/(e-n))}const vt=[{hour:4.5,zenith:g("#070d1c"),midSky:g("#0f1a33"),horizon:g("#1c2a48"),sun:g("#6c84b8"),ambientSky:g("#1a2a4c"),ambientGround:g("#111622"),cloudTint:g("#243352"),waterDeep:g("#06101f"),waterShallow:g("#112238"),sunIntensity:.12,hemiIntensity:.36,envIntensity:.72,exposure:.94,fogDensity:72e-5},{hour:6,zenith:g("#223868"),midSky:g("#676898"),horizon:g("#f0a173"),sun:g("#ffbe88"),ambientSky:g("#95a3cb"),ambientGround:g("#473b36"),cloudTint:g("#f6c3a4"),waterDeep:g("#11263d"),waterShallow:g("#24475e"),sunIntensity:2.15,hemiIntensity:.78,envIntensity:.92,exposure:1.04,fogDensity:58e-5},{hour:8.5,zenith:g("#1f5aa8"),midSky:g("#5d96d6"),horizon:g("#c8dff2"),sun:g("#fff0d6"),ambientSky:g("#a6c9ee"),ambientGround:g("#59564e"),cloudTint:g("#f6f8fc"),waterDeep:g("#0e3252"),waterShallow:g("#1f5c78"),sunIntensity:3.05,hemiIntensity:.96,envIntensity:1.02,exposure:1.06,fogDensity:44e-5},{hour:12.5,zenith:g("#1450a3"),midSky:g("#4c8fd8"),horizon:g("#c9e4f7"),sun:g("#fff9ee"),ambientSky:g("#b8d7f5"),ambientGround:g("#68645a"),cloudTint:g("#ffffff"),waterDeep:g("#0c385a"),waterShallow:g("#1c6985"),sunIntensity:3.55,hemiIntensity:1.08,envIntensity:1.12,exposure:1.05,fogDensity:38e-5},{hour:15.5,zenith:g("#0e4b96"),midSky:g("#3d86cf"),horizon:g("#c4def2"),sun:g("#fff2d6"),ambientSky:g("#b0d2f0"),ambientGround:g("#565b53"),cloudTint:g("#ffffff"),waterDeep:g("#073252"),waterShallow:g("#177291"),sunIntensity:3.85,hemiIntensity:1.02,envIntensity:1.12,exposure:1.07,fogDensity:42e-5},{hour:17.25,zenith:g("#23345e"),midSky:g("#7d566d"),horizon:g("#f39c55"),sun:g("#ffb464"),ambientSky:g("#c49888"),ambientGround:g("#503d32"),cloudTint:g("#ffc184"),waterDeep:g("#10243b"),waterShallow:g("#2b495f"),sunIntensity:2.95,hemiIntensity:.84,envIntensity:.98,exposure:1.12,fogDensity:54e-5},{hour:18.75,zenith:g("#0d1936"),midSky:g("#21315c"),horizon:g("#6f4f5c"),sun:g("#d87b56"),ambientSky:g("#465a8a"),ambientGround:g("#222129"),cloudTint:g("#7d5e72"),waterDeep:g("#091529"),waterShallow:g("#162c47"),sunIntensity:.68,hemiIntensity:.56,envIntensity:.82,exposure:1.04,fogDensity:66e-5},{hour:20.5,zenith:g("#050a18"),midSky:g("#0c1730"),horizon:g("#202f4d"),sun:g("#7b96cc"),ambientSky:g("#263a66"),ambientGround:g("#141720"),cloudTint:g("#223254"),waterDeep:g("#040c1a"),waterShallow:g("#0d1e36"),sunIntensity:.24,hemiIntensity:.44,envIntensity:.72,exposure:.98,fogDensity:74e-5},{hour:24,zenith:g("#050916"),midSky:g("#0a142a"),horizon:g("#192742"),sun:g("#6d88bf"),ambientSky:g("#1f3159"),ambientGround:g("#10131c"),cloudTint:g("#1d2c4a"),waterDeep:g("#040b17"),waterShallow:g("#0b1b30"),sunIntensity:.18,hemiIntensity:.38,envIntensity:.68,exposure:.95,fogDensity:76e-5}];function ws(n){return n<Jt.dawnToNoon?n<4.75?"night":"dawn":n<Jt.noonToGolden?"noon":n<Jt.goldenToNight?"golden":"night"}function So(n,e="vernal",t=10.77){const o=(n%24+24)%24;let s=vt[0],a=vt[vt.length-1];for(let j=0;j<vt.length-1;j++){const W=vt[j],ee=vt[j+1];if(o>=W.hour&&o<=ee.hour){s=W,a=ee;break}}const i=Math.max(a.hour-s.hour,1e-4),l=o<vt[0].hour?0:Lo((o-s.hour)/i),r=vs[e]*Math.PI/180,c=t*Math.PI/180,h=(o-12.15)*15*Math.PI/180,u=Math.sin(c)*Math.sin(r)+Math.cos(c)*Math.cos(r)*Math.cos(h),d=Math.max(-1,Math.min(1,u)),f=Math.asin(d),v=f*180/Math.PI,m=Math.max(Math.cos(f),1e-4),M=Math.max(-1,Math.min(1,(Math.sin(r)-Math.sin(c)*d)/(Math.cos(c)*m)));let S=Math.acos(M)*180/Math.PI;h>0&&(S=360-S);const w=S*Math.PI/180,y=Math.max(f,-12*Math.PI/180),b=Math.cos(y)*Math.sin(w),k=Math.sin(y),C=-Math.cos(y)*Math.cos(w),D=Math.hypot(b,k,C)||1,G=[b/D,k/D,C/D],T=w+Math.PI*.78,x=34*Math.PI/180,H=Math.cos(x)*Math.sin(T),I=Math.sin(x),K=-Math.cos(x)*Math.cos(T),N=Math.hypot(H,I,K)||1,z=[H/N,I/N,K/N],oe=qe((v+4)/72),he=ze(5.2,6.1,o)*(1-ze(6.8,8.2,o)),me=ze(15.6,17.2,o)*(1-ze(17.7,18.8,o)),Ge=qe(Math.max(he,me)),fe=ze(4.7,5.4,o)*(1-ze(5.7,6.4,o)),Me=ze(17.9,18.65,o)*(1-ze(19.1,20.1,o)),Re=qe(Math.max(fe,Me)),ne=qe(Math.max(1-ze(5.1,6.2,o),ze(18,19.6,o))),ie=qe(Math.max(1-ze(5.8,7.2,o),.18+.82*ze(16.2,18.9,o))),be=qe(Math.max(1-ze(4.8,5.7,o),ze(18.6,20.2,o))),Ee=qe(Math.max(1-ze(5,6.1,o),ze(17.6,19.5,o))),Pe=it(s.zenith,a.zenith,l),Ne=it(s.midSky,a.midSky,l),xe=it(s.horizon,a.horizon,l),Te=it(s.sun,a.sun,l),De=it(s.ambientSky,a.ambientSky,l),_=it(s.ambientGround,a.ambientGround,l),F=it(s.cloudTint,a.cloudTint,l),U=it(s.waterDeep,a.waterDeep,l),V=it(s.waterShallow,a.waterShallow,l),X=e==="summer"?.03:e==="winter"?-.03:0,Ce=gt(s.envIntensity,a.envIntensity,l)+X,re=Math.max(.65,Math.min(1.15,Ce)),Ue=gt(s.sunIntensity,a.sunIntensity,l),J=gt(.05,.72,ne),$=gt(s.hemiIntensity,a.hemiIntensity,l),se=gt(s.exposure,a.exposure,l),ye=gt(s.fogDensity,a.fogDensity,l),P=.55+.65*Ge+.35*ne;return{hours:o,season:e,activeKeyframe:ws(o),sunElevationDeg:v,sunAzimuthDeg:S,sunDirection:G,moonDirection:z,sunAltitudeFactor:oe,goldenFactor:Ge,blueHourFactor:Re,nightFactor:ne,interiorWarmthFactor:ie,starVisibility:be,cityGlowIntensity:Ee,sunIntensity:Ue,moonIntensity:J,hemiIntensity:$,envIntensity:re,exposure:se,fogDensity:ye,specularGlitterStrength:P,zenithColorHex:tt(Pe),midSkyColorHex:tt(Ne),horizonColorHex:tt(xe),fogColorHex:tt(xe),sunColorHex:tt(Te),moonColorHex:"#9bb8eb",ambientSkyHex:tt(De),ambientGroundHex:tt(_),cloudTintHex:tt(F),cityGlowColorHex:"#ff9d52",waterDeepHex:tt(U),waterShallowHex:tt(V)}}function Ms(n,e,t,o,s,a=.035){const i=new ho,l=[],r=new ue(48,32,20),c=new $e({side:uo,depthWrite:!1,uniforms:{uZenith:{value:new R(e)},uHorizon:{value:new R(t)},uGround:{value:new R(o)}},vertexShader:`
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
    `}),h=new p(r,c);i.add(h),l.push(r,c);const u=new Mt(1,1);l.push(u);for(const f of s){const v=new R(f.colorHex).multiplyScalar(f.intensity),m=new Ie({color:v,side:ot,toneMapped:!1}),M=new p(u,m);M.position.set(f.position[0],f.position[1],f.position[2]),M.scale.set(f.size[0],f.size[1],1),M.lookAt(f.lookAt[0],f.lookAt[1],f.lookAt[2]),i.add(M),l.push(m)}const d=n.fromScene(i,a);for(const f of l)f.dispose();return d}class bs{renderer;defaultSeason;targets={};lastKeyframe=null;lastShadowHours=null;lastShadowSeason=null;isDisposed=!1;constructor(e,t="vernal"){this.renderer=e,this.defaultSeason=t}ensureKeyframe(e,t=this.defaultSeason){const o=this.targets[e];if(o)return o;const s=new Zo(this.renderer);s.compileEquirectangularShader();const a=this.bakeKeyframe(s,e,t);return s.dispose(),this.targets[e]=a,a}bakeKeyframe(e,t,o){const s=So(fs[t],o),[a,i,l]=s.sunDirection,r=[a*24,Math.max(i*24,3.2),l*24],c=[];if(t==="night"){const[h,u,d]=s.moonDirection;c.push({position:[h*24,u*24,d*24],lookAt:[0,0,0],size:[7.5,7.5],colorHex:"#a8c6ff",intensity:3.4},{position:[-18,2.2,-16],lookAt:[0,2,0],size:[26,4.2],colorHex:"#ffab5e",intensity:1.55},{position:[18,2.4,-14],lookAt:[0,2,0],size:[22,3.6],colorHex:"#4f9eff",intensity:1.15},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182b54",intensity:.9})}else t==="golden"?c.push({position:r,lookAt:[0,0,0],size:[11,11],colorHex:"#ffba6b",intensity:5.2},{position:[r[0]*.9,3,r[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f5924d",intensity:1.85},{position:[-r[0],11,-r[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#6a82bd",intensity:1.15}):t==="dawn"?c.push({position:r,lookAt:[0,0,0],size:[10,10],colorHex:"#ffc794",intensity:4.4},{position:[r[0]*.85,3.2,r[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f0a67d",intensity:1.65},{position:[-r[0],12,-r[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#7e97d1",intensity:1.1}):c.push({position:r,lookAt:[0,0,0],size:[10,10],colorHex:"#fff9eb",intensity:4.9},{position:[0,24,0],lookAt:[0,0,0],size:[26,26],colorHex:"#b8dbfa",intensity:1.35},{position:[20,6,12],lookAt:[0,2,0],size:[24,8],colorHex:"#e6f1fa",intensity:1.1});return Ms(e,s.zenithColorHex,s.horizonColorHex,s.ambientGroundHex,c,.032)}getKeyframeTexture(e){return this.ensureKeyframe(e).texture}applyToScene(e,t,o,s="vernal",a){const i=So(o,s);if(!this.isDisposed&&this.lastKeyframe!==i.activeKeyframe&&(e.environment=this.ensureKeyframe(i.activeKeyframe,s).texture,this.lastKeyframe=i.activeKeyframe),e.environmentIntensity=i.envIntensity,t.toneMappingExposure=i.exposure,a){const l=a.sunDistance??180;if(a.sunLight){const[r,c,h]=i.sunDirection;a.sunLight.position.set(r*l,Math.max(c*l,12),h*l),a.sunLight.color.set(i.sunColorHex),a.sunLight.intensity=i.sunIntensity,!t.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-o)>.001||this.lastShadowSeason!==s)&&(t.shadowMap.needsUpdate=!0,this.lastShadowHours=o,this.lastShadowSeason=s)}if(a.moonLight){const[r,c,h]=i.moonDirection;a.moonLight.position.set(r*l,c*l,h*l),a.moonLight.color.set(i.moonColorHex),a.moonLight.intensity=i.moonIntensity}a.hemiLight&&(a.hemiLight.color.set(i.ambientSkyHex),a.hemiLight.groundColor.set(i.ambientGroundHex),a.hemiLight.intensity=i.hemiIntensity),a.fog&&(a.fog.color.set(i.fogColorHex),a.fog instanceof zo&&(a.fog.density=i.fogDensity))}return i}dispose(){if(!this.isDisposed){this.isDisposed=!0;for(const e of Object.values(this.targets))e?.dispose()}}}class Ss{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof Ft&&(this.trackedTextures+=1)),e}trackMany(e){for(const t of e)this.track(t)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function st(n,e,t,o){const s=(n%t+t)%t,a=(e%t+t)%t;let i=s*374761393+a*668265263+o*1442695041|0;return i=(i^i>>>13)*1274126177|0,i=i^i>>>16,(i>>>0)/4294967295}function xo(n){return n*n*n*(n*(n*6-15)+10)}function _o(n,e,t,o){const s=Math.max(1,Math.round(t)),a=n*s,i=e*s,l=Math.floor(a),r=Math.floor(i),c=xo(a-l),h=xo(i-r),u=st(l,r,s,o),d=st(l+1,r,s,o),f=st(l,r+1,s,o),v=st(l+1,r+1,s,o),m=u+(d-u)*c,M=f+(v-f)*c;return m+(M-m)*h}function ht(n,e,t,o,s,a=.5){let i=0,l=.5,r=0,c=t;for(let h=0;h<o;h++)i+=l*_o(n,e,c,s+h*97),r+=l,c*=2,l*=a;return r>0?i/r:0}function xs(n,e,t,o){const s=Math.max(1,Math.round(t)),a=n*s,i=e*s,l=Math.floor(a),r=Math.floor(i);let c=9,h=9,u=0;for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++){const v=l+f,m=r+d,M=st(v,m,s,o+17),S=st(v,m,s,o+53),w=v+M-a,y=m+S-i,b=Math.hypot(w,y);b<c?(h=c,c=b,u=st(v,m,s,o+131)):b<h&&(h=b)}return{f1:Math.min(1,c),f2MinusF1:Math.min(1,h-c),cellId:u}}function Q(n){const e=Math.round(n*255);return e<0?0:e>255?255:e}function at(n){return n<0?0:n>1?1:n}function Pt(n,e,t){return n+(e-n)*t}function je(n){return new Uint8Array(new ArrayBuffer(n*n*4))}function ys(n,e,t){const o=je(e),s=e-1,a=(e&s)===0,i=(l,r)=>{const c=a?l&s:(l%e+e)%e,h=a?r&s:(r%e+e)%e;return n[h*e+c]};for(let l=0;l<e;l++)for(let r=0;r<e;r++){const c=i(r-1,l-1),h=i(r,l-1),u=i(r+1,l-1),d=i(r-1,l),f=i(r+1,l),v=i(r-1,l+1),m=i(r,l+1),M=i(r+1,l+1),S=(u+2*f+M-(c+2*d+v))*t,w=(v+2*m+M-(c+2*h+u))*t,y=-S,b=-w,k=1,C=1/Math.hypot(y,b,k),D=(l*e+r)*4;o[D]=Q(y*C*.5+.5),o[D+1]=Q(b*C*.5+.5),o[D+2]=Q(k*C*.5+.5),o[D+3]=255}return o}function Rt(n,e,t,o,s){const a=new no(n,e,e,io,ro);return a.colorSpace=t,a.wrapS=Ot,a.wrapT=Ot,a.repeat.set(o,s),a.magFilter=Nt,a.minFilter=lo,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function qt(n,e,t,o,s,a,i,l,r=!1){const c=a.repeatX??1,h=a.repeatY??1,u=a.normalStrength??2.4,d=ys(o,e,u),f=Rt(t,e,Xt,c,h),v=Rt(d,e,Bt,c,h),m=Rt(s,e,Bt,c,h),M=i?Rt(i,e,Bt,c,h):void 0,S=l?Rt(l,e,Xt,c,h):void 0,w=[f,v,m];M&&w.push(M),S&&w.push(S),a.registry&&a.registry.trackMany(w);const y={id:n,size:e,map:f,normalMap:v,roughnessMap:m,metalnessMap:M,emissiveMap:S,heightData:r?o:void 0,setRepeat(b,k){for(const C of w)C.repeat.set(b,k);return y},dispose(){for(const b of w)b.dispose()}};return y}function gs(n={}){const e=n.size??512,t=n.seed??101,o=je(e),s=je(e),a=new Float32Array(e*e);for(let i=0;i<e;i++){const l=i/e;for(let r=0;r<e;r++){const c=r/e,h=ht(c,l,4,4,t,.55)*.18,u=.5+.35*Math.sin((l*14+h*10)*Math.PI*2)+.15*Math.sin((l*34-h*16)*Math.PI*2),d=ht(c,l,16,4,t+31,.52),f=xs(c*2,l*.65,18,t+73),v=f.f1<.14?(.14-f.f1)/.14:0,m=c*2%1,M=l*4%1,S=m<.008||M<.01?1:0,w=at(u*.65+d*.35),y=Pt(.76,.91,w)-v*.16-S*.18,b=Pt(.71,.87,w)-v*.15-S*.17,k=Pt(.62,.78,w)-v*.13-S*.15,C=at(.58+(w-.5)*.22-v*.42-S*.52),D=at(.42+(1-w)*.18+v*.28+S*.3),G=(i*e+r)*4;o[G]=Q(y),o[G+1]=Q(b),o[G+2]=Q(k),o[G+3]=255;const T=Q(D);s[G]=T,s[G+1]=T,s[G+2]=T,s[G+3]=255,a[i*e+r]=C}}return qt("italian-travertine",e,o,a,s,{normalStrength:2.2,...n})}function ks(n={}){const e=n.size??512,t=n.seed??202,o=je(e),s=je(e),a=new Float32Array(e*e),i=8;for(let l=0;l<e;l++){const r=l/e,c=Math.floor(r*i),h=r*i%1,u=st(c,3,64,t)*.08-.04,d=h<.025||h>.975?1:0;for(let f=0;f<e;f++){const v=f/e,m=ht(v,r,12,5,t+11,.55),M=ht(v,r,3,3,t+47,.5),S=ht(v*.5,r*4,8,3,t+89+c*7,.5),w=(v*2+.25)%1-.5,y=(r*4+.5)%1-.5,b=Math.hypot(w,y*.5),k=b<.032?1-b/.032:0,C=.52+u+(M-.5)*.14+(m-.5)*.12,D=at(C-d*.14-k*.22),G=at(.55+(m-.5)*.24+(S-.5)*.1-d*.35-k*.55),T=at(.68+(1-m)*.2+d*.12),x=(l*e+f)*4;o[x]=Q(D*.99),o[x+1]=Q(D*.98),o[x+2]=Q(D*.95),o[x+3]=255;const H=Q(T);s[x]=H,s[x+1]=H,s[x+2]=H,s[x+3]=255,a[l*e+f]=G}}return qt("architectural-concrete",e,o,a,s,{normalStrength:2.6,...n})}function eo(n={}){const e=n.size??512,t=n.seed??303,o=n.preset??"fluted-bronze",s=n.flutedRibs??(o==="fluted-bronze"?24:0),i={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[o],l=je(e),r=je(e),c=je(e),h=new Float32Array(e*e);for(let u=0;u<e;u++){const d=u/e;for(let f=0;f<e;f++){const v=f/e,m=ht(v*12,d*.35,8,4,t,.52),M=_o(v*48,d*1.5,4,t+41),S=s>0?.5+.5*Math.cos(v*s*Math.PI*2):.5,w=ht(v,d,4,3,t+83,.5),y=.86+m*.18+(S-.5)*.14-(1-w)*.06,b=(u*e+f)*4;l[b]=Q(i.base[0]*y),l[b+1]=Q(i.base[1]*y),l[b+2]=Q(i.base[2]*y),l[b+3]=255;const k=at(i.roughBase+(m-.5)*.14+(M-.5)*.08+(1-S)*.08),C=Q(k);r[b]=C,r[b+1]=C,r[b+2]=C,r[b+3]=255;const D=Q(at(i.metal-(1-w)*.08));c[b]=D,c[b+1]=D,c[b+2]=D,c[b+3]=255,h[u*e+f]=at(.45+S*.42+(m-.5)*.14)}}return qt(`brushed-metal-${o}`,e,l,h,r,{normalStrength:s>0?3.2:1.6,...n},c)}function Cs(n={}){const e=n.size??512,t=n.seed??404,o=n.cols??4,s=n.rows??4,a=n.includeEmissive??!0,i=je(e),l=je(e),r=je(e),c=a?je(e):void 0,h=new Float32Array(e*e);for(let u=0;u<e;u++){const d=u/e,f=Math.floor(d*s),v=d*s%1;for(let m=0;m<e;m++){const M=m/e,S=Math.floor(M*o),w=M*o%1,y=w<.055||w>.945,b=v<.045||v>.955,k=v<.2,C=y||b,D=ht(M,d,6,3,t+19,.45),T=st(S,f,Math.max(o,s),t+61)>.36?1:0,x=(u*e+m)*4;if(C){i[x]=Q(.16),i[x+1]=Q(.14),i[x+2]=Q(.12),i[x+3]=255;const H=Q(.32);l[x]=H,l[x+1]=H,l[x+2]=H,l[x+3]=255;const I=Q(.88);r[x]=I,r[x+1]=I,r[x+2]=I,r[x+3]=255,h[u*e+m]=.88}else if(k){i[x]=Q(.18+D*.05),i[x+1]=Q(.22+D*.05),i[x+2]=Q(.26+D*.05),i[x+3]=255;const H=Q(.24);l[x]=H,l[x+1]=H,l[x+2]=H,l[x+3]=255;const I=Q(.45);r[x]=I,r[x+1]=I,r[x+2]=I,r[x+3]=255,h[u*e+m]=.56}else{i[x]=Q(.11+D*.04),i[x+1]=Q(.18+D*.05),i[x+2]=Q(.24+D*.06),i[x+3]=255;const H=Q(.06+D*.04);l[x]=H,l[x+1]=H,l[x+2]=H,l[x+3]=255;const I=Q(.15);if(r[x]=I,r[x+1]=I,r[x+2]=I,r[x+3]=255,h[u*e+m]=.25+D*.04,c&&T){const K=at(.4+.6*((v-.2)/.75)),N=st(S+7,f+3,32,t+97);c[x]=Q(Pt(.95,1,N)*K*.85),c[x+1]=Q(Pt(.68,.86,N)*K*.85),c[x+2]=Q(Pt(.38,.65,N)*K*.85),c[x+3]=255}}c&&(C||k||!T)&&(c[x]=0,c[x+1]=0,c[x+2]=0,c[x+3]=255)}}return qt("curtain-wall-mullion",e,i,h,l,{normalStrength:3.4,...n},r,c)}const Ps=`
  uniform float uTime;
  uniform float uWaveScale;
  uniform float uWaveSpeed;

  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vDistToCam;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    float dist = length(cameraPosition - worldPos.xyz);
    vDistToCam = dist;

    // Gentle distance-damped Gerstner swell so horizon never detaches
    float damp = 1.0 / (1.0 + dist * 0.012);
    float t = uTime * uWaveSpeed;
    float s = uWaveScale;
    float w1 = sin(dot(worldPos.xz * s, vec2(0.82, 0.57)) * 1.15 + t * 1.35) * 0.065;
    float w2 = sin(dot(worldPos.xz * s, vec2(-0.48, 0.88)) * 1.85 - t * 1.65) * 0.04;
    worldPos.y += (w1 + w2) * damp;

    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,Ds=`
  uniform float uTime;
  uniform float uWaveScale;
  uniform float uWaveSpeed;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uMoonDirection;
  uniform vec3 uMoonColor;
  uniform float uNightFactor;
  uniform vec3 uHorizonColor;
  uniform vec3 uZenithColor;
  uniform vec3 uWaterDeepColor;
  uniform vec3 uWaterShallowColor;
  uniform float uSpecularGlitter;
  uniform float uFogDensity;
  uniform float uShorelineZ;
  uniform float uShorelineWidth;
  uniform int uReflectorCount;
  uniform vec4 uReflectors[12];
  uniform vec3 uReflectorColors[12];
  uniform vec4 uBoatPos[3];

  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vDistToCam;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  // Analytic 4-octave Gerstner wave gradient (zero 3x finite-difference FBM overhead on SwiftShader!)
  vec2 evaluateWaveGradient(vec2 xz, float t) {
    vec2 p = xz * uWaveScale;
    vec2 g = vec2(0.0);
    vec2 d1 = vec2(0.84, 0.54);
    g += d1 * (cos(dot(p, d1) * 1.4 + t * 1.45) * 0.28 * 1.4);
    vec2 d2 = vec2(-0.52, 0.85);
    g += d2 * (cos(dot(p, d2) * 2.3 - t * 1.85) * 0.19 * 2.3);
    vec2 d3 = vec2(0.28, -0.96);
    g += d3 * (cos(dot(p, d3) * 4.1 + t * 2.45) * 0.11 * 4.1);
    vec2 d4 = vec2(-0.91, -0.41);
    g += d4 * (cos(dot(p, d4) * 6.8 - t * 3.10) * 0.06 * 6.8);
    return g * uWaveScale;
  }

  float ggxSpecular(vec3 N, vec3 V, vec3 L, float rough) {
    vec3 H = normalize(V + L);
    float NdotH = max(dot(N, H), 0.0);
    float NdotL = max(dot(N, L), 0.0);
    float NdotV = max(dot(N, V), 0.001);
    float a = rough * rough;
    float a2 = a * a;
    float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
    float D = a2 / (3.14159265 * denom * denom + 1e-5);
    float k = (rough + 1.0) * (rough + 1.0) * 0.125;
    float G = (NdotV / (NdotV * (1.0 - k) + k)) * (NdotL / (NdotL * (1.0 - k) + k));
    return D * G * 0.25;
  }

  void main() {
    float t = uTime * uWaveSpeed;
    vec3 V = normalize(cameraPosition - vWorldPos);
    float distAtten = 1.0 / (1.0 + vDistToCam * 0.0075);

    vec2 waveGrad = evaluateWaveGradient(vWorldPos.xz, t);

    // Kelvin V-wakes from up to 3 moving waterbus/yachts
    float wakeFoam = 0.0;
    for (int i = 0; i < 3; i++) {
      vec4 boat = uBoatPos[i];
      if (boat.w > 0.01) {
        vec2 rel = vWorldPos.xz - boat.xy;
        float c = cos(boat.z);
        float s = sin(boat.z);
        // Local coordinates: along > 0 is behind the boat stern
        float along = -(rel.x * c + rel.y * s);
        float across = -rel.x * s + rel.y * c;
        if (along > 0.0 && along < 42.0) {
          float wedgeHalf = 0.85 + along * 0.353; // ~19.47 deg Kelvin half-angle
          float armDist = abs(abs(across) - wedgeHalf);
          float decay = exp(-along * 0.065) * boat.w;
          float crest = exp(-armDist * armDist * 0.95) * decay;
          float ripple = sin(along * 1.45 - armDist * 2.8 - uTime * 4.5);
          waveGrad += vec2(sign(across) * crest * ripple * 0.55, crest * ripple * 0.35);
          float sternTrail = exp(-(across * across) / (0.6 + along * 0.09)) * exp(-along * 0.12) * boat.w;
          wakeFoam = max(wakeFoam, clamp(crest * 0.85 + sternTrail * 0.95, 0.0, 1.0));
        }
      }
    }

    vec3 N = normalize(vec3(-waveGrad.x * 0.34 * distAtten, 1.0, -waveGrad.y * 0.34 * distAtten));
    float NdotV = max(dot(N, V), 0.001);

    // Grazing Schlick Fresnel (F0 = 0.02 for water)
    float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

    // Sky reflection gradient matched 1:1 with AtmosphericSkyGLSL
    vec3 R = reflect(-V, N);
    float rY = clamp(R.y, 0.0, 1.0);
    vec3 skyRefl = mix(uHorizonColor, uZenithColor, pow(rY, 0.58));

    // Analytic vertical tower/bridge/skyline reflection lobes uReflectors[12]
    vec3 skylineRefl = vec3(0.0);
    vec2 viewDirXZ = normalize(vWorldPos.xz - cameraPosition.xz + vec2(1e-5));
    for (int i = 0; i < 12; i++) {
      if (i >= uReflectorCount) break;
      vec4 ref = uReflectors[i];
      vec2 toRef = ref.xy - vWorldPos.xz;
      float fwd = dot(toRef, viewDirXZ);
      if (fwd > 1.0) {
        float lat = abs(toRef.x * (-viewDirXZ.y) + toRef.y * viewDirXZ.x);
        float wobble = (N.x * 5.2 + N.z * 3.8) * (0.4 + fwd * 0.012);
        float width = max(ref.z, 1.5) * (1.0 + fwd * 0.004);
        float horizLobe = exp(-pow((lat + wobble) / width, 2.0));
        float streakRange = max(ref.w * 28.0, 12.0);
        float vertLobe = exp(-fwd / streakRange) * smoothstep(0.0, 4.0, fwd);
        float shimmer = 0.65 + 0.35 * sin(vWorldPos.z * 0.9 + vWorldPos.x * 0.4 + uTime * 2.2 + float(i));
        skylineRefl += uReflectorColors[i] * horizLobe * vertLobe * shimmer * (0.35 + 0.95 * uNightFactor);
      }
    }

    // Water body absorption (shallow coastal / quay turquoise -> deep river indigo)
    float shoreDist = abs(vWorldPos.z - uShorelineZ);
    float shallowMask = 1.0 - smoothstep(0.0, max(uShorelineWidth * 3.5, 1.0), shoreDist);
    vec3 waterBody = mix(uWaterDeepColor, uWaterShallowColor, shallowMask * 0.65 + (1.0 - fresnel) * 0.2);

    // GGX sun & moon specular glitter path (single-pass HDR sparkle)
    vec3 sunDir = normalize(uSunDirection);
    float sunVis = smoothstep(-0.04, 0.06, sunDir.y);
    float sunTight = ggxSpecular(N, V, sunDir, 0.042);
    float sunBroad = ggxSpecular(N, V, sunDir, 0.16);
    vec3 sunGlitter = uSunColor * (sunTight * 1.45 + sunBroad * 0.55) * sunVis * uSpecularGlitter;

    vec3 moonDir = normalize(uMoonDirection);
    float moonTight = ggxSpecular(N, V, moonDir, 0.055);
    float moonBroad = ggxSpecular(N, V, moonDir, 0.18);
    vec3 moonGlitter = uMoonColor * (moonTight * 0.95 + moonBroad * 0.35) * uNightFactor * 0.9;

    // Shoreline quay & wake cellular lacy foam (fast 1-sample noise for SwiftShader)
    float foamNoise = vnoise(vWorldPos.xz * 0.45 + vec2(t * 0.25, -t * 0.18));
    float shoreBand = 1.0 - smoothstep(0.0, max(uShorelineWidth, 0.5), shoreDist);
    float shoreFoam = smoothstep(0.36, 0.72, shoreBand * (0.65 + foamNoise * 0.65));
    float totalFoam = clamp(max(shoreFoam * 0.72, wakeFoam * (0.55 + foamNoise * 0.55)), 0.0, 1.0);
    vec3 foamColor = mix(uHorizonColor * 0.62 + vec3(0.35), vec3(0.95, 0.96, 0.98), 0.55 - 0.35 * uNightFactor);

    vec3 color = mix(waterBody, skyRefl, clamp(fresnel * 1.12, 0.06, 0.96));
    color += skylineRefl * (0.35 + 0.65 * fresnel);
    color += sunGlitter + moonGlitter;
    color = mix(color, foamColor, totalFoam);

    // Horizon-matched atmospheric distance blend (eliminates fog horizon seams 100%)
    float fogFactor = 1.0 - exp(-pow(vDistToCam * uFogDensity, 1.45));
    color = mix(color, uHorizonColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function As(n={}){const e=[],t=[],o=n.reflectors??[];for(let i=0;i<12;i++){const l=o[i];l?(e.push(new Gt(l.x,l.z,l.width,l.heightWeight)),t.push(new R(l.colorHex))):(e.push(new Gt(0,0,1,0)),t.push(new R(0)))}const s=[new Gt(0,0,0,0),new Gt(0,0,0,0),new Gt(0,0,0,0)],a=new $e({vertexShader:Ps,fragmentShader:Ds,uniforms:{uTime:{value:0},uWaveScale:{value:n.waveScale??.22},uWaveSpeed:{value:n.waveSpeed??1},uSunDirection:{value:new O(-.85,.24,-.45).normalize()},uSunColor:{value:new R("#ffb464")},uMoonDirection:{value:new O(.55,.56,.62).normalize()},uMoonColor:{value:new R("#9bb8eb")},uNightFactor:{value:0},uHorizonColor:{value:new R("#f39c55")},uZenithColor:{value:new R("#23345e")},uWaterDeepColor:{value:new R("#10243b")},uWaterShallowColor:{value:new R("#2b495f")},uSpecularGlitter:{value:1.1},uFogDensity:{value:54e-5},uShorelineZ:{value:n.shorelineZ??0},uShorelineWidth:{value:n.shorelineWidth??3.5},uReflectorCount:{value:Math.min(o.length,12)},uReflectors:{value:e},uReflectorColors:{value:t},uBoatPos:{value:s}}});return a.userData.tvtCustomShader="WaterFresnelGLSL",a}function yo(n,e,t,o){const s=n.uniforms;if(s.uTime.value=t,s.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),s.uSunColor.value.set(e.sunColorHex),s.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),s.uMoonColor.value.set(e.moonColorHex),s.uNightFactor.value=e.nightFactor,s.uHorizonColor.value.set(e.horizonColorHex),s.uZenithColor.value.set(e.zenithColorHex),s.uWaterDeepColor.value.set(e.waterDeepHex),s.uWaterShallowColor.value.set(e.waterShallowHex),s.uSpecularGlitter.value=e.specularGlitterStrength,s.uFogDensity.value=e.fogDensity,o){const a=s.uBoatPos.value;for(let i=0;i<3;i++){const l=o[i];l?a[i].set(l[0],l[1],l[2],l[3]):a[i].set(0,0,0,0)}}}const Gs=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Rs=`
  uniform float uTime;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uMoonDirection;
  uniform vec3 uZenithColor;
  uniform vec3 uMidSkyColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uCloudTint;
  uniform vec3 uCityGlowColor;
  uniform float uCityGlowIntensity;
  uniform float uStarVisibility;
  uniform float uGoldenFactor;
  uniform float uCloudCoverage;

  varying vec3 vWorldDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm3(vec2 p) {
    float sum = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      sum += amp * vnoise(p);
      p = rot * p * 2.04;
      amp *= 0.5;
    }
    return sum;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = max(dir.y, 0.0);

    // 3-stop Rayleigh vertical sky dome
    vec3 lowToMid = mix(uHorizonColor, uMidSkyColor, smoothstep(0.0, 0.28, y));
    vec3 sky = mix(lowToMid, uZenithColor, smoothstep(0.18, 0.88, y));

    // Mie forward-scattering solar aureole (Henyey-Greenstein approximation)
    vec3 sunDir = normalize(uSunDirection);
    float sunVis = smoothstep(-0.08, 0.04, sunDir.y);
    float mu = max(dot(dir, sunDir), 0.0);
    float g = 0.78;
    float miePhase = (1.0 - g * g) / (4.0 * 3.14159265 * pow(max(1.0 + g * g - 2.0 * g * mu, 0.02), 1.5));
    float horizonBoost = 1.0 + uGoldenFactor * 1.35 * exp(-y * 5.0);
    sky += uSunColor * miePhase * 0.19 * horizonBoost * sunVis;

    // Crisp solar disc with soft corona halo (single-pass HDR glow)
    float sunDisc = smoothstep(0.9986, 0.99965, mu);
    float sunCorona = pow(mu, 96.0) * 0.75 + pow(mu, 16.0) * 0.22;
    sky += uSunColor * (sunDisc * 4.5 + sunCorona * (0.85 + uGoldenFactor * 0.6)) * sunVis;

    // Subtle lunar glow at night
    vec3 moonDir = normalize(uMoonDirection);
    float moonMu = max(dot(dir, moonDir), 0.0);
    float moonDisc = smoothstep(0.9992, 0.9998, moonMu);
    float moonHalo = pow(moonMu, 64.0) * 0.28;
    sky += vec3(0.75, 0.86, 1.0) * (moonDisc * 2.2 + moonHalo) * uStarVisibility;

    // 2-layer animated 3-octave FBM clouds with solar silver-lining (SwiftShader 60 FPS safe)
    if (dir.y > 0.015 && uCloudCoverage > 0.01) {
      vec2 cloudUv = dir.xz / (dir.y + 0.16);
      float layer1 = fbm3(cloudUv * 0.95 + vec2(uTime * 0.008, uTime * 0.004));
      float layer2 = fbm3(cloudUv * 2.15 - vec2(uTime * 0.013, -uTime * 0.006));
      float density = smoothstep(0.50 - uCloudCoverage * 0.18, 0.82, layer1 * 0.68 + layer2 * 0.32);
      float horizonFade = smoothstep(0.015, 0.18, dir.y);
      float silverLining = pow(mu, 7.0) * 0.65 * sunVis;
      vec3 cloudColor = uCloudTint * (0.85 + layer2 * 0.18) + uSunColor * silverLining;
      sky = mix(sky, cloudColor, density * horizonFade * 0.72 * uCloudCoverage);
    }

    // Crisp procedural starfield at night
    if (uStarVisibility > 0.02 && dir.y > 0.04) {
      vec2 starGrid = floor((dir.xz / (dir.y + 0.45)) * 185.0);
      float rnd = hash21(starGrid);
      if (rnd > 0.992) {
        float twinkle = 0.6 + 0.4 * sin(uTime * (2.5 + rnd * 6.0) + rnd * 62.8);
        float starAlpha = smoothstep(0.04, 0.32, dir.y) * uStarVisibility * twinkle;
        vec3 starTint = mix(vec3(0.82, 0.90, 1.0), vec3(1.0, 0.93, 0.82), fract(rnd * 17.3));
        sky += starTint * starAlpha * 1.45;
      }
    }

    // Metropolitan horizon skyglow band at blue-hour / night
    float cityBand = exp(-y * 13.5) * uCityGlowIntensity;
    float azMod = 0.72 + 0.28 * sin(atan(dir.z, dir.x) * 3.0 + 0.8);
    sky += uCityGlowColor * cityBand * azMod * 0.36;

    // Crisp Pacific marine gradient below horizon plane so distant ocean meets sky seamlessly
    if (dir.y < 0.0) {
      vec3 marineMist = mix(uHorizonColor, mix(uZenithColor, uHorizonColor, 0.42) * 0.72, clamp(-dir.y * 3.8, 0.0, 1.0));
      sky = marineMist;
    }

    gl_FragColor = vec4(sky, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Ts(n=.62){const e=new $e({side:uo,depthWrite:!1,vertexShader:Gs,fragmentShader:Rs,uniforms:{uTime:{value:0},uSunDirection:{value:new O(-.85,.24,-.45).normalize()},uSunColor:{value:new R("#ffb464")},uMoonDirection:{value:new O(.55,.56,.62).normalize()},uZenithColor:{value:new R("#23345e")},uMidSkyColor:{value:new R("#7d566d")},uHorizonColor:{value:new R("#f39c55")},uCloudTint:{value:new R("#ffc184")},uCityGlowColor:{value:new R("#ff9d52")},uCityGlowIntensity:{value:.15},uStarVisibility:{value:0},uGoldenFactor:{value:.9},uCloudCoverage:{value:n}}});return e.userData.tvtCustomShader="AtmosphericSkyGLSL",e}function go(n,e,t){const o=n.uniforms;o.uTime.value=t,o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),o.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),o.uZenithColor.value.set(e.zenithColorHex),o.uMidSkyColor.value.set(e.midSkyColorHex),o.uHorizonColor.value.set(e.horizonColorHex),o.uCloudTint.value.set(e.cloudTintHex),o.uCityGlowColor.value.set(e.cityGlowColorHex),o.uCityGlowIntensity.value=e.cityGlowIntensity,o.uStarVisibility.value=e.starVisibility,o.uGoldenFactor.value=e.goldenFactor}const Ws=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vViewTangent;

  void main() {
    vUv = uv;
    vec4 localPos = vec4(position, 1.0);
    vec3 localNormal = normal;
    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localNormal = mat3(instanceMatrix) * localNormal;
    #endif
    vec4 wp = modelMatrix * localPos;
    vWorldPos = wp.xyz;

    vec3 N = normalize(mat3(modelMatrix) * localNormal);
    vWorldNormal = N;

    // Deterministic architectural tangent basis (works without precomputed geometry tangents)
    vec3 refUp = abs(N.y) > 0.92 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 T = normalize(cross(refUp, N));
    vec3 B = cross(N, T);

    vec3 viewWorld = normalize(wp.xyz - cameraPosition);
    vViewTangent = vec3(dot(viewWorld, T), dot(viewWorld, B), dot(viewWorld, N));

    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Es=`
  uniform vec2 uGridScale;
  uniform float uRoomDepth;
  uniform float uSeed;
  uniform float uOccupancyRatio;
  uniform float uNightWarmth;
  uniform float uMullionWidth;
  uniform float uTransomWidth;
  uniform vec3 uMullionColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uZenithColor;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uOverlayTint;
  uniform float uOverlayStrength;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vViewTangent;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7) + uSeed * 0.13);
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }

  vec3 kelvinPalette(float t) {
    // 2700K cozy amber -> 3400K champagne -> 4500K crisp architectural white
    vec3 warm2700 = vec3(1.00, 0.72, 0.42);
    vec3 mid3400 = vec3(1.00, 0.85, 0.65);
    vec3 crisp4500 = vec3(0.92, 0.94, 1.00);
    return t < 0.5 ? mix(warm2700, mid3400, t * 2.0) : mix(mid3400, crisp4500, (t - 0.5) * 2.0);
  }

  void main() {
    vec2 scaled = vUv * uGridScale;
    vec2 roomId = floor(scaled);
    vec2 cellUv = fract(scaled);

    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = max(dot(N, V), 0.001);

    // Physical exterior curtain-wall mullions & slab spandrel band
    bool isMullion =
      cellUv.x < uMullionWidth ||
      cellUv.x > (1.0 - uMullionWidth) ||
      cellUv.y < uTransomWidth ||
      cellUv.y > (1.0 - uTransomWidth);
    bool isSpandrel = cellUv.y < 0.14;

    vec3 sunDir = normalize(uSunDirection);
    float diff = max(dot(N, sunDir), 0.0);

    // Schlick Fresnel F0 = 0.06 for architectural Low-E glass
    float fresnel = 0.06 + 0.94 * pow(1.0 - NdotV, 5.0);
    vec3 R = reflect(-V, N);
    vec3 envRefl = mix(uHorizonColor, uZenithColor, pow(clamp(R.y, 0.0, 1.0), 0.55));
    vec3 H = normalize(V + sunDir);
    float sunSpec = pow(max(dot(N, H), 0.0), 92.0) * smoothstep(-0.02, 0.08, sunDir.y);
    vec3 extReflection = envRefl * 0.92 + uSunColor * sunSpec * 1.4;

    vec3 finalCol = vec3(0.0);

    if (isMullion) {
      finalCol = uMullionColor * (0.38 + diff * 0.75) + uHorizonColor * 0.08;
    } else if (isSpandrel) {
      vec3 spandrelBase = vec3(0.09, 0.11, 0.14);
      finalCol = mix(spandrelBase, extReflection, clamp(fresnel * 0.85, 0.12, 0.78));
    } else {
      // Normalize UV inside clear glazing opening
      vec2 winUv = vec2(
        (cellUv.x - uMullionWidth) / max(1.0 - 2.0 * uMullionWidth, 0.01),
        (cellUv.y - 0.14) / max(0.86 - uTransomWidth, 0.01)
      );

      float rSeed1 = hash21(roomId);
      float rSeed2 = hash21(roomId + vec2(17.3, 41.7));
      float rSeed3 = hash21(roomId + vec2(83.1, 11.9));

      // Occupancy threshold responds organically to dusk/night progression
      float effectiveOcc = clamp(uOccupancyRatio * (0.35 + 0.85 * uNightWarmth), 0.08, 0.96);
      float roomLit = smoothstep(1.0 - effectiveOcc - 0.08, 1.0 - effectiveOcc + 0.08, rSeed1);
      vec3 lightKelvin = kelvinPalette(rSeed2);

      // Exact tangent-space ray-box 5-plane intersection
      vec3 rd = normalize(vViewTangent);
      // Ensure ray enters room along -Z in tangent space
      float rz = min(rd.z, -0.08);
      vec3 ro = vec3(winUv.x, winUv.y, 0.0);
      vec3 ray = vec3(rd.x, rd.y, rz);

      float tx = ray.x > 0.0 ? (1.0 - ro.x) / max(ray.x, 1e-4) : -ro.x / min(ray.x, -1e-4);
      float ty = ray.y > 0.0 ? (1.0 - ro.y) / max(ray.y, 1e-4) : -ro.y / min(ray.y, -1e-4);
      float tz = -uRoomDepth / ray.z;
      float tHit = min(min(tx, ty), tz);
      vec3 hit = ro + ray * tHit;
      float depthNorm = clamp(-hit.z / max(uRoomDepth, 0.01), 0.0, 1.0);

      vec3 interior = vec3(0.0);
      if (tz <= tx && tz <= ty) {
        // Back wall: travertine/plaster wash + framed art + sofa silhouette band
        float wallWash = 0.55 + 0.45 * smoothstep(0.0, 0.95, hit.y);
        vec3 wallBase = mix(vec3(0.24, 0.21, 0.18), vec3(0.42, 0.37, 0.31), rSeed3);
        float artFrame =
          step(0.32, hit.x) * step(hit.x, 0.68) * step(0.42, hit.y) * step(hit.y, 0.78);
        float sofaBand = 1.0 - smoothstep(0.18, 0.28, hit.y);
        wallBase = mix(wallBase, vec3(0.14, 0.13, 0.15), artFrame * 0.42);
        wallBase = mix(wallBase, vec3(0.11, 0.10, 0.09), sofaBand * 0.55);
        interior = wallBase * wallWash;
      } else if (ty <= tx && ty <= tz) {
        if (ray.y > 0.0) {
          // Ceiling: perimeter cove glow + 2 recessed warm architectural downlights
          float cove = smoothstep(0.36, 0.48, max(abs(hit.x - 0.5), abs(depthNorm - 0.5)));
          float d1 = length(vec2(hit.x - 0.30, depthNorm - 0.48));
          float d2 = length(vec2(hit.x - 0.70, depthNorm - 0.48));
          float downlights = smoothstep(0.13, 0.03, d1) + smoothstep(0.13, 0.03, d2);
          interior = vec3(0.36, 0.33, 0.30) + vec3(0.85) * (cove * 0.65 + downlights * 1.65);
        } else {
          // Floor: smoked oak planks + reflected overhead glow pool
          float centerPool = smoothstep(0.65, 0.1, length(vec2(hit.x - 0.5, depthNorm - 0.5)));
          interior = vec3(0.16, 0.12, 0.09) * (0.65 + centerPool * 0.75);
        }
      } else {
        // Left / right side walls with smooth light falloff
        float grad = 0.45 + 0.55 * hit.y;
        interior = vec3(0.28, 0.25, 0.22) * grad;
      }

      // Depth occlusion + seeded interior illumination intensity
      float depthAo = 1.0 - depthNorm * 0.38;
      float brightness = mix(0.14, 1.28 * (0.45 + 0.85 * uNightWarmth), roomLit);
      interior *= lightKelvin * brightness * depthAo;

      // Sheer architectural drapes framing window edges
      float drapeWidth = 0.08 + rSeed3 * 0.16;
      float drapeMask = smoothstep(drapeWidth, 0.0, winUv.x) + smoothstep(1.0 - drapeWidth, 1.0, winUv.x);
      float drapeFold = 0.78 + 0.22 * sin(winUv.x * 78.0);
      vec3 drapeCol = mix(vec3(0.18, 0.16, 0.15), lightKelvin * 0.62, roomLit * 0.65) * drapeFold;
      interior = mix(interior, drapeCol, clamp(drapeMask * 0.68, 0.0, 0.78));

      // Analytic interior overlay tint (lives behind glass mullions, never exterior neon brick!)
      if (uOverlayStrength > 0.001) {
        interior = mix(interior, uOverlayTint * (0.55 + 0.65 * (1.0 - depthNorm)), uOverlayStrength);
      }

      // Composite interior transmission + Schlick exterior reflection
      vec3 glassTint = vec3(0.84, 0.90, 0.95);
      finalCol = mix(interior * glassTint, extReflection, clamp(fresnel * (1.0 - roomLit * 0.28 * uNightWarmth), 0.06, 0.92));
    }

    gl_FragColor = vec4(finalCol, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function to(n={}){const e=new $e({vertexShader:Ws,fragmentShader:Es,uniforms:{uGridScale:{value:new Xe(n.gridCols??6,n.gridRows??12)},uRoomDepth:{value:n.roomDepth??.68},uSeed:{value:n.seed??42},uOccupancyRatio:{value:n.occupancyRatio??.68},uNightWarmth:{value:.72},uMullionWidth:{value:n.mullionWidth??.045},uTransomWidth:{value:n.transomWidth??.04},uMullionColor:{value:new R(n.mullionColorHex??"#2b241d")},uHorizonColor:{value:new R("#f39c55")},uZenithColor:{value:new R("#23345e")},uSunDirection:{value:new O(-.85,.24,-.45).normalize()},uSunColor:{value:new R("#ffb464")},uOverlayTint:{value:new R("#d4a853")},uOverlayStrength:{value:0}}});return e.userData.tvtCustomShader="InteriorParallaxGLSL",e}function Tt(n,e,t){const o=n.uniforms;o.uNightWarmth.value=e.interiorWarmthFactor,o.uHorizonColor.value.set(e.horizonColorHex),o.uZenithColor.value.set(e.zenithColorHex),o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),t&&(t.tintHex&&o.uOverlayTint.value.set(t.tintHex),t.strength!==void 0&&(o.uOverlayStrength.value=t.strength))}const Is={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},Hs=`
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
`,zs=`
  uniform float uTime;
  uniform int uFieldMode;
  uniform vec3 uPrimaryColor;
  uniform vec3 uAccentColor;
  uniform float uOpacity;
  uniform float uStressScale;
  uniform vec3 uPulseOrigin;
  uniform float uPulseRadius;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  // Perceptually smooth engineering Von Mises stress palette (sapphire -> teal -> amber -> crimson)
  vec3 vonMisesPalette(float t) {
    t = clamp(t, 0.0, 1.0);
    vec3 c0 = vec3(0.08, 0.24, 0.62);
    vec3 c1 = vec3(0.06, 0.68, 0.62);
    vec3 c2 = vec3(0.95, 0.72, 0.14);
    vec3 c3 = vec3(0.94, 0.16, 0.18);
    if (t < 0.35) return mix(c0, c1, t / 0.35);
    if (t < 0.72) return mix(c1, c2, (t - 0.35) / 0.37);
    return mix(c2, c3, (t - 0.72) / 0.28);
  }

  float hexLattice(vec2 p) {
    p *= 10.0;
    vec2 r = vec2(1.0, 1.7320508);
    vec2 h = r * 0.5;
    vec2 a = mod(p, r) - h;
    vec2 b = mod(p - h, r) - h;
    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
    float edge = max(abs(gv.x), dot(abs(gv), normalize(r)));
    return smoothstep(0.42, 0.49, edge);
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - abs(dot(N, V)), 2.4);

    vec3 col = uPrimaryColor;
    float alpha = uOpacity;

    if (uFieldMode == 0) {
      // Fresnel cyber / energy containment barrier with hex lattice & shockwave pulse
      float grid = hexLattice(vUv * 2.5);
      float distPulse = abs(length(vWorldPos - uPulseOrigin) - uPulseRadius);
      float shock = exp(-distPulse * distPulse * 1.4);
      float scan = 0.5 + 0.5 * sin(vWorldPos.y * 4.5 - uTime * 3.2);
      col = mix(uPrimaryColor, uAccentColor, fresnel * 0.75 + shock * 0.9);
      col *= 0.85 + grid * 0.95 + shock * 1.85;
      alpha = clamp((fresnel * 0.75 + grid * 0.25 + shock * 0.65 + scan * 0.08) * uOpacity, 0.06, 0.95);
    } else if (uFieldMode == 1) {
      // Von Mises FEA continuous stress field with pulsing yield iso-contours
      float stress = clamp(
        (0.5 + 0.5 * sin(vUv.x * 6.28318 + 0.6) * cos(vUv.y * 3.14159)) * uStressScale,
        0.0,
        1.0
      );
      float contour = smoothstep(0.88, 0.98, abs(sin(stress * 31.4159)));
      float yieldPulse = smoothstep(0.76, 0.96, stress) * (0.65 + 0.35 * sin(uTime * 5.2));
      col = vonMisesPalette(stress) + vec3(1.0, 0.94, 0.82) * (contour * 0.38 + yieldPulse * 0.45);
      alpha = clamp(uOpacity * (0.72 + fresnel * 0.28), 0.2, 1.0);
    } else if (uFieldMode == 2) {
      // Animated optical / CFD streamline velocity ribbon
      float flow = fract(vUv.x * 3.0 - uTime * 1.35);
      float head = smoothstep(0.0, 0.75, flow) * smoothstep(1.0, 0.84, flow);
      float edgeTaper = sin(vUv.y * 3.14159);
      col = mix(uPrimaryColor, uAccentColor, head) * (0.75 + head * 1.55);
      alpha = clamp(edgeTaper * (0.28 + head * 0.72) * uOpacity, 0.0, 0.95);
    } else {
      // Helical magnetic-confinement tokamak plasma filaments
      float helix1 = 0.5 + 0.5 * sin(vUv.x * 25.1327 + vUv.y * 12.566 - uTime * 3.6);
      float helix2 = 0.5 + 0.5 * sin(vUv.x * 37.699 - vUv.y * 18.849 + uTime * 4.8);
      float core = pow(helix1 * 0.6 + helix2 * 0.4, 1.6);
      col = mix(uPrimaryColor, uAccentColor, core) * (1.1 + core * 1.6 + fresnel * 0.8);
      alpha = clamp((0.35 + fresnel * 0.55 + core * 0.45) * uOpacity, 0.08, 0.96);
    }

    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function oo(n={}){const e=n.mode??"fresnel-barrier",t=n.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),o=new $e({transparent:!0,depthWrite:e==="von-mises-fea",side:ot,blending:t?wt:Ko,vertexShader:Hs,fragmentShader:zs,uniforms:{uTime:{value:0},uFieldMode:{value:Is[e]},uPrimaryColor:{value:new R(n.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new R(n.accentColorHex??"#f59e0b")},uOpacity:{value:n.opacity??.85},uStressScale:{value:n.stressScale??1},uPulseOrigin:{value:new O(0,0,0)},uPulseRadius:{value:0}}});return o.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,o}function so(n,e,t){const o=n.uniforms;o.uTime.value=e}const Fs={wavefield:0,shakemap:1,vs30:2,xray:3},Be=64,Ae=44,Oe=17.5,Lt=16.5;function Ut(n,e,t){let o=n*374761393+e*668265263+t*1442695041|0;return o=(o^o>>>13)*1274126177|0,o=o^o>>>16,(o>>>0)/4294967295}function ko(n){return n*n*n*(n*(n*6-15)+10)}function Uo(n,e,t){const o=Math.floor(n),s=Math.floor(e),a=ko(n-o),i=ko(e-s),l=Ut(o,s,t),r=Ut(o+1,s,t),c=Ut(o,s+1,t),h=Ut(o+1,s+1,t);return l+(r-l)*a+(c-l)*i+(l-r-c+h)*a*i}function It(n,e,t,o){let s=0,a=.5,i=0,l=1;for(let r=0;r<t;r++)s+=a*Uo(n*l,e*l,o+r*79),i+=a,l*=2.02,a*=.5;return i>0?s/i:0}function ct(n,e,t){const o=e-n;if(Math.abs(o)<1e-6)return t>=e?1:0;const s=Math.max(0,Math.min(1,(t-n)/o));return s*s*(3-2*s)}function We(n,e){const t=Lt+Math.sin(e*.14+.4)*1.4+Math.cos(e*.08-.9)*.8;if(n>t){const m=n-t,M=ct(0,7.5,m)*2.55,S=(It(n*.18,e*.18,2,311)-.5)*.25;return .72-M+S}const o=t-n,a=.72+ct(0,1.35,o)*.42,i=ct(-6.5,-24,n),l=It(n*.075+4.2,e*.075-1.8,4,107),r=1-Math.abs(It(n*.11-2.1,e*.11+3.4,3,219)*2-1),c=i*(1.2+l*3.6+r*r*2.45),u=ct(-12.5,-21,e)*ct(2,-14,n)*(1.1+l*2.1),d=Math.hypot((n-8.4)*.13,(e-.6)*.095),f=ct(.75,1.55,d),v=(It(n*.16,e*.16,2,419)-.5)*.22*f;return a+c+u+v}function Vo(n,e){const t=Lt+Math.sin(e*.14+.4)*1.4+Math.cos(e*.08-.9)*.8,o=ct(-16,-4.5,n),s=1-.25*ct(t,t+10,n),a=.82+.18*Math.exp(-Math.pow((n-6)/14,2)-Math.pow((e+1)/16,2));return Math.max(.05,Math.min(1,o*s*a))}function Bs(n=256,e){const t=new Uint8Array(new ArrayBuffer(n*n*4)),o=Ae*.5,s=n+2,a=new Float32Array(s*s),i=Be/Math.max(1,n-1),l=Ae/Math.max(1,n-1);for(let d=0;d<s;d++){const v=(.5-(d-1)/Math.max(1,n-1))*Ae;for(let m=0;m<s;m++){const S=((m-1)/Math.max(1,n-1)-.5)*Be;a[d*s+m]=We(S,v)}}for(let d=0;d<n;d++){const v=(.5-d/(n-1))*Ae,m=d+1;for(let M=0;M<n;M++){const w=(M/(n-1)-.5)*Be,y=M+1,b=a[m*s+y],k=a[m*s+y+1]-a[m*s+y-1],C=a[(m+1)*s+y]-a[(m-1)*s+y],D=Math.min(1,Math.hypot(k/(2*i),C/(2*l))*1.35),G=Vo(w,v);let T=0;const x=w>-8.5&&w<Lt-.6,H=Math.abs(v)<o-2.2;if(x&&H&&b>.92&&D<.22){const N=Math.abs((w+24)%4.5-2.25),z=Math.abs((v+24)%4.5-2.25),oe=N>1.92||z>1.92;T=w>Lt-2.4?.95:oe?.72:.42}const I=Math.max(0,Math.min(1,(b+2.2)/9.2)),K=(d*n+M)*4;t[K]=Math.round(I*255),t[K+1]=Math.round(D*255),t[K+2]=Math.round(G*255),t[K+3]=Math.round(T*255)}}const r=new no(t,n,n,io,ro);r.colorSpace=Bt,r.wrapS=mo,r.wrapT=mo,r.magFilter=Nt,r.minFilter=lo,r.generateMipmaps=!0,r.needsUpdate=!0;const c=new Uint8Array(new ArrayBuffer(n*n*4)),h=new Float32Array(n*n);for(let d=0;d<n;d++){const f=d/(n-1);for(let v=0;v<n;v++){const m=v/(n-1),M=It(m*6+1.3,f*6-2.7,3,701),S=1-Math.abs(Uo(m*11,f*11,733)*2-1);h[d*n+v]=Math.max(0,Math.min(1,M*.62+S*S*.38))}}for(let d=0;d<n;d++){const f=Math.min(n-1,d+1);for(let v=0;v<n;v++){const m=Math.min(n-1,v+1),M=h[d*n+v],S=h[d*n+m]-M,w=h[f*n+v]-M,y=Math.max(0,Math.min(1,Math.hypot(S,w)*(n*.12))),b=(d*n+v)*4;c[b]=Math.round(M*255),c[b+1]=Math.round(y*255),c[b+2]=Math.round(Math.max(0,Math.min(1,(M-.58)*2.5))*255),c[b+3]=255}}const u=new no(c,n,n,io,ro);return u.colorSpace=Bt,u.wrapS=Ot,u.wrapT=Ot,u.magFilter=Nt,u.minFilter=lo,u.generateMipmaps=!0,u.needsUpdate=!0,e&&e.trackMany([r,u]),{terrainDataTex:r,headlandDataTex:u}}const Ns=`
  uniform float uElapsed;
  uniform vec3 uHypocenter;
  uniform float uVpWorld;
  uniform float uVsWorld;
  uniform float uWaveAmp;
  uniform float uVs30Amp;
  uniform vec2 uBlockHalfSize;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vPWave;
  varying float vSWave;
  varying float vDistHyp;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);

    // Keep outer cutaway perimeter 100% watertight against side cliff faces
    vec2 edgeDist = uBlockHalfSize - abs(position.xz);
    float edgeFade = smoothstep(0.0, 2.0, min(edgeDist.x, edgeDist.y));

    // Smooth analytic basin softness for vertex displacement (alluvial plain amplifies ringing)
    float basinSoft = smoothstep(-16.0, -4.0, position.x) * (1.0 - 0.35 * smoothstep(15.5, 24.0, position.x));
    float ampFactor = 1.0 + basinSoft * max(0.0, uVs30Amp - 0.85) * 1.15;

    float dHyp = length(wp.xyz - uHypocenter);
    vDistHyp = dHyp;

    float pRadius = max(0.01, uElapsed * uVpWorld);
    float sRadius = max(0.01, uElapsed * uVsWorld);

    // Compressional P-wave leading front
    float pDelta = pRadius - dHyp;
    float pEnv = pDelta > 0.0 ? (1.0 - exp(-pDelta * 0.95)) * exp(-pDelta * 0.16) : 0.0;
    float pPulse = pEnv * sin(pDelta * 2.1);

    // Transverse destructive S-wave shear packet with alluvial basin ringing
    float sDelta = sRadius - dHyp;
    float sDecay = mix(0.11, 0.055, basinSoft);
    float sEnv = sDelta > 0.0 ? (1.0 - exp(-sDelta * 0.72)) * exp(-sDelta * sDecay) : 0.0;
    float sPulse = sEnv * sin(sDelta * 1.35 + 0.45);

    vPWave = clamp(pEnv * (0.55 + 0.45 * abs(sin(pDelta * 2.1))), 0.0, 1.0);
    vSWave = clamp(sEnv * (0.55 + 0.45 * abs(sin(sDelta * 1.35))) * ampFactor, 0.0, 1.4);

    // Flatten S-wave vertical displacement slightly over paved urban plaza so streets stay crisp
    float urbanFlatten = 1.0 - 0.62 * smoothstep(-7.0, 2.0, position.x) * (1.0 - smoothstep(14.5, 18.0, position.x));
    float dispY = (pPulse * 0.14 + sPulse * 0.34 * ampFactor) * uWaveAmp * edgeFade * urbanFlatten;
    wp.y += dispY;

    // Slight normal tilt coupled to S-wave gradient for crisp specular ripple glint
    vec3 nWorld = normalize(mat3(modelMatrix) * normal);
    vec2 radialDir = normalize(wp.xz - uHypocenter.xz + vec2(1e-4));
    float slopeKick = sEnv * cos(sDelta * 1.35) * uWaveAmp * 0.24 * edgeFade;
    vWorldNormal = normalize(nWorld + vec3(radialDir.x * slopeKick, 0.0, radialDir.y * slopeKick));
    vWorldPos = wp.xyz;

    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ls=`
  uniform sampler2D uTerrainData;
  uniform float uElapsed;
  uniform vec3 uHypocenter;
  uniform vec2 uStationXZ;
  uniform float uVpWorld;
  uniform float uVsWorld;
  uniform float uVs30Amp;
  uniform float uMmiPeak;
  uniform float uFaultStrikeRad;
  uniform float uFaultHalfLen;
  uniform int uOverlayMode;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uAmbientSky;
  uniform vec3 uAmbientGround;
  uniform vec3 uHorizonColor;
  uniform float uFogDensity;
  uniform float uNightFactor;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying float vPWave;
  varying float vSWave;
  varying float vDistHyp;

  vec3 shakeMapPalette(float mmiNorm) {
    float t = clamp(mmiNorm, 0.0, 1.0);
    vec3 c1 = vec3(0.08, 0.56, 0.56); // MMI III-IV teal
    vec3 c2 = vec3(0.92, 0.78, 0.16); // MMI V-VI gold
    vec3 c3 = vec3(0.95, 0.44, 0.10); // MMI VII orange
    vec3 c4 = vec3(0.88, 0.11, 0.28); // MMI VIII-X crimson
    if (t < 0.35) return mix(c1, c2, t / 0.35);
    if (t < 0.68) return mix(c2, c3, (t - 0.35) / 0.33);
    return mix(c3, c4, (t - 0.68) / 0.32);
  }

  void main() {
    vec4 data = texture2D(uTerrainData, vUv);
    float elevNorm = data.r;
    float slope = data.g;
    float softness = data.b;
    float urban = data.a;

    // 1. Physically Calibrated Linear-Space Pacific Coastal Albedos (zero washed-out chalky sRGB!)
    vec3 seabedCol = vec3(0.015, 0.055, 0.095);
    vec3 sandCoast = vec3(0.38, 0.32, 0.21);
    vec3 alluvialPark = vec3(0.068, 0.165, 0.072);
    vec3 hillForest = vec3(0.046, 0.125, 0.052);
    vec3 highRidge = vec3(0.14, 0.185, 0.088);
    vec3 graniteCliff = vec3(0.21, 0.195, 0.165);

    vec3 baseCol = mix(seabedCol, sandCoast, smoothstep(0.16, 0.26, elevNorm));
    baseCol = mix(baseCol, alluvialPark, smoothstep(0.25, 0.33, elevNorm));
    baseCol = mix(baseCol, hillForest, smoothstep(0.35, 0.58, elevNorm));
    baseCol = mix(baseCol, highRidge, smoothstep(0.66, 0.90, elevNorm));
    baseCol = mix(baseCol, graniteCliff, smoothstep(0.24, 0.62, slope));

    // Crisp coastal urban grid & architectural travertine harbor promenade (linear space)
    if (urban > 0.1) {
      vec3 urbanBlock = vec3(0.24, 0.265, 0.285);
      vec3 asphaltRoad = vec3(0.058, 0.068, 0.082);
      vec3 seawallDeck = vec3(0.36, 0.35, 0.32);
      vec3 cityCol = urban > 0.85 ? seawallDeck : (urban > 0.60 ? asphaltRoad : urbanBlock);
      baseCol = mix(baseCol, cityCol, smoothstep(0.15, 0.45, urban));
    }

    // Subtle topographic contour hairlines on foothills
    float contourWave = abs(fract(elevNorm * 14.0) - 0.5);
    float contourLine = (1.0 - smoothstep(0.0, 0.04, contourWave)) * smoothstep(0.36, 0.46, elevNorm);
    baseCol = mix(baseCol, baseCol * 0.78, contourLine * 0.35);

    // Surface fault rupture scar trace projected from hypocenter
    vec2 fRel = vWorldPos.xz - uHypocenter.xz;
    vec2 fDir = vec2(sin(uFaultStrikeRad), cos(uFaultStrikeRad));
    float alongF = dot(fRel, fDir);
    float acrossF = abs(fRel.x * (-fDir.y) + fRel.y * fDir.x);
    float faultMask =
      exp(-acrossF * acrossF * 2.8) * (1.0 - smoothstep(uFaultHalfLen - 1.5, uFaultHalfLen + 1.5, abs(alongF)));
    vec3 faultGlow = vec3(1.0, 0.44, 0.08) * faultMask * (0.62 + 0.38 * sin(uElapsed * 4.0 - abs(alongF) * 0.5));

    // 2. Crisp Physically Lit Shading synced to SkyDiurnalPMREM
    vec3 N = normalize(vWorldNormal);
    vec3 L = normalize(uSunDirection);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotL = max(dot(N, L), 0.0);
    float hemi = 0.5 + 0.5 * N.y;
    vec3 ambient = mix(uAmbientGround, uAmbientSky, hemi) * (0.38 + 0.20 * (1.0 - uNightFactor));
    vec3 H = normalize(V + L);
    float spec = pow(max(dot(N, H), 0.0), 46.0) * (urban > 0.5 ? 0.18 : 0.04) * smoothstep(-0.02, 0.08, L.y);

    vec3 lit = baseCol * (ambient + uSunColor * NdotL * (0.88 - 0.52 * uNightFactor)) + uSunColor * spec;

    // Night coastal urban streetlamp glow on roads
    if (uNightFactor > 0.05 && urban > 0.60 && urban < 0.85) {
      lit += vec3(1.0, 0.62, 0.22) * uNightFactor * 0.24;
    }

    // 3. Crisp Ground-Hugging Radial P-Wave (Cyan) & S-Wave (Amber) Rings — zero chalky pink plaza wash!
    float pRadius = max(0.01, uElapsed * uVpWorld);
    float sRadius = max(0.01, uElapsed * uVsWorld);
    float rRadius = max(0.01, uElapsed * uVsWorld * 0.90);
    float pRing = exp(-pow((vDistHyp - pRadius) / 0.48, 2.0)) * step(0.15, uElapsed);
    float sRing = exp(-pow((vDistHyp - sRadius) / 0.68, 2.0)) * step(0.15, uElapsed);
    float rRing = exp(-pow((vDistHyp - rRadius) / 0.52, 2.0)) * step(0.25, uElapsed) * softness;

    // Keep architectural travertine plaza & downtown crisp (suppress broad diffuse wash over paved blocks)
    float plazaPreserve = 1.0 - 0.85 * smoothstep(0.22, 0.48, urban);
    vec3 pWaveCol = vec3(0.05, 0.80, 0.96) * (pRing * 1.18 + vPWave * 0.03 * plazaPreserve);
    vec3 sWaveCol = mix(vec3(0.98, 0.58, 0.06), vec3(1.0, 0.72, 0.14), clamp(softness * 0.65, 0.0, 1.0));
    vec3 sWaveGlow = sWaveCol * (sRing * 1.12 + vSWave * 0.025 * plazaPreserve);
    vec3 rayleighGlow = vec3(0.96, 0.42, 0.08) * (rRing * 0.34 * plazaPreserve);

    // Subtle concentric alluvial basin ringing lines without pink-chalk tint
    float basinRinging =
      softness * plazaPreserve * (1.0 - smoothstep(sRadius - 4.0, sRadius + 0.6, vDistHyp)) *
      smoothstep(0.72, 0.98, 0.5 + 0.5 * sin(vDistHyp * 2.4 - uElapsed * 5.2)) *
      exp(-max(0.0, sRadius - vDistHyp) * 0.18) *
      clamp(uVs30Amp - 0.85, 0.0, 1.0);
    sWaveGlow += vec3(0.98, 0.64, 0.12) * basinRinging * 0.22;

    vec3 col = lit + faultGlow * 0.55;

    // 4. Analytical Overlay Modes
    if (uOverlayMode == 0) {
      // Standard Wavefield mode: vivid coastal clarity + sharp P / S / Rayleigh wavefront rings
      col += pWaveCol * 0.85 + sWaveGlow * 0.82 + rayleighGlow * 0.48;
    } else if (uOverlayMode == 1) {
      // ShakeMap MMI Isoseismal Contours
      float mmiLocal = clamp(uMmiPeak - 1.55 * log(1.0 + vDistHyp * 0.11) + (softness - 0.5) * 1.15, 2.0, 10.0);
      float mmiNorm = (mmiLocal - 2.0) / 8.0;
      vec3 smCol = shakeMapPalette(mmiNorm);
      float isoBand = 1.0 - smoothstep(0.0, 0.075, abs(fract(mmiLocal) - 0.5));
      col = mix(lit, smCol * (0.62 + 0.45 * NdotL), 0.56);
      col = mix(col, vec3(1.0, 0.98, 0.92), isoBand * 0.48);
      col += pWaveCol * 0.42 + sWaveGlow * 0.45;
    } else if (uOverlayMode == 2) {
      // Vs30 Alluvial Basin Amplification Heatmap
      vec3 rockCol = vec3(0.09, 0.36, 0.46);
      vec3 stiffCol = vec3(0.90, 0.68, 0.16);
      vec3 softCol = vec3(0.88, 0.15, 0.28);
      vec3 vsCol = softness < 0.5
        ? mix(rockCol, stiffCol, softness * 2.0)
        : mix(stiffCol, softCol, (softness - 0.5) * 2.0);
      float isoSoil = 1.0 - smoothstep(0.0, 0.06, abs(fract(softness * 6.0) - 0.5));
      col = mix(lit, vsCol * (0.65 + 0.4 * NdotL), 0.62);
      col = mix(col, vec3(0.98, 0.96, 0.90), isoSoil * 0.35);
      col += sWaveGlow * 0.52;
    } else {
      // Crustal X-Ray Mode: darken surface relief into dark observatory slate so wavefronts + fault shine
      vec3 slateRelief = mix(vec3(0.07, 0.11, 0.17), vec3(0.16, 0.24, 0.34), elevNorm * 0.7 + slope * 0.3);
      col = slateRelief * (0.68 + 0.35 * NdotL) + faultGlow * 1.2 + pWaveCol * 1.25 + sWaveGlow * 1.15;
    }

    // Subtle station radar ring around urban monitoring site
    float stationDist = length(vWorldPos.xz - uStationXZ);
    float stationRing = exp(-pow((stationDist - 3.2) / 0.16, 2.0));
    col += vec3(0.10, 0.82, 0.76) * stationRing * 0.38;

    // Analytic distance atmospheric haze locked 1:1 to AtmosphericSkyGLSL uHorizonColor
    float distCam = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(distCam * uFogDensity, 1.45));
    col = mix(col, uHorizonColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function _s(n){const e=new $e({vertexShader:Ns,fragmentShader:Ls,uniforms:{uTerrainData:{value:n},uElapsed:{value:11.5},uHypocenter:{value:new O(-12,-5,2)},uStationXZ:{value:new Xe(7.5,-1.8)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uWaveAmp:{value:.65},uVs30Amp:{value:1.49},uMmiPeak:{value:7.8},uFaultStrikeRad:{value:.18},uFaultHalfLen:{value:11},uBlockHalfSize:{value:new Xe(Be*.5,Ae*.5)},uOverlayMode:{value:0},uSunDirection:{value:new O(-.6,.55,.45).normalize()},uSunColor:{value:new R("#ffe2b5")},uAmbientSky:{value:new R("#b6c8de")},uAmbientGround:{value:new R("#63584b")},uHorizonColor:{value:new R("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return e.userData.tvtCustomShader="SeismicWavefieldGLSL",e}const Us=`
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
`,Vs=`
  uniform float uElapsed;
  uniform vec3 uHypocenter;
  uniform float uVpWorld;
  uniform float uVsWorld;
  uniform float uFaultDipRad;
  uniform float uFaultThrow;
  uniform float uFaultHalfLen;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uAmbientSky;
  uniform vec3 uAmbientGround;
  uniform vec3 uHorizonColor;
  uniform float uFogDensity;
  uniform float uNightFactor;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    // 2-octave fine geological grain (SwiftShader 60 FPS safe!)
    vec2 strataCoord = vec2((vWorldPos.x + vWorldPos.z) * 0.24, vWorldPos.y * 0.55);
    float grain1 = vnoise(strataCoord * 2.2);
    float grain2 = vnoise(strataCoord * 6.5);
    float rockGrain = grain1 * 0.65 + grain2 * 0.35;

    // Dipping active fault plane crossing the cutaway block
    vec2 faultNorm = vec2(sin(uFaultDipRad), cos(uFaultDipRad));
    vec2 relXY = vec2(vWorldPos.x - uHypocenter.x, vWorldPos.y - uHypocenter.y);
    float dFault = dot(relXY, faultNorm);
    float faultSign = smoothstep(-0.28, 0.28, dFault);

    // Visible tectonic offset of sedimentary beds across the dipping fault plane
    float foldWave = sin(vWorldPos.x * 0.14 + vWorldPos.z * 0.08) * 0.55 + (grain1 - 0.5) * 0.35;
    float yStrata = vWorldPos.y + foldWave + (faultSign - 0.5) * uFaultThrow;

    // Alluvial basin pocket is deepest beneath the eastern coastal plain & twin towers
    float basinPocket = smoothstep(-14.0, 6.0, vWorldPos.x) * (1.0 - 0.35 * smoothstep(16.0, 28.0, vWorldPos.x));
    float alluviumBottom = -1.10 - basinPocket * 3.15;
    float sandstoneBottom = -7.8;
    float graniteBottom = -13.2;

    // Museum-grade linear-space geological lithology with sharp sedimentary bedding & unconformity contacts
    float bedStripes = 0.5 + 0.5 * sin(yStrata * 6.4 + grain1 * 1.5);
    float fineLaminae = 0.5 + 0.5 * sin(yStrata * 16.5 + grain2 * 0.9);
    vec3 colAlluvium = mix(vec3(0.36, 0.24, 0.11), vec3(0.50, 0.35, 0.17), bedStripes * 0.55 + fineLaminae * 0.25 + rockGrain * 0.2);
    vec3 colSandstone = mix(vec3(0.24, 0.10, 0.048), vec3(0.38, 0.175, 0.085), bedStripes * 0.65 + fineLaminae * 0.2 + rockGrain * 0.15);
    vec3 colGranite = mix(vec3(0.075, 0.095, 0.125), vec3(0.145, 0.175, 0.215), rockGrain * 0.75 + fineLaminae * 0.25);
    vec3 colBasalt = mix(vec3(0.022, 0.032, 0.048), vec3(0.052, 0.068, 0.095), rockGrain);

    vec3 strataCol = colBasalt;
    strataCol = mix(strataCol, colGranite, smoothstep(graniteBottom - 0.26, graniteBottom + 0.26, yStrata));
    strataCol = mix(strataCol, colSandstone, smoothstep(sandstoneBottom - 0.24, sandstoneBottom + 0.24, yStrata));
    strataCol = mix(strataCol, colAlluvium, smoothstep(alluviumBottom - 0.22, alluviumBottom + 0.22, yStrata));

    // Crisp dark geological unconformity contact lines between major formations
    float seam1 = exp(-pow((yStrata - alluviumBottom) / 0.11, 2.0));
    float seam2 = exp(-pow((yStrata - sandstoneBottom) / 0.12, 2.0));
    float seam3 = exp(-pow((yStrata - graniteBottom) / 0.14, 2.0));
    strataCol *= 1.0 - (seam1 + seam2 + seam3) * 0.44;

    // Dipping fault fracture gouge & glowing slip-zone projected cleanly onto South/North cutaway cross-sections
    vec3 N = normalize(vWorldNormal);
    float isCrossSection = step(0.5, abs(N.z));
    float faultSeam = exp(-pow(dFault / 0.24, 2.0));
    float faultHalo = exp(-pow(dFault / 0.85, 2.0));
    float zSpanSide = 1.0 - smoothstep(uFaultHalfLen - 2.0, uFaultHalfLen + 4.0, abs(vWorldPos.z - uHypocenter.z));
    float faultVis = max(isCrossSection, zSpanSide);
    float dSlice = mix(length(vWorldPos - uHypocenter), length(vWorldPos.xy - uHypocenter.xy), isCrossSection);
    float hypFocus = exp(-dSlice * 0.22);
    float hypCore = exp(-dSlice * 0.78);
    strataCol = mix(strataCol, vec3(0.08, 0.06, 0.06), faultSeam * 0.86 * faultVis);

    vec3 L = normalize(uSunDirection);
    float NdotL = max(dot(N, L), 0.0);
    float sideFill = max(dot(N, normalize(vec3(0.32, 0.42, 0.85))), 0.0);
    vec3 ambient = mix(uAmbientGround, uAmbientSky, 0.5 + 0.5 * N.y) * 0.62;
    vec3 col = strataCol * (ambient + uSunColor * (NdotL * 0.68 + sideFill * 0.44) * (1.0 - 0.42 * uNightFactor));

    // Glowing subterranean fault slip + crisp hypocenter star + expanding Indigo P-wave & Crimson S-wave body arcs!
    float pRadius = max(0.01, uElapsed * uVpWorld);
    float sRadius = max(0.01, uElapsed * uVsWorld);
    float pArc = exp(-pow((dSlice - pRadius) / 0.62, 2.0)) * step(0.15, uElapsed);
    float sArc = exp(-pow((dSlice - sRadius) / 0.92, 2.0)) * step(0.15, uElapsed);

    col += vec3(1.0, 0.48, 0.10) * (faultSeam * 0.95 + faultHalo * 0.28) * faultVis * (0.55 + hypFocus * 1.45);
    col += vec3(1.0, 0.88, 0.52) * hypCore * isCrossSection * 1.65;
    col += vec3(0.06, 0.82, 0.98) * pArc * 1.28;
    col += vec3(1.0, 0.62, 0.08) * sArc * 1.26;

    // Crisp coastal atmospheric haze gradient locked 1:1 to AtmosphericSkyGLSL uHorizonColor
    float distCam = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(max(0.0, distCam - 36.0) * uFogDensity, 1.38));
    col = mix(col, uHorizonColor, clamp(fogFactor, 0.0, 0.92));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Os(){const n=new $e({vertexShader:Us,fragmentShader:Vs,uniforms:{uElapsed:{value:11.5},uHypocenter:{value:new O(-12,-5,2)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uFaultDipRad:{value:78*Math.PI/180},uFaultThrow:{value:.65},uFaultHalfLen:{value:12},uSunDirection:{value:new O(-.6,.55,.45).normalize()},uSunColor:{value:new R("#ffe2b5")},uAmbientSky:{value:new R("#b6c8de")},uAmbientGround:{value:new R("#63584b")},uHorizonColor:{value:new R("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return n.userData.tvtCustomShader="TerrainSplatFogGLSL",n}const Xs=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ys=`
  uniform sampler2D uHeadlandData;
  uniform vec3 uSunDirection;
  uniform vec3 uSunColor;
  uniform vec3 uAmbientSky;
  uniform vec3 uAmbientGround;
  uniform vec3 uHorizonColor;
  uniform float uFogDensity;
  uniform float uNightFactor;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec4 data = texture2D(uHeadlandData, vUv * 2.5);
    float h = data.r;
    float slope = data.g;

    // Soft Pacific coastal mountain palette receding naturally in coastal blue haze (Rule 2 linear space!)
    vec3 coastalPine = vec3(0.055, 0.115, 0.095);
    vec3 cliffStone = vec3(0.145, 0.175, 0.21);
    vec3 ridgeMist = vec3(0.22, 0.275, 0.33);

    vec3 albedo = mix(coastalPine, ridgeMist, smoothstep(0.42, 0.88, h));
    albedo = mix(albedo, cliffStone, smoothstep(0.28, 0.70, slope));

    vec3 N = normalize(vWorldNormal);
    vec3 L = normalize(uSunDirection);
    float NdotL = max(dot(N, L), 0.0);
    vec3 ambient = mix(uAmbientGround, uAmbientSky, 0.5 + 0.5 * N.y) * 0.46;
    vec3 col = albedo * (ambient + uSunColor * NdotL * (0.82 - 0.52 * uNightFactor));

    // Distance atmospheric aerial perspective locked 1:1 to AtmosphericSkyGLSL uHorizonColor
    float distCam = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(distCam * max(uFogDensity * 2.2, 0.0022), 1.35));
    col = mix(col, uHorizonColor, clamp(fogFactor * 0.84, 0.0, 0.90));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Zs(n){const e=new $e({vertexShader:Xs,fragmentShader:Ys,uniforms:{uHeadlandData:{value:n},uSunDirection:{value:new O(-.6,.55,.45).normalize()},uSunColor:{value:new R("#fff6e5")},uAmbientSky:{value:new R("#b6d4f0")},uAmbientGround:{value:new R("#5d6159")},uHorizonColor:{value:new R("#cde2f3")},uFogDensity:{value:4e-4},uNightFactor:{value:0}}});return e.userData.tvtCustomShader="TerrainSplatFogGLSL:Headland",e}const Ks=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,js=`
  uniform float uTime;
  uniform vec3 uWaterShallowColor;
  uniform vec3 uWaterDeepColor;
  uniform vec3 uSunColor;
  uniform vec3 uHorizonColor;
  uniform float uNightFactor;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    // vUv.y = 1.0 at waterline, 0.0 at curved seabed floor
    float depthFrac = clamp(1.0 - vUv.y, 0.0, 1.0);
    vec3 col = mix(uWaterShallowColor * 1.18, uWaterDeepColor * 0.82, smoothstep(0.0, 0.92, depthFrac));

    // Gentle sunlit Beer-Lambert subsurface caustic shimmer in upper 1.2m
    float caustic =
      (0.5 + 0.5 * sin(vWorldPos.x * 2.4 + uTime * 1.6 + vUv.y * 5.0)) *
      (0.5 + 0.5 * cos(vWorldPos.x * 3.9 - uTime * 1.1));
    col += uSunColor * caustic * (1.0 - depthFrac) * 0.14 * (1.0 - 0.7 * uNightFactor);

    // Crisp seafoam waterline meniscus rim at top edge (vUv.y -> 1.0)
    float meniscus = smoothstep(0.91, 0.995, vUv.y);
    col = mix(col, mix(uHorizonColor, vec3(0.94, 0.98, 1.0), 0.65), meniscus * 0.72);

    float alpha = mix(0.84, 0.94, depthFrac);
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function $s(){const n=new $e({vertexShader:Ks,fragmentShader:js,transparent:!0,depthWrite:!1,side:ot,uniforms:{uTime:{value:0},uWaterShallowColor:{value:new R("#1f7996")},uWaterDeepColor:{value:new R("#0b3b5e")},uSunColor:{value:new R("#fff6e5")},uHorizonColor:{value:new R("#cde2f3")},uNightFactor:{value:0}}});return n.userData.tvtCustomShader="BayWaterCutawayGLSL",n}function qs(n,e){for(const t of n){const o=t.uniforms;o.uSunDirection&&o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor&&o.uSunColor.value.set(e.sunColorHex),o.uAmbientSky&&o.uAmbientSky.value.set(e.ambientSkyHex),o.uAmbientGround&&o.uAmbientGround.value.set(e.ambientGroundHex),o.uHorizonColor&&o.uHorizonColor.value.set(e.horizonColorHex),o.uWaterShallowColor&&o.uWaterShallowColor.value.set(e.waterShallowHex),o.uWaterDeepColor&&o.uWaterDeepColor.value.set(e.waterDeepHex),o.uFogDensity&&(o.uFogDensity.value=e.fogDensity),o.uNightFactor&&(o.uNightFactor.value=e.nightFactor)}}const Co=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i,Po=/intel|iris|uhd|hd\s*graphics|adreno|mali|apple\s+gpu|radeon\(tm\)\s+graphics|vega\s*[0-9]/i,Do=[1,.85,.72];function Oo(n){let e="unknown",t="unknown";if(n)try{const a=n.getExtension("WEBGL_debug_renderer_info");if(a){const i=n.getParameter(a.UNMASKED_RENDERER_WEBGL),l=n.getParameter(a.UNMASKED_VENDOR_WEBGL);typeof i=="string"&&(e=i),typeof l=="string"&&(t=l)}else{const i=n.getParameter(n.RENDERER),l=n.getParameter(n.VENDOR);typeof i=="string"&&(e=i),typeof l=="string"&&(t=l)}}catch{}if(!n||Co.test(e)||Co.test(t))return{tier:"balanced-swiftshader",rendererString:e,vendorString:t,maxDpr:.5,shadowMapSize:512,enableBloom:!1,minFrameIntervalMs:380,shadowAutoUpdate:!1};const s=Po.test(e)||Po.test(t);return{tier:"high-gpu",rendererString:e,vendorString:t,maxDpr:s?1.25:1.5,shadowMapSize:1024,enableBloom:!1,minFrameIntervalMs:0,shadowAutoUpdate:!1}}function Qs(){if(typeof document>"u")return!0;try{const n=document.createElement("canvas");n.width=1,n.height=1;const e=n.getContext("webgl2",{powerPreference:"high-performance"})??n.getContext("webgl",{powerPreference:"high-performance"});if(!e)return!0;const t=Oo(e).tier;return e.getExtension("WEBGL_lose_context")?.loseContext(),t==="balanced-swiftshader"}catch{return!1}}function Js(){return{vec3A:new O,vec3B:new O,vec3C:new O,vec3D:new O,vec2A:new Xe,vec2B:new Xe,mat4A:new Yt,mat4B:new Yt,quatA:new po,colorA:new R,colorB:new R,raycaster:new ss,box3A:new os,frustumA:new ts}}function Ao(n,e=.05){return!Number.isFinite(n)||n<=0?0:Math.min(n,e)}function ea(n,e,t,o={}){const s=o.resolutionScale??.5,a=n.getSize(new Xe),i=new as(n),l=new ns(e,t),r=new is(new Xe(Math.max(1,Math.floor(a.x*s)),Math.max(1,Math.floor(a.y*s))),o.strength??.24,o.radius??.42,o.threshold??1.08),c=new rs;return i.addPass(l),i.addPass(r),i.addPass(c),{render(h){i.render(h)},setSize(h,u){i.setSize(h,u),r.resolution.set(Math.max(1,Math.floor(h*s)),Math.max(1,Math.floor(u*s)))},dispose(){r.dispose(),c.dispose(),i.dispose()}}}const Xo=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"],Go=[[0,0],[.5,.35],[-.5,.35],[.5,-.35],[-.5,-.35]];function ta(n){const e=n.getIndex();if(e)return Math.floor(e.count/3);const t=n.getAttribute("position");return t?Math.floor(t.count/3):0}function oa(n,e,t,o,s){const a=e.position;if(a.distanceTo(t)<=o+.5)return{ratio:1,clear:!0};const l=[];if(n.traverse(u=>{if(u.visible&&u instanceof p&&!(u instanceof ke)){const d=Array.isArray(u.material)?u.material[0]:u.material;if(!d||d.transparent||d.side===uo||!d.depthWrite||u.userData?.isSkyDome||u.userData?.ignoreSightline)return;l.push(u)}}),l.length===0)return{ratio:1,clear:!0};s.vec3A.subVectors(t,a).normalize(),s.vec3B.set(0,1,0),Math.abs(s.vec3A.y)>.94&&s.vec3B.set(1,0,0),s.vec3C.crossVectors(s.vec3A,s.vec3B).normalize(),s.vec3B.crossVectors(s.vec3C,s.vec3A).normalize();let r=0;const c=Math.max(.5,o*.4);for(const[u,d]of Go){s.vec3D.copy(t).addScaledVector(s.vec3C,u*c).addScaledVector(s.vec3B,d*c);const f=a.distanceTo(s.vec3D);s.vec3D.sub(a).normalize(),s.raycaster.set(a,s.vec3D),s.raycaster.near=.4,s.raycaster.far=Math.max(.8,f-o*.65),s.raycaster.intersectObjects(l,!1).length===0&&(r+=1)}const h=r/Go.length;return{ratio:h,clear:h>=.8}}function sa(n,e,t){const o=new Set,s=new Set;let a=0,i=!1;n.environment instanceof Ft&&s.add(n.environment.uuid),n.traverse(h=>{if(h.visible&&(h instanceof ls&&h.castShadow&&(i=!0),h instanceof p)){(h.castShadow||h.receiveShadow)&&(i=!0);const u=ta(h.geometry);h instanceof ke?a+=u*h.count:a+=u;const d=Array.isArray(h.material)?h.material:[h.material];for(const f of d){if(!f)continue;if(f instanceof $e||f.userData?.tvtCustomShader){const m=typeof f.userData?.tvtCustomShader=="string"?f.userData.tvtCustomShader:f.uuid;if(o.add(m),f instanceof $e)for(const M of Object.values(f.uniforms))M&&M.value instanceof Ft&&s.add(M.value.uuid)}const v=f;for(const m of Xo){const M=v[m];M instanceof Ft&&s.add(M.uuid)}}}});const l=e.info.render.triangles,r=e.info.render.calls,c=Math.round(t.cpuFrameMs*10)/10;return{mode:t.mode??"threejs",sceneHasEnvironment:n.environment!==null&&n.environment!==void 0,totalTriangles:l>0?l:a,drawCalls:r,activeCustomShaders:o.size,pbrTextureCount:s.size,hasShadows:e.shadowMap.enabled&&i,hasRaycast:t.hasRaycast,renderTier:t.renderTier,fpsRolling:t.fpsRolling,cpuFrameMs:c,frameMsAvg:c,heroLineOfSightRatio:t.heroLineOfSightRatio,heroLineOfSightClear:t.heroLineOfSightClear,paused:t.paused,disposed:t.disposed}}function aa(n){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=n)}class na{container;scene;camera;renderer;tierProfile;registry=new Ss;scratch=Js();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;onTelemetryCallback;postProcessor=null;activeTier;adaptiveDprIndex=0;hasRaycast;heroAnchor=new O(8.4,4.8,.6);heroRadius=5.5;rafId=null;resizeRafId=null;swTimerId=null;pendingSync=null;pendingSyncSubmittedMs=0;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;cpuFrameMsEma=2.1;slowFrameStreak=0;scrollingUntilMs=0;uiYieldUntilMs=0;isDocumentHidden=!1;isInViewport=!0;isExternalPaused=!1;isDisposed=!1;cachedWidth=1e3;cachedHeight=640;resizeObserver=null;intersectionObserver=null;constructor(e){if(this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??380,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??.5,this.onResizeCallback=e.onResize,this.onTelemetryCallback=e.onTelemetry,e.heroAnchor&&this.heroAnchor.copy(e.heroAnchor),e.heroRadius!==void 0&&(this.heroRadius=e.heroRadius),e.renderer)this.renderer=e.renderer,this.ownsRenderer=!1;else{const s=e.antialias===void 0?Qs():!1;this.renderer=new jo({antialias:e.antialias??!s,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0}const t=this.renderer.getContext();this.tierProfile=Oo(t),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=Xt,this.renderer.toneMapping=$o,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?qo:Qo,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.parentElement||(o.style.display="block",o.style.width="100%",o.style.height="100%",this.container.replaceChildren(o)),this.activeTier==="high-gpu"&&this.tierProfile.enableBloom&&e.enablePostBloomOnHighGpu===!0&&(this.postProcessor=ea(this.renderer,this.scene,this.camera,e.bloomOptions)),this.resize(),this.attachLifecycleObservers()}get renderTier(){return this.activeTier}get cpuFrameMs(){return Math.max(.1,Math.round(this.cpuFrameMsEma*10)/10)}get unifiedFps(){if(this.isExternalPaused)return 0;const e=1e3/this.cpuFrameMs;return Math.min(60,Math.max(1,Math.min(Math.ceil(e),Math.round(e))))}getContainerSize(){return{width:this.cachedWidth,height:this.cachedHeight}}setHeroTarget(e,t=5.5){this.heroAnchor.copy(e),this.heroRadius=t}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}cancelScheduledWork(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null)}requestImmediateFrame(){if(!(this.isDisposed||!this.frameCallback||this.isExternalPaused)){if(this.activeTier==="balanced-swiftshader"){this.uiYieldUntilMs=Math.max(this.uiYieldUntilMs,performance.now()+460),this.cancelScheduledWork(),this.scheduleNextFrame(465);return}this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.lastRenderMs=0,this.scrollingUntilMs=0,this.rafId===null&&!this.isDocumentHidden&&this.isInViewport&&(this.rafId=requestAnimationFrame(this.tick))}}resize(){if(this.isDisposed)return;const e=Math.max(1,Math.floor(this.container.clientWidth||1e3)),t=Math.max(1,Math.floor(this.container.clientHeight||640));this.cachedWidth=e,this.cachedHeight=t;const o=typeof window<"u"&&window.devicePixelRatio||1,s=Do[this.adaptiveDprIndex]??1,a=this.activeTier==="high-gpu"?Math.max(.7,Math.min(o,this.tierProfile.maxDpr)*s):Math.min(o,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(a),this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera instanceof Fo&&(this.camera.aspect=e/t,this.camera.updateProjectionMatrix()),this.postProcessor?.setSize(e,t),this.invalidateShadows(),this.onResizeCallback?.(e,t,a),this.requestImmediateFrame()}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0))}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const t=Ao(e);this.elapsedSec+=t;const o=performance.now();this.frameCallback?.(t,this.elapsedSec,this.scratch),this.postProcessor&&this.activeTier==="high-gpu"?this.postProcessor.render(t):this.renderer.render(this.scene,this.camera);const s=Math.max(.1,performance.now()-o);return this.cpuFrameMsEma=this.cpuFrameMsEma*.8+s*.2,this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=oa(this.scene,this.camera,this.heroAnchor,this.heroRadius,this.scratch),t=sa(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.unifiedFps,cpuFrameMs:this.cpuFrameMs,heroLineOfSightRatio:e.ratio,heroLineOfSightClear:e.clear,paused:this.isExternalPaused,disposed:this.isDisposed,mode:this.mode});return aa(t),this.onTelemetryCallback?.(t),t}scheduleNextFrame(e){this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused||this.rafId!==null||this.swTimerId!==null||(this.activeTier==="balanced-swiftshader"&&e>8&&typeof window<"u"?this.swTimerId=window.setTimeout(()=>{this.swTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e):this.rafId=requestAnimationFrame(this.tick))}handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))};handlePassiveScroll=()=>{const e=this.activeTier==="balanced-swiftshader"?560:240;this.scrollingUntilMs=performance.now()+e,this.cancelScheduledWork(),this.scheduleNextFrame(e+10)};handleDomUiInteraction=e=>{if(this.activeTier==="balanced-swiftshader"){if(e.target===this.renderer.domElement){e.type==="pointerup"&&(this.uiYieldUntilMs=Math.max(this.uiYieldUntilMs,performance.now()+380),this.cancelScheduledWork(),this.scheduleNextFrame(385));return}this.uiYieldUntilMs=performance.now()+460,this.cancelScheduledWork(),this.scheduleNextFrame(465)}};handleExternalPause=e=>{const o=!!e.detail?.paused;o!==this.isExternalPaused&&(this.isExternalPaused=o,o?(this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.publishTelemetrySnapshot()):!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&(window.addEventListener("scroll",this.handlePassiveScroll,{passive:!0}),window.addEventListener("wheel",this.handlePassiveScroll,{passive:!0}),window.addEventListener("pointerdown",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("pointerup",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("click",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("input",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("tvt:pause-bg-webgl",this.handleExternalPause)),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId!==null||this.isDisposed||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const t=e[0];t&&(this.isInViewport=t.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))},{threshold:.05}),this.intersectionObserver.observe(this.container))}tick=e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused)return;const t=this.activeTier==="balanced-swiftshader"?Math.max(this.scrollingUntilMs,this.uiYieldUntilMs):this.scrollingUntilMs;if(this.frameCounter>0&&e<t){this.lastTimestampMs=e,this.scheduleNextFrame(Math.max(40,Math.ceil(t-e)));return}const o=this.renderer.getContext();if(this.pendingSync!==null&&typeof WebGL2RenderingContext<"u"&&o instanceof WebGL2RenderingContext){if(o.clientWaitSync(this.pendingSync,0,0)===o.TIMEOUT_EXPIRED&&e-this.pendingSyncSubmittedMs<240){this.scheduleNextFrame(24);return}o.deleteSync(this.pendingSync),this.pendingSync=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0){const c=e-this.lastRenderMs;if(c<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame(this.swiftshaderMinFrameIntervalMs-c);return}}const s=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const a=Ao(s*.001,.05);this.elapsedSec+=a;const i=performance.now();this.frameCallback?.(a,this.elapsedSec,this.scratch),this.postProcessor&&this.activeTier==="high-gpu"?this.postProcessor.render(a):this.renderer.render(this.scene,this.camera);const l=Math.max(.1,performance.now()-i);this.frameCounter>0&&(this.cpuFrameMsEma=this.cpuFrameMsEma*.84+l*.16),this.pendingSync===null&&typeof WebGL2RenderingContext<"u"&&o instanceof WebGL2RenderingContext&&(this.pendingSync=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0),this.pendingSyncSubmittedMs=e,o.flush()),this.activeTier==="high-gpu"&&this.frameCounter>4&&s<500&&(s>22||l>18?(this.slowFrameStreak+=1,this.slowFrameStreak>=6&&(this.slowFrameStreak=0,this.postProcessor?(this.postProcessor.dispose(),this.postProcessor=null):this.adaptiveDprIndex<Do.length-1&&(this.adaptiveDprIndex+=1,this.resize()))):this.slowFrameStreak=0),this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===4||this.frameCounter%90===0)&&this.publishTelemetrySnapshot();const r=this.activeTier==="balanced-swiftshader"?this.swiftshaderMinFrameIntervalMs:0;this.scheduleNextFrame(r)};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null),this.swTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.pendingSync!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.pendingSync),this.pendingSync=null}typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&(window.removeEventListener("scroll",this.handlePassiveScroll),window.removeEventListener("wheel",this.handlePassiveScroll),window.removeEventListener("pointerdown",this.handleDomUiInteraction,!0),window.removeEventListener("pointerup",this.handleDomUiInteraction,!0),window.removeEventListener("click",this.handleDomUiInteraction,!0),window.removeEventListener("input",this.handleDomUiInteraction,!0),window.removeEventListener("tvt:pause-bg-webgl",this.handleExternalPause)),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof p||e instanceof Jo||e instanceof es){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const o of t){if(!o)continue;const s=o;for(const a of Xo){const i=s[a];i instanceof Ft&&i.dispose()}o.dispose()}}}),this.ownsRenderer&&(this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.replaceChildren()),this.publishTelemetrySnapshot()}}}const ia=19.6,ra=1.48,la=16.2,Ro=18.2,Fe=2.9;function To(n){n.traverse(e=>{e.userData.ignoreSightline=!0})}class ca{rootGroup=new pe;leadCollarMat;isSwiftShader;operatorRoot=new pe;operatorTorsoPivot=new pe;operatorHeadGroup=new pe;leftEyelidMesh;rightEyelidMesh;leftBrowMesh;rightBrowMesh;rightShoulderPivot=new pe;rightElbowPivot=new pe;leftShoulderPivot=new pe;leftElbowPivot=new pe;consoleCtx;consoleTexture;eewButtonMat;eewDishGroup=new pe;eewMastBeaconMat;eewPulseRings=[];eewPulseMat;lastConsoleDrawSec=-10;lastConsolePhase="";shinkansenGroup=new pe;shuttleGroup=new pe;brakeGlowMat;brakeHaloMat;shinkansenBrakeHalo;shuttleBrakeHalo;viaductBeaconMat;lrbMoatHaloMesh;lrbMoatHaloMat;lrbTmdGroup=new pe;lrbTmdMassMesh;lrbTmdMat;fixedAlertHaloMesh;fixedAlertHaloMat;droneGroup=new pe;droneRotors=[];droneBeaconMat;droneScanCone;droneScanMat;droneRingMesh;droneRingMat;colorEmerald=new R("#10b981");colorEmeraldEmissive=new R("#059669");colorGold=new R("#fbbf24");colorGoldEmissive=new R("#f59e0b");colorCyan=new R("#06b6d4");colorAmber=new R("#f59e0b");colorCrimson=new R("#f43f5e");colorSlateDim=new R("#334155");tmpColorA=new R;tmpColorB=new R;isDisposed=!1;constructor(e,t,o,s){this.isSwiftShader=o,this.leadCollarMat=s.leadCollarMat,this.rootGroup.name="LivingSeismicWorld";const a=t.track(new E({color:"#182232",roughness:.58,metalness:.35})),i=t.track(new E({color:"#1e293b",roughness:.42,metalness:.52})),l=t.track(new E({color:"#bae6fd",roughness:.14,metalness:.12,transparent:!0,opacity:.34}));if(this.eewButtonMat=t.track(new E({color:"#0ea5e9",emissive:"#0284c7",emissiveIntensity:.65,roughness:.25,metalness:.2})),this.eewMastBeaconMat=t.track(new E({color:"#38bdf8",emissive:"#0ea5e9",emissiveIntensity:.75,roughness:.22,metalness:.3})),this.eewPulseMat=t.track(new Ie({color:"#38bdf8",transparent:!0,opacity:0,depthWrite:!1,blending:wt,side:ot})),this.brakeGlowMat=t.track(new E({color:"#334155",emissive:"#f43f5e",emissiveIntensity:0,roughness:.28,metalness:.45})),this.brakeHaloMat=t.track(new Ie({color:"#fb7185",transparent:!0,opacity:0,depthWrite:!1,blending:wt,side:ot})),this.viaductBeaconMat=t.track(new E({color:"#475569",emissive:"#06b6d4",emissiveIntensity:.15,roughness:.28,metalness:.4})),typeof document<"u"){const m=document.createElement("canvas");m.width=512,m.height=256,this.consoleCtx=m.getContext("2d");const M=new cs(m);M.colorSpace=Xt,M.minFilter=Nt,M.magFilter=Nt,M.generateMipmaps=!1,this.consoleTexture=t.track(M)}else this.consoleCtx=null,this.consoleTexture=null;const r=this.buildObservatoryDeck(t,s,a,i,l);this.rootGroup.add(r);const c=this.buildChiefSeismologist(t,s.titaniumMat);this.leftEyelidMesh=c.leftEyelid,this.rightEyelidMesh=c.rightEyelid,this.leftBrowMesh=c.leftBrow,this.rightBrowMesh=c.rightBrow,r.add(this.operatorRoot);const h=this.buildViaductAndTrains(t,s,a);this.shinkansenBrakeHalo=h.shinkansenBrakeHalo,this.shuttleBrakeHalo=h.shuttleBrakeHalo,this.lrbMoatHaloMat=t.track(new E({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:.25,roughness:.25,metalness:.65,transparent:!0,opacity:.72}));const u=t.track(new lt(3.22,.11,10,40));u.rotateX(Math.PI/2),this.lrbMoatHaloMesh=new p(u,this.lrbMoatHaloMat),this.lrbMoatHaloMesh.userData.ignoreSightline=!0,this.rootGroup.add(this.lrbMoatHaloMesh),this.lrbTmdMat=t.track(new E({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.35,roughness:.26,metalness:.72}));const d=new p(t.track(new A(2.3,.16,1.35)),s.titaniumMat);d.position.y=.08,this.lrbTmdGroup.add(d),this.lrbTmdMassMesh=new p(t.track(new ae(.46,.52,.42,16)),this.lrbTmdMat),this.lrbTmdMassMesh.position.y=.36,this.lrbTmdGroup.add(this.lrbTmdMassMesh),To(this.lrbTmdGroup),this.rootGroup.add(this.lrbTmdGroup),this.fixedAlertHaloMat=t.track(new E({color:"#f43f5e",emissive:"#e11d48",emissiveIntensity:.25,roughness:.25,metalness:.5,transparent:!0,opacity:.18}));const f=t.track(new lt(2.85,.09,10,36));f.rotateX(Math.PI/2),this.fixedAlertHaloMesh=new p(f,this.fixedAlertHaloMat),this.fixedAlertHaloMesh.userData.ignoreSightline=!0,this.rootGroup.add(this.fixedAlertHaloMesh),this.droneBeaconMat=t.track(new E({color:"#10b981",emissive:"#10b981",emissiveIntensity:1,roughness:.2,metalness:.3})),this.droneScanMat=t.track(new Ie({color:"#10b981",transparent:!0,opacity:0,depthWrite:!1,blending:wt,side:ot})),this.droneRingMat=t.track(new Ie({color:"#34d399",transparent:!0,opacity:.48,depthWrite:!1,blending:wt,side:ot}));const v=this.buildInspectionDrone(t,s.titaniumMat,a);this.droneScanCone=v.scanCone,this.droneRingMesh=v.ringMesh,this.rootGroup.add(this.droneGroup),To(this.rootGroup),e.add(this.rootGroup),this.redrawSeismogramConsole(0,"transit",270,!1)}buildObservatoryDeck(e,t,o,s,a){const i=new pe;i.position.set(ia,ra,la);const l=new p(e.track(new A(5.8,.34,5)),t.travertineMat);l.position.set(0,-.05,0),l.receiveShadow=!0,l.castShadow=!this.isSwiftShader,i.add(l);const r=new p(e.track(new A(5.96,.12,5.16)),t.titaniumMat);r.position.set(0,.12,0),i.add(r);const c=new p(e.track(new A(5.2,.04,4.4)),o);c.position.set(0,.15,0),c.receiveShadow=!0,i.add(c);const h=new p(e.track(new A(2.15,.34,2.1)),t.concreteMat);h.position.set(-3.1,-.08,-.25),h.receiveShadow=!0,i.add(h);const u=e.track(new ae(.28,.36,4.4,10));for(const[ne,ie]of[[-2.2,-1.9],[2.2,-1.9],[-2.2,1.9],[2.2,1.9],[-3.55,-.95],[-3.55,.45]]){const be=new p(u,t.concreteMat);be.position.set(ne,-2.3,ie),i.add(be)}const d=e.track(new ae(.035,.035,.85,8));for(const ne of[-2.65,-.9,.9,2.65]){const ie=new p(d,t.titaniumMat);ie.position.set(ne,.56,-2.35),i.add(ie)}for(const ne of[-2.35,-.8,.8,2.35]){const ie=new p(d,t.titaniumMat);ie.position.set(2.75,.56,ne),i.add(ie)}const f=new p(e.track(new A(5.5,.05,.05)),t.titaniumMat);f.position.set(0,.98,-2.35),i.add(f);const v=new p(e.track(new A(.05,.05,4.75)),t.titaniumMat);v.position.set(2.75,.98,0),i.add(v);const m=new p(e.track(new A(5.35,.68,.03)),a);m.position.set(0,.56,-2.35),i.add(m);const M=new p(e.track(new A(.03,.68,4.6)),a);M.position.set(2.75,.56,0),i.add(M);const S=e.track(new fo(.68,.82,24));S.rotateX(-Math.PI/2);const w=e.track(new Ie({color:"#14b8a6",side:ot})),y=new p(S,w);y.position.set(1.85,.185,-1.35),i.add(y);const b=e.track(new Ie({color:"#e2e8f0"})),k=new p(e.track(new A(.1,.01,.62)),b);k.position.set(1.63,.19,-1.35);const C=new p(e.track(new A(.1,.01,.62)),b);C.position.set(2.07,.19,-1.35);const D=new p(e.track(new A(.46,.01,.1)),b);D.position.set(1.85,.19,-1.35),i.add(k,C,D);const G=new pe;G.position.set(-.78,.17,.88),G.rotation.y=.52;const T=new p(e.track(new A(2.15,.92,.72)),s);T.position.set(0,.46,0),T.castShadow=!this.isSwiftShader,G.add(T);const x=new p(e.track(new A(2.38,.1,.94)),t.titaniumMat);x.position.set(0,.96,.06),G.add(x);const H=new p(e.track(new A(2.26,.05,.06)),e.track(new E({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.75,roughness:.25})));H.position.set(0,.96,.52),G.add(H);const I=new p(e.track(new ae(.17,.2,.08,16)),o);I.position.set(.76,1.05,.22),G.add(I);const K=new p(e.track(new ae(.13,.14,.09,16)),this.eewButtonMat);K.position.set(.76,1.11,.22),G.add(K);const N=new p(e.track(new A(2.18,1.12,.1)),s);N.position.set(-.08,1.62,-.18),N.rotation.x=-.14,G.add(N);const z=e.track(new E({color:"#ffffff",map:this.consoleTexture,emissive:"#ffffff",emissiveMap:this.consoleTexture,emissiveIntensity:.95,roughness:.22,metalness:.08})),oe=new p(e.track(new Mt(2.04,.98)),z);oe.position.set(-.08,1.62,-.122),oe.rotation.x=-.14,G.add(oe);const he=new p(e.track(new ae(.08,.12,.58,10)),t.titaniumMat);he.position.set(-.08,1.18,-.2),G.add(he),i.add(G);const me=new p(e.track(new ae(.075,.12,3.65,10)),t.titaniumMat);me.position.set(-2.35,1.98,1.75),i.add(me);const Ge=new p(e.track(new ue(.2,14,10)),this.eewMastBeaconMat);Ge.position.set(-2.35,3.88,1.75),i.add(Ge),this.eewDishGroup.position.set(-2.35,3.2,1.75),this.eewDishGroup.rotation.y=-Math.PI*.62;const fe=new p(e.track(new ue(.55,16,10,0,Math.PI*2,0,Math.PI*.36)),t.travertineMat);fe.rotation.x=Math.PI*.5,this.eewDishGroup.add(fe);const Me=new p(e.track(new ae(.03,.04,.52,8)),t.bronzeMat);Me.rotation.x=Math.PI*.5,Me.position.z=.25,this.eewDishGroup.add(Me);const Re=e.track(new lt(.62,.045,8,28));for(let ne=0;ne<3;ne++){const ie=new p(Re,this.eewPulseMat);ie.position.z=.55+ne*.7,this.eewDishGroup.add(ie),this.eewPulseRings.push(ie)}return i.add(this.eewDishGroup),i}buildChiefSeismologist(e,t){this.operatorRoot.position.set(1.05,.17,.42),this.operatorRoot.rotation.y=.22,this.operatorRoot.scale.setScalar(1.48);const o=e.track(new E({color:"#f2c7a4",emissive:"#3d2212",emissiveIntensity:.14,roughness:.52,metalness:.02})),s=e.track(new E({color:"#e59a8d",roughness:.65,metalness:0,transparent:!0,opacity:.45})),a=e.track(new E({color:"#241c1a",roughness:.62,metalness:.06})),i=e.track(new E({color:"#ffffff",emissive:"#f1f5f9",emissiveIntensity:.22,roughness:.18})),l=e.track(new E({color:"#1e3a5f",roughness:.22,metalness:.1})),r=e.track(new Ie({color:"#090d16"})),c=e.track(new Ie({color:"#ffffff"})),h=e.track(new E({color:"#c86460",roughness:.44})),u=e.track(new E({color:"#e0f2fe",emissive:"#7dd3fc",emissiveIntensity:.14,roughness:.08,metalness:.2,transparent:!0,opacity:.36})),d=e.track(new E({color:"#f8fafc",roughness:.62,metalness:.02})),f=e.track(new E({color:"#0f2942",roughness:.56,metalness:.08})),v=e.track(new E({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.34,roughness:.32,metalness:.28})),m=e.track(new E({color:"#1e293b",roughness:.72,metalness:.04})),M=e.track(new E({color:"#0f172a",roughness:.45,metalness:.15})),S=e.track(new E({color:"#14b8a6",emissive:"#0d9488",emissiveIntensity:.25,roughness:.35})),w=e.track(new ae(.082,.072,.78,12)),y=e.track(new A(.13,.11,.23));for(const J of[-1,1]){const $=new p(w,m);$.position.set(J*.115,.45,0),$.castShadow=!this.isSwiftShader,this.operatorRoot.add($);const se=new p(y,M);se.position.set(J*.115,.055,.04),this.operatorRoot.add(se)}const b=new p(e.track(new A(.36,.16,.22)),m);b.position.set(0,.85,0),this.operatorRoot.add(b),this.operatorTorsoPivot.position.set(0,.92,0),this.operatorRoot.add(this.operatorTorsoPivot);const k=new p(e.track(new ae(.18,.155,.56,14)),d);k.position.set(0,.29,0),k.scale.set(1.18,1,.78),k.castShadow=!this.isSwiftShader,this.operatorTorsoPivot.add(k);const C=new p(e.track(new lt(.095,.025,8,16)),d);C.rotation.x=Math.PI*.5,C.position.set(0,.57,.01),this.operatorTorsoPivot.add(C);const D=new p(e.track(new A(.41,.5,.14)),f);D.position.set(0,.28,-.075),this.operatorTorsoPivot.add(D);for(const J of[-1,1]){const $=new p(e.track(new A(.155,.48,.16)),f);$.position.set(J*.132,.27,.055),this.operatorTorsoPivot.add($);const se=new p(e.track(new A(.11,.04,.28)),v);se.position.set(J*.145,.535,0),this.operatorTorsoPivot.add(se);const ye=new p(e.track(new A(.165,.055,.175)),v);ye.position.set(J*.132,.12,.055),this.operatorTorsoPivot.add(ye)}const G=new p(e.track(new A(.42,.055,.03)),v);G.position.set(0,.12,-.14),this.operatorTorsoPivot.add(G);const T=new p(e.track(new A(.08,.11,.015)),d);T.position.set(0,.31,.145),this.operatorTorsoPivot.add(T);const x=new p(e.track(new A(.082,.03,.018)),S);x.position.set(0,.355,.146),this.operatorTorsoPivot.add(x);const H=new p(e.track(new A(.055,.1,.045)),M);H.position.set(-.145,.41,.145),this.operatorTorsoPivot.add(H);const I=new p(e.track(new ue(.013,8,6)),S);I.position.set(-.145,.445,.168),this.operatorTorsoPivot.add(I);const K=new p(e.track(new ae(.068,.078,.12,12)),o);K.position.set(0,.61,0),this.operatorTorsoPivot.add(K),this.operatorHeadGroup.position.set(0,.78,.01),this.operatorTorsoPivot.add(this.operatorHeadGroup);const N=new p(e.track(new ue(.215,22,16)),o);N.scale.set(.95,1.06,.98),N.castShadow=!this.isSwiftShader,this.operatorHeadGroup.add(N);const z=e.track(new ue(.042,10,8));for(const J of[-1,1]){const $=new p(z,o);$.scale.set(.55,1.15,.78),$.position.set(J*.198,-.01,-.02),this.operatorHeadGroup.add($)}const oe=new p(e.track(new ue(.232,20,14,0,Math.PI*2,0,Math.PI*.46)),a);oe.position.set(0,.045,-.065),oe.rotation.x=-.62,this.operatorHeadGroup.add(oe);const he=new p(e.track(new ue(.205,16,12)),a);he.position.set(0,-.01,-.095),he.scale.set(.96,.95,.72),this.operatorHeadGroup.add(he);const me=new p(e.track(new ue(.095,14,10)),a);me.position.set(0,-.03,-.245),this.operatorHeadGroup.add(me);const Ge=e.track(new ue(.034,12,10)),fe=e.track(new ue(.022,10,8)),Me=e.track(new ue(.012,8,8)),Re=e.track(new ue(.0068,6,6)),ne=e.track(new A(.072,.045,.026)),ie=e.track(new A(.074,.014,.016)),be=J=>{const $=J*.072,se=new p(Ge,i);se.scale.set(1,.88,.52),se.position.set($,.024,.194),this.operatorHeadGroup.add(se);const ye=new p(fe,l);ye.scale.set(1,1,.42),ye.position.set($,.024,.208),this.operatorHeadGroup.add(ye);const P=new p(Me,r);P.scale.set(1,1,.4),P.position.set($,.024,.214),this.operatorHeadGroup.add(P);const j=new p(Re,c);j.position.set($+.008,.032,.219),this.operatorHeadGroup.add(j);const W=new p(ne,o);W.position.set($,.048,.206),W.scale.y=.05,this.operatorHeadGroup.add(W);const ee=new p(ie,a);ee.position.set($,.078,.198),ee.rotation.z=J*-.1,this.operatorHeadGroup.add(ee);const Y=new p(e.track(new ue(.036,8,8)),s);return Y.scale.set(1.2,.7,.35),Y.position.set(J*.105,-.036,.178),this.operatorHeadGroup.add(Y),{eyelid:W,brow:ee}},Ee=be(-1),Pe=be(1),Ne=new p(e.track(new Qt(.024,.068,10)),o);Ne.rotation.x=Math.PI*.38,Ne.position.set(0,-.016,.216),this.operatorHeadGroup.add(Ne);const xe=new p(e.track(new lt(.044,.0105,8,14,Math.PI*.72)),h);xe.position.set(0,-.062,.195),xe.rotation.z=Math.PI*1.14,this.operatorHeadGroup.add(xe);const Te=e.track(new A(.088,.052,.008)),De=e.track(new A(.09,.007,.012)),_=e.track(new A(.008,.008,.23));for(const J of[-1,1]){const $=new p(Te,u);$.position.set(J*.072,.024,.23),this.operatorHeadGroup.add($);const se=new p(De,t);se.position.set(J*.072,.051,.23),this.operatorHeadGroup.add(se);const ye=new p(_,t);ye.position.set(J*.125,.036,.115),ye.rotation.y=J*-.18,this.operatorHeadGroup.add(ye)}const F=new p(e.track(new A(.054,.008,.012)),t);F.position.set(0,.036,.232),this.operatorHeadGroup.add(F);const U=new p(e.track(new ae(.046,.046,.028,12)),M);U.rotation.z=Math.PI*.5,U.position.set(-.218,-.005,-.015),this.operatorHeadGroup.add(U);const V=new p(e.track(new ae(.005,.005,.18,6)),t);V.rotation.x=Math.PI*.42,V.rotation.z=-.32,V.position.set(-.168,-.055,.075),this.operatorHeadGroup.add(V);const X=e.track(new ae(.058,.052,.3,10)),Ce=e.track(new ae(.046,.038,.27,10)),re=e.track(new ue(.044,10,8)),Ue=(J,$,se)=>{$.position.set(J*.255,.49,.01),this.operatorTorsoPivot.add($);const ye=new p(X,d);ye.position.set(0,-.14,0),$.add(ye),se.position.set(0,-.28,0),$.add(se);const P=new p(Ce,o);P.position.set(0,-.13,0),se.add(P);const j=new p(re,o);j.scale.set(.85,1.1,.72),j.position.set(0,-.28,.01),se.add(j)};return Ue(-1,this.rightShoulderPivot,this.rightElbowPivot),Ue(1,this.leftShoulderPivot,this.leftElbowPivot),{leftEyelid:Ee.eyelid,rightEyelid:Pe.eyelid,leftBrow:Ee.brow,rightBrow:Pe.brow}}buildViaductAndTrains(e,t,o){const s=new pe;s.position.set(0,0,Ro),this.rootGroup.add(s);const a=new p(e.track(new A(30.8,.56,2.55)),t.concreteMat);a.position.set(0,Fe-.28,0),a.receiveShadow=!0,a.castShadow=!this.isSwiftShader,s.add(a);const i=e.track(new A(30.8,.34,.14));for(const _ of[-1,1]){const F=new p(i,t.travertineMat);F.position.set(0,Fe+.14,_*1.24),s.add(F)}const l=new p(e.track(new A(30.6,.05,2.2)),o);l.position.set(0,Fe+.02,0),s.add(l);const r=e.track(new A(30.6,.05,.06));for(const _ of[-.74,-.32,.32,.74]){const F=new p(r,t.titaniumMat);F.position.set(0,Fe+.06,_),s.add(F)}const c=[-13.2,-9.9,-6.6,-3.3,0,3.3,6.6,9.9,13.2],h=e.track(new A(.95,.32,2.25));for(const _ of c){const F=We(_,Ro),U=Fe-.52,V=Math.max(1.2,U-(F-.9)),X=new p(e.track(new A(.72,V,1.25)),t.concreteMat);X.position.set(_,U-V*.5,0),X.castShadow=!this.isSwiftShader,s.add(X);const Ce=new p(h,t.travertineMat);Ce.position.set(_,U-.1,0),s.add(Ce)}const u=new p(e.track(new A(1.15,2.35,3.35)),t.concreteMat);u.position.set(-15.35,Fe+.65,0),s.add(u);const d=new p(e.track(new A(1.22,1.48,2.18)),o);d.position.set(-15.35,Fe+.72,0),s.add(d);const f=new p(e.track(new A(2.8,.16,3.05)),t.travertineMat);f.position.set(14,Fe+2.25,0),s.add(f);const v=new p(e.track(new A(2.84,.08,3.1)),t.titaniumMat);v.position.set(14,Fe+2.16,0),s.add(v);const m=e.track(new ae(.075,.09,2.18,8));for(const _ of[12.9,15.1])for(const F of[-1.25,1.25]){const U=new p(m,t.titaniumMat);U.position.set(_,Fe+1.1,F),s.add(U)}const M=e.track(new A(.28,.42,.72));for(const _ of[-.53,.53]){const F=new p(M,o);F.position.set(15.25,Fe+.25,_),s.add(F)}const S=e.track(new ae(.055,.068,2.15,8)),w=e.track(new A(.1,.1,2.65)),y=e.track(new ue(.155,10,8));for(const _ of[-11.5,-7.7,-3.8,0,3.8,7.7,11.5]){for(const U of[-1,1]){const V=new p(S,t.titaniumMat);V.position.set(_,Fe+1.05,U*1.22),s.add(V)}const F=new p(w,t.titaniumMat);F.position.set(_,Fe+2.08,0),s.add(F);for(const U of[-.72,.72]){const V=new p(y,this.viaductBeaconMat);V.position.set(_,Fe+2.28,U),s.add(V)}}const b=e.track(new E({color:"#f8fafc",roughness:.24,metalness:.22})),k=e.track(new E({color:"#0d9488",emissive:"#0f766e",emissiveIntensity:.2,roughness:.28,metalness:.45})),C=e.track(new E({color:"#4f46e5",emissive:"#3730a3",emissiveIntensity:.2,roughness:.3,metalness:.4})),D=e.track(new E({color:"#fef3c7",emissive:"#fde68a",emissiveIntensity:.58,roughness:.16,metalness:.3})),G=e.track(new E({color:"#0f172a",roughness:.12,metalness:.75})),T=e.track(new Ie({color:"#fef9c3"}));this.shinkansenGroup.position.set(.8,Fe+.11,.53),s.add(this.shinkansenGroup);const x=[-2.85,0,2.85],H=e.track(new A(2.55,.66,.68)),I=e.track(new A(2.5,.14,.58)),K=e.track(new A(2.57,.1,.7)),N=e.track(new A(2.22,.17,.71)),z=e.track(new A(2.42,.11,.73)),oe=e.track(new A(.62,.18,.52));for(let _=0;_<x.length;_++){const F=x[_],U=new p(H,b);U.position.set(F,.44,0),U.castShadow=!this.isSwiftShader,this.shinkansenGroup.add(U);const V=new p(I,b);V.position.set(F,.8,0),this.shinkansenGroup.add(V);const X=new p(K,k);X.position.set(F,.34,0),this.shinkansenGroup.add(X);const Ce=new p(N,D);Ce.position.set(F,.56,0),this.shinkansenGroup.add(Ce);const re=new p(z,this.brakeGlowMat);re.position.set(F,.16,0),this.shinkansenGroup.add(re);for(const Ue of[-.72,.72]){const J=new p(oe,o);J.position.set(F+Ue,.1,0),this.shinkansenGroup.add(J)}}const he=e.track(new A(.32,.56,.58));for(const _ of[-1.425,1.425]){const F=new p(he,o);F.position.set(_,.44,0),this.shinkansenGroup.add(F)}const me=e.track(new Qt(.36,1.38,12));me.rotateZ(-Math.PI*.5);const Ge=new p(me,b);Ge.scale.set(1,.85,.94),Ge.position.set(4.78,.34,0),this.shinkansenGroup.add(Ge);const fe=new p(e.track(new A(.75,.28,.52)),G);fe.position.set(4.32,.58,0),fe.rotation.z=-.34,this.shinkansenGroup.add(fe);const Me=new p(me,b);Me.rotation.y=Math.PI,Me.scale.set(1,.85,.94),Me.position.set(-4.78,.34,0),this.shinkansenGroup.add(Me);const Re=e.track(new ue(.065,8,6));for(const _ of[-1,1]){const F=new p(Re,T);F.position.set(5.15,.32,_*.16),this.shinkansenGroup.add(F)}const ne=new p(e.track(new A(.75,.05,.36)),t.titaniumMat);ne.position.set(0,1.05,0),ne.rotation.z=.28,this.shinkansenGroup.add(ne);const ie=new p(e.track(new A(.14,.04,.52)),t.bronzeMat);ie.position.set(.28,1.24,0),this.shinkansenGroup.add(ie);const be=new p(e.track(new Mt(9.6,1.45)),this.brakeHaloMat);be.rotation.x=-Math.PI*.5,be.position.set(0,.03,0),this.shinkansenGroup.add(be),this.shuttleGroup.position.set(-5.4,Fe+.11,-.53),s.add(this.shuttleGroup);const Ee=e.track(new A(2.15,.62,.62)),Pe=e.track(new A(2.18,.11,.64)),Ne=e.track(new A(1.88,.18,.65)),xe=e.track(new A(2.05,.1,.67));for(const _ of[-1.18,1.18]){const F=new p(Ee,b);F.position.set(_,.42,0),this.shuttleGroup.add(F);const U=new p(Pe,C);U.position.set(_,.31,0),this.shuttleGroup.add(U);const V=new p(Ne,D);V.position.set(_,.54,0),this.shuttleGroup.add(V);const X=new p(xe,this.brakeGlowMat);X.position.set(_,.14,0),this.shuttleGroup.add(X)}const Te=new p(e.track(new A(.45,.36,.56)),G);Te.position.set(-2.32,.48,0),Te.rotation.z=.22,this.shuttleGroup.add(Te);const De=new p(e.track(new Mt(5,1.2)),this.brakeHaloMat);return De.rotation.x=-Math.PI*.5,De.position.set(0,.03,0),this.shuttleGroup.add(De),{shinkansenBrakeHalo:be,shuttleBrakeHalo:De}}buildInspectionDrone(e,t,o){this.droneGroup.scale.setScalar(1.48);const s=e.track(new E({color:"#f8fafc",roughness:.28,metalness:.32})),a=e.track(new Ie({color:"#a7f3d0",transparent:!0,opacity:.46,side:ot,depthWrite:!1})),i=new p(e.track(new Bo(.34,1)),s);i.scale.set(1.25,.52,1.05),this.droneGroup.add(i);const l=new p(e.track(new ue(.16,12,8)),this.droneBeaconMat);l.position.set(0,.16,0),this.droneGroup.add(l);const r=new p(e.track(new ue(.13,12,10)),o);r.position.set(0,-.15,.24),this.droneGroup.add(r);const c=new p(e.track(new ae(.06,.06,.06,10)),this.droneBeaconMat);c.rotation.x=Math.PI*.5,c.position.set(0,-.15,.34),this.droneGroup.add(c);const h=e.track(new A(.76,.055,.07)),u=e.track(new ae(.08,.09,.12,10)),d=e.track(new fo(.05,.32,16));d.rotateX(-Math.PI/2);const f=e.track(new A(.58,.014,.055)),v=[Math.PI*.25,Math.PI*.75,-Math.PI*.25,-Math.PI*.75];for(let y=0;y<v.length;y++){const b=v[y],k=new p(h,o);k.rotation.y=b,k.position.set(Math.cos(b)*.34,.03,Math.sin(b)*.34),this.droneGroup.add(k);const C=Math.cos(b)*.62,D=Math.sin(b)*.62,G=new p(u,t);G.position.set(C,.07,D),this.droneGroup.add(G);const T=new p(d,a);T.position.set(C,.145,D);const x=new p(f,o);T.add(x),this.droneGroup.add(T),this.droneRotors.push(T)}const m=e.track(new Qt(1.25,4.2,18,1,!0));m.translate(0,-2.1,0);const M=new p(m,this.droneScanMat);M.position.set(0,-.15,.32),M.rotation.x=-Math.PI*.38,this.droneGroup.add(M);const S=e.track(new lt(.72,.032,8,28));S.rotateX(Math.PI/2);const w=new p(S,this.droneRingMat);return w.position.set(0,-.26,0),this.droneGroup.add(w),{scanCone:M,ringMesh:w}}redrawSeismogramConsole(e,t,o,s){const a=this.consoleCtx,i=this.consoleTexture;if(!a||!i)return;const l=512,r=256;a.fillStyle="#07111f",a.fillRect(0,0,l,r),a.strokeStyle="rgba(56, 189, 248, 0.16)",a.lineWidth=1;for(let m=24;m<l;m+=32)a.beginPath(),a.moveTo(m,42),a.lineTo(m,r-46),a.stroke();for(let m=52;m<r-44;m+=34)a.beginPath(),a.moveTo(14,m),a.lineTo(l-14,m),a.stroke();const c=t==="eew_brake"?"#f59e0b":t==="swave_dampen"?"#f43f5e":t==="drone_inspect"?"#10b981":"#0ea5e9";a.fillStyle=c,a.fillRect(0,0,l,34),a.fillStyle="#06101c",a.font="bold 16px monospace";const h=t==="eew_brake"?"JMA / USGS EEW :: P-WAVE RAIL E-BRAKE SENT":t==="swave_dampen"?"JMA / USGS EEW :: S-WAVE LRB DAMPERS ACTIVE":t==="drone_inspect"?"JMA / USGS EEW :: DRONE ALL-CLEAR VERIFIED":"JMA / USGS SEISMIC OBSERVATORY :: LIVE Z/N/E";a.fillText(h,14,23);const u=t==="swave_dampen"?26:t==="eew_brake"?14:t==="drone_inspect"?3.5:4.5,d=t==="eew_brake"?.32:t==="swave_dampen"?.19:.12,f=[["BHZ",74,"#38bdf8",0],["BHN",124,"#f59e0b",1.7],["BHE",174,"#10b981",3.1]];for(const[m,M,S,w]of f){a.fillStyle="#94a3b8",a.font="bold 13px monospace",a.fillText(m,14,M+4),a.strokeStyle=S,a.lineWidth=2.4,a.beginPath();for(let y=58;y<=l-18;y+=4){const b=(y-58)/(l-76),k=t==="eew_brake"?b>.45?1:.22:t==="swave_dampen"?.55+.45*Math.sin(b*Math.PI):.5,C=Math.sin(y*d+e*9+w)*.65+Math.sin(y*d*2.3-e*14+w)*.35,D=M+C*u*k;y===58?a.moveTo(y,D):a.lineTo(y,D)}a.stroke()}a.fillStyle="#0f1d33",a.fillRect(14,r-38,l-28,28),a.strokeStyle=c,a.lineWidth=1.5,a.strokeRect(14,r-38,l-28,28),a.fillStyle="#f8fafc",a.font="bold 14px monospace";const v=o<=2?"SHINKANSEN: 0 KM/H [SAFE STOP]":s?`SHINKANSEN: ${o} KM/H [E-BRAKE]`:`SHINKANSEN: ${o} KM/H [CRUISE]`;a.fillText(v,24,r-19),a.fillStyle=c,a.fillText(t==="drone_inspect"?"DRONE: LIDAR OK":t==="swave_dampen"?"LRB: GOLD SHEAR":t==="eew_brake"?"EEW: BROADCAST":"STATUS: NOMINAL",336,r-19),i.needsUpdate=!0}update(e,t,o){if(this.isDisposed)return;const{train:s,drone:a,operator:i,dampers:l,phase:r}=t,c=Math.sin(i.breathPhase);this.operatorTorsoPivot.position.y=.92+c*.008,this.operatorTorsoPivot.rotation.x=i.torsoLean,this.operatorHeadGroup.rotation.y=i.headYaw,this.operatorHeadGroup.rotation.x=i.headPitch;const h=.05+i.blinkClosed*.92;this.leftEyelidMesh.scale.y=h,this.rightEyelidMesh.scale.y=h;const u=r==="eew_brake"?.008:r==="swave_dampen"?.005:0;this.leftBrowMesh.position.y=.078+u,this.rightBrowMesh.position.y=.078+u,this.rightShoulderPivot.rotation.x=-.38-i.rightArmRaise*.95,this.rightShoulderPivot.rotation.z=-.18-i.rightArmReach*.36,this.rightElbowPivot.rotation.x=-.35-i.rightArmReach*.52,this.leftShoulderPivot.rotation.x=-.22-i.leftArmRaise*.85,this.leftShoulderPivot.rotation.z=.08+i.leftArmRaise*.12,this.leftElbowPivot.rotation.x=-.32-i.leftArmRaise*.95;const d=.5+.5*Math.sin(e*9.5);if(r==="eew_brake"){this.eewButtonMat.color.copy(this.colorAmber),this.eewButtonMat.emissive.copy(this.colorCrimson),this.eewButtonMat.emissiveIntensity=.9+d*.9,this.eewMastBeaconMat.color.copy(d>.5?this.colorCyan:this.colorAmber),this.eewMastBeaconMat.emissive.copy(this.eewMastBeaconMat.color),this.eewMastBeaconMat.emissiveIntensity=1.45,this.eewPulseMat.color.copy(d>.5?this.colorCyan:this.colorAmber),this.eewPulseMat.opacity=.68;for(let S=0;S<this.eewPulseRings.length;S++){const w=(e*1.35+S*.33)%1,y=this.eewPulseRings[S];y.visible=!0,y.position.z=.45+w*4.4,y.scale.setScalar(.6+w*2.4)}}else if(r==="swave_dampen"){this.eewButtonMat.color.copy(this.colorCrimson),this.eewButtonMat.emissive.copy(this.colorCrimson),this.eewButtonMat.emissiveIntensity=.75+d*.5,this.eewMastBeaconMat.color.copy(this.colorCrimson),this.eewMastBeaconMat.emissive.copy(this.colorCrimson),this.eewMastBeaconMat.emissiveIntensity=1.15,this.eewPulseMat.opacity=0;for(let S=0;S<this.eewPulseRings.length;S++)this.eewPulseRings[S].visible=!1}else if(r==="drone_inspect"){this.eewButtonMat.color.copy(this.colorEmerald),this.eewButtonMat.emissive.copy(this.colorEmeraldEmissive),this.eewButtonMat.emissiveIntensity=.95,this.eewMastBeaconMat.color.copy(this.colorEmerald),this.eewMastBeaconMat.emissive.copy(this.colorEmerald),this.eewMastBeaconMat.emissiveIntensity=1.1,this.eewPulseMat.opacity=0;for(let S=0;S<this.eewPulseRings.length;S++)this.eewPulseRings[S].visible=!1}else{this.eewButtonMat.color.copy(this.colorCyan),this.eewButtonMat.emissive.copy(this.colorCyan),this.eewButtonMat.emissiveIntensity=.52,this.eewMastBeaconMat.color.copy(this.colorCyan),this.eewMastBeaconMat.emissive.copy(this.colorCyan),this.eewMastBeaconMat.emissiveIntensity=.62,this.eewPulseMat.opacity=0;for(let S=0;S<this.eewPulseRings.length;S++)this.eewPulseRings[S].visible=!1}(r!==this.lastConsolePhase||e-this.lastConsoleDrawSec>=.15)&&(this.lastConsolePhase=r,this.lastConsoleDrawSec=e,this.redrawSeismogramConsole(e,r,s.shinkansenSpeedKmh,s.eewBeaconsActive)),this.shinkansenGroup.position.x=s.shinkansenX,this.shuttleGroup.position.x=s.shuttleX;const f=s.brakeIntensity;if(this.brakeGlowMat.emissiveIntensity=f*1.9,this.brakeGlowMat.color.copy(f>.15?this.tmpColorA.copy(this.colorSlateDim).lerp(this.colorCrimson,f):this.colorSlateDim),this.brakeHaloMat.opacity=f*(.48+.18*d),this.shinkansenBrakeHalo.visible=f>.05,this.shuttleBrakeHalo.visible=f>.05,s.eewBeaconsActive){const S=Math.sin(e*10)>0;this.viaductBeaconMat.color.copy(S?this.colorAmber:this.colorCyan),this.viaductBeaconMat.emissive.copy(this.viaductBeaconMat.color),this.viaductBeaconMat.emissiveIntensity=1.45}else r==="drone_inspect"?(this.viaductBeaconMat.color.copy(this.colorEmerald),this.viaductBeaconMat.emissive.copy(this.colorEmerald),this.viaductBeaconMat.emissiveIntensity=.95):(this.viaductBeaconMat.color.copy(this.colorSlateDim),this.viaductBeaconMat.emissive.copy(this.colorCyan),this.viaductBeaconMat.emissiveIntensity=.16);const v=l.lrbGoldGlow;this.tmpColorA.copy(this.colorEmerald).lerp(this.colorGold,v),this.tmpColorB.copy(this.colorEmeraldEmissive).lerp(this.colorGoldEmissive,v),this.leadCollarMat.color.copy(this.tmpColorA),this.leadCollarMat.emissive.copy(this.tmpColorB),this.leadCollarMat.emissiveIntensity=.55+v*1.35+l.allClearEmeraldGlow*.55,this.lrbMoatHaloMesh.position.set(o.stationBaseX,o.plazaY+.95,o.towerLrbZ),this.lrbMoatHaloMat.color.copy(l.allClearEmeraldGlow>.4?this.colorEmerald:this.colorGold),this.lrbMoatHaloMat.emissive.copy(this.lrbMoatHaloMat.color),this.lrbMoatHaloMat.emissiveIntensity=.22+v*1.45+l.allClearEmeraldGlow*.85,this.lrbMoatHaloMat.opacity=Math.min(.92,.18+v*.72+l.allClearEmeraldGlow*.42);const m=o.activeStories*o.storyStepH;this.lrbTmdGroup.position.set(o.stationBaseX+o.lrbBearingDisp+o.lrbSuperDisp,o.plazaY+1.62+m+1.28,o.towerLrbZ+o.lrbBearingDisp*.2),this.lrbTmdMassMesh.position.x=l.tmdStrokeX,this.lrbTmdMat.color.copy(l.allClearEmeraldGlow>.4?this.colorEmerald:this.colorGold),this.lrbTmdMat.emissive.copy(this.lrbTmdMat.color),this.lrbTmdMat.emissiveIntensity=.3+v*1.4+l.allClearEmeraldGlow*.6,this.fixedAlertHaloMesh.position.set(o.stationBaseX+o.fixedRoofDisp,o.plazaY+1.15+m,o.towerFixedZ+o.fixedRoofDisp*.14),this.fixedAlertHaloMat.color.copy(l.allClearEmeraldGlow>.4?this.colorEmerald:this.colorCrimson),this.fixedAlertHaloMat.emissive.copy(this.fixedAlertHaloMat.color),this.fixedAlertHaloMat.emissiveIntensity=.2+l.fixedAlertPulse*1.4+l.allClearEmeraldGlow*.9,this.fixedAlertHaloMat.opacity=Math.min(.9,.12+l.fixedAlertPulse*.76+l.allClearEmeraldGlow*.52),this.droneGroup.position.set(a.x,a.y,a.z),this.droneGroup.rotation.set(a.pitch,a.yaw,a.roll);for(let S=0;S<this.droneRotors.length;S++){const w=S%2===0?1:-1;this.droneRotors[S].rotation.y=e*a.rotorSpinRate*w}this.droneBeaconMat.color.set(a.beaconColorHex),this.droneBeaconMat.emissive.set(a.beaconColorHex),this.droneBeaconMat.emissiveIntensity=1.05+.35*Math.sin(e*7),this.droneScanCone.visible=a.scanBeamActive&&a.scanBeamOpacity>.03,this.droneScanMat.opacity=a.scanBeamOpacity*.42,this.droneRingMat.color.set(a.beaconColorHex),this.droneRingMat.opacity=r==="transit"?.28:.62;const M=1+.12*Math.sin(e*4.5);this.droneRingMesh.scale.set(M,M,1)}dispose(){this.isDisposed=!0}}function ha(n,e,t,o,s,a=24){s.set(n[0],n[1],n[2]);const i=e.position.distanceTo(s);s.project(e);const l=s.z>1||s.z<-1,r=(s.x*.5+.5)*t,c=(-s.y*.5+.5)*o,h=!l&&r>=-a&&r<=t+a&&c>=-a&&c<=o+a;return{x:r,y:c,ndcX:s.x,ndcY:s.y,visible:h,behindCamera:l,distanceM:i}}class da{scratch=new O;projectVisiblePins(e,t,o,s,a,i=14){const l=t.maxCompared??3,r=new Set((t.comparedIds??[]).slice(0,l)),c=[];for(const u of e){let d=null;if(t.hoveredId===u.id?d="hovered":t.selectedId===u.id?d="selected":r.has(u.id)&&(d="compared"),!d)continue;const f=ha(u.worldPos,o,s,a,this.scratch);if(!f.visible)continue;const v=u.widthPx??176,m=u.heightPx??48,M=Math.min(Math.max(f.x+18,i),Math.max(i,s-v-i)),S=Math.min(Math.max(f.y-m-14,i),Math.max(i,a-m-i));c.push({anchor:u,role:d,proj:f,w:v,h:m,cx:M,cy:S})}const h=8;for(let u=0;u<4;u++)for(let d=0;d<c.length;d++)for(let f=d+1;f<c.length;f++){const v=c[d],m=c[f],M=Math.min(v.cx+v.w,m.cx+m.w)-Math.max(v.cx,m.cx)+h,S=Math.min(v.cy+v.h,m.cy+m.h)-Math.max(v.cy,m.cy)+h;if(M>0&&S>0){const w=S*.55;v.cy<=m.cy?(v.cy=Math.max(i,v.cy-w),m.cy=Math.min(Math.max(i,a-m.h-i),m.cy+w)):(m.cy=Math.max(i,m.cy-w),v.cy=Math.min(Math.max(i,a-v.h-i),v.cy+w))}}return c.map(u=>({id:u.anchor.id,anchorX:u.proj.x,anchorY:u.proj.y,cardX:u.cx,cardY:u.cy,widthPx:u.w,heightPx:u.h,role:u.role,title:u.anchor.title,subtitle:u.anchor.subtitle,badge:u.anchor.badge}))}}function _t(n,e=.28){const t=n.getAttribute("position"),o=n.getAttribute("normal");if(!t||!o)return n;const s=new Float32Array(t.count*2);for(let a=0;a<t.count;a++){const i=t.getX(a),l=t.getY(a),r=t.getZ(a),c=Math.abs(o.getX(a)),h=Math.abs(o.getY(a)),u=Math.abs(o.getZ(a));h>=c&&h>=u?(s[a*2]=i*e+.5,s[a*2+1]=r*e+.5):c>=h&&c>=u?(s[a*2]=r*e+.5,s[a*2+1]=l*e+.5):(s[a*2]=i*e+.5,s[a*2+1]=l*e+.5)}return n.setAttribute("uv",new hs(s,2)),n}function He(n,e,t,o=.24,s=.05){const a=n*.5,i=e*.5,l=Math.min(o,a*.35,i*.35),r=new jt;r.moveTo(-a+l,-i),r.lineTo(a-l,-i),r.lineTo(a,-i+l),r.lineTo(a,i-l),r.lineTo(a-l,i),r.lineTo(-a+l,i),r.lineTo(-a,i-l),r.lineTo(-a,-i+l),r.closePath();const c=new $t(r,{depth:t,bevelEnabled:s>0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:4});return c.rotateX(-Math.PI/2),c.computeVertexNormals(),_t(c,.34)}function ua(n=96,e=68){const t=new Mt(Be,Ae,n,e);t.rotateX(-Math.PI/2);const o=t.getAttribute("position");for(let s=0;s<o.count;s++){const a=o.getX(s),i=o.getZ(s);o.setY(s,We(a,i))}return o.needsUpdate=!0,t.computeVertexNormals(),t}function pa(n=96,e=68){const t=Be*.5,o=Ae*.5,s=-Oe,a=[],i=[],l=[],r=[],c=(d,f,v)=>{const m=a.length/3,M=4;for(let w=0;w<=M;w++){const y=w/M;for(let b=0;b<=d;b++){const k=b/d,[C,D]=f(k),G=We(C,D),T=G+(s-G)*y;a.push(C,T,D),i.push(v[0],v[1],v[2]),l.push(k,1-y)}}const S=d+1;for(let w=0;w<M;w++)for(let y=0;y<d;y++){const b=m+w*S+y,k=b+1,C=b+S,D=C+1;r.push(b,C,k,k,C,D)}};c(n,d=>[-t+d*Be,o],[0,0,1]),c(e,d=>[t,o-d*Ae],[1,0,0]),c(n,d=>[t-d*Be,-o],[0,0,-1]),c(e,d=>[-t,-o+d*Ae],[-1,0,0]);const h=a.length/3;a.push(-t,s,-o,t,s,-o,t,s,o,-t,s,o);for(let d=0;d<4;d++)i.push(0,-1,0);l.push(0,0,1,0,1,1,0,1),r.push(h,h+1,h+2,h,h+2,h+3);const u=new Kt;return u.setAttribute("position",new Qe(a,3)),u.setAttribute("normal",new Qe(i,3)),u.setAttribute("uv",new Qe(l,2)),u.setIndex(r),u}function ma(){const t=[],o=[],s=[];for(let l=0;l<=20;l++){const r=l/20,c=58+r*124;for(let h=0;h<=84;h++){const u=h/84,d=-Math.PI*.36+u*Math.PI*1.56,f=-Math.cos(d)*c-10,v=-Math.sin(d)*c-12,m=Math.sin(r*Math.PI),M=Math.sin(u*Math.PI),S=Math.pow(Math.sin(u*16+.6)*.5+.5,1.35),w=Math.cos(u*31-r*4.5)*.5+.5,y=Math.sin(u*9-.4)*.5+.5,b=-2.6+m*M*(5.2+S*7.8+w*3.6+y*2.8);t.push(f,b,v),o.push(u*4,r*2)}}const a=85;for(let l=0;l<20;l++)for(let r=0;r<84;r++){const c=l*a+r,h=c+1,u=c+a,d=u+1;s.push(c,u,h,h,u,d)}const i=new Kt;return i.setAttribute("position",new Qe(t,3)),i.setAttribute("uv",new Qe(o,2)),i.setIndex(s),i.computeVertexNormals(),i}function fa(n=.02,e=36){const t=Be*.5,o=Ae*.5+.03,s=14.5,a=t,i=[],l=[],r=[],c=[];for(let u=0;u<=e;u++){const d=u/e,f=s+d*(a-s),v=Math.min(n-.01,We(f,o-.03)),m=Math.max(v,n);i.push(f,v,o),l.push(0,0,1),r.push(d,0),i.push(f,m,o),l.push(0,0,1),r.push(d,1)}for(let u=0;u<e;u++){const d=u*2,f=d+1,v=d+2,m=d+3;c.push(d,v,f,f,v,m)}const h=new Kt;return h.setAttribute("position",new Qe(i,3)),h.setAttribute("normal",new Qe(l,3)),h.setAttribute("uv",new Qe(r,2)),h.setIndex(c),h}function va(){const n=[{y:.48,r:.74,h:.88,lobes:6,ox:.02,oz:-.02,ao:.56},{y:.98,r:.63,h:.84,lobes:6,ox:-.03,oz:.03,ao:.68},{y:1.46,r:.5,h:.78,lobes:5,ox:.04,oz:.01,ao:.8},{y:1.9,r:.37,h:.7,lobes:5,ox:-.02,oz:-.03,ao:.91},{y:2.28,r:.22,h:.58,lobes:4,ox:.01,oz:.02,ao:1}],e=[],t=[],o=[],s=new O,a=new O,i=new O,l=new O,r=new O,c=new O,h=new O;for(let d=0;d<n.length;d++){const f=n[d],v=f.lobes*2,m=[],M=[],S=[],w=[];for(let b=0;b<v;b++){const k=b%2===1,C=(d*31+b*17+7)*1103515245>>>16&255,D=.84+C/255*.3,G=b/v*Math.PI*2+d*.82,T=f.r*(k?.62:1)*D,x=k?.14:-.08*(C/255);m.push(f.ox+Math.cos(G)*T),M.push(f.y+x),S.push(f.oz+Math.sin(G)*T),w.push(k?f.ao*.82:f.ao)}const y=(b,k,C)=>{h.set(b,(k-1.3)*.45+.55,C).normalize().lerp(c,.38).normalize(),t.push(h.x,h.y,h.z)};for(let b=0;b<v;b++){const k=(b+1)%v;s.set(f.ox*.6,f.y+f.h,f.oz*.6),a.set(m[k],M[k],S[k]),i.set(m[b],M[b],S[b]),l.subVectors(a,s),r.subVectors(i,s),c.crossVectors(l,r).normalize(),e.push(s.x,s.y,s.z,a.x,a.y,a.z,i.x,i.y,i.z),y(s.x,s.y,s.z),y(a.x,a.y,a.z),y(i.x,i.y,i.z);const C=Math.min(1.06,f.ao*1.05);o.push(C*.96,C,C*.94,w[k]*.94,w[k],w[k]*.92,w[b]*.94,w[b],w[b]*.92)}}const u=new Kt;return u.setAttribute("position",new Qe(e,3)),u.setAttribute("normal",new Qe(t,3)),u.setAttribute("color",new Qe(o,3)),u}function wa(){const n=new ds(1,2),e=n.getAttribute("position");for(let t=0;t<e.count;t++){const o=e.getX(t),s=e.getY(t),a=e.getZ(t),i=1+.14*Math.sin(o*3.1+a*2.4)+.09*Math.cos(s*4.2-o*2.7);e.setXYZ(t,o*i*1.15,s*i*.68,a*i*.96)}return e.needsUpdate=!0,n.computeVertexNormals(),_t(n,.42)}function Ma(){const n=new jt;n.moveTo(-.18,-.95),n.lineTo(.18,-.95),n.lineTo(.18,.25),n.lineTo(.46,.25),n.lineTo(0,1),n.lineTo(-.46,.25),n.lineTo(-.18,.25),n.closePath();const e=new $t(n,{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});return e.computeVertexNormals(),_t(e,.5)}function ba(){const n=new jt;n.moveTo(-1.55,-.38),n.quadraticCurveTo(-.35,-.48,.82,-.38),n.quadraticCurveTo(1.42,-.24,1.82,0),n.quadraticCurveTo(1.42,.24,.82,.38),n.quadraticCurveTo(-.35,.48,-1.55,.38),n.lineTo(-1.62,.24),n.lineTo(-1.62,-.24),n.closePath();const e=new $t(n,{depth:.36,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:2,curveSegments:8});e.rotateX(-Math.PI/2);const t=e.getAttribute("position");for(let o=0;o<t.count;o++){const s=t.getX(o),a=t.getY(o),i=t.getZ(o),l=s>.3?Math.pow((s-.3)/1.52,1.5)*.18:0,r=a<.14?.72+a/.14*.28:1;t.setXYZ(o,s,a+l,i*r)}return e.computeVertexNormals(),_t(e,.5)}function Wo(n,e,t,o){const s=new pe,a=n.track(He(4.45,4.45,.34,.32,.03));s.add(new p(a,e));const i=n.track(He(2.65,2.65,.78,.24,.03)),l=new p(i,t);l.position.y=.34,l.castShadow=!0,s.add(l);const r=n.track(He(3.25,3.25,.14,.28,.02)),c=new p(r,e);c.position.y=1.12,s.add(c);const h=n.track(new ae(.045,.1,2.2,10)),u=new p(h,t);u.position.set(.58,2.2,-.45),s.add(u);const d=n.track(new ue(.16,12,10)),f=n.track(new Ie({color:o,toneMapped:!1})),v=new p(d,f);return v.position.set(.58,3.35,-.45),s.add(v),s}function Sa(n,e,t,o){const s=new Yt,a=new O,i=new po,l=new O,r=new No,c=[[-2.4,-14.8,3.4,2.6,4.4],[2.4,-15.4,3.8,2.8,5.2],[7.6,-15.6,3.2,2.6,4],[12.2,-14.2,3,2.4,3],[-6.6,-10.4,3.2,2.5,3],[-1.8,-9.2,3.6,2.8,4.6],[-6.8,-4.6,3,2.4,2.8],[-2,-3.4,3.4,2.6,3.8],[-6.6,1.4,3,2.6,2.6],[-1.6,2.6,3.2,2.6,3.5],[-5.8,7.6,3.2,2.4,2.5],[-1.4,8.8,3,2.4,3],[-5.2,-16.8,3.2,2.4,2.9],[.4,-18.2,3.4,2.4,3.2],[5.8,-18.8,3.6,2.4,3.4],[10.8,-18.2,3,2.2,2.5],[-9,-11.4,2.6,2.4,2.2],[-8.8,-1.8,2.6,2.2,2.2]],h=e.track(new A(1,1,1)),u=e.track(He(1,1,.24,.14,.02)),d=new ke(h,o.cityGlassMat,c.length),f=new ke(h,o.travertineMat,c.length),v=new ke(u,o.titaniumMat,c.length);d.castShadow=!0,d.receiveShadow=!0,f.receiveShadow=!0;for(let L=0;L<c.length;L++){const[q,ve,de,_e,Ye]=c[L],et=We(q,ve);a.set(q,et+.34,ve),i.identity(),l.set(de*1.08,.72,_e*1.08),s.compose(a,i,l),f.setMatrixAt(L,s),a.set(q,et+.7+Ye*.5,ve),l.set(de,Ye,_e),s.compose(a,i,l),d.setMatrixAt(L,s),a.set(q,et+.7+Ye,ve),l.set(de*.94,1,_e*.94),s.compose(a,i,l),v.setMatrixAt(L,s)}f.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0,n.add(f,d,v);const m=-2.2,M=13.8,S=We(m,M),w=new pe;w.position.set(m,S,M);const y=new p(e.track(He(4.2,3.2,.55,.35,.04)),o.travertineMat);y.receiveShadow=!0,w.add(y);const b=new p(e.track(new ae(1.05,1.18,.95,20)),o.concreteMat);b.position.set(-.4,.98,0),b.castShadow=!0,w.add(b);const k=new p(e.track(new ue(1.02,20,12,0,Math.PI*2,0,Math.PI*.52)),o.titaniumMat);k.position.set(-.4,1.44,0),k.castShadow=!0,w.add(k);const C=new p(e.track(new ae(.05,.09,2.2,10)),o.titaniumMat);C.position.set(1.2,1.55,-.35),w.add(C);const D=new p(e.track(new ue(.14,10,8)),e.track(new Ie({color:"#38bdf8",toneMapped:!1})));D.position.set(1.2,2.7,-.35),w.add(D),n.add(w);const G=36,T=new jt,x=-Ae*.5,H=Ae*.5,I=L=>Lt+Math.sin(L*.14+.4)*1.4+Math.cos(L*.08-.9)*.8;for(let L=0;L<=G;L++){const q=x+L/G*(H-x),ve=I(q)+.15;L===0?T.moveTo(ve,-q):T.lineTo(ve,-q)}for(let L=G;L>=0;L--){const q=x+L/G*(H-x),ve=I(q)-1.35;T.lineTo(ve,-q)}T.closePath();const K=e.track(_t(new $t(T,{depth:1.42,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1}).rotateX(-Math.PI/2),.24)),N=new p(K,o.concreteMat);N.position.y=-.18,N.receiveShadow=!0,n.add(N);const z=new pe;z.position.set(0,0,-15.6),n.add(z);const oe=e.track(new A(34,.48,2.35)),he=new p(oe,o.bridgeDeckMat);he.position.set(27.5,3.1,0),he.castShadow=!0,he.receiveShadow=!0,z.add(he);const me=new ke(h,o.concreteMat,12),Ge=[21.5,33.5];let fe=0;for(const L of Ge){a.set(L,.35,0),i.identity(),l.set(1.6,1.4,3.8),s.compose(a,i,l),me.setMatrixAt(fe++,s);for(const q of[-1.25,1.25])a.set(L,5.4,q),l.set(.62,10.6,.56),s.compose(a,i,l),me.setMatrixAt(fe++,s);for(const q of[3.1,8.2,10.2])a.set(L,q,0),l.set(.55,.46,2.8),s.compose(a,i,l),me.setMatrixAt(fe++,s)}me.instanceMatrix.needsUpdate=!0,me.castShadow=!0,z.add(me);const Me=e.track(new ae(.032,.032,1,5)),Re=new ke(Me,o.titaniumMat,32),ne=new O(0,1,0),ie=new O,be=new O,Ee=new O,Pe=new O;let Ne=0;for(const L of Ge)for(const q of[-1.18,1.18])for(const ve of[-1,1])for(let de=1;de<=4;de++){ie.set(L,5.8+de*1.12,q),be.set(L+ve*(1.6+de*1.45),3.3,q),Ee.subVectors(be,ie);const _e=Ee.length();Pe.addVectors(ie,be).multiplyScalar(.5),i.setFromUnitVectors(ne,Ee.normalize()),l.set(1,_e,1),s.compose(Pe,i,l),Re.setMatrixAt(Ne++,s)}Re.instanceMatrix.needsUpdate=!0,z.add(Re);const xe=78,Te=e.track(new ae(.065,.135,1.05,7));Te.translate(0,.44,0);const De=e.track(new E({color:"#4a3525",roughness:.92,metalness:.02})),_=e.track(va()),F=e.track(new E({color:"#ffffff",vertexColors:!0,roughness:.84,metalness:.02})),U=new ke(Te,De,xe),V=new ke(_,F,xe);V.castShadow=!t;let X=0,Ce=1337;const re=()=>(Ce=Ce*1664525+1013904223>>>0,Ce/4294967296),Ue=new R;let J=0;for(;X<xe&&J<900;){J++;const L=-Be*.45+re()*21,q=(re()-.5)*(Ae*.86);if(Math.hypot(L+12,q-2)<3.6||Math.abs(q-18.2)<2.8&&L>-17.5)continue;const ve=We(L,q);if(ve<1.38)continue;const de=.72+re()*.58,_e=(re()-.5)*.09,Ye=(re()-.5)*.09;r.set(_e,re()*Math.PI*2,Ye),i.setFromEuler(r),l.set(de,de*(.92+re()*.2),de),a.set(L,ve-.08*de,q),s.compose(a,i,l),U.setMatrixAt(X,s),V.setMatrixAt(X,s),Ue.setHSL(.31+(re()-.5)*.05,.36,.24+re()*.11),V.setColorAt(X,Ue),X++}U.count=X,V.count=X,U.instanceMatrix.needsUpdate=!0,V.instanceMatrix.needsUpdate=!0,V.instanceColor&&(V.instanceColor.needsUpdate=!0),n.add(U,V);const $=22,se=e.track(wa()),ye=e.track(new E({color:"#8f8b80",roughness:.86,metalness:.05})),P=new ke(se,ye,$);let j=0,W=0;for(;j<$&&W<300;){W++;const L=-Be*.44+re()*19.5,q=(re()-.5)*(Ae*.84);if(Math.abs(q-18.2)<2.8&&L>-17.5)continue;const ve=We(L,q);if(ve<1.65)continue;const de=.48+re()*.65;r.set((re()-.5)*.35,re()*Math.PI*2,(re()-.5)*.35),i.setFromEuler(r),l.set(de*(.9+re()*.35),de*.72,de*(.85+re()*.35)),a.set(L,ve-.14*de,q),s.compose(a,i,l),P.setMatrixAt(j++,s)}P.count=j,P.instanceMatrix.needsUpdate=!0,n.add(P);const ee=e.track(ba()),Y=e.track(He(1.06,.56,.28,.14,.03)),Je=e.track(He(.68,.48,.26,.12,.02)),dt=e.track(new ae(.024,.028,.68,6)),bt=e.track(new A(.1,.06,.44)),ce=e.track(new ae(.055,.055,.36,8));ce.rotateZ(Math.PI/2);const Le=e.track(new E({color:"#f1f5f9",roughness:.32,metalness:.22})),nt=e.track(new E({color:"#0f766e",roughness:.34,metalness:.42})),ut=e.track(new E({color:"#0f172a",roughness:.18,metalness:.65})),St=e.track(new E({color:"#f97316",roughness:.36,metalness:.28})),pt=()=>{const L=new pe,q=new p(ee,Le);q.position.y=-.06,q.userData.ignoreSightline=!0,L.add(q);const ve=new p(Y,nt);ve.position.set(-.08,.32,0),ve.userData.ignoreSightline=!0,L.add(ve);const de=new p(Je,ut);de.position.set(.1,.58,0),de.rotation.z=-.08,de.userData.ignoreSightline=!0,L.add(de);const _e=new p(dt,o.titaniumMat);_e.position.set(.08,1.02,0),_e.scale.set(.85,.72,.85),_e.userData.ignoreSightline=!0,L.add(_e);const Ye=new p(bt,Le);Ye.position.set(.08,1.28,0),Ye.userData.ignoreSightline=!0,L.add(Ye);for(const et of[-1,1]){const ft=new p(dt,o.titaniumMat);ft.position.set(-1.26,.56,et*.22),ft.rotation.set(et*-.18,0,.28),ft.userData.ignoreSightline=!0,L.add(ft);const Dt=new p(ce,St);Dt.position.set(-1.02,.42,et*.2),Dt.userData.ignoreSightline=!0,L.add(Dt)}return L},mt=pt(),Ve=pt();return n.add(mt,Ve),{boatGroupA:mt,boatGroupB:Ve}}const Zt={dawn:6.2,coastal:15.5,golden:17.25,night:20.5},Wt={basin:{pos:[28.5,11.4,41.2],target:[-.2,2,-1.5]},fault:{pos:[-14,2.8,52],target:[-12,-6.2,16]},lrb:{pos:[20.2,4.4,3],target:[8.4,2.2,-3.5]},aerial:{pos:[2,48,32],target:[.5,.5,-1]}},Ke=8.4,Ht=5.4,zt=-4.2,kt=(Ht+zt)*.5,rt=24,ao=2;class xa{scene;skyPmrem;calloutManager=new da;renderer;sunLight;moonLight;hemiLight;fog;skyMat;waterMat;bayCutMat;wavefieldMat;strataMat;headlandMat;fixedGlassMat;lrbGlassMat;cityGlassMat;faultSlipMat;fixedShearSheathMat;lrbStatusSheathMat;crustPickMeshes=[];faultPickMeshes=[];fixedTowerPickMeshes=[];lrbTowerPickMeshes=[];faultGroup;faultPlaneMesh;hypocenterHalo;epicenterBeaconGroup;slipChevronA;slipChevronB;pWaveCutawayShell;sWaveCutawayShell;pWaveShellMat;sWaveShellMat;pRayMat;sRayMat;pRayTube=null;sRayTube=null;rayPathGroup;lastRaySignature="";fixedFloorSlabs;fixedGlassShafts;fixedCornerMullions;fixedCrownGroup;fixedShearSheath;driftGaugeBars;driftGaugeMast;tmpColor=new R;lrbSuperRoot;lrbFloorSlabs;lrbGlassShafts;lrbCornerMullions;lrbCrownGroup;lrbStatusSheath;lrbElastomerStacks;lrbLeadCollars;lrbTopFlanges;boatGroupA;boatGroupB;livingActors;towerMetaScratch;lastAtmosphere;lastSyncSignature="";activeStories=10;storyStepH=.56;epiWorldX=-11.4;epiWorldZ=1.6;hypDepthWorld=5.4;stationWorldX=Ke;stationWorldZ=kt;vpWorld=2.35;vsWorld=1.38;pArrivalS=6.64;sArrivalS=11.39;fixedPeakDriftPct=1.44;isolatedPeakDriftPct=.4;isolatorDispCm=24;currentElapsedS=13.8;currentOverlay="wavefield";lastTimeHours=Zt.coastal;hoveredId=null;selectedId=null;tmpMat4=new Yt;tmpPos=new O;tmpQuat=new po;tmpScale=new O;tmpEuler=new No;boatTuples=[[25.5,4,-Math.PI*.5,.72],[29.5,-10.5,Math.PI*.42,.65]];calloutAnchors=[];isDisposed=!1;constructor(e,t,o){this.renderer=e,this.scene=new ho,this.fog=new zo("#dde4e8",46e-5),this.scene.fog=this.fog,this.skyPmrem=new bs(e,"vernal"),t.track(this.skyPmrem),this.sunLight=new vo("#ffebd2",3.45),this.sunLight.castShadow=!0;const s=o?512:1024;this.sunLight.shadow.mapSize.set(s,s),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=220;const a=38;this.sunLight.shadow.camera.left=-a,this.sunLight.shadow.camera.right=a,this.sunLight.shadow.camera.top=a,this.sunLight.shadow.camera.bottom=-a,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.moonLight=new vo("#9bb8eb",.15),this.moonLight.castShadow=!1,this.scene.add(this.moonLight),this.hemiLight=new us("#b6c8de","#63584b",.96),this.scene.add(this.hemiLight);const i=o?1:4,l=ks({size:256,seed:207,repeatX:2,repeatY:2,normalStrength:.56,registry:t}),r=gs({size:256,seed:109,repeatX:2,repeatY:2,normalStrength:.52,registry:t}),c=eo({size:256,seed:311,preset:"brushed-titanium",repeatX:2,repeatY:2,normalStrength:.48,registry:t}),h=eo({size:256,seed:319,preset:"fluted-bronze",flutedRibs:0,repeatX:2,repeatY:2,normalStrength:.52,registry:t}),u=eo({size:256,seed:327,preset:"anodized-obsidian",repeatX:2,repeatY:2,normalStrength:.45,registry:t}),d=Cs({size:256,seed:411,cols:4,rows:4,normalStrength:.58,registry:t});for(const ce of[l,r,c,h,u,d])for(const Le of[ce.map,ce.normalMap,ce.roughnessMap,ce.metalnessMap])Le&&(Le.anisotropy=i);const f=t.track(new E({map:l.map,normalMap:l.normalMap,normalScale:new Xe(.22,.22),roughnessMap:l.roughnessMap,roughness:.82,metalness:.06})),v=t.track(new E({map:r.map,normalMap:r.normalMap,normalScale:new Xe(.2,.2),roughnessMap:r.roughnessMap,roughness:.68,metalness:.04})),m=t.track(new E({map:c.map,normalMap:c.normalMap,normalScale:new Xe(.16,.16),roughnessMap:c.roughnessMap,metalnessMap:c.metalnessMap,roughness:.34,metalness:.86})),M=t.track(new E({map:h.map,normalMap:h.normalMap,normalScale:new Xe(.18,.18),roughnessMap:h.roughnessMap,metalnessMap:h.metalnessMap,roughness:.36,metalness:.82})),S=t.track(new E({map:u.map,normalMap:u.normalMap,normalScale:new Xe(.22,.22),roughnessMap:u.roughnessMap,roughness:.62,metalness:.24,color:"#20262f"})),w=t.track(new E({color:"#10b981",emissive:"#059669",emissiveIntensity:.55,roughness:.28,metalness:.78})),y=t.track(new E({map:d.map,normalMap:d.normalMap,normalScale:new Xe(.18,.18),roughnessMap:d.roughnessMap,color:"#c9d2d8",roughness:.62,metalness:.18})),{terrainDataTex:b,headlandDataTex:k}=Bs(256,t);this.skyMat=t.track(Ts(.52));const C=new p(t.track(new ue(340,24,14)),this.skyMat);C.userData.isSkyDome=!0,this.scene.add(C);const D=t.track(new Mt(420,420,40,40));D.rotateX(-Math.PI/2),this.waterMat=t.track(As({waveScale:.22,waveSpeed:.85,shorelineZ:-9999,shorelineWidth:1,reflectors:[{x:Ke,z:Ht,width:3.8,heightWeight:1.9,colorHex:"#ffd79a"},{x:Ke,z:zt,width:3.8,heightWeight:1.9,colorHex:"#8cece0"},{x:21.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:33.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:1.5,z:-11,width:4.5,heightWeight:1.1,colorHex:"#ffc57a"},{x:2,z:7.5,width:4.5,heightWeight:1,colorHex:"#ffbe70"}]}));const G=new p(D,this.waterMat);G.position.set(224,.02,-188),this.scene.add(G),this.bayCutMat=t.track($s());const T=new p(t.track(fa(.02,36)),this.bayCutMat);this.scene.add(T);const x=new p(t.track(He(Be+1.4,Ae+1.4,.85,.45,.06)),S);x.position.set(0,-Oe-.88,0),this.scene.add(x),this.headlandMat=t.track(Zs(k)),this.scene.add(new p(t.track(ma()),this.headlandMat)),this.wavefieldMat=t.track(_s(b));const H=new p(t.track(ua(96,68)),this.wavefieldMat);H.receiveShadow=!0,this.scene.add(H),this.crustPickMeshes.push(H),this.strataMat=t.track(Os());const I=new p(t.track(pa(96,68)),this.strataMat);this.scene.add(I),this.faultPickMeshes.push(I);const K=t.track(new A(1,1,1)),N=new ke(K,M,8),z=Be*.5+.14,oe=Ae*.5+.14,he=-Oe-.12,me=[[0,he,oe,Be+.56,.34,.32],[0,he,-oe,Be+.56,.34,.32],[z,he,0,.32,.34,Ae+.56],[-z,he,0,.32,.34,Ae+.56],[-z,-Oe*.45,oe,.34,Oe*1.04,.34],[z,-Oe*.45,oe,.34,Oe*1.04,.34],[-z,-Oe*.45,-oe,.34,Oe*1.04,.34],[z,-Oe*.45,-oe,.34,Oe*1.04,.34]];for(let ce=0;ce<me.length;ce++){const[Le,nt,ut,St,pt,mt]=me[ce];this.tmpPos.set(Le,nt,ut),this.tmpQuat.identity(),this.tmpScale.set(St,pt,mt),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),N.setMatrixAt(ce,this.tmpMat4)}N.instanceMatrix.needsUpdate=!0,this.scene.add(N),this.faultGroup=new pe,this.scene.add(this.faultGroup),this.faultSlipMat=t.track(oo({mode:"von-mises-fea",primaryColorHex:"#f97316",accentColorHex:"#ef4444",opacity:.72,stressScale:1,additive:!1})),this.faultPlaneMesh=new p(t.track(new Mt(14,14,16,12)),this.faultSlipMat),this.faultGroup.add(this.faultPlaneMesh),this.faultPickMeshes.push(this.faultPlaneMesh);const Ge=new p(t.track(new ue(.85,20,14)),t.track(new Ie({color:"#ffedd5",toneMapped:!1})));this.faultGroup.add(Ge),this.hypocenterHalo=new p(t.track(new ue(1.75,20,14)),t.track(new Ie({color:"#f97316",transparent:!0,opacity:.38,depthWrite:!1,blending:wt}))),this.faultGroup.add(this.hypocenterHalo);const fe=t.track(Ma()),Me=t.track(new E({color:"#f59e0b",emissive:"#ea580c",emissiveIntensity:.65,roughness:.28,metalness:.72}));this.slipChevronA=new p(fe,Me),this.slipChevronB=new p(fe,Me),this.scene.add(this.slipChevronA,this.slipChevronB);const Re=(ce,Le)=>{const nt=new $e({transparent:!0,depthWrite:!1,side:ot,blending:wt,uniforms:{uColor:{value:new R(ce)},uOpacity:{value:Le},uHalfBounds:{value:new O(Be*.498,Oe-.15,Ae*.498)}},vertexShader:`
          varying vec3 vWorldPos;
          varying vec3 vWorldNormal;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            vWorldNormal = normalize(mat3(modelMatrix) * normal);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,fragmentShader:`
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform vec3 uHalfBounds;
          varying vec3 vWorldPos;
          varying vec3 vWorldNormal;
          void main() {
            if (vWorldPos.y > 0.12 || vWorldPos.y < -uHalfBounds.y ||
                abs(vWorldPos.x) > uHalfBounds.x || abs(vWorldPos.z) > uHalfBounds.z) {
              discard;
            }
            vec3 V = normalize(cameraPosition - vWorldPos);
            float rim = pow(1.0 - abs(dot(normalize(vWorldNormal), V)), 1.65);
            // Highlight cutaway cross-section rim along South (+Z) & East (+X) faces
            float zEdge = smoothstep(uHalfBounds.z - 1.6, uHalfBounds.z, abs(vWorldPos.z));
            float topEdge = smoothstep(-1.2, 0.05, vWorldPos.y);
            float alpha = uOpacity * clamp(0.18 + rim * 0.72 + zEdge * 0.55 + topEdge * 0.35, 0.0, 1.0);
            gl_FragColor = vec4(uColor * (1.1 + zEdge * 0.45), alpha);
          }
        `});return nt.userData.tvtCustomShader="SubterraneanWaveShellGLSL",t.track(nt)},ne=t.track(new ue(1,28,18));this.pWaveShellMat=Re("#06b6d4",.42),this.sWaveShellMat=Re("#f59e0b",.48),this.pWaveCutawayShell=new p(ne,this.pWaveShellMat),this.sWaveCutawayShell=new p(ne,this.sWaveShellMat),this.pWaveCutawayShell.renderOrder=3,this.sWaveCutawayShell.renderOrder=4,this.scene.add(this.pWaveCutawayShell,this.sWaveCutawayShell),this.epicenterBeaconGroup=new pe;const ie=t.track(new lt(.95,.1,10,28));ie.rotateX(Math.PI/2);const be=t.track(new E({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.72,roughness:.25,metalness:.7})),Ee=new p(ie,be);Ee.position.y=.12,this.epicenterBeaconGroup.add(Ee);const Pe=new p(t.track(new ae(.11,.18,1.35,10)),m);Pe.position.y=.68,Pe.castShadow=!0,this.epicenterBeaconGroup.add(Pe);const Ne=new p(t.track(new Bo(.28,0)),be);Ne.position.y=1.48,this.epicenterBeaconGroup.add(Ne),this.scene.add(this.epicenterBeaconGroup),this.rayPathGroup=new pe,this.pRayMat=t.track(new Ie({color:"#06b6d4",transparent:!0,opacity:.84})),this.sRayMat=t.track(new Ie({color:"#f59e0b",transparent:!0,opacity:.88})),this.scene.add(this.rayPathGroup);const xe=We(Ke,kt),Te=new p(t.track(He(11.4,19.2,.92,.65,.06)),v);Te.position.set(Ke,xe-.62,kt),Te.receiveShadow=!0,this.scene.add(Te);const De=new p(t.track(He(2.2,1.8,.9,.2,.04)),f);De.position.set(Ke+3.6,xe+.3,kt),De.castShadow=!0,De.receiveShadow=!0,this.scene.add(De),this.fixedGlassMat=t.track(to({gridCols:4,gridRows:1,roomDepth:.65,seed:73,occupancyRatio:.72,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#596978"})),this.lrbGlassMat=t.track(to({gridCols:4,gridRows:1,roomDepth:.65,seed:137,occupancyRatio:.74,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#2f605a"})),this.cityGlassMat=t.track(to({gridCols:3,gridRows:3,roomDepth:.62,seed:211,occupancyRatio:.58,mullionWidth:.065,transomWidth:.065,mullionColorHex:"#6c7e90"}));const _=t.track(He(4.56,4.56,.14,.34,.025)),F=t.track(new A(4.14,.56,4.14));F.computeBoundingSphere();const U=t.track(new A(.15,.68,.15)),V=t.track(new A(4.74,1,4.74)),X=new pe;X.position.set(Ke,xe+.3,Ht),this.scene.add(X);const Ce=new p(t.track(He(5.1,5.1,.62,.34,.05)),f);Ce.castShadow=!0,Ce.receiveShadow=!0,X.add(Ce);const re=new p(t.track(He(4.7,4.7,.11,.3,.02)),t.track(new E({color:"#e11d48",emissive:"#be123c",emissiveIntensity:.48,roughness:.32,metalness:.6})));re.position.y=.62,X.add(re),this.fixedFloorSlabs=new ke(_,f,rt),this.fixedFloorSlabs.castShadow=!0,this.fixedFloorSlabs.receiveShadow=!0,X.add(this.fixedFloorSlabs),this.fixedGlassShafts=new ke(F,this.fixedGlassMat,rt),this.fixedGlassShafts.castShadow=!0,X.add(this.fixedGlassShafts),this.fixedTowerPickMeshes.push(this.fixedGlassShafts),this.fixedCornerMullions=new ke(U,M,rt*4),X.add(this.fixedCornerMullions),this.fixedCrownGroup=Wo(t,f,m,"#e11d48"),X.add(this.fixedCrownGroup),this.fixedShearSheathMat=t.track(oo({mode:"von-mises-fea",primaryColorHex:"#f59e0b",accentColorHex:"#e11d48",opacity:0,stressScale:1,additive:!1})),this.fixedShearSheath=new p(V,this.fixedShearSheathMat),this.fixedShearSheath.visible=!1,X.add(this.fixedShearSheath);const Ue=t.track(new ae(.055,.075,1,8));Ue.translate(0,.5,0),this.driftGaugeMast=new p(Ue,m),this.driftGaugeMast.position.set(2.85,.65,2.35),this.driftGaugeMast.userData.ignoreSightline=!0,X.add(this.driftGaugeMast);const J=t.track(new A(1,.11,.16));J.translate(.5,0,0);const $=t.track(new E({color:"#ffffff",roughness:.28,metalness:.35,emissive:"#111827",emissiveIntensity:.22}));this.driftGaugeBars=new ke(J,$,rt),X.add(this.driftGaugeBars);const se=new pe;se.position.set(Ke,xe+.3,zt),this.scene.add(se);const ye=new p(t.track(He(5.85,5.85,.24,.36,.04)),f);ye.receiveShadow=!0,se.add(ye);const P=new p(t.track(new A(5.15,.14,5.15)),t.track(new E({color:"#141d26",roughness:.9,metalness:.1})));P.position.y=.22,se.add(P);const j=new p(t.track(He(5.6,5.6,.08,.34,.02)),m);j.position.y=.24,se.add(j);const W=new ke(t.track(new ae(.46,.5,.14,16)),m,9);this.lrbElastomerStacks=new ke(t.track(new ae(.38,.38,.84,16)),S,9),this.lrbElastomerStacks.castShadow=!0;const ee=t.track(new lt(.4,.06,10,20));ee.rotateX(Math.PI/2),this.lrbLeadCollars=new ke(ee,w,9),this.lrbTopFlanges=new ke(t.track(new ae(.48,.46,.14,16)),m,9);let Y=0;for(const ce of[-1.7,0,1.7])for(const Le of[-1.7,0,1.7])this.tmpPos.set(ce,.34,Le),this.tmpQuat.identity(),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),W.setMatrixAt(Y++,this.tmpMat4);W.instanceMatrix.needsUpdate=!0,se.add(W,this.lrbElastomerStacks,this.lrbLeadCollars,this.lrbTopFlanges),this.lrbSuperRoot=new pe,this.lrbSuperRoot.position.y=1.24,se.add(this.lrbSuperRoot);const Je=new p(t.track(He(4.85,4.85,.26,.34,.04)),f);Je.castShadow=!0,Je.receiveShadow=!0,this.lrbSuperRoot.add(Je);const dt=new p(t.track(He(4.74,4.74,.11,.32,.02)),w);dt.position.y=.26,this.lrbSuperRoot.add(dt),this.lrbFloorSlabs=new ke(_,f,rt),this.lrbFloorSlabs.castShadow=!0,this.lrbFloorSlabs.receiveShadow=!0,this.lrbSuperRoot.add(this.lrbFloorSlabs),this.lrbGlassShafts=new ke(F,this.lrbGlassMat,rt),this.lrbGlassShafts.castShadow=!0,this.lrbSuperRoot.add(this.lrbGlassShafts),this.lrbTowerPickMeshes.push(this.lrbGlassShafts),this.lrbCornerMullions=new ke(U,m,rt*4),this.lrbSuperRoot.add(this.lrbCornerMullions),this.lrbCrownGroup=Wo(t,f,m,"#10b981"),this.lrbSuperRoot.add(this.lrbCrownGroup),this.lrbStatusSheathMat=t.track(oo({mode:"fresnel-barrier",primaryColorHex:"#0f766e",accentColorHex:"#34d399",opacity:0,additive:!1})),this.lrbStatusSheath=new p(V,this.lrbStatusSheathMat),this.lrbStatusSheath.visible=!1,this.lrbSuperRoot.add(this.lrbStatusSheath);const bt=Sa(this.scene,t,o,{concreteMat:f,travertineMat:v,titaniumMat:m,bridgeDeckMat:y,cityGlassMat:this.cityGlassMat});this.boatGroupA=bt.boatGroupA,this.boatGroupB=bt.boatGroupB,this.towerMetaScratch={stationBaseX:Ke,towerFixedZ:Ht,towerLrbZ:zt,plazaY:xe,activeStories:this.activeStories,storyStepH:this.storyStepH,fixedRoofDisp:0,lrbBearingDisp:0,lrbSuperDisp:0},this.livingActors=new ca(this.scene,t,o,{concreteMat:f,travertineMat:v,titaniumMat:m,bronzeMat:M,leadCollarMat:w}),this.lastAtmosphere=this.applyAtmosphere(Zt.coastal),this.updateTowerDeformation(0,0)}rebuildSeismicRayPaths(){const e=`${this.epiWorldX.toFixed(2)}|${this.hypDepthWorld.toFixed(2)}|${this.epiWorldZ.toFixed(2)}`;if(e===this.lastRaySignature)return;for(this.lastRaySignature=e;this.rayPathGroup.children.length>0;){const l=this.rayPathGroup.children[0];this.rayPathGroup.remove(l),l instanceof p&&l.geometry.dispose()}const t=new O(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),o=We(this.stationWorldX,this.stationWorldZ)+.35,s=new O(this.stationWorldX,o,this.stationWorldZ),a=t.clone().lerp(s,.52);a.y-=1.35,this.pRayTube=new p(new wo(new Mo(t,a,s),14,.085,6,!1),this.pRayMat),this.rayPathGroup.add(this.pRayTube);const i=t.clone().lerp(s,.48);i.y+=1.45,this.sRayTube=new p(new wo(new Mo(t,i,s),14,.095,6,!1),this.sRayMat),this.rayPathGroup.add(this.sRayTube)}applyAtmosphere(e){const t=this.skyPmrem.applyToScene(this.scene,this.renderer,e,"vernal",{sunLight:this.sunLight,moonLight:this.moonLight,hemiLight:this.hemiLight,fog:this.fog,sunDistance:120});return this.lastAtmosphere=t,this.lastTimeHours=e,go(this.skyMat,t,this.currentElapsedS),yo(this.waterMat,t,this.currentElapsedS,this.boatTuples),Tt(this.fixedGlassMat,t),Tt(this.lrbGlassMat,t),Tt(this.cityGlassMat,t),qs([this.wavefieldMat,this.strataMat,this.headlandMat,this.bayCutMat],t),t}setRuptureClock(e){this.isDisposed||(this.currentElapsedS=e,this.wavefieldMat.uniforms.uElapsed.value=e,this.strataMat.uniforms.uElapsed.value=e)}syncStateToScene(e){if(this.isDisposed)return;this.currentElapsedS=e.elapsedS,this.currentOverlay=e.overlayMode,this.hoveredId=e.hoveredTargetId,this.selectedId=e.selectedTargetId,Math.abs(e.timeOfDayHours-this.lastTimeHours)>.01&&this.applyAtmosphere(e.timeOfDayHours);const{input:t,rupture:o,eew:s,isolation:a}=e,i=[t.faultType,t.faultLengthKm,t.faultWidthKm,t.averageSlipM,t.focalDepthKm,t.epicentralDistanceKm,t.vs30Ms,t.stories,t.isolatorPeriodS,t.isolatorDampingRatio,e.overlayMode,o.momentMagnitude,o.pgaG,a.driftReductionPct].join("|");if(i!==this.lastSyncSignature){this.lastSyncSignature=i,this.activeStories=Math.max(3,Math.min(rt,t.stories)),this.storyStepH=this.activeStories>16?.5:.68,this.pArrivalS=s.pArrivalS,this.sArrivalS=s.sArrivalS,this.fixedPeakDriftPct=a.fixedPeakDriftPct,this.isolatedPeakDriftPct=a.isolatedPeakDriftPct,this.isolatorDispCm=a.isolatorDisplacementCm;const l=Math.max(6.5,Math.min(34,t.epicentralDistanceKm/ao));this.epiWorldX=Math.max(-27,Math.min(2.5,this.stationWorldX-l*.96)),this.epiWorldZ=Math.max(-14,Math.min(16,kt+l*.24)),this.hypDepthWorld=Math.max(2.6,Math.min(14.2,1.8+t.focalDepthKm*.24));const r=We(this.stationWorldX,this.stationWorldZ),c=Math.hypot(this.stationWorldX-this.epiWorldX,r+this.hypDepthWorld,this.stationWorldZ-this.epiWorldZ);this.vpWorld=c/Math.max(s.pArrivalS,.5),this.vsWorld=c/Math.max(s.sArrivalS,.8);const u=(t.faultType==="reverse"?38:t.faultType==="normal"?56:74)*Math.PI/180,d=t.faultType==="reverse"?1.65:t.faultType==="normal"?-1.55:.52,f=Math.max(6.5,Math.min(18.5,t.faultLengthKm*.14)),v=Math.max(7,Math.min(14.5,t.faultWidthKm*.36));this.faultGroup.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ);const m=Math.min(v,Math.max(4.5,this.hypDepthWorld*1.4));this.faultPlaneMesh.scale.set(f/7,m/14,1),this.faultPlaneMesh.rotation.set(0,Math.PI*.5,Math.PI*.5-u),this.faultPlaneMesh.visible=e.overlayMode==="xray";const M=Ae*.5+.06,S=Math.sin(u),w=Math.cos(u),y=-w,b=S,k=t.faultType==="normal"?-1:1,C=Math.atan2(b*k,y*k)-Math.PI*.5,D=C+Math.PI,G=Math.max(-Oe+3.2,Math.min(-3.2,-this.hypDepthWorld));this.slipChevronA.position.set(this.epiWorldX+S*1.45,G+w*1.45,M),this.slipChevronA.rotation.set(0,0,C),this.slipChevronB.position.set(this.epiWorldX-S*1.45,G-w*1.45,M),this.slipChevronB.rotation.set(0,0,D);const T=We(this.epiWorldX,this.epiWorldZ),x=We(this.epiWorldX+.4,this.epiWorldZ)-We(this.epiWorldX-.4,this.epiWorldZ),H=We(this.epiWorldX,this.epiWorldZ+.4)-We(this.epiWorldX,this.epiWorldZ-.4);this.epicenterBeaconGroup.position.set(this.epiWorldX,T,this.epiWorldZ),this.tmpPos.set(-x,.8,-H).normalize(),this.epicenterBeaconGroup.quaternion.setFromUnitVectors(ps.DEFAULT_UP,this.tmpPos);const I=this.wavefieldMat.uniforms;I.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),I.uStationXZ.value.set(this.stationWorldX,this.stationWorldZ),I.uVpWorld.value=this.vpWorld,I.uVsWorld.value=this.vsWorld,I.uWaveAmp.value=Math.min(1.15,Math.max(.28,o.pgaG*2.1)),I.uVs30Amp.value=o.siteAmplificationFactor,I.uMmiPeak.value=o.mmi,I.uFaultHalfLen.value=f,I.uOverlayMode.value=Fs[e.overlayMode];const K=this.strataMat.uniforms;K.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),K.uVpWorld.value=this.vpWorld,K.uVsWorld.value=this.vsWorld,K.uFaultDipRad.value=u,K.uFaultThrow.value=d*Math.min(1.4,.55+t.averageSlipM*.14),K.uFaultHalfLen.value=f;const N=e.overlayMode==="xray";this.fixedShearSheath.visible=N,this.lrbStatusSheath.visible=N,this.rayPathGroup.visible=N,this.fixedShearSheathMat.uniforms.uStressScale.value=Math.min(1.2,a.fixedPeakDriftPct/1.8),this.fixedShearSheathMat.uniforms.uOpacity.value=N?.58:0,this.lrbStatusSheathMat.uniforms.uOpacity.value=N?.36:0,Tt(this.fixedGlassMat,this.lastAtmosphere,{tintHex:"#f43f5e",strength:N?.42:0}),Tt(this.lrbGlassMat,this.lastAtmosphere,{tintHex:"#10b981",strength:N?.32:0}),this.rebuildSeismicRayPaths();const z=We(Ke,kt)+1.3+this.activeStories*this.storyStepH+1.8;this.calloutAnchors=[{id:"epicenter",worldPos:[this.epiWorldX,T+1.9,this.epiWorldZ],title:`Mw ${o.momentMagnitude.toFixed(2)} | ${t.faultType.replace("_","-").toUpperCase()}`,subtitle:`h=${t.focalDepthKm}km | R=${t.epicentralDistanceKm}km | ${o.stressDropMpa.toFixed(1)} MPa`,badge:`MMI ${o.mmiRoman}`,widthPx:232,heightPx:50},{id:"tower-fixed",worldPos:[Ke,z,Ht],title:`Tower A: Fixed-Base (${this.activeStories}F)`,subtitle:`Drift ${a.fixedPeakDriftPct.toFixed(2)}% | ${a.fixedDamageState.replace("_"," ")}`,badge:`${a.fixedPeakRoofAccelG.toFixed(2)}g`,widthPx:232,heightPx:50},{id:"tower-lrb",worldPos:[Ke,z,zt],title:`Tower B: LRB Isolated (${this.activeStories}F)`,subtitle:`Drift ${a.isolatedPeakDriftPct.toFixed(2)}% (-${a.driftReductionPct.toFixed(1)}%) | Tb ${t.isolatorPeriodS.toFixed(2)}s`,badge:`-${a.driftReductionPct.toFixed(0)}%`,widthPx:244,heightPx:50}]}this.wavefieldMat.uniforms.uElapsed.value=e.elapsedS,this.strataMat.uniforms.uElapsed.value=e.elapsedS}updateFrame(e,t,o){if(this.isDisposed)return;this.currentElapsedS=t,this.wavefieldMat.uniforms.uElapsed.value=t,this.strataMat.uniforms.uElapsed.value=t;const s=e*.22,a=25.5+Math.sin(s)*2.4,i=4+Math.cos(s*.7)*5.2,l=Math.atan2(Math.cos(s)*2.4*.22,-Math.sin(s*.7)*5.2*.154);this.boatGroupA.position.set(a,.08+Math.sin(e*2.4)*.05,i),this.boatGroupA.rotation.set(Math.sin(e*1.9)*.03,l,0),this.boatTuples[0][0]=a,this.boatTuples[0][1]=i,this.boatTuples[0][2]=l;const r=e*.18+2.1,c=30+Math.cos(r)*2.8,h=-9+Math.sin(r*.8)*4.5,u=Math.atan2(-Math.sin(r)*2.8*.18,Math.cos(r*.8)*4.5*.144);this.boatGroupB.position.set(c,.08+Math.cos(e*2.1)*.05,h),this.boatGroupB.rotation.set(Math.cos(e*1.7)*.03,u,0),this.boatTuples[1][0]=c,this.boatTuples[1][1]=h,this.boatTuples[1][2]=u,go(this.skyMat,this.lastAtmosphere,e),yo(this.waterMat,this.lastAtmosphere,e,this.boatTuples),this.bayCutMat.uniforms.uTime.value=e,so(this.faultSlipMat,e),so(this.fixedShearSheathMat,e),so(this.lrbStatusSheathMat,e);const d=1+.18*Math.sin(e*5.4);this.hypocenterHalo.scale.set(d,d,d);const f=Math.max(.25,t*this.vpWorld),v=Math.max(.25,t*this.vsWorld);this.pWaveCutawayShell.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),this.sWaveCutawayShell.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),this.pWaveCutawayShell.visible=t>.12&&f<56,this.sWaveCutawayShell.visible=t>.12&&v<54,this.pWaveCutawayShell.visible&&(this.pWaveCutawayShell.scale.setScalar(f),this.pWaveShellMat.uniforms.uOpacity.value=.44*Math.max(.12,1-f/56)),this.sWaveCutawayShell.visible&&(this.sWaveCutawayShell.scale.setScalar(v),this.sWaveShellMat.uniforms.uOpacity.value=.5*Math.max(.14,1-v/54));let m=0,M=0,S=0;if(t>=this.pArrivalS){const w=t-this.pArrivalS,y=(1-Math.exp(-w*3.2))*Math.exp(-w*.26);m+=.12*y*Math.sin(w*14),S+=.04*y*Math.sin(w*8.5)}if(t>=this.sArrivalS){const w=t-this.sArrivalS,y=(1-Math.exp(-w*2.2))*Math.exp(-w*.09),b=Math.min(1.55,.28+this.fixedPeakDriftPct*.62),k=Math.min(.45,.06+this.isolatedPeakDriftPct*.42),C=Math.min(.42,.12+this.isolatorDispCm*.0085);m+=b*y*Math.sin(w*5.4),M+=C*y*Math.sin(w*2.35-.65),S+=k*y*Math.sin(w*2.35-.3)}this.updateTowerDeformation(m,M,S),o&&(this.towerMetaScratch.activeStories=this.activeStories,this.towerMetaScratch.storyStepH=this.storyStepH,this.towerMetaScratch.fixedRoofDisp=m,this.towerMetaScratch.lrbBearingDisp=M,this.towerMetaScratch.lrbSuperDisp=S,this.livingActors.update(e,o,this.towerMetaScratch))}updateTowerDeformation(e,t,o=0){const s=this.activeStories,a=this.storyStepH,i=.74,l=.38,r=2.08,c=a/.68;this.fixedFloorSlabs.count=s,this.fixedGlassShafts.count=s,this.fixedCornerMullions.count=s*4,this.driftGaugeBars.count=s,this.lrbFloorSlabs.count=s,this.lrbGlassShafts.count=s,this.lrbCornerMullions.count=s*4;let h=0,u=0;for(let m=0;m<s;m++){const M=(m+1)/s,S=Math.sin(.5*Math.PI*M),w=i+m*a,y=w+a*.5,b=e*S,k=Math.abs(b-u)/Math.max(.35,a);u=b;const C=Math.min(1,this.fixedPeakDriftPct*Math.cos(.45*Math.PI*(m/s))/1.85+k*.85),D=.32+C*1.15;this.tmpQuat.identity(),this.tmpPos.set(2.88,y,2.35),this.tmpScale.set(D,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.driftGaugeBars.setMatrixAt(m,this.tmpMat4),C<.42?this.tmpColor.setRGB(.06,.72,.5):C<.72?this.tmpColor.setRGB(.96,.62,.06):this.tmpColor.setRGB(.92,.14,.28),this.driftGaugeBars.setColorAt(m,this.tmpColor);const G=e*.22*Math.sin(M*Math.PI),T=-b*.045;this.tmpEuler.set(0,0,T),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(b,w,G),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedFloorSlabs.setMatrixAt(m,this.tmpMat4),this.tmpPos.set(b,y,G),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedGlassShafts.setMatrixAt(m,this.tmpMat4);const x=o*S,H=l+m*a,I=H+a*.5;this.tmpEuler.set(0,0,-x*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(x,H,0),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbFloorSlabs.setMatrixAt(m,this.tmpMat4),this.tmpPos.set(x,I,0),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbGlassShafts.setMatrixAt(m,this.tmpMat4);const K=[[-r,-r],[r,-r],[r,r],[-r,r]];for(let N=0;N<4;N++){const[z,oe]=K[N];this.tmpEuler.set(0,0,T),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(b+z,y,G+oe),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedCornerMullions.setMatrixAt(h,this.tmpMat4),this.tmpEuler.set(0,0,-x*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(x+z,I,oe),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbCornerMullions.setMatrixAt(h,this.tmpMat4),h++}}this.fixedFloorSlabs.instanceMatrix.needsUpdate=!0,this.fixedGlassShafts.instanceMatrix.needsUpdate=!0,this.fixedCornerMullions.instanceMatrix.needsUpdate=!0,this.driftGaugeBars.instanceMatrix.needsUpdate=!0,this.driftGaugeBars.instanceColor&&(this.driftGaugeBars.instanceColor.needsUpdate=!0),this.lrbFloorSlabs.instanceMatrix.needsUpdate=!0,this.lrbGlassShafts.instanceMatrix.needsUpdate=!0,this.lrbCornerMullions.instanceMatrix.needsUpdate=!0;const d=s*a;this.driftGaugeMast.scale.set(1,d+.35,1),this.fixedCrownGroup.position.set(e,i+d,e*.14),this.fixedCrownGroup.rotation.set(0,0,-e*.045),this.lrbCrownGroup.position.set(o,l+d,0),this.lrbCrownGroup.rotation.set(0,0,-o*.02),this.fixedShearSheath.position.set(e*.5,i+d*.5,0),this.fixedShearSheath.scale.set(1,d+.2,1),this.fixedShearSheath.rotation.set(0,0,-e*.035),this.lrbStatusSheath.position.set(o*.5,l+d*.5,0),this.lrbStatusSheath.scale.set(1,d+.2,1),this.lrbSuperRoot.position.set(t,1.24,t*.2);const f=-Math.atan2(t,.84);let v=0;for(const m of[-1.7,0,1.7])for(const M of[-1.7,0,1.7])this.tmpPos.set(m+t*.5,.78,M+t*.1),this.tmpEuler.set(0,0,f),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbElastomerStacks.setMatrixAt(v,this.tmpMat4),this.tmpPos.set(m+t*.5,.78,M+t*.1),this.tmpQuat.identity(),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbLeadCollars.setMatrixAt(v,this.tmpMat4),this.tmpPos.set(m+t,1.2,M+t*.2),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbTopFlanges.setMatrixAt(v,this.tmpMat4),v++;this.lrbElastomerStacks.instanceMatrix.needsUpdate=!0,this.lrbLeadCollars.instanceMatrix.needsUpdate=!0,this.lrbTopFlanges.instanceMatrix.needsUpdate=!0}pickSceneAtNdc(e,t,o,s,a=!0){s.vec2A.set(e,t),s.raycaster.setFromCamera(s.vec2A,o);const i=s.raycaster.intersectObjects(this.fixedTowerPickMeshes,!1);if(i.length>0){const h=i[0].point;return{kind:"tower-fixed",worldX:h.x,worldY:h.y,worldZ:h.z}}const l=s.raycaster.intersectObjects(this.lrbTowerPickMeshes,!1);if(l.length>0){const h=l[0].point;return{kind:"tower-lrb",worldX:h.x,worldY:h.y,worldZ:h.z}}if(!a){const h=We(this.epiWorldX,this.epiWorldZ)+.75;return s.vec3B.set(this.epiWorldX,h,this.epiWorldZ),s.raycaster.ray.distanceSqToPoint(s.vec3B)<=5.76?{kind:"fault",worldX:this.epiWorldX,worldY:h,worldZ:this.epiWorldZ}:(s.vec3B.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),s.raycaster.ray.distanceSqToPoint(s.vec3B)<=6.76?{kind:"fault",worldX:this.epiWorldX,worldY:-this.hypDepthWorld,worldZ:this.epiWorldZ}:{kind:"none",worldX:0,worldY:0,worldZ:0})}const r=s.raycaster.intersectObjects(this.crustPickMeshes,!1);if(r.length>0){const h=r[0].point,u=Math.hypot(h.x-this.stationWorldX,h.z-this.stationWorldZ),d=Math.round(Math.max(5,Math.min(180,u*ao))),f=Vo(h.x,h.z),v=Math.round((960-f*740)/10)*10;return{kind:"crust",worldX:h.x,worldY:h.y,worldZ:h.z,epicentralDistanceKm:d,vs30Ms:v}}const c=s.raycaster.intersectObjects(this.faultPickMeshes,!1);if(c.length>0){const h=c[0].point,u=Math.round(Math.max(4,Math.min(60,Math.abs(h.y)*3.8))),d=Math.hypot(h.x-this.stationWorldX,h.z-this.stationWorldZ),f=Math.round(Math.max(6,Math.min(180,d*ao)));return{kind:"fault",worldX:h.x,worldY:h.y,worldZ:h.z,focalDepthKm:u,epicentralDistanceKm:f}}return{kind:"none",worldX:0,worldY:0,worldZ:0}}projectCalloutPins(e,t,o){return this.calloutManager.projectVisiblePins(this.calloutAnchors,{hoveredId:this.hoveredId,selectedId:this.selectedId},e,t,o)}getOverlayMode(){return this.currentOverlay}dispose(){this.isDisposed||(this.isDisposed=!0,this.livingActors.dispose(),this.pRayTube&&(this.pRayTube.geometry.dispose(),this.pRayTube.material instanceof bo&&this.pRayTube.material.dispose()),this.sRayTube&&(this.sRayTube.geometry.dispose(),this.sRayTube.material instanceof bo&&this.sRayTube.material.dispose()))}}const co=["transit","eew_brake","swave_dampen","drone_inspect"],Et={transit:{id:"transit",order:1,durationS:9,eewAlertLevel:"normal",consoleStatusCode:"MONITORING",accentHex:"#0ea5e9"},eew_brake:{id:"eew_brake",order:2,durationS:8.5,eewAlertLevel:"p_alert",consoleStatusCode:"EEW_SENT",accentHex:"#f59e0b"},swave_dampen:{id:"swave_dampen",order:3,durationS:9.5,eewAlertLevel:"s_impact",consoleStatusCode:"LRB_DAMPING",accentHex:"#f43f5e"},drone_inspect:{id:"drone_inspect",order:4,durationS:9.5,eewAlertLevel:"all_clear",consoleStatusCode:"ALL_CLEAR",accentHex:"#10b981"}},Eo=-11.4,Io=11.4,Ct=4.6,Vt=3.4,ya=3.8,ga=3.2;function we(n,e,t,o){return o<=0?n:n+(e-n)*(1-Math.exp(-t*o))}function ka(n){return!Number.isFinite(n)||n<=0?0:Math.min(.05,n)}function Ho(n,e,t){const o=Number.isFinite(e)?Math.max(1.5,e):6.6,s=Number.isFinite(t)?Math.max(o+2,t):11.4;switch(n){case"transit":return Number(Math.max(2.4,Math.min(o*.65,4.6)).toFixed(1));case"eew_brake":return Number(Math.min(s-.8,o+Math.min(1.6,(s-o)*.42)).toFixed(1));case"swave_dampen":return Number(Math.min(36,s+2.4).toFixed(1));case"drone_inspect":return Number(Math.min(40,Math.max(28.5,s+16)).toFixed(1))}}class Ca{state;blinkTimerS=0;constructor(e="transit",t=!1){const o=Et[e];this.state={phase:e,phaseIndex:o.order-1,phaseElapsedS:0,autoCycle:t,totalElapsedS:0,eewAlertLevel:o.eewAlertLevel,phaseChangedThisStep:!1,train:{shinkansenX:.8,shinkansenSpeed:Ct,shinkansenSpeedKmh:270,shuttleX:-5.4,shuttleSpeed:Vt,brakeIntensity:0,eewBeaconsActive:!1,safeStopAchieved:!1},drone:{x:21.45,y:2.04,z:14.85,yaw:-.75,pitch:0,roll:0,rotorSpinRate:8.5,scanBeamActive:!1,scanBeamOpacity:0,beaconColorHex:"#38bdf8",inspectionProgress:0},operator:{headYaw:-.18,headPitch:-.05,rightArmRaise:.25,rightArmReach:.25,leftArmRaise:.14,torsoLean:.04,breathPhase:0,blinkClosed:0,eewButtonPressed:!1,consoleStatusCode:o.consoleStatusCode},dampers:{lrbGoldGlow:.08,tmdStrokeX:0,fixedAlertPulse:0,allClearEmeraldGlow:.15}},this.applyImmediatePhasePose(e)}get phase(){return this.state.phase}get autoCycle(){return this.state.autoCycle}getSnapshot(){return this.state}setAutoCycle(e){this.state.autoCycle=e}toggleAutoCycle(){return this.state.autoCycle=!this.state.autoCycle,this.state.autoCycle}setPhase(e,t=!0){const o=Et[e];this.state.phase=e,this.state.phaseIndex=o.order-1,this.state.phaseElapsedS=0,this.state.eewAlertLevel=o.eewAlertLevel,this.state.operator.consoleStatusCode=o.consoleStatusCode,t&&(this.state.autoCycle=!1),this.applyImmediatePhasePose(e)}applyImmediatePhasePose(e){const{train:t,drone:o,operator:s,dampers:a}=this.state,i=Et[e];if(this.state.eewAlertLevel=i.eewAlertLevel,s.consoleStatusCode=i.consoleStatusCode,e==="transit"){t.shinkansenSpeed=Ct,t.shinkansenSpeedKmh=270,t.shuttleSpeed=Vt,t.brakeIntensity=0,t.eewBeaconsActive=!1,t.safeStopAchieved=!1,(t.shinkansenX<-7||t.shinkansenX>7)&&(t.shinkansenX=-1.2),o.x=21.45,o.y=2.04,o.z=14.85,o.yaw=-.75,o.pitch=0,o.roll=0,o.rotorSpinRate=9,o.scanBeamActive=!1,o.scanBeamOpacity=0,o.beaconColorHex="#38bdf8",o.inspectionProgress=0,s.headYaw=-.18,s.headPitch=-.05,s.rightArmRaise=.28,s.rightArmReach=.25,s.leftArmRaise=.14,s.torsoLean=.04,s.eewButtonPressed=!1,a.lrbGoldGlow=.06,a.fixedAlertPulse=0,a.allClearEmeraldGlow=.12;return}if(e==="eew_brake"){t.shinkansenX=Math.max(-4.5,Math.min(4.8,t.shinkansenX)),t.shinkansenSpeed=Math.min(t.shinkansenSpeed,Ct*.56),t.shinkansenSpeedKmh=Math.round(t.shinkansenSpeed/Ct*270),t.shuttleX=Math.max(-6.5,Math.min(5.5,t.shuttleX)),t.shuttleSpeed=Math.min(t.shuttleSpeed,Vt*.52),t.brakeIntensity=.92,t.eewBeaconsActive=!0,t.safeStopAchieved=t.shinkansenSpeed<=.05,o.x=17.6,o.y=5.4,o.z=14.2,o.yaw=-.95,o.pitch=.12,o.roll=-.06,o.rotorSpinRate=28,o.scanBeamActive=!1,o.scanBeamOpacity=0,o.beaconColorHex="#f59e0b",s.headYaw=-.34,s.headPitch=-.1,s.rightArmRaise=.78,s.rightArmReach=.92,s.leftArmRaise=.85,s.torsoLean=.14,s.eewButtonPressed=!0,a.lrbGoldGlow=.34,a.fixedAlertPulse=.45,a.allClearEmeraldGlow=0;return}if(e==="swave_dampen"){t.shinkansenX=Math.max(-3.5,Math.min(6.2,t.shinkansenX)),t.shinkansenSpeed=0,t.shinkansenSpeedKmh=0,t.shuttleSpeed=0,t.brakeIntensity=.72,t.eewBeaconsActive=!0,t.safeStopAchieved=!0,o.x=13.8,o.y=10.6,o.z=4.2,o.yaw=-1.35,o.pitch=.08,o.roll=.04,o.rotorSpinRate=24,o.scanBeamActive=!1,o.scanBeamOpacity=0,o.beaconColorHex="#fbbf24",s.headYaw=-.46,s.headPitch=.06,s.rightArmRaise=.56,s.rightArmReach=.62,s.leftArmRaise=.52,s.torsoLean=.12,s.eewButtonPressed=!1,a.lrbGoldGlow=1,a.fixedAlertPulse=.95,a.allClearEmeraldGlow=0;return}t.shinkansenSpeed=.9,t.shinkansenSpeedKmh=53,t.shuttleSpeed=.7,t.brakeIntensity=0,t.eewBeaconsActive=!1,t.safeStopAchieved=!0,o.x=12.2,o.y=7.2,o.z=2.6,o.yaw=-1.65,o.pitch=.06,o.roll=.04,o.rotorSpinRate=26,o.scanBeamActive=!0,o.scanBeamOpacity=.88,o.beaconColorHex="#10b981",o.inspectionProgress=.25,s.headYaw=-.28,s.headPitch=.12,s.rightArmRaise=.76,s.rightArmReach=.48,s.leftArmRaise=.34,s.torsoLean=-.02,s.eewButtonPressed=!1,a.lrbGoldGlow=.14,a.fixedAlertPulse=0,a.allClearEmeraldGlow=1}step(e,t=!1){const o=ka(e),a=o*(t?.28:1);if(this.state.phaseChangedThisStep=!1,this.state.totalElapsedS+=o,this.state.phaseElapsedS+=o,this.state.autoCycle){const z=Et[this.state.phase];if(this.state.phaseElapsedS>=z.durationS){const oe=(this.state.phaseIndex+1)%co.length,he=co[oe];this.state.phase=he,this.state.phaseIndex=oe,this.state.phaseElapsedS=0,this.state.phaseChangedThisStep=!0,this.applyImmediatePhasePose(he)}}const i=this.state.totalElapsedS,l=this.state.phaseElapsedS,{train:r,drone:c,operator:h,dampers:u,phase:d}=this.state;if(d==="transit")r.shinkansenSpeed=we(r.shinkansenSpeed,Ct,2.2,a),r.shuttleSpeed=we(r.shuttleSpeed,Vt,2.2,a),r.brakeIntensity=we(r.brakeIntensity,0,5,a),r.eewBeaconsActive=!1,r.safeStopAchieved=!1;else if(d==="eew_brake"){r.shinkansenSpeed=Math.max(0,r.shinkansenSpeed-ya*a),r.shuttleSpeed=Math.max(0,r.shuttleSpeed-ga*a);const z=r.shinkansenSpeed>.04?1:.78;r.brakeIntensity=we(r.brakeIntensity,z,7,a),r.eewBeaconsActive=!0,r.safeStopAchieved=r.shinkansenSpeed<=.04&&r.shuttleSpeed<=.04}else if(d==="swave_dampen")r.shinkansenSpeed=0,r.shuttleSpeed=0,r.brakeIntensity=.62+.16*Math.sin(i*6.5),r.eewBeaconsActive=!0,r.safeStopAchieved=!0;else{const z=l>1.8?1.65:.75;r.shinkansenSpeed=we(r.shinkansenSpeed,z,1.5,a),r.shuttleSpeed=we(r.shuttleSpeed,z*.78,1.5,a),r.brakeIntensity=we(r.brakeIntensity,0,4.5,a),r.eewBeaconsActive=!1,r.safeStopAchieved=!0}r.shinkansenX+=r.shinkansenSpeed*a,r.shinkansenX>Io&&(r.shinkansenX=Eo),r.shuttleX-=r.shuttleSpeed*a,r.shuttleX<Eo&&(r.shuttleX=Io),r.shinkansenSpeedKmh=Math.round(Math.max(0,Math.min(300,r.shinkansenSpeed/Ct*270)));let f=21.45,v=2.04,m=14.85,M=-.75,S=0,w=0,y=9,b=0;if(d==="transit")v=2.04+Math.sin(i*2.2)*.05,c.scanBeamActive=!1,c.beaconColorHex="#38bdf8",c.inspectionProgress=0;else if(d==="eew_brake")f=17.4+Math.sin(i*1.4)*.55,v=5.4+Math.sin(i*2.8)*.25,m=13.6+Math.cos(i*1.2)*.45,M=-1.02+Math.sin(i*.9)*.14,S=.1,w=Math.cos(i*1.4)*.08,y=29,c.scanBeamActive=!1,c.beaconColorHex="#f59e0b",c.inspectionProgress=0;else if(d==="swave_dampen"){const z=i*.55;f=13.8+Math.cos(z)*1.8,v=10.6+Math.sin(i*1.9)*.35,m=2.8+Math.sin(z)*3.2,M=Math.atan2(8.4-f,.6-m),S=.09,w=-Math.sin(z)*.08,y=25,c.scanBeamActive=!1,c.beaconColorHex="#fbbf24",c.inspectionProgress=0}else{const z=i*.72;f=12.1+Math.sin(z*2)*.85,v=6.2+Math.sin(z*1.35)*2.4,m=.6+Math.cos(z*.85)*5.8,M=Math.atan2(8.4-f,m*.8-m),S=.07,w=Math.sin(z)*.09,y=27,b=.76+.18*Math.sin(i*5.2),c.scanBeamActive=!0,c.beaconColorHex="#10b981",c.inspectionProgress=Math.min(1,.25+l/Et.drone_inspect.durationS*.75)}c.x=we(c.x,f,3.6,a),c.y=we(c.y,v,3.6,a),c.z=we(c.z,m,3.6,a),c.yaw=we(c.yaw,M,4.2,a),c.pitch=we(c.pitch,S,4.5,a),c.roll=we(c.roll,w,4.5,a),c.rotorSpinRate=we(c.rotorSpinRate,y,5,a),c.scanBeamOpacity=we(c.scanBeamOpacity,b,6,a),h.breathPhase=i*2.15,this.blinkTimerS+=o;const k=this.blinkTimerS%3.6;h.blinkClosed=k>3.44?Math.sin((k-3.44)/.16*Math.PI):0;let C=-.18+Math.sin(i*.65)*.14,D=-.04+Math.sin(i*.9)*.04,G=.28+Math.sin(i*2.4)*.06,T=.24+Math.cos(i*1.9)*.05,x=.14+Math.sin(i*1.7+1.1)*.05,H=.04;d==="eew_brake"?(C=-.34+Math.sin(i*1.6)*.08,D=-.08,G=.76+Math.sin(i*4.5)*.07,T=.9+Math.sin(i*4.5)*.06,x=.86+Math.sin(i*2.1)*.04,H=.14,h.eewButtonPressed=!0):d==="swave_dampen"?(C=-.44+Math.sin(i*1.2)*.1,D=.07,G=.54+Math.sin(i*2.8)*.07,T=.6,x=.5+Math.cos(i*2.5)*.07,H=.12,h.eewButtonPressed=!1):(d==="drone_inspect"&&(C=-.26+Math.sin(i*.85)*.16,D=.14+Math.sin(i*1.1)*.05,G=.74+Math.sin(i*1.8)*.08,T=.46+Math.cos(i*1.6)*.06,x=.34+Math.sin(i*1.4)*.05,H=-.02),h.eewButtonPressed=!1),h.headYaw=we(h.headYaw,C,5.2,a),h.headPitch=we(h.headPitch,D,5.2,a),h.rightArmRaise=we(h.rightArmRaise,G,5.8,a),h.rightArmReach=we(h.rightArmReach,T,5.8,a),h.leftArmRaise=we(h.leftArmRaise,x,5.8,a),h.torsoLean=we(h.torsoLean,H,4.5,a);const I=d==="swave_dampen"?.88+.12*Math.sin(i*5.2):d==="eew_brake"?.36:d==="drone_inspect"?.12:.05,K=d==="swave_dampen"?.85+.15*Math.sin(i*7):d==="eew_brake"?.5+.25*Math.sin(i*8):0,N=d==="drone_inspect"?.88+.12*Math.sin(i*3.2):d==="transit"?.16:0;return u.lrbGoldGlow=we(u.lrbGoldGlow,I,5,a),u.fixedAlertPulse=we(u.fixedAlertPulse,K,5.5,a),u.allClearEmeraldGlow=we(u.allClearEmeraldGlow,N,4.8,a),u.tmdStrokeX=d==="swave_dampen"?Math.sin(i*3.8)*.55:d==="eew_brake"?Math.sin(i*7.2)*.14:Math.sin(i*1.4)*.03,this.state}}const Aa=Yo.memo(({input:n,rupture:e,eew:t,isolation:o,overlayMode:s,probeMode:a,cameraPreset:i,diurnalPreset:l,ruptureClockS:r,liveClockRef:c,dockClockRef:h,dockScrubberRef:u,paused:d,resetCameraToken:f,activeDrawer:v,onCrustInject:m,onOpenDrawer:M,onDirectorPhaseClock:S,t:w})=>{const y=Z.useRef(null),b=Z.useRef(null),k=Z.useRef(null),C=Z.useRef(null),D=Z.useRef(null),[G,T]=Z.useState(!1),[x,H]=Z.useState([]),[I,K]=Z.useState(null),[N,z]=Z.useState(null),[oe,he]=Z.useState("transit"),[me,Ge]=Z.useState(!1),fe=Z.useRef(null),Me=Z.useRef(null),Re=Z.useRef(new Ca("transit",!1)),ne=Z.useRef(null),ie=Z.useRef(null),be=Z.useRef(new O().fromArray(Wt.basin.pos)),Ee=Z.useRef(new O().fromArray(Wt.basin.target)),Pe=Z.useRef(!1),Ne=Z.useRef(""),xe=Z.useRef(d),Te=Z.useRef(a),De=Z.useRef(I),_=Z.useRef(N),F=Z.useRef(t),U=Z.useRef(w.viewport),V=Z.useRef(m),X=Z.useRef(M),Ce=Z.useRef(S);xe.current=d,Te.current=a,De.current=I,_.current=N,F.current=t,U.current=w.viewport,V.current=m,X.current=M,Ce.current=S;const re=Z.useCallback(P=>{Re.current.setPhase(P,!0),he(P),Ge(!1);const W=Ho(P,F.current.pArrivalS,F.current.sArrivalS);c.current=W,fe.current?.setRuptureClock(W),Ce.current(W),Me.current?.requestImmediateFrame()},[c]),Ue=Z.useCallback(()=>{const P=Re.current.toggleAutoCycle();Ge(P),Me.current?.requestImmediateFrame()},[]),J=Z.useCallback(()=>{const P=fe.current,j=ne.current,W=y.current;if(!P||!j||!W)return;if(De.current===null&&_.current===null){H(Je=>Je.length===0?Je:[]);return}const ee=W.clientWidth||1e3,Y=W.clientHeight||640;H(P.projectCalloutPins(j,ee,Y))},[]),$=Z.useCallback(P=>{const j=ne.current,W=ie.current;if(!j||!W)return;Pe.current=!1;const ee=j.position.clone().sub(W.target),Y=Math.max(W.minDistance,Math.min(W.maxDistance,ee.length()*P));ee.setLength(Y),j.position.copy(W.target).add(ee),W.update()},[]);Z.useEffect(()=>{const P=Wt[i];be.current.fromArray(P.pos),Ee.current.fromArray(P.target),Pe.current=!0},[i,f]),Z.useEffect(()=>{c.current=r,fe.current?.setRuptureClock(r);const P=`${U.current.waveClock}${r.toFixed(1)}s`;k.current&&(k.current.textContent=P),h.current&&(h.current.textContent=P),u.current&&(u.current.value=r.toFixed(1))},[r,c,h,u]),Z.useEffect(()=>{const P=y.current;if(!P)return;const j=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;let W,ee,Y;try{const Je=new ho,dt=Math.max(P.clientWidth||1e3,300),bt=Math.max(P.clientHeight||640,300),ce=new Fo(42,dt/bt,.4,700);ce.position.fromArray(Wt.basin.pos),ne.current=ce;let Le=P.getBoundingClientRect();for(W=new na({container:P,scene:Je,camera:ce,hasRaycast:!0,preserveDrawingBuffer:!1,swiftshaderMaxDpr:.5,swiftshaderMinFrameIntervalMs:380,enablePostBloomOnHighGpu:!1,onResize:(le,ge)=>{const Se=P.getBoundingClientRect();Le={...Se,left:Se.left,top:Se.top,width:le,height:ge}},onTelemetry:le=>{const ge=b.current;if(!ge)return;const Se=le.renderTier==="high-gpu"?"GPU":"SW";if(le.paused){ge.textContent=`PAUSED | 0ms | ${Se}`;return}const Ze=Math.min(60,Math.round(le.fpsRolling)),te=le.cpuFrameMs!==void 0?le.cpuFrameMs.toFixed(1):"1.4";ge.textContent=`${Ze} FPS | ${te}ms | ${Se}`}}),ee=new xa(W.renderer,W.registry,W.renderTier==="balanced-swiftshader"),W.scene.fog=ee.scene.fog;ee.scene.children.length>0;)W.scene.add(ee.scene.children[0]);W.scene.environment=ee.scene.environment,W.scene.environmentIntensity=ee.scene.environmentIntensity,Object.defineProperty(ee,"scene",{value:W.scene,writable:!1}),ee.applyAtmosphere(Zt.coastal),Y=new ms(ce,W.renderer.domElement),ie.current=Y,Y.target.fromArray(Wt.basin.target),Y.enableDamping=!0,Y.dampingFactor=.065,Y.enableZoom=!1,Y.maxPolarAngle=Math.PI*.49,Y.minDistance=8.5,Y.maxDistance=115,Y.update();let nt=0,ut=!1;const St=()=>{Pe.current=!1,ut=!0},pt=()=>{ut=!1},mt=()=>{if(De.current===null&&_.current===null)return;const le=performance.now();if(le-nt<180)return;nt=le;const ge=W.getContainerSize();H(ee.projectCalloutPins(ce,ge.width||1e3,ge.height||640))};Y.addEventListener("start",St),Y.addEventListener("end",pt),Y.addEventListener("change",mt);const Ve=W.renderer.domElement;let L=0,q=0,ve=0;const de=le=>{Le=Ve.getBoundingClientRect(),L=le.clientX,q=le.clientY},_e=le=>{if(ut)return;const ge=performance.now();if(ge-ve<50)return;ve=ge;const Se=Le;if(Se.width<=0||Se.height<=0)return;const Ze=(le.clientX-Se.left)/Se.width*2-1,te=-((le.clientY-Se.top)/Se.height)*2+1,xt=ee.pickSceneAtNdc(Ze,te,ce,W.scratch,!1),At=xt.kind==="tower-fixed"?"tower-fixed":xt.kind==="tower-lrb"?"tower-lrb":xt.kind==="fault"?"epicenter":null;At!==De.current&&K(At)},Ye=le=>{if(Math.hypot(le.clientX-L,le.clientY-q)>6)return;const ge=Ve.getBoundingClientRect();if(ge.width<=0||ge.height<=0)return;const Se=(le.clientX-ge.left)/ge.width*2-1,Ze=-((le.clientY-ge.top)/ge.height)*2+1,te=ee.pickSceneAtNdc(Se,Ze,ce,W.scratch);if(te.kind==="tower-fixed"){z("tower-fixed"),Te.current==="inspect"&&X.current("lrb");return}if(te.kind==="tower-lrb"){z("tower-lrb"),Te.current==="inspect"&&X.current("lrb");return}if(te.kind==="fault"&&te.focalDepthKm!==void 0){z("epicenter"),V.current({focalDepthKm:te.focalDepthKm,...te.epicentralDistanceKm!==void 0?{epicentralDistanceKm:te.epicentralDistanceKm}:{}},!0);return}te.kind==="crust"&&te.epicentralDistanceKm!==void 0&&(z("epicenter"),Te.current==="station"&&te.vs30Ms!==void 0?V.current({epicentralDistanceKm:te.epicentralDistanceKm,vs30Ms:te.vs30Ms},!1):V.current({epicentralDistanceKm:te.epicentralDistanceKm,...te.vs30Ms!==void 0?{vs30Ms:te.vs30Ms}:{}},!0))},et=le=>{if(!(le.ctrlKey||le.metaKey||le.altKey))return;le.preventDefault(),Pe.current=!1;const ge=le.deltaY>0?1.09:.92,Se=W.scratch.vec3A.copy(ce.position).sub(Y.target),Ze=Math.max(Y.minDistance,Math.min(Y.maxDistance,Se.length()*ge));Se.setLength(Ze),ce.position.copy(Y.target).add(Se),Y.update()};Ve.addEventListener("pointerdown",de),Ve.addEventListener("pointermove",_e),Ve.addEventListener("pointerup",Ye),Ve.addEventListener("wheel",et,{passive:!1}),fe.current=ee,Me.current=W;let ft=-1;const Dt=j?.25:1;return W.start((le,ge)=>{const Se=Math.min(le,.05);if(!xe.current){let te=c.current+Se*1.15*Dt;te>45&&(te=0),c.current=te;const xt=`${U.current.waveClock}${te.toFixed(1)}s`;k.current&&(k.current.textContent=xt),h.current&&(h.current.textContent=xt),u.current&&(u.current.value=te.toFixed(1));const At=F.current,yt=te>=At.sArrivalS?2:te>=At.pArrivalS?1:0;yt!==ft&&(ft=yt,C.current&&(C.current.className=yt===2?"obs-frosted-pill status-s":yt===1?"obs-frosted-pill status-p":"obs-frosted-pill status-waiting"),D.current&&(D.current.textContent=yt===2?U.current.stationStatusS:yt===1?U.current.stationStatusP:U.current.stationStatusWaiting))}if(Pe.current){const te=1-Math.exp(-6.5*Se);ce.position.lerp(be.current,te),Y.target.lerp(Ee.current,te),ce.position.distanceTo(be.current)<.08&&Y.target.distanceTo(Ee.current)<.08&&(Pe.current=!1)}const Ze=xe.current?Re.current.getSnapshot():Re.current.step(Se,j);if(Ze.phaseChangedThisStep){const te=Ho(Ze.phase,F.current.pArrivalS,F.current.sArrivalS);c.current=te,he(Ze.phase),Ce.current(te)}Y.update(),ee.updateFrame(ge,c.current,Ze)}),()=>{Y.removeEventListener("start",St),Y.removeEventListener("end",pt),Y.removeEventListener("change",mt),Ve.removeEventListener("pointerdown",de),Ve.removeEventListener("pointermove",_e),Ve.removeEventListener("pointerup",Ye),Ve.removeEventListener("wheel",et),Y.dispose(),ee.dispose(),W.dispose(),fe.current=null,Me.current=null,ne.current=null,ie.current=null}}catch{T(!0);return}},[c,h,u]),Z.useEffect(()=>{const P=fe.current,j=Me.current;if(!P)return;P.syncStateToScene({input:n,rupture:e,eew:t,isolation:o,overlayMode:s,timeOfDayHours:Zt[l],elapsedS:c.current,hoveredTargetId:I,selectedTargetId:N});const W=j?.renderTier==="balanced-swiftshader"?l:`${l}|${n.stories}`;W!==Ne.current&&(Ne.current=W,j?.invalidateShadows()),j?.requestImmediateFrame(),J()},[n,e,t,o,s,l,I,N,c,J]);const se=r>=t.sArrivalS?{cls:"status-s",label:w.viewport.stationStatusS}:r>=t.pArrivalS?{cls:"status-p",label:w.viewport.stationStatusP}:{cls:"status-waiting",label:w.viewport.stationStatusWaiting},ye=["eew","lrb","compare","export"];return B.jsxs("section",{className:"obs-stage-viewport","aria-label":"3D Stratified Coastal Seismic Basin",children:[B.jsx("div",{className:"obs-canvas-mount",ref:y}),G&&B.jsxs("div",{className:"obs-fallback-box",children:[B.jsx("strong",{children:w.viewport.fallbackBanner}),B.jsxs("span",{children:["Mw ",e.momentMagnitude.toFixed(2)," | PGA ",e.pgaG.toFixed(3),"g | MMI"," ",e.mmiRoman," | LRB -",o.driftReductionPct.toFixed(1),"%"]})]}),B.jsxs("div",{className:"obs-hud-tl",children:[B.jsxs("div",{ref:C,className:`obs-frosted-pill ${se.cls}`,children:[B.jsx("span",{className:"obs-status-dot"}),B.jsx("span",{ref:D,children:se.label}),B.jsx("span",{className:"obs-hud-sep",children:"|"}),B.jsxs("span",{ref:k,children:[w.viewport.waveClock,r.toFixed(1),"s"]}),B.jsx("span",{className:"obs-hud-sep",children:"|"}),B.jsx("span",{"data-testid":"hud-sky-mood",children:w.viewport.skyMoodLabels[l]})]}),B.jsxs("div",{className:"obs-frosted-pill muted",children:[B.jsx("span",{ref:b,children:"60 FPS | 1.8ms | SW"}),B.jsx("span",{className:"obs-hud-sep",children:"|"}),B.jsx("span",{"data-testid":"living-world-status",className:`obs-live-tag phase-${oe}`,children:w.viewport.livingWorld.statusTags[oe]}),B.jsx("span",{className:"obs-hud-sep",children:"|"}),B.jsx("span",{children:w.viewport.probeHint[a]})]})]}),B.jsx("div",{className:"obs-hud-tr",role:"toolbar","aria-label":"Analytical Workbenches",children:ye.map(P=>B.jsx("button",{type:"button","data-testid":`hud-drawer-${P}`,className:`obs-hud-drawer-btn ${v===P?"active":""}`,onClick:()=>M(P),children:w.drawerTabs[P]},P))}),x.length>0&&B.jsxs("div",{className:"obs-callout-layer","aria-hidden":"true",children:[B.jsx("svg",{className:"obs-callout-svg",children:x.map(P=>B.jsxs("g",{children:[B.jsx("line",{x1:P.anchorX,y1:P.anchorY,x2:P.cardX+12,y2:P.cardY+P.heightPx,stroke:"#38bdf8",strokeWidth:"1.5"}),B.jsx("circle",{cx:P.anchorX,cy:P.anchorY,r:"4",fill:"#f59e0b",stroke:"#0b1628",strokeWidth:"1.5"})]},P.id))}),x.map(P=>B.jsxs("div",{className:"obs-callout-card",style:{left:P.cardX,top:P.cardY,minWidth:P.widthPx},children:[B.jsxs("div",{className:"obs-callout-head",children:[B.jsx("strong",{children:P.title}),P.badge&&B.jsx("span",{className:"obs-callout-badge",children:P.badge})]}),P.subtitle&&B.jsx("div",{className:"obs-callout-sub",children:P.subtitle})]},P.id))]}),B.jsxs("div",{className:"obs-director-bar",role:"toolbar","aria-label":w.viewport.livingWorld.ariaLabel,"data-testid":"living-world-director",children:[co.map(P=>{const j=oe===P;return B.jsxs("button",{type:"button","data-testid":`phase-${P}`,className:`obs-phase-btn phase-${P} ${j?"active":""}`,"aria-pressed":j,onClick:()=>re(P),children:[B.jsx("span",{className:"obs-phase-dot","aria-hidden":"true"}),B.jsx("span",{children:w.viewport.livingWorld.phases[P]})]},P)}),B.jsx("button",{type:"button","data-testid":"btn-auto-cycle",className:`obs-auto-btn ${me?"active":""}`,"aria-pressed":me,onClick:Ue,children:me?w.viewport.livingWorld.autoOn:w.viewport.livingWorld.autoOff})]}),B.jsx("div",{className:"obs-hud-bl",children:B.jsxs("div",{className:"obs-frosted-legend",children:[B.jsxs("span",{className:"obs-swatch",children:[B.jsx("span",{className:"obs-swatch-dot",style:{background:"#6366f1"}}),w.viewport.pWaveShort," (",t.pArrivalS.toFixed(1),"s)"]}),B.jsxs("span",{className:"obs-swatch",children:[B.jsx("span",{className:"obs-swatch-dot",style:{background:"#f43f5e"}}),w.viewport.sWaveShort," (",t.sArrivalS.toFixed(1),"s)"]}),B.jsxs("span",{className:"obs-swatch",children:[B.jsx("span",{className:"obs-swatch-dot",style:{background:"#e11d48"}}),w.viewport.fixedTower," (",o.fixedPeakDriftPct.toFixed(2),"%)"]}),B.jsxs("span",{className:"obs-swatch",children:[B.jsx("span",{className:"obs-swatch-dot",style:{background:"#10b981"}}),w.viewport.isolatedTower," (-",o.driftReductionPct.toFixed(0),"%)"]})]})}),B.jsxs("div",{className:"obs-hud-br",role:"group","aria-label":"3D Camera Zoom",children:[B.jsx("button",{type:"button","data-testid":"btn-zoom-in",className:"obs-hud-zoom-btn",onClick:()=>$(.84),title:"Zoom In (Ctrl + Scroll)","aria-label":"Zoom In",children:"+"}),B.jsx("button",{type:"button","data-testid":"btn-zoom-out",className:"obs-hud-zoom-btn",onClick:()=>$(1.18),title:"Zoom Out (Ctrl + Scroll)","aria-label":"Zoom Out",children:"-"})]})]})});export{Aa as Seismic3DViewport,Aa as default};
