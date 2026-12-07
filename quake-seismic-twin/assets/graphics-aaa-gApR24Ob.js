const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three-vendor-qDiyyMgu.js"])))=>i.map(i=>d[i]);
import{_ as Kt,R as ys,r as E,j as R}from"./react-vendor-Sj3wWqGW.js";import{P as ks,F as ls,S as Co,a as ue,b as ot,C as I,B as Po,M as v,c as At,d as Le,D as ut,T as Vt,e as Mo,R as So,U as bo,f as Jt,L as Xt,g as xo,h as eo,N as Ut,V as X,i as Ht,A as Pt,j as Cs,k as Qe,l as No,W as Ps,m as As,n as cs,o as hs,p as us,q as Gs,r as Ds,s as Rs,t as Ts,u as Is,Q as Ao,v as to,I as Ce,w as Es,G as de,x as W,y as Ws,z as bt,E as G,H as se,J as _o,K as co,O as ds,X as so,Y as rt,Z as ao,_ as no,$ as Hs,a0 as zs,a1 as ps,a2 as Oo,a3 as Fs,a4 as Vo,a5 as Uo,a6 as Bs,a7 as Xo,a8 as Ls}from"./three-vendor-qDiyyMgu.js";const ho={dawnToNoon:8.5,noonToGolden:16,goldenToNight:18.75},Ns={dawn:6,noon:12.5,golden:17.25,night:20.5},_s={vernal:0,summer:21.5,autumnal:-2,winter:-21.5};function k(n){const e=n.replace("#",""),t=parseInt(e,16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function ht(n){const e=Math.round(it(n.r)*255),t=Math.round(it(n.g)*255),o=Math.round(it(n.b)*255);return`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function it(n){return n<0?0:n>1?1:n}function ms(n){const e=it(n);return e*e*(3-2*e)}function Rt(n,e,t){return n+(e-n)*t}function ft(n,e,t){return{r:n.r+(e.r-n.r)*t,g:n.g+(e.g-n.g)*t,b:n.b+(e.b-n.b)*t}}function Oe(n,e,t){return e===n?t<n?0:1:ms((t-n)/(e-n))}const kt=[{hour:4.5,zenith:k("#070d1c"),midSky:k("#0f1a33"),horizon:k("#1c2a48"),sun:k("#6c84b8"),ambientSky:k("#1a2a4c"),ambientGround:k("#111622"),cloudTint:k("#243352"),waterDeep:k("#06101f"),waterShallow:k("#112238"),sunIntensity:.12,hemiIntensity:.36,envIntensity:.72,exposure:.94,fogDensity:72e-5},{hour:6,zenith:k("#223868"),midSky:k("#676898"),horizon:k("#f0a173"),sun:k("#ffbe88"),ambientSky:k("#95a3cb"),ambientGround:k("#473b36"),cloudTint:k("#f6c3a4"),waterDeep:k("#11263d"),waterShallow:k("#24475e"),sunIntensity:2.15,hemiIntensity:.78,envIntensity:.92,exposure:1.04,fogDensity:58e-5},{hour:8.5,zenith:k("#1f5aa8"),midSky:k("#5d96d6"),horizon:k("#c8dff2"),sun:k("#fff0d6"),ambientSky:k("#a6c9ee"),ambientGround:k("#59564e"),cloudTint:k("#f6f8fc"),waterDeep:k("#0e3252"),waterShallow:k("#1f5c78"),sunIntensity:3.05,hemiIntensity:.96,envIntensity:1.02,exposure:1.06,fogDensity:44e-5},{hour:12.5,zenith:k("#1450a3"),midSky:k("#4c8fd8"),horizon:k("#c9e4f7"),sun:k("#fff9ee"),ambientSky:k("#b8d7f5"),ambientGround:k("#68645a"),cloudTint:k("#ffffff"),waterDeep:k("#0c385a"),waterShallow:k("#1c6985"),sunIntensity:3.55,hemiIntensity:1.08,envIntensity:1.12,exposure:1.05,fogDensity:38e-5},{hour:15.5,zenith:k("#0e4b96"),midSky:k("#3d86cf"),horizon:k("#c4def2"),sun:k("#fff2d6"),ambientSky:k("#b0d2f0"),ambientGround:k("#565b53"),cloudTint:k("#ffffff"),waterDeep:k("#073252"),waterShallow:k("#177291"),sunIntensity:3.85,hemiIntensity:1.02,envIntensity:1.12,exposure:1.07,fogDensity:42e-5},{hour:17.25,zenith:k("#23345e"),midSky:k("#7d566d"),horizon:k("#f39c55"),sun:k("#ffb464"),ambientSky:k("#c49888"),ambientGround:k("#503d32"),cloudTint:k("#ffc184"),waterDeep:k("#10243b"),waterShallow:k("#2b495f"),sunIntensity:2.95,hemiIntensity:.84,envIntensity:.98,exposure:1.12,fogDensity:54e-5},{hour:18.75,zenith:k("#0d1936"),midSky:k("#21315c"),horizon:k("#6f4f5c"),sun:k("#d87b56"),ambientSky:k("#465a8a"),ambientGround:k("#222129"),cloudTint:k("#7d5e72"),waterDeep:k("#091529"),waterShallow:k("#162c47"),sunIntensity:.68,hemiIntensity:.56,envIntensity:.82,exposure:1.04,fogDensity:66e-5},{hour:20.5,zenith:k("#050a18"),midSky:k("#0c1730"),horizon:k("#202f4d"),sun:k("#7b96cc"),ambientSky:k("#263a66"),ambientGround:k("#141720"),cloudTint:k("#223254"),waterDeep:k("#040c1a"),waterShallow:k("#0d1e36"),sunIntensity:.24,hemiIntensity:.44,envIntensity:.72,exposure:.98,fogDensity:74e-5},{hour:24,zenith:k("#050916"),midSky:k("#0a142a"),horizon:k("#192742"),sun:k("#6d88bf"),ambientSky:k("#1f3159"),ambientGround:k("#10131c"),cloudTint:k("#1d2c4a"),waterDeep:k("#040b17"),waterShallow:k("#0b1b30"),sunIntensity:.18,hemiIntensity:.38,envIntensity:.68,exposure:.95,fogDensity:76e-5}];function Os(n){return n<ho.dawnToNoon?n<4.75?"night":"dawn":n<ho.noonToGolden?"noon":n<ho.goldenToNight?"golden":"night"}function Yo(n,e="vernal",t=10.77){const o=(n%24+24)%24;let s=kt[0],a=kt[kt.length-1];for(let Ge=0;Ge<kt.length-1;Ge++){const Ee=kt[Ge],Fe=kt[Ge+1];if(o>=Ee.hour&&o<=Fe.hour){s=Ee,a=Fe;break}}const i=Math.max(a.hour-s.hour,1e-4),l=o<kt[0].hour?0:ms((o-s.hour)/i),r=_s[e]*Math.PI/180,c=t*Math.PI/180,h=(o-12.15)*15*Math.PI/180,d=Math.sin(c)*Math.sin(r)+Math.cos(c)*Math.cos(r)*Math.cos(h),u=Math.max(-1,Math.min(1,d)),m=Math.asin(u),p=m*180/Math.PI,f=Math.max(Math.cos(m),1e-4),w=Math.max(-1,Math.min(1,(Math.sin(r)-Math.sin(c)*u)/(Math.cos(c)*f)));let M=Math.acos(w)*180/Math.PI;h>0&&(M=360-M);const b=M*Math.PI/180,S=Math.max(m,-12*Math.PI/180),x=Math.cos(S)*Math.sin(b),C=Math.sin(S),P=-Math.cos(S)*Math.cos(b),A=Math.hypot(x,C,P)||1,D=[x/A,C/A,P/A],T=b+Math.PI*.78,g=34*Math.PI/180,z=Math.cos(g)*Math.sin(T),H=Math.sin(g),U=-Math.cos(g)*Math.cos(T),O=Math.hypot(z,H,U)||1,L=[z/O,H/O,U/O],ae=it((p+4)/72),le=Oe(5.2,6.1,o)*(1-Oe(6.8,8.2,o)),pe=Oe(15.6,17.2,o)*(1-Oe(17.7,18.8,o)),Re=it(Math.max(le,pe)),Te=Oe(4.7,5.4,o)*(1-Oe(5.7,6.4,o)),ye=Oe(17.9,18.65,o)*(1-Oe(19.1,20.1,o)),Me=it(Math.max(Te,ye)),ce=it(Math.max(1-Oe(5.1,6.2,o),Oe(18,19.6,o))),ie=it(Math.max(1-Oe(5.8,7.2,o),.18+.82*Oe(16.2,18.9,o))),Pe=it(Math.max(1-Oe(4.8,5.7,o),Oe(18.6,20.2,o))),ze=it(Math.max(1-Oe(5,6.1,o),Oe(17.6,19.5,o))),He=ft(s.zenith,a.zenith,l),Ze=ft(s.midSky,a.midSky,l),me=ft(s.horizon,a.horizon,l),ke=ft(s.sun,a.sun,l),Se=ft(s.ambientSky,a.ambientSky,l),B=ft(s.ambientGround,a.ambientGround,l),F=ft(s.cloudTint,a.cloudTint,l),j=ft(s.waterDeep,a.waterDeep,l),Y=ft(s.waterShallow,a.waterShallow,l),Z=e==="summer"?.03:e==="winter"?-.03:0,be=Rt(s.envIntensity,a.envIntensity,l)+Z,ne=Math.max(.65,Math.min(1.15,be)),Xe=Rt(s.sunIntensity,a.sunIntensity,l),K=Rt(.05,.72,ce),V=Rt(s.hemiIntensity,a.hemiIntensity,l),te=Rt(s.exposure,a.exposure,l),xe=Rt(s.fogDensity,a.fogDensity,l),Ae=.55+.65*Re+.35*ce;return{hours:o,season:e,activeKeyframe:Os(o),sunElevationDeg:p,sunAzimuthDeg:M,sunDirection:D,moonDirection:L,sunAltitudeFactor:ae,goldenFactor:Re,blueHourFactor:Me,nightFactor:ce,interiorWarmthFactor:ie,starVisibility:Pe,cityGlowIntensity:ze,sunIntensity:Xe,moonIntensity:K,hemiIntensity:V,envIntensity:ne,exposure:te,fogDensity:xe,specularGlitterStrength:Ae,zenithColorHex:ht(He),midSkyColorHex:ht(Ze),horizonColorHex:ht(me),fogColorHex:ht(me),sunColorHex:ht(ke),moonColorHex:"#9bb8eb",ambientSkyHex:ht(Se),ambientGroundHex:ht(B),cloudTintHex:ht(F),cityGlowColorHex:"#ff9d52",waterDeepHex:ht(j),waterShallowHex:ht(Y)}}function Vs(n,e,t,o,s,a=.035){const i=new Co,l=[],r=new ue(48,32,20),c=new ot({side:Po,depthWrite:!1,uniforms:{uZenith:{value:new I(e)},uHorizon:{value:new I(t)},uGround:{value:new I(o)}},vertexShader:`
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
    `}),h=new v(r,c);i.add(h),l.push(r,c);const d=new At(1,1);l.push(d);for(const m of s){const p=new I(m.colorHex).multiplyScalar(m.intensity),f=new Le({color:p,side:ut,toneMapped:!1}),w=new v(d,f);w.position.set(m.position[0],m.position[1],m.position[2]),w.scale.set(m.size[0],m.size[1],1),w.lookAt(m.lookAt[0],m.lookAt[1],m.lookAt[2]),i.add(w),l.push(f)}const u=n.fromScene(i,a);for(const m of l)m.dispose();return u}class Us{renderer;defaultSeason;targets={};lastKeyframe=null;lastShadowHours=null;lastShadowSeason=null;isDisposed=!1;constructor(e,t="vernal"){this.renderer=e,this.defaultSeason=t}ensureKeyframe(e,t=this.defaultSeason){const o=this.targets[e];if(o)return o;const s=new ks(this.renderer);s.compileEquirectangularShader();const a=this.bakeKeyframe(s,e,t);return s.dispose(),this.targets[e]=a,a}bakeKeyframe(e,t,o){const s=Yo(Ns[t],o),[a,i,l]=s.sunDirection,r=[a*24,Math.max(i*24,3.2),l*24],c=[];if(t==="night"){const[h,d,u]=s.moonDirection;c.push({position:[h*24,d*24,u*24],lookAt:[0,0,0],size:[7.5,7.5],colorHex:"#a8c6ff",intensity:3.4},{position:[-18,2.2,-16],lookAt:[0,2,0],size:[26,4.2],colorHex:"#ffab5e",intensity:1.55},{position:[18,2.4,-14],lookAt:[0,2,0],size:[22,3.6],colorHex:"#4f9eff",intensity:1.15},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182b54",intensity:.9})}else t==="golden"?c.push({position:r,lookAt:[0,0,0],size:[11,11],colorHex:"#ffba6b",intensity:5.2},{position:[r[0]*.9,3,r[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f5924d",intensity:1.85},{position:[-r[0],11,-r[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#6a82bd",intensity:1.15}):t==="dawn"?c.push({position:r,lookAt:[0,0,0],size:[10,10],colorHex:"#ffc794",intensity:4.4},{position:[r[0]*.85,3.2,r[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f0a67d",intensity:1.65},{position:[-r[0],12,-r[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#7e97d1",intensity:1.1}):c.push({position:r,lookAt:[0,0,0],size:[10,10],colorHex:"#fff9eb",intensity:4.9},{position:[0,24,0],lookAt:[0,0,0],size:[26,26],colorHex:"#b8dbfa",intensity:1.35},{position:[20,6,12],lookAt:[0,2,0],size:[24,8],colorHex:"#e6f1fa",intensity:1.1});return Vs(e,s.zenithColorHex,s.horizonColorHex,s.ambientGroundHex,c,.032)}getKeyframeTexture(e){return this.ensureKeyframe(e).texture}applyToScene(e,t,o,s="vernal",a){const i=Yo(o,s);if(!this.isDisposed&&this.lastKeyframe!==i.activeKeyframe&&(e.environment=this.ensureKeyframe(i.activeKeyframe,s).texture,this.lastKeyframe=i.activeKeyframe),e.environmentIntensity=i.envIntensity,t.toneMappingExposure=i.exposure,a){const l=a.sunDistance??180;if(a.sunLight){const[r,c,h]=i.sunDirection;a.sunLight.position.set(r*l,Math.max(c*l,12),h*l),a.sunLight.color.set(i.sunColorHex),a.sunLight.intensity=i.sunIntensity,!t.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-o)>.001||this.lastShadowSeason!==s)&&(t.shadowMap.needsUpdate=!0,this.lastShadowHours=o,this.lastShadowSeason=s)}if(a.moonLight){const[r,c,h]=i.moonDirection;a.moonLight.position.set(r*l,c*l,h*l),a.moonLight.color.set(i.moonColorHex),a.moonLight.intensity=i.moonIntensity}a.hemiLight&&(a.hemiLight.color.set(i.ambientSkyHex),a.hemiLight.groundColor.set(i.ambientGroundHex),a.hemiLight.intensity=i.hemiIntensity),a.fog&&(a.fog.color.set(i.fogColorHex),a.fog instanceof ls&&(a.fog.density=i.fogDensity))}return i}dispose(){if(!this.isDisposed){this.isDisposed=!0;for(const e of Object.values(this.targets))e?.dispose()}}}class Xs{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof Vt&&(this.trackedTextures+=1)),e}trackMany(e){for(const t of e)this.track(t)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function dt(n,e,t,o){const s=(n%t+t)%t,a=(e%t+t)%t;let i=s*374761393+a*668265263+o*1442695041|0;return i=(i^i>>>13)*1274126177|0,i=i^i>>>16,(i>>>0)/4294967295}function Zo(n){return n*n*n*(n*(n*6-15)+10)}function fs(n,e,t,o){const s=Math.max(1,Math.round(t)),a=n*s,i=e*s,l=Math.floor(a),r=Math.floor(i),c=Zo(a-l),h=Zo(i-r),d=dt(l,r,s,o),u=dt(l+1,r,s,o),m=dt(l,r+1,s,o),p=dt(l+1,r+1,s,o),f=d+(u-d)*c,w=m+(p-m)*c;return f+(w-f)*h}function gt(n,e,t,o,s,a=.5){let i=0,l=.5,r=0,c=t;for(let h=0;h<o;h++)i+=l*fs(n,e,c,s+h*97),r+=l,c*=2,l*=a;return r>0?i/r:0}function Ys(n,e,t,o){const s=Math.max(1,Math.round(t)),a=n*s,i=e*s,l=Math.floor(a),r=Math.floor(i);let c=9,h=9,d=0;for(let u=-1;u<=1;u++)for(let m=-1;m<=1;m++){const p=l+m,f=r+u,w=dt(p,f,s,o+17),M=dt(p,f,s,o+53),b=p+w-a,S=f+M-i,x=Math.hypot(b,S);x<c?(h=c,c=x,d=dt(p,f,s,o+131)):x<h&&(h=x)}return{f1:Math.min(1,c),f2MinusF1:Math.min(1,h-c),cellId:d}}function ee(n){const e=Math.round(n*255);return e<0?0:e>255?255:e}function pt(n){return n<0?0:n>1?1:n}function Et(n,e,t){return n+(e-n)*t}function tt(n){return new Uint8Array(new ArrayBuffer(n*n*4))}function Zs(n,e,t){const o=tt(e),s=e-1,a=(e&s)===0,i=(l,r)=>{const c=a?l&s:(l%e+e)%e,h=a?r&s:(r%e+e)%e;return n[h*e+c]};for(let l=0;l<e;l++)for(let r=0;r<e;r++){const c=i(r-1,l-1),h=i(r,l-1),d=i(r+1,l-1),u=i(r-1,l),m=i(r+1,l),p=i(r-1,l+1),f=i(r,l+1),w=i(r+1,l+1),M=(d+2*m+w-(c+2*u+p))*t,b=(p+2*f+w-(c+2*h+d))*t,S=-M,x=-b,C=1,P=1/Math.hypot(S,x,C),A=(l*e+r)*4;o[A]=ee(S*P*.5+.5),o[A+1]=ee(x*P*.5+.5),o[A+2]=ee(C*P*.5+.5),o[A+3]=255}return o}function zt(n,e,t,o,s){const a=new Mo(n,e,e,So,bo);return a.colorSpace=t,a.wrapS=Jt,a.wrapT=Jt,a.repeat.set(o,s),a.magFilter=Xt,a.minFilter=xo,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function io(n,e,t,o,s,a,i,l,r=!1){const c=a.repeatX??1,h=a.repeatY??1,d=a.normalStrength??2.4,u=Zs(o,e,d),m=zt(t,e,eo,c,h),p=zt(u,e,Ut,c,h),f=zt(s,e,Ut,c,h),w=i?zt(i,e,Ut,c,h):void 0,M=l?zt(l,e,eo,c,h):void 0,b=[m,p,f];w&&b.push(w),M&&b.push(M),a.registry&&a.registry.trackMany(b);const S={id:n,size:e,map:m,normalMap:p,roughnessMap:f,metalnessMap:w,emissiveMap:M,heightData:r?o:void 0,setRepeat(x,C){for(const P of b)P.repeat.set(x,C);return S},dispose(){for(const x of b)x.dispose()}};return S}function js(n={}){const e=n.size??512,t=n.seed??101,o=tt(e),s=tt(e),a=new Float32Array(e*e);for(let i=0;i<e;i++){const l=i/e;for(let r=0;r<e;r++){const c=r/e,h=gt(c,l,4,4,t,.55)*.18,d=.5+.35*Math.sin((l*14+h*10)*Math.PI*2)+.15*Math.sin((l*34-h*16)*Math.PI*2),u=gt(c,l,16,4,t+31,.52),m=Ys(c*2,l*.65,18,t+73),p=m.f1<.14?(.14-m.f1)/.14:0,f=c*2%1,w=l*4%1,M=f<.008||w<.01?1:0,b=pt(d*.65+u*.35),S=Et(.76,.91,b)-p*.16-M*.18,x=Et(.71,.87,b)-p*.15-M*.17,C=Et(.62,.78,b)-p*.13-M*.15,P=pt(.58+(b-.5)*.22-p*.42-M*.52),A=pt(.42+(1-b)*.18+p*.28+M*.3),D=(i*e+r)*4;o[D]=ee(S),o[D+1]=ee(x),o[D+2]=ee(C),o[D+3]=255;const T=ee(A);s[D]=T,s[D+1]=T,s[D+2]=T,s[D+3]=255,a[i*e+r]=P}}return io("italian-travertine",e,o,a,s,{normalStrength:2.2,...n})}function Ks(n={}){const e=n.size??512,t=n.seed??202,o=tt(e),s=tt(e),a=new Float32Array(e*e),i=8;for(let l=0;l<e;l++){const r=l/e,c=Math.floor(r*i),h=r*i%1,d=dt(c,3,64,t)*.08-.04,u=h<.025||h>.975?1:0;for(let m=0;m<e;m++){const p=m/e,f=gt(p,r,12,5,t+11,.55),w=gt(p,r,3,3,t+47,.5),M=gt(p*.5,r*4,8,3,t+89+c*7,.5),b=(p*2+.25)%1-.5,S=(r*4+.5)%1-.5,x=Math.hypot(b,S*.5),C=x<.032?1-x/.032:0,P=.52+d+(w-.5)*.14+(f-.5)*.12,A=pt(P-u*.14-C*.22),D=pt(.55+(f-.5)*.24+(M-.5)*.1-u*.35-C*.55),T=pt(.68+(1-f)*.2+u*.12),g=(l*e+m)*4;o[g]=ee(A*.99),o[g+1]=ee(A*.98),o[g+2]=ee(A*.95),o[g+3]=255;const z=ee(T);s[g]=z,s[g+1]=z,s[g+2]=z,s[g+3]=255,a[l*e+m]=D}}return io("architectural-concrete",e,o,a,s,{normalStrength:2.6,...n})}function uo(n={}){const e=n.size??512,t=n.seed??303,o=n.preset??"fluted-bronze",s=n.flutedRibs??(o==="fluted-bronze"?24:0),i={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[o],l=tt(e),r=tt(e),c=tt(e),h=new Float32Array(e*e);for(let d=0;d<e;d++){const u=d/e;for(let m=0;m<e;m++){const p=m/e,f=gt(p*12,u*.35,8,4,t,.52),w=fs(p*48,u*1.5,4,t+41),M=s>0?.5+.5*Math.cos(p*s*Math.PI*2):.5,b=gt(p,u,4,3,t+83,.5),S=.86+f*.18+(M-.5)*.14-(1-b)*.06,x=(d*e+m)*4;l[x]=ee(i.base[0]*S),l[x+1]=ee(i.base[1]*S),l[x+2]=ee(i.base[2]*S),l[x+3]=255;const C=pt(i.roughBase+(f-.5)*.14+(w-.5)*.08+(1-M)*.08),P=ee(C);r[x]=P,r[x+1]=P,r[x+2]=P,r[x+3]=255;const A=ee(pt(i.metal-(1-b)*.08));c[x]=A,c[x+1]=A,c[x+2]=A,c[x+3]=255,h[d*e+m]=pt(.45+M*.42+(f-.5)*.14)}}return io(`brushed-metal-${o}`,e,l,h,r,{normalStrength:s>0?3.2:1.6,...n},c)}function $s(n={}){const e=n.size??512,t=n.seed??404,o=n.cols??4,s=n.rows??4,a=n.includeEmissive??!0,i=tt(e),l=tt(e),r=tt(e),c=a?tt(e):void 0,h=new Float32Array(e*e);for(let d=0;d<e;d++){const u=d/e,m=Math.floor(u*s),p=u*s%1;for(let f=0;f<e;f++){const w=f/e,M=Math.floor(w*o),b=w*o%1,S=b<.055||b>.945,x=p<.045||p>.955,C=p<.2,P=S||x,A=gt(w,u,6,3,t+19,.45),T=dt(M,m,Math.max(o,s),t+61)>.36?1:0,g=(d*e+f)*4;if(P){i[g]=ee(.16),i[g+1]=ee(.14),i[g+2]=ee(.12),i[g+3]=255;const z=ee(.32);l[g]=z,l[g+1]=z,l[g+2]=z,l[g+3]=255;const H=ee(.88);r[g]=H,r[g+1]=H,r[g+2]=H,r[g+3]=255,h[d*e+f]=.88}else if(C){i[g]=ee(.18+A*.05),i[g+1]=ee(.22+A*.05),i[g+2]=ee(.26+A*.05),i[g+3]=255;const z=ee(.24);l[g]=z,l[g+1]=z,l[g+2]=z,l[g+3]=255;const H=ee(.45);r[g]=H,r[g+1]=H,r[g+2]=H,r[g+3]=255,h[d*e+f]=.56}else{i[g]=ee(.11+A*.04),i[g+1]=ee(.18+A*.05),i[g+2]=ee(.24+A*.06),i[g+3]=255;const z=ee(.06+A*.04);l[g]=z,l[g+1]=z,l[g+2]=z,l[g+3]=255;const H=ee(.15);if(r[g]=H,r[g+1]=H,r[g+2]=H,r[g+3]=255,h[d*e+f]=.25+A*.04,c&&T){const U=pt(.4+.6*((p-.2)/.75)),O=dt(M+7,m+3,32,t+97);c[g]=ee(Et(.95,1,O)*U*.85),c[g+1]=ee(Et(.68,.86,O)*U*.85),c[g+2]=ee(Et(.38,.65,O)*U*.85),c[g+3]=255}}c&&(P||C||!T)&&(c[g]=0,c[g+1]=0,c[g+2]=0,c[g+3]=255)}}return io("curtain-wall-mullion",e,i,h,l,{normalStrength:3.4,...n},r,c)}const qs=`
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
`,Qs=`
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
`;function Js(n={}){const e=[],t=[],o=n.reflectors??[];for(let i=0;i<12;i++){const l=o[i];l?(e.push(new Ht(l.x,l.z,l.width,l.heightWeight)),t.push(new I(l.colorHex))):(e.push(new Ht(0,0,1,0)),t.push(new I(0)))}const s=[new Ht(0,0,0,0),new Ht(0,0,0,0),new Ht(0,0,0,0)],a=new ot({vertexShader:qs,fragmentShader:Qs,uniforms:{uTime:{value:0},uWaveScale:{value:n.waveScale??.22},uWaveSpeed:{value:n.waveSpeed??1},uSunDirection:{value:new X(-.85,.24,-.45).normalize()},uSunColor:{value:new I("#ffb464")},uMoonDirection:{value:new X(.55,.56,.62).normalize()},uMoonColor:{value:new I("#9bb8eb")},uNightFactor:{value:0},uHorizonColor:{value:new I("#f39c55")},uZenithColor:{value:new I("#23345e")},uWaterDeepColor:{value:new I("#10243b")},uWaterShallowColor:{value:new I("#2b495f")},uSpecularGlitter:{value:1.1},uFogDensity:{value:54e-5},uShorelineZ:{value:n.shorelineZ??0},uShorelineWidth:{value:n.shorelineWidth??3.5},uReflectorCount:{value:Math.min(o.length,12)},uReflectors:{value:e},uReflectorColors:{value:t},uBoatPos:{value:s}}});return a.userData.tvtCustomShader="WaterFresnelGLSL",a}function jo(n,e,t,o){const s=n.uniforms;if(s.uTime.value=t,s.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),s.uSunColor.value.set(e.sunColorHex),s.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),s.uMoonColor.value.set(e.moonColorHex),s.uNightFactor.value=e.nightFactor,s.uHorizonColor.value.set(e.horizonColorHex),s.uZenithColor.value.set(e.zenithColorHex),s.uWaterDeepColor.value.set(e.waterDeepHex),s.uWaterShallowColor.value.set(e.waterShallowHex),s.uSpecularGlitter.value=e.specularGlitterStrength,s.uFogDensity.value=e.fogDensity,o){const a=s.uBoatPos.value;for(let i=0;i<3;i++){const l=o[i];l?a[i].set(l[0],l[1],l[2],l[3]):a[i].set(0,0,0,0)}}}const ea=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ta=`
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
`;function oa(n=.62){const e=new ot({side:Po,depthWrite:!1,vertexShader:ea,fragmentShader:ta,uniforms:{uTime:{value:0},uSunDirection:{value:new X(-.85,.24,-.45).normalize()},uSunColor:{value:new I("#ffb464")},uMoonDirection:{value:new X(.55,.56,.62).normalize()},uZenithColor:{value:new I("#23345e")},uMidSkyColor:{value:new I("#7d566d")},uHorizonColor:{value:new I("#f39c55")},uCloudTint:{value:new I("#ffc184")},uCityGlowColor:{value:new I("#ff9d52")},uCityGlowIntensity:{value:.15},uStarVisibility:{value:0},uGoldenFactor:{value:.9},uCloudCoverage:{value:n}}});return e.userData.tvtCustomShader="AtmosphericSkyGLSL",e}function Ko(n,e,t){const o=n.uniforms;o.uTime.value=t,o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),o.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),o.uZenithColor.value.set(e.zenithColorHex),o.uMidSkyColor.value.set(e.midSkyColorHex),o.uHorizonColor.value.set(e.horizonColorHex),o.uCloudTint.value.set(e.cloudTintHex),o.uCityGlowColor.value.set(e.cityGlowColorHex),o.uCityGlowIntensity.value=e.cityGlowIntensity,o.uStarVisibility.value=e.starVisibility,o.uGoldenFactor.value=e.goldenFactor}const sa=`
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
`,aa=`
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
`;function po(n={}){const e=new ot({vertexShader:sa,fragmentShader:aa,uniforms:{uGridScale:{value:new Qe(n.gridCols??6,n.gridRows??12)},uRoomDepth:{value:n.roomDepth??.68},uSeed:{value:n.seed??42},uOccupancyRatio:{value:n.occupancyRatio??.68},uNightWarmth:{value:.72},uMullionWidth:{value:n.mullionWidth??.045},uTransomWidth:{value:n.transomWidth??.04},uMullionColor:{value:new I(n.mullionColorHex??"#2b241d")},uHorizonColor:{value:new I("#f39c55")},uZenithColor:{value:new I("#23345e")},uSunDirection:{value:new X(-.85,.24,-.45).normalize()},uSunColor:{value:new I("#ffb464")},uOverlayTint:{value:new I("#d4a853")},uOverlayStrength:{value:0}}});return e.userData.tvtCustomShader="InteriorParallaxGLSL",e}function Ft(n,e,t){const o=n.uniforms;o.uNightWarmth.value=e.interiorWarmthFactor,o.uHorizonColor.value.set(e.horizonColorHex),o.uZenithColor.value.set(e.zenithColorHex),o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),t&&(t.tintHex&&o.uOverlayTint.value.set(t.tintHex),t.strength!==void 0&&(o.uOverlayStrength.value=t.strength))}const na={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},ia=`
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
`,ra=`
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
`;function mo(n={}){const e=n.mode??"fresnel-barrier",t=n.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),o=new ot({transparent:!0,depthWrite:e==="von-mises-fea",side:ut,blending:t?Pt:Cs,vertexShader:ia,fragmentShader:ra,uniforms:{uTime:{value:0},uFieldMode:{value:na[e]},uPrimaryColor:{value:new I(n.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new I(n.accentColorHex??"#f59e0b")},uOpacity:{value:n.opacity??.85},uStressScale:{value:n.stressScale??1},uPulseOrigin:{value:new X(0,0,0)},uPulseRadius:{value:0}}});return o.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,o}function fo(n,e,t){const o=n.uniforms;o.uTime.value=e}const la={wavefield:0,shakemap:1,vs30:2,xray:3},Ue=64,Ie=44,qe=17.5,Yt=16.5;function $t(n,e,t){let o=n*374761393+e*668265263+t*1442695041|0;return o=(o^o>>>13)*1274126177|0,o=o^o>>>16,(o>>>0)/4294967295}function $o(n){return n*n*n*(n*(n*6-15)+10)}function vs(n,e,t){const o=Math.floor(n),s=Math.floor(e),a=$o(n-o),i=$o(e-s),l=$t(o,s,t),r=$t(o+1,s,t),c=$t(o,s+1,t),h=$t(o+1,s+1,t);return l+(r-l)*a+(c-l)*i+(l-r-c+h)*a*i}function Nt(n,e,t,o){let s=0,a=.5,i=0,l=1;for(let r=0;r<t;r++)s+=a*vs(n*l,e*l,o+r*79),i+=a,l*=2.02,a*=.5;return i>0?s/i:0}function xt(n,e,t){const o=e-n;if(Math.abs(o)<1e-6)return t>=e?1:0;const s=Math.max(0,Math.min(1,(t-n)/o));return s*s*(3-2*s)}function We(n,e){const t=Yt+Math.sin(e*.14+.4)*1.4+Math.cos(e*.08-.9)*.8;if(n>t){const f=n-t,w=xt(0,7.5,f)*2.55,M=(Nt(n*.18,e*.18,2,311)-.5)*.25;return .72-w+M}const o=t-n,a=.72+xt(0,1.35,o)*.42,i=xt(-6.5,-24,n),l=Nt(n*.075+4.2,e*.075-1.8,4,107),r=1-Math.abs(Nt(n*.11-2.1,e*.11+3.4,3,219)*2-1),c=i*(1.2+l*3.6+r*r*2.45),d=xt(-12.5,-21,e)*xt(2,-14,n)*(1.1+l*2.1),u=Math.hypot((n-8.4)*.13,(e-.6)*.095),m=xt(.75,1.55,u),p=(Nt(n*.16,e*.16,2,419)-.5)*.22*m;return a+c+d+p}function ws(n,e){const t=Yt+Math.sin(e*.14+.4)*1.4+Math.cos(e*.08-.9)*.8,o=xt(-16,-4.5,n),s=1-.25*xt(t,t+10,n),a=.82+.18*Math.exp(-Math.pow((n-6)/14,2)-Math.pow((e+1)/16,2));return Math.max(.05,Math.min(1,o*s*a))}function ca(n=256,e){const t=new Uint8Array(new ArrayBuffer(n*n*4)),o=Ie*.5,s=n+2,a=new Float32Array(s*s),i=Ue/Math.max(1,n-1),l=Ie/Math.max(1,n-1);for(let u=0;u<s;u++){const p=(.5-(u-1)/Math.max(1,n-1))*Ie;for(let f=0;f<s;f++){const M=((f-1)/Math.max(1,n-1)-.5)*Ue;a[u*s+f]=We(M,p)}}for(let u=0;u<n;u++){const p=(.5-u/(n-1))*Ie,f=u+1;for(let w=0;w<n;w++){const b=(w/(n-1)-.5)*Ue,S=w+1,x=a[f*s+S],C=a[f*s+S+1]-a[f*s+S-1],P=a[(f+1)*s+S]-a[(f-1)*s+S],A=Math.min(1,Math.hypot(C/(2*i),P/(2*l))*1.35),D=ws(b,p);let T=0;const g=b>-8.5&&b<Yt-.6,z=Math.abs(p)<o-2.2;if(g&&z&&x>.92&&A<.22){const O=Math.abs((b+24)%4.5-2.25),L=Math.abs((p+24)%4.5-2.25),ae=O>1.92||L>1.92;T=b>Yt-2.4?.95:ae?.72:.42}const H=Math.max(0,Math.min(1,(x+2.2)/9.2)),U=(u*n+w)*4;t[U]=Math.round(H*255),t[U+1]=Math.round(A*255),t[U+2]=Math.round(D*255),t[U+3]=Math.round(T*255)}}const r=new Mo(t,n,n,So,bo);r.colorSpace=Ut,r.wrapS=No,r.wrapT=No,r.magFilter=Xt,r.minFilter=xo,r.generateMipmaps=!0,r.needsUpdate=!0;const c=new Uint8Array(new ArrayBuffer(n*n*4)),h=new Float32Array(n*n);for(let u=0;u<n;u++){const m=u/(n-1);for(let p=0;p<n;p++){const f=p/(n-1),w=Nt(f*6+1.3,m*6-2.7,3,701),M=1-Math.abs(vs(f*11,m*11,733)*2-1);h[u*n+p]=Math.max(0,Math.min(1,w*.62+M*M*.38))}}for(let u=0;u<n;u++){const m=Math.min(n-1,u+1);for(let p=0;p<n;p++){const f=Math.min(n-1,p+1),w=h[u*n+p],M=h[u*n+f]-w,b=h[m*n+p]-w,S=Math.max(0,Math.min(1,Math.hypot(M,b)*(n*.12))),x=(u*n+p)*4;c[x]=Math.round(w*255),c[x+1]=Math.round(S*255),c[x+2]=Math.round(Math.max(0,Math.min(1,(w-.58)*2.5))*255),c[x+3]=255}}const d=new Mo(c,n,n,So,bo);return d.colorSpace=Ut,d.wrapS=Jt,d.wrapT=Jt,d.magFilter=Xt,d.minFilter=xo,d.generateMipmaps=!0,d.needsUpdate=!0,e&&e.trackMany([r,d]),{terrainDataTex:r,headlandDataTex:d}}const ha=`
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
`,ua=`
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
`;function da(n){const e=new ot({vertexShader:ha,fragmentShader:ua,uniforms:{uTerrainData:{value:n},uElapsed:{value:11.5},uHypocenter:{value:new X(-12,-5,2)},uStationXZ:{value:new Qe(7.5,-1.8)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uWaveAmp:{value:.65},uVs30Amp:{value:1.49},uMmiPeak:{value:7.8},uFaultStrikeRad:{value:.18},uFaultHalfLen:{value:11},uBlockHalfSize:{value:new Qe(Ue*.5,Ie*.5)},uOverlayMode:{value:0},uSunDirection:{value:new X(-.6,.55,.45).normalize()},uSunColor:{value:new I("#ffe2b5")},uAmbientSky:{value:new I("#b6c8de")},uAmbientGround:{value:new I("#63584b")},uHorizonColor:{value:new I("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return e.userData.tvtCustomShader="SeismicWavefieldGLSL",e}const pa=`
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
`,ma=`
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
`;function fa(){const n=new ot({vertexShader:pa,fragmentShader:ma,uniforms:{uElapsed:{value:11.5},uHypocenter:{value:new X(-12,-5,2)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uFaultDipRad:{value:78*Math.PI/180},uFaultThrow:{value:.65},uFaultHalfLen:{value:12},uSunDirection:{value:new X(-.6,.55,.45).normalize()},uSunColor:{value:new I("#ffe2b5")},uAmbientSky:{value:new I("#b6c8de")},uAmbientGround:{value:new I("#63584b")},uHorizonColor:{value:new I("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return n.userData.tvtCustomShader="TerrainSplatFogGLSL",n}const va=`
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
`,wa=`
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
`;function Ma(n){const e=new ot({vertexShader:va,fragmentShader:wa,uniforms:{uHeadlandData:{value:n},uSunDirection:{value:new X(-.6,.55,.45).normalize()},uSunColor:{value:new I("#fff6e5")},uAmbientSky:{value:new I("#b6d4f0")},uAmbientGround:{value:new I("#5d6159")},uHorizonColor:{value:new I("#cde2f3")},uFogDensity:{value:4e-4},uNightFactor:{value:0}}});return e.userData.tvtCustomShader="TerrainSplatFogGLSL:Headland",e}const Sa=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ba=`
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
`;function xa(){const n=new ot({vertexShader:Sa,fragmentShader:ba,transparent:!0,depthWrite:!1,side:ut,uniforms:{uTime:{value:0},uWaterShallowColor:{value:new I("#1f7996")},uWaterDeepColor:{value:new I("#0b3b5e")},uSunColor:{value:new I("#fff6e5")},uHorizonColor:{value:new I("#cde2f3")},uNightFactor:{value:0}}});return n.userData.tvtCustomShader="BayWaterCutawayGLSL",n}function ga(n,e){for(const t of n){const o=t.uniforms;o.uSunDirection&&o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor&&o.uSunColor.value.set(e.sunColorHex),o.uAmbientSky&&o.uAmbientSky.value.set(e.ambientSkyHex),o.uAmbientGround&&o.uAmbientGround.value.set(e.ambientGroundHex),o.uHorizonColor&&o.uHorizonColor.value.set(e.horizonColorHex),o.uWaterShallowColor&&o.uWaterShallowColor.value.set(e.waterShallowHex),o.uWaterDeepColor&&o.uWaterDeepColor.value.set(e.waterDeepHex),o.uFogDensity&&(o.uFogDensity.value=e.fogDensity),o.uNightFactor&&(o.uNightFactor.value=e.nightFactor)}}function go(n,e){const t=Number.isFinite(n)?Math.max(256,Math.round(n)):512;return Math.min(e==="balanced-swiftshader"?512:1024,t)}const qo=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i,Qo=/intel|iris|uhd|hd\s*graphics|adreno|mali|apple\s+gpu|radeon\(tm\)\s+graphics|vega\s*[0-9]/i,Jo=[1,.85,.72];function Ms(n){let e="unknown",t="unknown";if(n)try{const a=n.getExtension("WEBGL_debug_renderer_info");if(a){const i=n.getParameter(a.UNMASKED_RENDERER_WEBGL),l=n.getParameter(a.UNMASKED_VENDOR_WEBGL);typeof i=="string"&&(e=i),typeof l=="string"&&(t=l)}else{const i=n.getParameter(n.RENDERER),l=n.getParameter(n.VENDOR);typeof i=="string"&&(e=i),typeof l=="string"&&(t=l)}}catch{}if(!n||qo.test(e)||qo.test(t))return{tier:"balanced-swiftshader",isIntegratedGpu:!1,rendererString:e,vendorString:t,maxDpr:.5,shadowMapSize:go(512,"balanced-swiftshader"),shadowMapType:hs,enableBloom:!1,minFrameIntervalMs:380,shadowAutoUpdate:!1};const s=Qo.test(e)||Qo.test(t);return{tier:"high-gpu",isIntegratedGpu:s,rendererString:e,vendorString:t,maxDpr:s?1.25:1.5,shadowMapSize:go(1024,"high-gpu"),shadowMapType:cs,enableBloom:!s,minFrameIntervalMs:0,shadowAutoUpdate:!1}}function ya(){if(typeof document>"u")return!0;try{const n=document.createElement("canvas");n.width=1,n.height=1;const e=n.getContext("webgl2",{powerPreference:"high-performance"})??n.getContext("webgl",{powerPreference:"high-performance"});if(!e)return!0;const t=Ms(e).tier;return e.getExtension("WEBGL_lose_context")?.loseContext(),t==="balanced-swiftshader"}catch{return!1}}function ka(){return{vec3A:new X,vec3B:new X,vec3C:new X,vec3D:new X,vec2A:new Qe,vec2B:new Qe,mat4A:new to,mat4B:new to,quatA:new Ao,colorA:new I,colorB:new I,raycaster:new Is,box3A:new Ts,frustumA:new Rs}}function es(n,e=.05){return!Number.isFinite(n)||n<=0?0:Math.min(n,e)}async function Ca(n,e,t,o={}){const[{EffectComposer:s},{RenderPass:a},{UnrealBloomPass:i},{OutputPass:l}]=await Promise.all([Kt(()=>import("./three-postprocessing-B7Ue1AiO.js").then(p=>p.E),__vite__mapDeps([0]),import.meta.url),Kt(()=>import("./three-postprocessing-B7Ue1AiO.js").then(p=>p.R),__vite__mapDeps([0]),import.meta.url),Kt(()=>import("./three-postprocessing-B7Ue1AiO.js").then(p=>p.U),__vite__mapDeps([0]),import.meta.url),Kt(()=>import("./three-postprocessing-B7Ue1AiO.js").then(p=>p.O),__vite__mapDeps([0]),import.meta.url)]),r=o.resolutionScale??.5,c=n.getSize(new Qe),h=new s(n),d=new a(e,t),u=new i(new Qe(Math.max(1,Math.floor(c.x*r)),Math.max(1,Math.floor(c.y*r))),o.strength??.24,o.radius??.42,o.threshold??1.08),m=new l;return h.addPass(d),h.addPass(u),h.addPass(m),{render(p){h.render(p)},setSize(p,f){h.setSize(p,f),u.resolution.set(Math.max(1,Math.floor(p*r)),Math.max(1,Math.floor(f*r)))},dispose(){u.dispose(),m.dispose(),h.dispose()}}}const Ss=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"],ts=[[0,0],[.5,.35],[-.5,.35],[.5,-.35],[-.5,-.35]];function Pa(n){const e=n.getIndex();if(e)return Math.floor(e.count/3);const t=n.getAttribute("position");return t?Math.floor(t.count/3):0}function Aa(n,e,t,o,s){const a=e.position;if(a.distanceTo(t)<=o+.5)return{ratio:1,clear:!0};const l=[];if(n.traverse(d=>{if(d.visible&&d instanceof v&&!(d instanceof Ce)){const u=Array.isArray(d.material)?d.material[0]:d.material;if(!u||u.transparent||u.side===Po||!u.depthWrite||d.userData?.isSkyDome||d.userData?.ignoreSightline)return;l.push(d)}}),l.length===0)return{ratio:1,clear:!0};s.vec3A.subVectors(t,a).normalize(),s.vec3B.set(0,1,0),Math.abs(s.vec3A.y)>.94&&s.vec3B.set(1,0,0),s.vec3C.crossVectors(s.vec3A,s.vec3B).normalize(),s.vec3B.crossVectors(s.vec3C,s.vec3A).normalize();let r=0;const c=Math.max(.5,o*.4);for(const[d,u]of ts){s.vec3D.copy(t).addScaledVector(s.vec3C,d*c).addScaledVector(s.vec3B,u*c);const m=a.distanceTo(s.vec3D);s.vec3D.sub(a).normalize(),s.raycaster.set(a,s.vec3D),s.raycaster.near=.4,s.raycaster.far=Math.max(.8,m-o*.65),s.raycaster.intersectObjects(l,!1).length===0&&(r+=1)}const h=r/ts.length;return{ratio:h,clear:h>=.8}}function Ga(n,e,t){const o=new Set,s=new Set;let a=0,i=!1;n.environment instanceof Vt&&s.add(n.environment.uuid),n.traverse(h=>{if(h.visible&&(h instanceof Es&&h.castShadow&&(i=!0),h instanceof v)){(h.castShadow||h.receiveShadow)&&(i=!0);const d=Pa(h.geometry);h instanceof Ce?a+=d*h.count:a+=d;const u=Array.isArray(h.material)?h.material:[h.material];for(const m of u){if(!m)continue;if(m instanceof ot||m.userData?.tvtCustomShader){const f=typeof m.userData?.tvtCustomShader=="string"?m.userData.tvtCustomShader:m.uuid;if(o.add(f),m instanceof ot)for(const w of Object.values(m.uniforms))w&&w.value instanceof Vt&&s.add(w.value.uuid)}const p=m;for(const f of Ss){const w=p[f];w instanceof Vt&&s.add(w.uuid)}}}});const l=e.info.render.triangles,r=e.info.render.calls,c=Math.round(t.cpuFrameMs*10)/10;return{mode:t.mode??"threejs",sceneHasEnvironment:n.environment!==null&&n.environment!==void 0,totalTriangles:l>0?l:a,drawCalls:r,activeCustomShaders:o.size,pbrTextureCount:s.size,hasShadows:e.shadowMap.enabled&&i,hasRaycast:t.hasRaycast,renderTier:t.renderTier,fpsRolling:t.fpsRolling,cpuFrameMs:c,frameMsAvg:c,heroLineOfSightRatio:t.heroLineOfSightRatio,heroLineOfSightClear:t.heroLineOfSightClear,paused:t.paused,disposed:t.disposed}}function Da(n){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=n)}class Ra{container;scene;camera;renderer;tierProfile;registry=new Xs;scratch=ka();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;onTelemetryCallback;postProcessor=null;activeTier;adaptiveDprIndex=0;hasRaycast;heroAnchor=new X(8.4,4.8,.6);heroRadius=5.5;rafId=null;resizeRafId=null;swTimerId=null;pendingSync=null;pendingSyncSubmittedMs=0;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;cpuFrameMsEma=2.1;slowFrameStreak=0;scrollingUntilMs=0;uiYieldUntilMs=0;isDocumentHidden=!1;isInViewport=!0;isExternalPaused=!1;isDisposed=!1;cachedWidth=1e3;cachedHeight=640;resizeObserver=null;intersectionObserver=null;constructor(e){if(this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??380,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??.5,this.onResizeCallback=e.onResize,this.onTelemetryCallback=e.onTelemetry,e.heroAnchor&&this.heroAnchor.copy(e.heroAnchor),e.heroRadius!==void 0&&(this.heroRadius=e.heroRadius),e.renderer)this.renderer=e.renderer,this.ownsRenderer=!1;else{const s=e.antialias===void 0?ya():!1;this.renderer=new Ps({antialias:e.antialias??!s,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0}const t=this.renderer.getContext();this.tierProfile=Ms(t),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=eo,this.renderer.toneMapping=As,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?cs:hs,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.parentElement||(o.style.display="block",o.style.width="100%",o.style.height="100%",this.container.replaceChildren(o)),this.activeTier==="high-gpu"&&!this.tierProfile.isIntegratedGpu&&this.tierProfile.enableBloom&&e.enablePostBloomOnHighGpu===!0&&Ca(this.renderer,this.scene,this.camera,e.bloomOptions).then(s=>{if(this.isDisposed){s.dispose();return}this.postProcessor=s,this.postProcessor.setSize(this.cachedWidth,this.cachedHeight)}).catch(()=>{}),this.resize(),this.attachLifecycleObservers()}get renderTier(){return this.activeTier}get cpuFrameMs(){return Math.max(.1,Math.round(this.cpuFrameMsEma*10)/10)}get unifiedFps(){if(this.isExternalPaused)return 0;const e=1e3/this.cpuFrameMs;return Math.min(60,Math.max(1,Math.min(Math.ceil(e),Math.round(e))))}getContainerSize(){return{width:this.cachedWidth,height:this.cachedHeight}}setHeroTarget(e,t=5.5){this.heroAnchor.copy(e),this.heroRadius=t}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}cancelScheduledWork(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null)}requestImmediateFrame(){if(!(this.isDisposed||!this.frameCallback||this.isExternalPaused)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0){this.uiYieldUntilMs=Math.max(this.uiYieldUntilMs,performance.now()+460),this.cancelScheduledWork(),this.scheduleNextFrame(465);return}this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.lastRenderMs=0,this.scrollingUntilMs=0,this.rafId===null&&!this.isDocumentHidden&&this.isInViewport&&(this.rafId=requestAnimationFrame(this.tick))}}resize(){if(this.isDisposed)return;const e=Math.max(1,Math.floor(this.container.clientWidth||1e3)),t=Math.max(1,Math.floor(this.container.clientHeight||640));this.cachedWidth=e,this.cachedHeight=t;const o=typeof window<"u"&&window.devicePixelRatio||1,s=Jo[this.adaptiveDprIndex]??1,a=this.activeTier==="high-gpu"?Math.max(.7,Math.min(o,this.tierProfile.maxDpr)*s):Math.min(o,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(a),this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera instanceof us&&(this.camera.aspect=e/t,this.camera.updateProjectionMatrix()),this.postProcessor?.setSize(e,t),this.invalidateShadows(),this.onResizeCallback?.(e,t,a),this.requestImmediateFrame()}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0))}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const t=es(e);this.elapsedSec+=t;const o=performance.now();this.frameCallback?.(t,this.elapsedSec,this.scratch),this.postProcessor&&this.activeTier==="high-gpu"?this.postProcessor.render(t):this.renderer.render(this.scene,this.camera);const s=Math.max(.1,performance.now()-o);return this.cpuFrameMsEma=this.cpuFrameMsEma*.8+s*.2,this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=Aa(this.scene,this.camera,this.heroAnchor,this.heroRadius,this.scratch),t=Ga(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.unifiedFps,cpuFrameMs:this.cpuFrameMs,heroLineOfSightRatio:e.ratio,heroLineOfSightClear:e.clear,paused:this.isExternalPaused,disposed:this.isDisposed,mode:this.mode});return Da(t),this.onTelemetryCallback?.(t),t}scheduleNextFrame(e){this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused||this.rafId!==null||this.swTimerId!==null||(this.activeTier==="balanced-swiftshader"&&e>8&&typeof window<"u"?this.swTimerId=window.setTimeout(()=>{this.swTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e):this.rafId=requestAnimationFrame(this.tick))}handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))};handlePassiveScroll=()=>{const e=this.activeTier==="balanced-swiftshader"?560:240;this.scrollingUntilMs=performance.now()+e,this.cancelScheduledWork(),this.scheduleNextFrame(e+10)};handleDomUiInteraction=e=>{if(!(this.activeTier!=="balanced-swiftshader"||this.frameCounter===0)){if(e.target===this.renderer.domElement){e.type==="pointerup"&&(this.uiYieldUntilMs=Math.max(this.uiYieldUntilMs,performance.now()+380),this.cancelScheduledWork(),this.scheduleNextFrame(385));return}this.uiYieldUntilMs=performance.now()+460,this.cancelScheduledWork(),this.scheduleNextFrame(465)}};handleExternalPause=e=>{const o=!!e.detail?.paused;o!==this.isExternalPaused&&(this.isExternalPaused=o,o?(this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.publishTelemetrySnapshot()):!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&(window.addEventListener("scroll",this.handlePassiveScroll,{passive:!0}),window.addEventListener("wheel",this.handlePassiveScroll,{passive:!0}),window.addEventListener("pointerdown",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("pointerup",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("click",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("input",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("tvt:pause-bg-webgl",this.handleExternalPause)),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId!==null||this.isDisposed||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const t=e[0];t&&(this.isInViewport=t.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))},{threshold:.05}),this.intersectionObserver.observe(this.container))}tick=e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused)return;const t=this.activeTier==="balanced-swiftshader"?Math.max(this.scrollingUntilMs,this.uiYieldUntilMs):this.scrollingUntilMs;if(this.frameCounter>0&&e<t){this.lastTimestampMs=e,this.scheduleNextFrame(Math.max(40,Math.ceil(t-e)));return}const o=this.renderer.getContext();if(this.pendingSync!==null&&typeof WebGL2RenderingContext<"u"&&o instanceof WebGL2RenderingContext){if(o.clientWaitSync(this.pendingSync,0,0)===o.TIMEOUT_EXPIRED&&e-this.pendingSyncSubmittedMs<240){this.scheduleNextFrame(24);return}o.deleteSync(this.pendingSync),this.pendingSync=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0){const c=e-this.lastRenderMs;if(c<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame(this.swiftshaderMinFrameIntervalMs-c);return}}const s=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const a=es(s*.001,.05);this.elapsedSec+=a;const i=performance.now();this.frameCallback?.(a,this.elapsedSec,this.scratch),this.postProcessor&&this.activeTier==="high-gpu"?this.postProcessor.render(a):this.renderer.render(this.scene,this.camera);const l=Math.max(.1,performance.now()-i);this.frameCounter>0&&(this.cpuFrameMsEma=this.cpuFrameMsEma*.84+l*.16),this.pendingSync===null&&typeof WebGL2RenderingContext<"u"&&o instanceof WebGL2RenderingContext&&(this.pendingSync=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0),this.pendingSyncSubmittedMs=e,o.flush()),this.activeTier==="high-gpu"&&this.frameCounter>4&&s<500&&(s>22||l>18?(this.slowFrameStreak+=1,this.slowFrameStreak>=6&&(this.slowFrameStreak=0,this.postProcessor?(this.postProcessor.dispose(),this.postProcessor=null):this.adaptiveDprIndex<Jo.length-1&&(this.adaptiveDprIndex+=1,this.resize()))):this.slowFrameStreak=0),this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===4||this.frameCounter%90===0)&&this.publishTelemetrySnapshot();const r=this.activeTier==="balanced-swiftshader"?this.swiftshaderMinFrameIntervalMs:0;this.scheduleNextFrame(r)};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null),this.swTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.pendingSync!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.pendingSync),this.pendingSync=null}typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&(window.removeEventListener("scroll",this.handlePassiveScroll),window.removeEventListener("wheel",this.handlePassiveScroll),window.removeEventListener("pointerdown",this.handleDomUiInteraction,!0),window.removeEventListener("pointerup",this.handleDomUiInteraction,!0),window.removeEventListener("click",this.handleDomUiInteraction,!0),window.removeEventListener("input",this.handleDomUiInteraction,!0),window.removeEventListener("tvt:pause-bg-webgl",this.handleExternalPause)),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof v||e instanceof Gs||e instanceof Ds){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const o of t){if(!o)continue;const s=o;for(const a of Ss){const i=s[a];i instanceof Vt&&i.dispose()}o.dispose()}}}),this.ownsRenderer&&(this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.replaceChildren()),this.publishTelemetrySnapshot()}}}const Ta=19.6,Ia=1.48,Ea=16.2,os=18.2,Ve=2.9;function ss(n){n.traverse(e=>{e.userData.ignoreSightline=!0})}class Wa{rootGroup=new de;leadCollarMat;isSwiftShader;operatorRoot=new de;operatorTorsoPivot=new de;operatorHeadGroup=new de;leftEyelidMesh;rightEyelidMesh;leftBrowMesh;rightBrowMesh;rightShoulderPivot=new de;rightElbowPivot=new de;leftShoulderPivot=new de;leftElbowPivot=new de;consoleCtx;consoleTexture;eewButtonMat;eewDishGroup=new de;eewMastBeaconMat;eewPulseRings=[];eewPulseMat;lastConsoleDrawSec=-10;lastConsolePhase="";shinkansenGroup=new de;shuttleGroup=new de;brakeGlowMat;brakeHaloMat;shinkansenBrakeHalo;shuttleBrakeHalo;viaductBeaconMat;lrbMoatHaloMesh;lrbMoatHaloMat;lrbTmdGroup=new de;lrbTmdMassMesh;lrbTmdMat;fixedAlertHaloMesh;fixedAlertHaloMat;droneGroup=new de;droneRotors=[];droneBeaconMat;droneScanCone;droneScanMat;droneRingMesh;droneRingMat;colorEmerald=new I("#10b981");colorEmeraldEmissive=new I("#059669");colorGold=new I("#fbbf24");colorGoldEmissive=new I("#f59e0b");colorCyan=new I("#06b6d4");colorAmber=new I("#f59e0b");colorCrimson=new I("#f43f5e");colorSlateDim=new I("#334155");tmpColorA=new I;tmpColorB=new I;isDisposed=!1;constructor(e,t,o,s){this.isSwiftShader=o,this.leadCollarMat=s.leadCollarMat,this.rootGroup.name="LivingSeismicWorld";const a=t.track(new W({color:"#182232",roughness:.58,metalness:.35})),i=t.track(new W({color:"#1e293b",roughness:.42,metalness:.52})),l=t.track(new W({color:"#bae6fd",roughness:.14,metalness:.12,transparent:!0,opacity:.34}));if(this.eewButtonMat=t.track(new W({color:"#0ea5e9",emissive:"#0284c7",emissiveIntensity:.65,roughness:.25,metalness:.2})),this.eewMastBeaconMat=t.track(new W({color:"#38bdf8",emissive:"#0ea5e9",emissiveIntensity:.75,roughness:.22,metalness:.3})),this.eewPulseMat=t.track(new Le({color:"#38bdf8",transparent:!0,opacity:0,depthWrite:!1,blending:Pt,side:ut})),this.brakeGlowMat=t.track(new W({color:"#334155",emissive:"#f43f5e",emissiveIntensity:0,roughness:.28,metalness:.45})),this.brakeHaloMat=t.track(new Le({color:"#fb7185",transparent:!0,opacity:0,depthWrite:!1,blending:Pt,side:ut})),this.viaductBeaconMat=t.track(new W({color:"#475569",emissive:"#06b6d4",emissiveIntensity:.15,roughness:.28,metalness:.4})),typeof document<"u"){const f=document.createElement("canvas");f.width=512,f.height=256,this.consoleCtx=f.getContext("2d");const w=new Ws(f);w.colorSpace=eo,w.minFilter=Xt,w.magFilter=Xt,w.generateMipmaps=!1,this.consoleTexture=t.track(w)}else this.consoleCtx=null,this.consoleTexture=null;const r=this.buildObservatoryDeck(t,s,a,i,l);this.rootGroup.add(r);const c=this.buildChiefSeismologist(t,s.titaniumMat);this.leftEyelidMesh=c.leftEyelid,this.rightEyelidMesh=c.rightEyelid,this.leftBrowMesh=c.leftBrow,this.rightBrowMesh=c.rightBrow,r.add(this.operatorRoot);const h=this.buildViaductAndTrains(t,s,a);this.shinkansenBrakeHalo=h.shinkansenBrakeHalo,this.shuttleBrakeHalo=h.shuttleBrakeHalo,this.lrbMoatHaloMat=t.track(new W({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:.25,roughness:.25,metalness:.65,transparent:!0,opacity:.72}));const d=t.track(new bt(3.22,.11,10,40));d.rotateX(Math.PI/2),this.lrbMoatHaloMesh=new v(d,this.lrbMoatHaloMat),this.lrbMoatHaloMesh.userData.ignoreSightline=!0,this.rootGroup.add(this.lrbMoatHaloMesh),this.lrbTmdMat=t.track(new W({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.35,roughness:.26,metalness:.72}));const u=new v(t.track(new G(2.3,.16,1.35)),s.titaniumMat);u.position.y=.08,this.lrbTmdGroup.add(u),this.lrbTmdMassMesh=new v(t.track(new se(.46,.52,.42,16)),this.lrbTmdMat),this.lrbTmdMassMesh.position.y=.36,this.lrbTmdGroup.add(this.lrbTmdMassMesh),ss(this.lrbTmdGroup),this.rootGroup.add(this.lrbTmdGroup),this.fixedAlertHaloMat=t.track(new W({color:"#f43f5e",emissive:"#e11d48",emissiveIntensity:.25,roughness:.25,metalness:.5,transparent:!0,opacity:.18}));const m=t.track(new bt(2.85,.09,10,36));m.rotateX(Math.PI/2),this.fixedAlertHaloMesh=new v(m,this.fixedAlertHaloMat),this.fixedAlertHaloMesh.userData.ignoreSightline=!0,this.rootGroup.add(this.fixedAlertHaloMesh),this.droneBeaconMat=t.track(new W({color:"#10b981",emissive:"#10b981",emissiveIntensity:1,roughness:.2,metalness:.3})),this.droneScanMat=t.track(new Le({color:"#10b981",transparent:!0,opacity:0,depthWrite:!1,blending:Pt,side:ut})),this.droneRingMat=t.track(new Le({color:"#34d399",transparent:!0,opacity:.48,depthWrite:!1,blending:Pt,side:ut}));const p=this.buildInspectionDrone(t,s.titaniumMat,a);this.droneScanCone=p.scanCone,this.droneRingMesh=p.ringMesh,this.rootGroup.add(this.droneGroup),ss(this.rootGroup),e.add(this.rootGroup),this.redrawSeismogramConsole(0,"transit",270,!1)}buildObservatoryDeck(e,t,o,s,a){const i=new de;i.position.set(Ta,Ia,Ea);const l=new v(e.track(new G(5.8,.34,5)),t.travertineMat);l.position.set(0,-.05,0),l.receiveShadow=!0,l.castShadow=!this.isSwiftShader,i.add(l);const r=new v(e.track(new G(5.96,.12,5.16)),t.titaniumMat);r.position.set(0,.12,0),i.add(r);const c=new v(e.track(new G(5.2,.04,4.4)),o);c.position.set(0,.15,0),c.receiveShadow=!0,i.add(c);const h=new v(e.track(new G(2.15,.34,2.1)),t.concreteMat);h.position.set(-3.1,-.08,-.25),h.receiveShadow=!0,i.add(h);const d=e.track(new se(.28,.36,4.4,10));for(const[ce,ie]of[[-2.2,-1.9],[2.2,-1.9],[-2.2,1.9],[2.2,1.9],[-3.55,-.95],[-3.55,.45]]){const Pe=new v(d,t.concreteMat);Pe.position.set(ce,-2.3,ie),i.add(Pe)}const u=e.track(new se(.035,.035,.85,8));for(const ce of[-2.65,-.9,.9,2.65]){const ie=new v(u,t.titaniumMat);ie.position.set(ce,.56,-2.35),i.add(ie)}for(const ce of[-2.35,-.8,.8,2.35]){const ie=new v(u,t.titaniumMat);ie.position.set(2.75,.56,ce),i.add(ie)}const m=new v(e.track(new G(5.5,.05,.05)),t.titaniumMat);m.position.set(0,.98,-2.35),i.add(m);const p=new v(e.track(new G(.05,.05,4.75)),t.titaniumMat);p.position.set(2.75,.98,0),i.add(p);const f=new v(e.track(new G(5.35,.68,.03)),a);f.position.set(0,.56,-2.35),i.add(f);const w=new v(e.track(new G(.03,.68,4.6)),a);w.position.set(2.75,.56,0),i.add(w);const M=e.track(new _o(.68,.82,24));M.rotateX(-Math.PI/2);const b=e.track(new Le({color:"#14b8a6",side:ut})),S=new v(M,b);S.position.set(1.85,.185,-1.35),i.add(S);const x=e.track(new Le({color:"#e2e8f0"})),C=new v(e.track(new G(.1,.01,.62)),x);C.position.set(1.63,.19,-1.35);const P=new v(e.track(new G(.1,.01,.62)),x);P.position.set(2.07,.19,-1.35);const A=new v(e.track(new G(.46,.01,.1)),x);A.position.set(1.85,.19,-1.35),i.add(C,P,A);const D=new de;D.position.set(-.78,.17,.88),D.rotation.y=.52;const T=new v(e.track(new G(2.15,.92,.72)),s);T.position.set(0,.46,0),T.castShadow=!this.isSwiftShader,D.add(T);const g=new v(e.track(new G(2.38,.1,.94)),t.titaniumMat);g.position.set(0,.96,.06),D.add(g);const z=new v(e.track(new G(2.26,.05,.06)),e.track(new W({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.75,roughness:.25})));z.position.set(0,.96,.52),D.add(z);const H=new v(e.track(new se(.17,.2,.08,16)),o);H.position.set(.76,1.05,.22),D.add(H);const U=new v(e.track(new se(.13,.14,.09,16)),this.eewButtonMat);U.position.set(.76,1.11,.22),D.add(U);const O=new v(e.track(new G(2.18,1.12,.1)),s);O.position.set(-.08,1.62,-.18),O.rotation.x=-.14,D.add(O);const L=e.track(new W({color:"#ffffff",map:this.consoleTexture,emissive:"#ffffff",emissiveMap:this.consoleTexture,emissiveIntensity:.95,roughness:.22,metalness:.08})),ae=new v(e.track(new At(2.04,.98)),L);ae.position.set(-.08,1.62,-.122),ae.rotation.x=-.14,D.add(ae);const le=new v(e.track(new se(.08,.12,.58,10)),t.titaniumMat);le.position.set(-.08,1.18,-.2),D.add(le),i.add(D);const pe=new v(e.track(new se(.075,.12,3.65,10)),t.titaniumMat);pe.position.set(-2.35,1.98,1.75),i.add(pe);const Re=new v(e.track(new ue(.2,14,10)),this.eewMastBeaconMat);Re.position.set(-2.35,3.88,1.75),i.add(Re),this.eewDishGroup.position.set(-2.35,3.2,1.75),this.eewDishGroup.rotation.y=-Math.PI*.62;const Te=new v(e.track(new ue(.55,16,10,0,Math.PI*2,0,Math.PI*.36)),t.travertineMat);Te.rotation.x=Math.PI*.5,this.eewDishGroup.add(Te);const ye=new v(e.track(new se(.03,.04,.52,8)),t.bronzeMat);ye.rotation.x=Math.PI*.5,ye.position.z=.25,this.eewDishGroup.add(ye);const Me=e.track(new bt(.62,.045,8,28));for(let ce=0;ce<3;ce++){const ie=new v(Me,this.eewPulseMat);ie.position.z=.55+ce*.7,this.eewDishGroup.add(ie),this.eewPulseRings.push(ie)}return i.add(this.eewDishGroup),i}buildChiefSeismologist(e,t){this.operatorRoot.position.set(1.05,.17,.42),this.operatorRoot.rotation.y=.22,this.operatorRoot.scale.setScalar(1.48);const o=e.track(new W({color:"#f2c7a4",emissive:"#3d2212",emissiveIntensity:.14,roughness:.52,metalness:.02})),s=e.track(new W({color:"#e59a8d",roughness:.65,metalness:0,transparent:!0,opacity:.45})),a=e.track(new W({color:"#241c1a",roughness:.62,metalness:.06})),i=e.track(new W({color:"#ffffff",emissive:"#f1f5f9",emissiveIntensity:.22,roughness:.18})),l=e.track(new W({color:"#1e3a5f",roughness:.22,metalness:.1})),r=e.track(new Le({color:"#090d16"})),c=e.track(new Le({color:"#ffffff"})),h=e.track(new W({color:"#c86460",roughness:.44})),d=e.track(new W({color:"#e0f2fe",emissive:"#7dd3fc",emissiveIntensity:.14,roughness:.08,metalness:.2,transparent:!0,opacity:.36})),u=e.track(new W({color:"#f8fafc",roughness:.62,metalness:.02})),m=e.track(new W({color:"#0f2942",roughness:.56,metalness:.08})),p=e.track(new W({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.34,roughness:.32,metalness:.28})),f=e.track(new W({color:"#1e293b",roughness:.72,metalness:.04})),w=e.track(new W({color:"#0f172a",roughness:.45,metalness:.15})),M=e.track(new W({color:"#14b8a6",emissive:"#0d9488",emissiveIntensity:.25,roughness:.35})),b=e.track(new se(.082,.072,.78,12)),S=e.track(new G(.13,.11,.23));for(const K of[-1,1]){const V=new v(b,f);V.position.set(K*.115,.45,0),V.castShadow=!this.isSwiftShader,this.operatorRoot.add(V);const te=new v(S,w);te.position.set(K*.115,.055,.04),this.operatorRoot.add(te)}const x=new v(e.track(new G(.36,.16,.22)),f);x.position.set(0,.85,0),this.operatorRoot.add(x),this.operatorTorsoPivot.position.set(0,.92,0),this.operatorRoot.add(this.operatorTorsoPivot);const C=new v(e.track(new se(.18,.155,.56,14)),u);C.position.set(0,.29,0),C.scale.set(1.18,1,.78),C.castShadow=!this.isSwiftShader,this.operatorTorsoPivot.add(C);const P=new v(e.track(new bt(.095,.025,8,16)),u);P.rotation.x=Math.PI*.5,P.position.set(0,.57,.01),this.operatorTorsoPivot.add(P);const A=new v(e.track(new G(.41,.5,.14)),m);A.position.set(0,.28,-.075),this.operatorTorsoPivot.add(A);for(const K of[-1,1]){const V=new v(e.track(new G(.155,.48,.16)),m);V.position.set(K*.132,.27,.055),this.operatorTorsoPivot.add(V);const te=new v(e.track(new G(.11,.04,.28)),p);te.position.set(K*.145,.535,0),this.operatorTorsoPivot.add(te);const xe=new v(e.track(new G(.165,.055,.175)),p);xe.position.set(K*.132,.12,.055),this.operatorTorsoPivot.add(xe)}const D=new v(e.track(new G(.42,.055,.03)),p);D.position.set(0,.12,-.14),this.operatorTorsoPivot.add(D);const T=new v(e.track(new G(.08,.11,.015)),u);T.position.set(0,.31,.145),this.operatorTorsoPivot.add(T);const g=new v(e.track(new G(.082,.03,.018)),M);g.position.set(0,.355,.146),this.operatorTorsoPivot.add(g);const z=new v(e.track(new G(.055,.1,.045)),w);z.position.set(-.145,.41,.145),this.operatorTorsoPivot.add(z);const H=new v(e.track(new ue(.013,8,6)),M);H.position.set(-.145,.445,.168),this.operatorTorsoPivot.add(H);const U=new v(e.track(new se(.068,.078,.12,12)),o);U.position.set(0,.61,0),this.operatorTorsoPivot.add(U),this.operatorHeadGroup.position.set(0,.78,.01),this.operatorTorsoPivot.add(this.operatorHeadGroup);const O=new v(e.track(new ue(.215,22,16)),o);O.scale.set(.95,1.06,.98),O.castShadow=!this.isSwiftShader,this.operatorHeadGroup.add(O);const L=e.track(new ue(.042,10,8));for(const K of[-1,1]){const V=new v(L,o);V.scale.set(.55,1.15,.78),V.position.set(K*.198,-.01,-.02),this.operatorHeadGroup.add(V)}const ae=new v(e.track(new ue(.232,20,14,0,Math.PI*2,0,Math.PI*.46)),a);ae.position.set(0,.045,-.065),ae.rotation.x=-.62,this.operatorHeadGroup.add(ae);const le=new v(e.track(new ue(.205,16,12)),a);le.position.set(0,-.01,-.095),le.scale.set(.96,.95,.72),this.operatorHeadGroup.add(le);const pe=new v(e.track(new ue(.095,14,10)),a);pe.position.set(0,-.03,-.245),this.operatorHeadGroup.add(pe);const Re=e.track(new ue(.034,12,10)),Te=e.track(new ue(.022,10,8)),ye=e.track(new ue(.012,8,8)),Me=e.track(new ue(.0068,6,6)),ce=e.track(new G(.072,.045,.026)),ie=e.track(new G(.074,.014,.016)),Pe=K=>{const V=K*.072,te=new v(Re,i);te.scale.set(1,.88,.52),te.position.set(V,.024,.194),this.operatorHeadGroup.add(te);const xe=new v(Te,l);xe.scale.set(1,1,.42),xe.position.set(V,.024,.208),this.operatorHeadGroup.add(xe);const Ae=new v(ye,r);Ae.scale.set(1,1,.4),Ae.position.set(V,.024,.214),this.operatorHeadGroup.add(Ae);const Ge=new v(Me,c);Ge.position.set(V+.008,.032,.219),this.operatorHeadGroup.add(Ge);const Ee=new v(ce,o);Ee.position.set(V,.048,.206),Ee.scale.y=.05,this.operatorHeadGroup.add(Ee);const Fe=new v(ie,a);Fe.position.set(V,.078,.198),Fe.rotation.z=K*-.1,this.operatorHeadGroup.add(Fe);const st=new v(e.track(new ue(.036,8,8)),s);return st.scale.set(1.2,.7,.35),st.position.set(K*.105,-.036,.178),this.operatorHeadGroup.add(st),{eyelid:Ee,brow:Fe}},ze=Pe(-1),He=Pe(1),Ze=new v(e.track(new co(.024,.068,10)),o);Ze.rotation.x=Math.PI*.38,Ze.position.set(0,-.016,.216),this.operatorHeadGroup.add(Ze);const me=new v(e.track(new bt(.044,.0105,8,14,Math.PI*.72)),h);me.position.set(0,-.062,.195),me.rotation.z=Math.PI*1.14,this.operatorHeadGroup.add(me);const ke=e.track(new G(.088,.052,.008)),Se=e.track(new G(.09,.007,.012)),B=e.track(new G(.008,.008,.23));for(const K of[-1,1]){const V=new v(ke,d);V.position.set(K*.072,.024,.23),this.operatorHeadGroup.add(V);const te=new v(Se,t);te.position.set(K*.072,.051,.23),this.operatorHeadGroup.add(te);const xe=new v(B,t);xe.position.set(K*.125,.036,.115),xe.rotation.y=K*-.18,this.operatorHeadGroup.add(xe)}const F=new v(e.track(new G(.054,.008,.012)),t);F.position.set(0,.036,.232),this.operatorHeadGroup.add(F);const j=new v(e.track(new se(.046,.046,.028,12)),w);j.rotation.z=Math.PI*.5,j.position.set(-.218,-.005,-.015),this.operatorHeadGroup.add(j);const Y=new v(e.track(new se(.005,.005,.18,6)),t);Y.rotation.x=Math.PI*.42,Y.rotation.z=-.32,Y.position.set(-.168,-.055,.075),this.operatorHeadGroup.add(Y);const Z=e.track(new se(.058,.052,.3,10)),be=e.track(new se(.046,.038,.27,10)),ne=e.track(new ue(.044,10,8)),Xe=(K,V,te)=>{V.position.set(K*.255,.49,.01),this.operatorTorsoPivot.add(V);const xe=new v(Z,u);xe.position.set(0,-.14,0),V.add(xe),te.position.set(0,-.28,0),V.add(te);const Ae=new v(be,o);Ae.position.set(0,-.13,0),te.add(Ae);const Ge=new v(ne,o);Ge.scale.set(.85,1.1,.72),Ge.position.set(0,-.28,.01),te.add(Ge)};return Xe(-1,this.rightShoulderPivot,this.rightElbowPivot),Xe(1,this.leftShoulderPivot,this.leftElbowPivot),{leftEyelid:ze.eyelid,rightEyelid:He.eyelid,leftBrow:ze.brow,rightBrow:He.brow}}buildViaductAndTrains(e,t,o){const s=new de;s.position.set(0,0,os),this.rootGroup.add(s);const a=new v(e.track(new G(30.8,.56,2.55)),t.concreteMat);a.position.set(0,Ve-.28,0),a.receiveShadow=!0,a.castShadow=!this.isSwiftShader,s.add(a);const i=e.track(new G(30.8,.34,.14));for(const B of[-1,1]){const F=new v(i,t.travertineMat);F.position.set(0,Ve+.14,B*1.24),s.add(F)}const l=new v(e.track(new G(30.6,.05,2.2)),o);l.position.set(0,Ve+.02,0),s.add(l);const r=e.track(new G(30.6,.05,.06));for(const B of[-.74,-.32,.32,.74]){const F=new v(r,t.titaniumMat);F.position.set(0,Ve+.06,B),s.add(F)}const c=[-13.2,-9.9,-6.6,-3.3,0,3.3,6.6,9.9,13.2],h=e.track(new G(.95,.32,2.25));for(const B of c){const F=We(B,os),j=Ve-.52,Y=Math.max(1.2,j-(F-.9)),Z=new v(e.track(new G(.72,Y,1.25)),t.concreteMat);Z.position.set(B,j-Y*.5,0),Z.castShadow=!this.isSwiftShader,s.add(Z);const be=new v(h,t.travertineMat);be.position.set(B,j-.1,0),s.add(be)}const d=new v(e.track(new G(1.15,2.35,3.35)),t.concreteMat);d.position.set(-15.35,Ve+.65,0),s.add(d);const u=new v(e.track(new G(1.22,1.48,2.18)),o);u.position.set(-15.35,Ve+.72,0),s.add(u);const m=new v(e.track(new G(2.8,.16,3.05)),t.travertineMat);m.position.set(14,Ve+2.25,0),s.add(m);const p=new v(e.track(new G(2.84,.08,3.1)),t.titaniumMat);p.position.set(14,Ve+2.16,0),s.add(p);const f=e.track(new se(.075,.09,2.18,8));for(const B of[12.9,15.1])for(const F of[-1.25,1.25]){const j=new v(f,t.titaniumMat);j.position.set(B,Ve+1.1,F),s.add(j)}const w=e.track(new G(.28,.42,.72));for(const B of[-.53,.53]){const F=new v(w,o);F.position.set(15.25,Ve+.25,B),s.add(F)}const M=e.track(new se(.055,.068,2.15,8)),b=e.track(new G(.1,.1,2.65)),S=e.track(new ue(.155,10,8));for(const B of[-11.5,-7.7,-3.8,0,3.8,7.7,11.5]){for(const j of[-1,1]){const Y=new v(M,t.titaniumMat);Y.position.set(B,Ve+1.05,j*1.22),s.add(Y)}const F=new v(b,t.titaniumMat);F.position.set(B,Ve+2.08,0),s.add(F);for(const j of[-.72,.72]){const Y=new v(S,this.viaductBeaconMat);Y.position.set(B,Ve+2.28,j),s.add(Y)}}const x=e.track(new W({color:"#f8fafc",roughness:.24,metalness:.22})),C=e.track(new W({color:"#0d9488",emissive:"#0f766e",emissiveIntensity:.2,roughness:.28,metalness:.45})),P=e.track(new W({color:"#4f46e5",emissive:"#3730a3",emissiveIntensity:.2,roughness:.3,metalness:.4})),A=e.track(new W({color:"#fef3c7",emissive:"#fde68a",emissiveIntensity:.58,roughness:.16,metalness:.3})),D=e.track(new W({color:"#0f172a",roughness:.12,metalness:.75})),T=e.track(new Le({color:"#fef9c3"}));this.shinkansenGroup.position.set(.8,Ve+.11,.53),s.add(this.shinkansenGroup);const g=[-2.85,0,2.85],z=e.track(new G(2.55,.66,.68)),H=e.track(new G(2.5,.14,.58)),U=e.track(new G(2.57,.1,.7)),O=e.track(new G(2.22,.17,.71)),L=e.track(new G(2.42,.11,.73)),ae=e.track(new G(.62,.18,.52));for(let B=0;B<g.length;B++){const F=g[B],j=new v(z,x);j.position.set(F,.44,0),j.castShadow=!this.isSwiftShader,this.shinkansenGroup.add(j);const Y=new v(H,x);Y.position.set(F,.8,0),this.shinkansenGroup.add(Y);const Z=new v(U,C);Z.position.set(F,.34,0),this.shinkansenGroup.add(Z);const be=new v(O,A);be.position.set(F,.56,0),this.shinkansenGroup.add(be);const ne=new v(L,this.brakeGlowMat);ne.position.set(F,.16,0),this.shinkansenGroup.add(ne);for(const Xe of[-.72,.72]){const K=new v(ae,o);K.position.set(F+Xe,.1,0),this.shinkansenGroup.add(K)}}const le=e.track(new G(.32,.56,.58));for(const B of[-1.425,1.425]){const F=new v(le,o);F.position.set(B,.44,0),this.shinkansenGroup.add(F)}const pe=e.track(new co(.36,1.38,12));pe.rotateZ(-Math.PI*.5);const Re=new v(pe,x);Re.scale.set(1,.85,.94),Re.position.set(4.78,.34,0),this.shinkansenGroup.add(Re);const Te=new v(e.track(new G(.75,.28,.52)),D);Te.position.set(4.32,.58,0),Te.rotation.z=-.34,this.shinkansenGroup.add(Te);const ye=new v(pe,x);ye.rotation.y=Math.PI,ye.scale.set(1,.85,.94),ye.position.set(-4.78,.34,0),this.shinkansenGroup.add(ye);const Me=e.track(new ue(.065,8,6));for(const B of[-1,1]){const F=new v(Me,T);F.position.set(5.15,.32,B*.16),this.shinkansenGroup.add(F)}const ce=new v(e.track(new G(.75,.05,.36)),t.titaniumMat);ce.position.set(0,1.05,0),ce.rotation.z=.28,this.shinkansenGroup.add(ce);const ie=new v(e.track(new G(.14,.04,.52)),t.bronzeMat);ie.position.set(.28,1.24,0),this.shinkansenGroup.add(ie);const Pe=new v(e.track(new At(9.6,1.45)),this.brakeHaloMat);Pe.rotation.x=-Math.PI*.5,Pe.position.set(0,.03,0),this.shinkansenGroup.add(Pe),this.shuttleGroup.position.set(-5.4,Ve+.11,-.53),s.add(this.shuttleGroup);const ze=e.track(new G(2.15,.62,.62)),He=e.track(new G(2.18,.11,.64)),Ze=e.track(new G(1.88,.18,.65)),me=e.track(new G(2.05,.1,.67));for(const B of[-1.18,1.18]){const F=new v(ze,x);F.position.set(B,.42,0),this.shuttleGroup.add(F);const j=new v(He,P);j.position.set(B,.31,0),this.shuttleGroup.add(j);const Y=new v(Ze,A);Y.position.set(B,.54,0),this.shuttleGroup.add(Y);const Z=new v(me,this.brakeGlowMat);Z.position.set(B,.14,0),this.shuttleGroup.add(Z)}const ke=new v(e.track(new G(.45,.36,.56)),D);ke.position.set(-2.32,.48,0),ke.rotation.z=.22,this.shuttleGroup.add(ke);const Se=new v(e.track(new At(5,1.2)),this.brakeHaloMat);return Se.rotation.x=-Math.PI*.5,Se.position.set(0,.03,0),this.shuttleGroup.add(Se),{shinkansenBrakeHalo:Pe,shuttleBrakeHalo:Se}}buildInspectionDrone(e,t,o){this.droneGroup.scale.setScalar(1.48);const s=e.track(new W({color:"#f8fafc",roughness:.28,metalness:.32})),a=e.track(new Le({color:"#a7f3d0",transparent:!0,opacity:.46,side:ut,depthWrite:!1})),i=new v(e.track(new ds(.34,1)),s);i.scale.set(1.25,.52,1.05),this.droneGroup.add(i);const l=new v(e.track(new ue(.16,12,8)),this.droneBeaconMat);l.position.set(0,.16,0),this.droneGroup.add(l);const r=new v(e.track(new ue(.13,12,10)),o);r.position.set(0,-.15,.24),this.droneGroup.add(r);const c=new v(e.track(new se(.06,.06,.06,10)),this.droneBeaconMat);c.rotation.x=Math.PI*.5,c.position.set(0,-.15,.34),this.droneGroup.add(c);const h=e.track(new G(.76,.055,.07)),d=e.track(new se(.08,.09,.12,10)),u=e.track(new _o(.05,.32,16));u.rotateX(-Math.PI/2);const m=e.track(new G(.58,.014,.055)),p=[Math.PI*.25,Math.PI*.75,-Math.PI*.25,-Math.PI*.75];for(let S=0;S<p.length;S++){const x=p[S],C=new v(h,o);C.rotation.y=x,C.position.set(Math.cos(x)*.34,.03,Math.sin(x)*.34),this.droneGroup.add(C);const P=Math.cos(x)*.62,A=Math.sin(x)*.62,D=new v(d,t);D.position.set(P,.07,A),this.droneGroup.add(D);const T=new v(u,a);T.position.set(P,.145,A);const g=new v(m,o);T.add(g),this.droneGroup.add(T),this.droneRotors.push(T)}const f=e.track(new co(1.25,4.2,18,1,!0));f.translate(0,-2.1,0);const w=new v(f,this.droneScanMat);w.position.set(0,-.15,.32),w.rotation.x=-Math.PI*.38,this.droneGroup.add(w);const M=e.track(new bt(.72,.032,8,28));M.rotateX(Math.PI/2);const b=new v(M,this.droneRingMat);return b.position.set(0,-.26,0),this.droneGroup.add(b),{scanCone:w,ringMesh:b}}redrawSeismogramConsole(e,t,o,s){const a=this.consoleCtx,i=this.consoleTexture;if(!a||!i)return;const l=512,r=256;a.fillStyle="#07111f",a.fillRect(0,0,l,r),a.strokeStyle="rgba(56, 189, 248, 0.16)",a.lineWidth=1;for(let f=24;f<l;f+=32)a.beginPath(),a.moveTo(f,42),a.lineTo(f,r-46),a.stroke();for(let f=52;f<r-44;f+=34)a.beginPath(),a.moveTo(14,f),a.lineTo(l-14,f),a.stroke();const c=t==="eew_brake"?"#f59e0b":t==="swave_dampen"?"#f43f5e":t==="drone_inspect"?"#10b981":"#0ea5e9";a.fillStyle=c,a.fillRect(0,0,l,34),a.fillStyle="#06101c",a.font="bold 16px monospace";const h=t==="eew_brake"?"JMA / USGS EEW :: P-WAVE RAIL E-BRAKE SENT":t==="swave_dampen"?"JMA / USGS EEW :: S-WAVE LRB DAMPERS ACTIVE":t==="drone_inspect"?"JMA / USGS EEW :: DRONE ALL-CLEAR VERIFIED":"JMA / USGS SEISMIC OBSERVATORY :: LIVE Z/N/E";a.fillText(h,14,23);const d=t==="swave_dampen"?26:t==="eew_brake"?14:t==="drone_inspect"?3.5:4.5,u=t==="eew_brake"?.32:t==="swave_dampen"?.19:.12,m=[["BHZ",74,"#38bdf8",0],["BHN",124,"#f59e0b",1.7],["BHE",174,"#10b981",3.1]];for(const[f,w,M,b]of m){a.fillStyle="#94a3b8",a.font="bold 13px monospace",a.fillText(f,14,w+4),a.strokeStyle=M,a.lineWidth=2.4,a.beginPath();for(let S=58;S<=l-18;S+=4){const x=(S-58)/(l-76),C=t==="eew_brake"?x>.45?1:.22:t==="swave_dampen"?.55+.45*Math.sin(x*Math.PI):.5,P=Math.sin(S*u+e*9+b)*.65+Math.sin(S*u*2.3-e*14+b)*.35,A=w+P*d*C;S===58?a.moveTo(S,A):a.lineTo(S,A)}a.stroke()}a.fillStyle="#0f1d33",a.fillRect(14,r-38,l-28,28),a.strokeStyle=c,a.lineWidth=1.5,a.strokeRect(14,r-38,l-28,28),a.fillStyle="#f8fafc",a.font="bold 14px monospace";const p=o<=2?"SHINKANSEN: 0 KM/H [SAFE STOP]":s?`SHINKANSEN: ${o} KM/H [E-BRAKE]`:`SHINKANSEN: ${o} KM/H [CRUISE]`;a.fillText(p,24,r-19),a.fillStyle=c,a.fillText(t==="drone_inspect"?"DRONE: LIDAR OK":t==="swave_dampen"?"LRB: GOLD SHEAR":t==="eew_brake"?"EEW: BROADCAST":"STATUS: NOMINAL",336,r-19),i.needsUpdate=!0}update(e,t,o){if(this.isDisposed)return;const{train:s,drone:a,operator:i,dampers:l,phase:r}=t,c=Math.sin(i.breathPhase);this.operatorTorsoPivot.position.y=.92+c*.008,this.operatorTorsoPivot.rotation.x=i.torsoLean,this.operatorHeadGroup.rotation.y=i.headYaw,this.operatorHeadGroup.rotation.x=i.headPitch;const h=.05+i.blinkClosed*.92;this.leftEyelidMesh.scale.y=h,this.rightEyelidMesh.scale.y=h;const d=r==="eew_brake"?.008:r==="swave_dampen"?.005:0;this.leftBrowMesh.position.y=.078+d,this.rightBrowMesh.position.y=.078+d,this.rightShoulderPivot.rotation.x=-.38-i.rightArmRaise*.95,this.rightShoulderPivot.rotation.z=-.18-i.rightArmReach*.36,this.rightElbowPivot.rotation.x=-.35-i.rightArmReach*.52,this.leftShoulderPivot.rotation.x=-.22-i.leftArmRaise*.85,this.leftShoulderPivot.rotation.z=.08+i.leftArmRaise*.12,this.leftElbowPivot.rotation.x=-.32-i.leftArmRaise*.95;const u=.5+.5*Math.sin(e*9.5);if(r==="eew_brake"){this.eewButtonMat.color.copy(this.colorAmber),this.eewButtonMat.emissive.copy(this.colorCrimson),this.eewButtonMat.emissiveIntensity=.9+u*.9,this.eewMastBeaconMat.color.copy(u>.5?this.colorCyan:this.colorAmber),this.eewMastBeaconMat.emissive.copy(this.eewMastBeaconMat.color),this.eewMastBeaconMat.emissiveIntensity=1.45,this.eewPulseMat.color.copy(u>.5?this.colorCyan:this.colorAmber),this.eewPulseMat.opacity=.68;for(let M=0;M<this.eewPulseRings.length;M++){const b=(e*1.35+M*.33)%1,S=this.eewPulseRings[M];S.visible=!0,S.position.z=.45+b*4.4,S.scale.setScalar(.6+b*2.4)}}else if(r==="swave_dampen"){this.eewButtonMat.color.copy(this.colorCrimson),this.eewButtonMat.emissive.copy(this.colorCrimson),this.eewButtonMat.emissiveIntensity=.75+u*.5,this.eewMastBeaconMat.color.copy(this.colorCrimson),this.eewMastBeaconMat.emissive.copy(this.colorCrimson),this.eewMastBeaconMat.emissiveIntensity=1.15,this.eewPulseMat.opacity=0;for(let M=0;M<this.eewPulseRings.length;M++)this.eewPulseRings[M].visible=!1}else if(r==="drone_inspect"){this.eewButtonMat.color.copy(this.colorEmerald),this.eewButtonMat.emissive.copy(this.colorEmeraldEmissive),this.eewButtonMat.emissiveIntensity=.95,this.eewMastBeaconMat.color.copy(this.colorEmerald),this.eewMastBeaconMat.emissive.copy(this.colorEmerald),this.eewMastBeaconMat.emissiveIntensity=1.1,this.eewPulseMat.opacity=0;for(let M=0;M<this.eewPulseRings.length;M++)this.eewPulseRings[M].visible=!1}else{this.eewButtonMat.color.copy(this.colorCyan),this.eewButtonMat.emissive.copy(this.colorCyan),this.eewButtonMat.emissiveIntensity=.52,this.eewMastBeaconMat.color.copy(this.colorCyan),this.eewMastBeaconMat.emissive.copy(this.colorCyan),this.eewMastBeaconMat.emissiveIntensity=.62,this.eewPulseMat.opacity=0;for(let M=0;M<this.eewPulseRings.length;M++)this.eewPulseRings[M].visible=!1}(r!==this.lastConsolePhase||e-this.lastConsoleDrawSec>=.15)&&(this.lastConsolePhase=r,this.lastConsoleDrawSec=e,this.redrawSeismogramConsole(e,r,s.shinkansenSpeedKmh,s.eewBeaconsActive)),this.shinkansenGroup.position.x=s.shinkansenX,this.shuttleGroup.position.x=s.shuttleX;const m=s.brakeIntensity;if(this.brakeGlowMat.emissiveIntensity=m*1.9,this.brakeGlowMat.color.copy(m>.15?this.tmpColorA.copy(this.colorSlateDim).lerp(this.colorCrimson,m):this.colorSlateDim),this.brakeHaloMat.opacity=m*(.48+.18*u),this.shinkansenBrakeHalo.visible=m>.05,this.shuttleBrakeHalo.visible=m>.05,s.eewBeaconsActive){const M=Math.sin(e*10)>0;this.viaductBeaconMat.color.copy(M?this.colorAmber:this.colorCyan),this.viaductBeaconMat.emissive.copy(this.viaductBeaconMat.color),this.viaductBeaconMat.emissiveIntensity=1.45}else r==="drone_inspect"?(this.viaductBeaconMat.color.copy(this.colorEmerald),this.viaductBeaconMat.emissive.copy(this.colorEmerald),this.viaductBeaconMat.emissiveIntensity=.95):(this.viaductBeaconMat.color.copy(this.colorSlateDim),this.viaductBeaconMat.emissive.copy(this.colorCyan),this.viaductBeaconMat.emissiveIntensity=.16);const p=l.lrbGoldGlow;this.tmpColorA.copy(this.colorEmerald).lerp(this.colorGold,p),this.tmpColorB.copy(this.colorEmeraldEmissive).lerp(this.colorGoldEmissive,p),this.leadCollarMat.color.copy(this.tmpColorA),this.leadCollarMat.emissive.copy(this.tmpColorB),this.leadCollarMat.emissiveIntensity=.55+p*1.35+l.allClearEmeraldGlow*.55,this.lrbMoatHaloMesh.position.set(o.stationBaseX,o.plazaY+.95,o.towerLrbZ),this.lrbMoatHaloMat.color.copy(l.allClearEmeraldGlow>.4?this.colorEmerald:this.colorGold),this.lrbMoatHaloMat.emissive.copy(this.lrbMoatHaloMat.color),this.lrbMoatHaloMat.emissiveIntensity=.22+p*1.45+l.allClearEmeraldGlow*.85,this.lrbMoatHaloMat.opacity=Math.min(.92,.18+p*.72+l.allClearEmeraldGlow*.42);const f=o.activeStories*o.storyStepH;this.lrbTmdGroup.position.set(o.stationBaseX+o.lrbBearingDisp+o.lrbSuperDisp,o.plazaY+1.62+f+1.28,o.towerLrbZ+o.lrbBearingDisp*.2),this.lrbTmdMassMesh.position.x=l.tmdStrokeX,this.lrbTmdMat.color.copy(l.allClearEmeraldGlow>.4?this.colorEmerald:this.colorGold),this.lrbTmdMat.emissive.copy(this.lrbTmdMat.color),this.lrbTmdMat.emissiveIntensity=.3+p*1.4+l.allClearEmeraldGlow*.6,this.fixedAlertHaloMesh.position.set(o.stationBaseX+o.fixedRoofDisp,o.plazaY+1.15+f,o.towerFixedZ+o.fixedRoofDisp*.14),this.fixedAlertHaloMat.color.copy(l.allClearEmeraldGlow>.4?this.colorEmerald:this.colorCrimson),this.fixedAlertHaloMat.emissive.copy(this.fixedAlertHaloMat.color),this.fixedAlertHaloMat.emissiveIntensity=.2+l.fixedAlertPulse*1.4+l.allClearEmeraldGlow*.9,this.fixedAlertHaloMat.opacity=Math.min(.9,.12+l.fixedAlertPulse*.76+l.allClearEmeraldGlow*.52),this.droneGroup.position.set(a.x,a.y,a.z),this.droneGroup.rotation.set(a.pitch,a.yaw,a.roll);for(let M=0;M<this.droneRotors.length;M++){const b=M%2===0?1:-1;this.droneRotors[M].rotation.y=e*a.rotorSpinRate*b}this.droneBeaconMat.color.set(a.beaconColorHex),this.droneBeaconMat.emissive.set(a.beaconColorHex),this.droneBeaconMat.emissiveIntensity=1.05+.35*Math.sin(e*7),this.droneScanCone.visible=a.scanBeamActive&&a.scanBeamOpacity>.03,this.droneScanMat.opacity=a.scanBeamOpacity*.42,this.droneRingMat.color.set(a.beaconColorHex),this.droneRingMat.opacity=r==="transit"?.28:.62;const w=1+.12*Math.sin(e*4.5);this.droneRingMesh.scale.set(w,w,1)}dispose(){this.isDisposed=!0}}function Ha(n,e,t,o,s,a=24){s.set(n[0],n[1],n[2]);const i=e.position.distanceTo(s);s.project(e);const l=s.z>1||s.z<-1,r=(s.x*.5+.5)*t,c=(-s.y*.5+.5)*o,h=!l&&r>=-a&&r<=t+a&&c>=-a&&c<=o+a;return{x:r,y:c,ndcX:s.x,ndcY:s.y,visible:h,behindCamera:l,distanceM:i}}class za{scratch=new X;projectVisiblePins(e,t,o,s,a,i=14){const l=t.maxCompared??3,r=new Set((t.comparedIds??[]).slice(0,l)),c=[];for(const d of e){let u=null;if(t.hoveredId===d.id?u="hovered":t.selectedId===d.id?u="selected":r.has(d.id)&&(u="compared"),!u)continue;const m=Ha(d.worldPos,o,s,a,this.scratch);if(!m.visible)continue;const p=d.widthPx??176,f=d.heightPx??48,w=Math.min(Math.max(m.x+18,i),Math.max(i,s-p-i)),M=Math.min(Math.max(m.y-f-14,i),Math.max(i,a-f-i));c.push({anchor:d,role:u,proj:m,w:p,h:f,cx:w,cy:M})}const h=8;for(let d=0;d<4;d++)for(let u=0;u<c.length;u++)for(let m=u+1;m<c.length;m++){const p=c[u],f=c[m],w=Math.min(p.cx+p.w,f.cx+f.w)-Math.max(p.cx,f.cx)+h,M=Math.min(p.cy+p.h,f.cy+f.h)-Math.max(p.cy,f.cy)+h;if(w>0&&M>0){const b=M*.55;p.cy<=f.cy?(p.cy=Math.max(i,p.cy-b),f.cy=Math.min(Math.max(i,a-f.h-i),f.cy+b)):(f.cy=Math.max(i,f.cy-b),p.cy=Math.min(Math.max(i,a-p.h-i),p.cy+b))}}return c.map(d=>({id:d.anchor.id,anchorX:d.proj.x,anchorY:d.proj.y,cardX:d.cx,cardY:d.cy,widthPx:d.w,heightPx:d.h,role:d.role,title:d.anchor.title,subtitle:d.anchor.subtitle,badge:d.anchor.badge}))}}function Zt(n,e=.28){const t=n.getAttribute("position"),o=n.getAttribute("normal");if(!t||!o)return n;const s=new Float32Array(t.count*2);for(let a=0;a<t.count;a++){const i=t.getX(a),l=t.getY(a),r=t.getZ(a),c=Math.abs(o.getX(a)),h=Math.abs(o.getY(a)),d=Math.abs(o.getZ(a));h>=c&&h>=d?(s[a*2]=i*e+.5,s[a*2+1]=r*e+.5):c>=h&&c>=d?(s[a*2]=r*e+.5,s[a*2+1]=l*e+.5):(s[a*2]=i*e+.5,s[a*2+1]=l*e+.5)}return n.setAttribute("uv",new Hs(s,2)),n}function Ne(n,e,t,o=.24,s=.05){const a=n*.5,i=e*.5,l=Math.min(o,a*.35,i*.35),r=new ao;r.moveTo(-a+l,-i),r.lineTo(a-l,-i),r.lineTo(a,-i+l),r.lineTo(a,i-l),r.lineTo(a-l,i),r.lineTo(-a+l,i),r.lineTo(-a,i-l),r.lineTo(-a,-i+l),r.closePath();const c=new no(r,{depth:t,bevelEnabled:s>0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:4});return c.rotateX(-Math.PI/2),c.computeVertexNormals(),Zt(c,.34)}function Fa(n=96,e=68){const t=new At(Ue,Ie,n,e);t.rotateX(-Math.PI/2);const o=t.getAttribute("position");for(let s=0;s<o.count;s++){const a=o.getX(s),i=o.getZ(s);o.setY(s,We(a,i))}return o.needsUpdate=!0,t.computeVertexNormals(),t}function Ba(n=96,e=68){const t=Ue*.5,o=Ie*.5,s=-qe,a=[],i=[],l=[],r=[],c=(u,m,p)=>{const f=a.length/3,w=4;for(let b=0;b<=w;b++){const S=b/w;for(let x=0;x<=u;x++){const C=x/u,[P,A]=m(C),D=We(P,A),T=D+(s-D)*S;a.push(P,T,A),i.push(p[0],p[1],p[2]),l.push(C,1-S)}}const M=u+1;for(let b=0;b<w;b++)for(let S=0;S<u;S++){const x=f+b*M+S,C=x+1,P=x+M,A=P+1;r.push(x,P,C,C,P,A)}};c(n,u=>[-t+u*Ue,o],[0,0,1]),c(e,u=>[t,o-u*Ie],[1,0,0]),c(n,u=>[t-u*Ue,-o],[0,0,-1]),c(e,u=>[-t,-o+u*Ie],[-1,0,0]);const h=a.length/3;a.push(-t,s,-o,t,s,-o,t,s,o,-t,s,o);for(let u=0;u<4;u++)i.push(0,-1,0);l.push(0,0,1,0,1,1,0,1),r.push(h,h+1,h+2,h,h+2,h+3);const d=new so;return d.setAttribute("position",new rt(a,3)),d.setAttribute("normal",new rt(i,3)),d.setAttribute("uv",new rt(l,2)),d.setIndex(r),d}function La(){const t=[],o=[],s=[];for(let l=0;l<=20;l++){const r=l/20,c=58+r*124;for(let h=0;h<=84;h++){const d=h/84,u=-Math.PI*.36+d*Math.PI*1.56,m=-Math.cos(u)*c-10,p=-Math.sin(u)*c-12,f=Math.sin(r*Math.PI),w=Math.sin(d*Math.PI),M=Math.pow(Math.sin(d*16+.6)*.5+.5,1.35),b=Math.cos(d*31-r*4.5)*.5+.5,S=Math.sin(d*9-.4)*.5+.5,x=-2.6+f*w*(5.2+M*7.8+b*3.6+S*2.8);t.push(m,x,p),o.push(d*4,r*2)}}const a=85;for(let l=0;l<20;l++)for(let r=0;r<84;r++){const c=l*a+r,h=c+1,d=c+a,u=d+1;s.push(c,d,h,h,d,u)}const i=new so;return i.setAttribute("position",new rt(t,3)),i.setAttribute("uv",new rt(o,2)),i.setIndex(s),i.computeVertexNormals(),i}function Na(n=.02,e=36){const t=Ue*.5,o=Ie*.5+.03,s=14.5,a=t,i=[],l=[],r=[],c=[];for(let d=0;d<=e;d++){const u=d/e,m=s+u*(a-s),p=Math.min(n-.01,We(m,o-.03)),f=Math.max(p,n);i.push(m,p,o),l.push(0,0,1),r.push(u,0),i.push(m,f,o),l.push(0,0,1),r.push(u,1)}for(let d=0;d<e;d++){const u=d*2,m=u+1,p=u+2,f=u+3;c.push(u,p,m,m,p,f)}const h=new so;return h.setAttribute("position",new rt(i,3)),h.setAttribute("normal",new rt(l,3)),h.setAttribute("uv",new rt(r,2)),h.setIndex(c),h}function _a(){const n=[{y:.48,r:.74,h:.88,lobes:6,ox:.02,oz:-.02,ao:.56},{y:.98,r:.63,h:.84,lobes:6,ox:-.03,oz:.03,ao:.68},{y:1.46,r:.5,h:.78,lobes:5,ox:.04,oz:.01,ao:.8},{y:1.9,r:.37,h:.7,lobes:5,ox:-.02,oz:-.03,ao:.91},{y:2.28,r:.22,h:.58,lobes:4,ox:.01,oz:.02,ao:1}],e=[],t=[],o=[],s=new X,a=new X,i=new X,l=new X,r=new X,c=new X,h=new X;for(let u=0;u<n.length;u++){const m=n[u],p=m.lobes*2,f=[],w=[],M=[],b=[];for(let x=0;x<p;x++){const C=x%2===1,P=(u*31+x*17+7)*1103515245>>>16&255,A=.84+P/255*.3,D=x/p*Math.PI*2+u*.82,T=m.r*(C?.62:1)*A,g=C?.14:-.08*(P/255);f.push(m.ox+Math.cos(D)*T),w.push(m.y+g),M.push(m.oz+Math.sin(D)*T),b.push(C?m.ao*.82:m.ao)}const S=(x,C,P)=>{h.set(x,(C-1.3)*.45+.55,P).normalize().lerp(c,.38).normalize(),t.push(h.x,h.y,h.z)};for(let x=0;x<p;x++){const C=(x+1)%p;s.set(m.ox*.6,m.y+m.h,m.oz*.6),a.set(f[C],w[C],M[C]),i.set(f[x],w[x],M[x]),l.subVectors(a,s),r.subVectors(i,s),c.crossVectors(l,r).normalize(),e.push(s.x,s.y,s.z,a.x,a.y,a.z,i.x,i.y,i.z),S(s.x,s.y,s.z),S(a.x,a.y,a.z),S(i.x,i.y,i.z);const P=Math.min(1.06,m.ao*1.05);o.push(P*.96,P,P*.94,b[C]*.94,b[C],b[C]*.92,b[x]*.94,b[x],b[x]*.92)}}const d=new so;return d.setAttribute("position",new rt(e,3)),d.setAttribute("normal",new rt(t,3)),d.setAttribute("color",new rt(o,3)),d}function Oa(){const n=new zs(1,2),e=n.getAttribute("position");for(let t=0;t<e.count;t++){const o=e.getX(t),s=e.getY(t),a=e.getZ(t),i=1+.14*Math.sin(o*3.1+a*2.4)+.09*Math.cos(s*4.2-o*2.7);e.setXYZ(t,o*i*1.15,s*i*.68,a*i*.96)}return e.needsUpdate=!0,n.computeVertexNormals(),Zt(n,.42)}function Va(){const n=new ao;n.moveTo(-.18,-.95),n.lineTo(.18,-.95),n.lineTo(.18,.25),n.lineTo(.46,.25),n.lineTo(0,1),n.lineTo(-.46,.25),n.lineTo(-.18,.25),n.closePath();const e=new no(n,{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});return e.computeVertexNormals(),Zt(e,.5)}function Ua(){const n=new ao;n.moveTo(-1.55,-.38),n.quadraticCurveTo(-.35,-.48,.82,-.38),n.quadraticCurveTo(1.42,-.24,1.82,0),n.quadraticCurveTo(1.42,.24,.82,.38),n.quadraticCurveTo(-.35,.48,-1.55,.38),n.lineTo(-1.62,.24),n.lineTo(-1.62,-.24),n.closePath();const e=new no(n,{depth:.36,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:2,curveSegments:8});e.rotateX(-Math.PI/2);const t=e.getAttribute("position");for(let o=0;o<t.count;o++){const s=t.getX(o),a=t.getY(o),i=t.getZ(o),l=s>.3?Math.pow((s-.3)/1.52,1.5)*.18:0,r=a<.14?.72+a/.14*.28:1;t.setXYZ(o,s,a+l,i*r)}return e.computeVertexNormals(),Zt(e,.5)}function as(n,e,t,o){const s=new de,a=n.track(Ne(4.45,4.45,.34,.32,.03));s.add(new v(a,e));const i=n.track(Ne(2.65,2.65,.78,.24,.03)),l=new v(i,t);l.position.y=.34,l.castShadow=!0,s.add(l);const r=n.track(Ne(3.25,3.25,.14,.28,.02)),c=new v(r,e);c.position.y=1.12,s.add(c);const h=n.track(new se(.045,.1,2.2,10)),d=new v(h,t);d.position.set(.58,2.2,-.45),s.add(d);const u=n.track(new ue(.16,12,10)),m=n.track(new Le({color:o,toneMapped:!1})),p=new v(u,m);return p.position.set(.58,3.35,-.45),s.add(p),s}function Xa(n,e,t,o){const s=new to,a=new X,i=new Ao,l=new X,r=new ps,c=[[-2.4,-14.8,3.4,2.6,4.4],[2.4,-15.4,3.8,2.8,5.2],[7.6,-15.6,3.2,2.6,4],[12.2,-14.2,3,2.4,3],[-6.6,-10.4,3.2,2.5,3],[-1.8,-9.2,3.6,2.8,4.6],[-6.8,-4.6,3,2.4,2.8],[-2,-3.4,3.4,2.6,3.8],[-6.6,1.4,3,2.6,2.6],[-1.6,2.6,3.2,2.6,3.5],[-5.8,7.6,3.2,2.4,2.5],[-1.4,8.8,3,2.4,3],[-5.2,-16.8,3.2,2.4,2.9],[.4,-18.2,3.4,2.4,3.2],[5.8,-18.8,3.6,2.4,3.4],[10.8,-18.2,3,2.2,2.5],[-9,-11.4,2.6,2.4,2.2],[-8.8,-1.8,2.6,2.2,2.2]],h=e.track(new G(1,1,1)),d=e.track(Ne(1,1,.24,.14,.02)),u=new Ce(h,o.cityGlassMat,c.length),m=new Ce(h,o.travertineMat,c.length),p=new Ce(d,o.titaniumMat,c.length);u.castShadow=!0,u.receiveShadow=!0,m.receiveShadow=!0;for(let N=0;N<c.length;N++){const[J,fe,he,je,y]=c[N],$=We(J,fe);a.set(J,$+.34,fe),i.identity(),l.set(he*1.08,.72,je*1.08),s.compose(a,i,l),m.setMatrixAt(N,s),a.set(J,$+.7+y*.5,fe),l.set(he,y,je),s.compose(a,i,l),u.setMatrixAt(N,s),a.set(J,$+.7+y,fe),l.set(he*.94,1,je*.94),s.compose(a,i,l),p.setMatrixAt(N,s)}m.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,n.add(m,u,p);const f=-2.2,w=13.8,M=We(f,w),b=new de;b.position.set(f,M,w);const S=new v(e.track(Ne(4.2,3.2,.55,.35,.04)),o.travertineMat);S.receiveShadow=!0,b.add(S);const x=new v(e.track(new se(1.05,1.18,.95,20)),o.concreteMat);x.position.set(-.4,.98,0),x.castShadow=!0,b.add(x);const C=new v(e.track(new ue(1.02,20,12,0,Math.PI*2,0,Math.PI*.52)),o.titaniumMat);C.position.set(-.4,1.44,0),C.castShadow=!0,b.add(C);const P=new v(e.track(new se(.05,.09,2.2,10)),o.titaniumMat);P.position.set(1.2,1.55,-.35),b.add(P);const A=new v(e.track(new ue(.14,10,8)),e.track(new Le({color:"#38bdf8",toneMapped:!1})));A.position.set(1.2,2.7,-.35),b.add(A),n.add(b);const D=36,T=new ao,g=-Ie*.5,z=Ie*.5,H=N=>Yt+Math.sin(N*.14+.4)*1.4+Math.cos(N*.08-.9)*.8;for(let N=0;N<=D;N++){const J=g+N/D*(z-g),fe=H(J)+.15;N===0?T.moveTo(fe,-J):T.lineTo(fe,-J)}for(let N=D;N>=0;N--){const J=g+N/D*(z-g),fe=H(J)-1.35;T.lineTo(fe,-J)}T.closePath();const U=e.track(Zt(new no(T,{depth:1.42,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1}).rotateX(-Math.PI/2),.24)),O=new v(U,o.concreteMat);O.position.y=-.18,O.receiveShadow=!0,n.add(O);const L=new de;L.position.set(0,0,-15.6),n.add(L);const ae=e.track(new G(34,.48,2.35)),le=new v(ae,o.bridgeDeckMat);le.position.set(27.5,3.1,0),le.castShadow=!0,le.receiveShadow=!0,L.add(le);const pe=new Ce(h,o.concreteMat,12),Re=[21.5,33.5];let Te=0;for(const N of Re){a.set(N,.35,0),i.identity(),l.set(1.6,1.4,3.8),s.compose(a,i,l),pe.setMatrixAt(Te++,s);for(const J of[-1.25,1.25])a.set(N,5.4,J),l.set(.62,10.6,.56),s.compose(a,i,l),pe.setMatrixAt(Te++,s);for(const J of[3.1,8.2,10.2])a.set(N,J,0),l.set(.55,.46,2.8),s.compose(a,i,l),pe.setMatrixAt(Te++,s)}pe.instanceMatrix.needsUpdate=!0,pe.castShadow=!0,L.add(pe);const ye=e.track(new se(.032,.032,1,5)),Me=new Ce(ye,o.titaniumMat,32),ce=new X(0,1,0),ie=new X,Pe=new X,ze=new X,He=new X;let Ze=0;for(const N of Re)for(const J of[-1.18,1.18])for(const fe of[-1,1])for(let he=1;he<=4;he++){ie.set(N,5.8+he*1.12,J),Pe.set(N+fe*(1.6+he*1.45),3.3,J),ze.subVectors(Pe,ie);const je=ze.length();He.addVectors(ie,Pe).multiplyScalar(.5),i.setFromUnitVectors(ce,ze.normalize()),l.set(1,je,1),s.compose(He,i,l),Me.setMatrixAt(Ze++,s)}Me.instanceMatrix.needsUpdate=!0,L.add(Me);const me=78,ke=e.track(new se(.065,.135,1.05,7));ke.translate(0,.44,0);const Se=e.track(new W({color:"#4a3525",roughness:.92,metalness:.02})),B=e.track(_a()),F=e.track(new W({color:"#ffffff",vertexColors:!0,roughness:.84,metalness:.02})),j=new Ce(ke,Se,me),Y=new Ce(B,F,me);Y.castShadow=!t;let Z=0,be=1337;const ne=()=>(be=be*1664525+1013904223>>>0,be/4294967296),Xe=new I;let K=0;for(;Z<me&&K<900;){K++;const N=-Ue*.45+ne()*21,J=(ne()-.5)*(Ie*.86);if(Math.hypot(N+12,J-2)<3.6||Math.abs(J-18.2)<2.8&&N>-17.5)continue;const fe=We(N,J);if(fe<1.38)continue;const he=.72+ne()*.58,je=(ne()-.5)*.09,y=(ne()-.5)*.09;r.set(je,ne()*Math.PI*2,y),i.setFromEuler(r),l.set(he,he*(.92+ne()*.2),he),a.set(N,fe-.08*he,J),s.compose(a,i,l),j.setMatrixAt(Z,s),Y.setMatrixAt(Z,s),Xe.setHSL(.31+(ne()-.5)*.05,.36,.24+ne()*.11),Y.setColorAt(Z,Xe),Z++}j.count=Z,Y.count=Z,j.instanceMatrix.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0,Y.instanceColor&&(Y.instanceColor.needsUpdate=!0),n.add(j,Y);const V=22,te=e.track(Oa()),xe=e.track(new W({color:"#8f8b80",roughness:.86,metalness:.05})),Ae=new Ce(te,xe,V);let Ge=0,Ee=0;for(;Ge<V&&Ee<300;){Ee++;const N=-Ue*.44+ne()*19.5,J=(ne()-.5)*(Ie*.84);if(Math.abs(J-18.2)<2.8&&N>-17.5)continue;const fe=We(N,J);if(fe<1.65)continue;const he=.48+ne()*.65;r.set((ne()-.5)*.35,ne()*Math.PI*2,(ne()-.5)*.35),i.setFromEuler(r),l.set(he*(.9+ne()*.35),he*.72,he*(.85+ne()*.35)),a.set(N,fe-.14*he,J),s.compose(a,i,l),Ae.setMatrixAt(Ge++,s)}Ae.count=Ge,Ae.instanceMatrix.needsUpdate=!0,n.add(Ae);const Fe=e.track(Ua()),st=e.track(Ne(1.06,.56,.28,.14,.03)),_e=e.track(Ne(.68,.48,.26,.12,.02)),wt=e.track(new se(.024,.028,.68,6)),at=e.track(new G(.1,.06,.44)),De=e.track(new se(.055,.055,.36,8));De.rotateZ(Math.PI/2);const Ye=e.track(new W({color:"#f1f5f9",roughness:.32,metalness:.22})),nt=e.track(new W({color:"#0f766e",roughness:.34,metalness:.42})),lt=e.track(new W({color:"#0f172a",roughness:.18,metalness:.65})),Wt=e.track(new W({color:"#f97316",roughness:.36,metalness:.28})),Gt=()=>{const N=new de,J=new v(Fe,Ye);J.position.y=-.06,J.userData.ignoreSightline=!0,N.add(J);const fe=new v(st,nt);fe.position.set(-.08,.32,0),fe.userData.ignoreSightline=!0,N.add(fe);const he=new v(_e,lt);he.position.set(.1,.58,0),he.rotation.z=-.08,he.userData.ignoreSightline=!0,N.add(he);const je=new v(wt,o.titaniumMat);je.position.set(.08,1.02,0),je.scale.set(.85,.72,.85),je.userData.ignoreSightline=!0,N.add(je);const y=new v(at,Ye);y.position.set(.08,1.28,0),y.userData.ignoreSightline=!0,N.add(y);for(const $ of[-1,1]){const _=new v(wt,o.titaniumMat);_.position.set(-1.26,.56,$*.22),_.rotation.set($*-.18,0,.28),_.userData.ignoreSightline=!0,N.add(_);const oe=new v(De,Wt);oe.position.set(-1.02,.42,$*.2),oe.userData.ignoreSightline=!0,N.add(oe)}return N},Dt=Gt(),jt=Gt();return n.add(Dt,jt),{boatGroupA:Dt,boatGroupB:jt}}const oo={dawn:6.2,coastal:15.5,golden:17.25,night:20.5},Bt={basin:{pos:[28.5,11.4,41.2],target:[-.2,2,-1.5]},fault:{pos:[-14,2.8,52],target:[-12,-6.2,16]},lrb:{pos:[20.2,4.4,3],target:[8.4,2.2,-3.5]},aerial:{pos:[2,48,32],target:[.5,.5,-1]}},et=8.4,_t=5.4,Ot=-4.2,Tt=(_t+Ot)*.5,St=24,vo=2,Ya=[[-2.08,-2.08],[2.08,-2.08],[2.08,2.08],[-2.08,2.08]];class Za{scene;skyPmrem;calloutManager=new za;renderer;sunLight;moonLight;hemiLight;fog;skyMat;waterMat;bayCutMat;wavefieldMat;strataMat;headlandMat;fixedGlassMat;lrbGlassMat;cityGlassMat;faultSlipMat;fixedShearSheathMat;lrbStatusSheathMat;crustPickMeshes=[];faultPickMeshes=[];fixedTowerPickMeshes=[];lrbTowerPickMeshes=[];faultGroup;faultPlaneMesh;hypocenterHalo;epicenterBeaconGroup;slipChevronA;slipChevronB;pWaveCutawayShell;sWaveCutawayShell;pWaveShellMat;sWaveShellMat;pRayMat;sRayMat;pRayTube=null;sRayTube=null;rayPathGroup;lastRaySignature="";fixedFloorSlabs;fixedGlassShafts;fixedCornerMullions;fixedCrownGroup;fixedShearSheath;driftGaugeBars;driftGaugeMast;tmpColor=new I;lrbSuperRoot;lrbFloorSlabs;lrbGlassShafts;lrbCornerMullions;lrbCrownGroup;lrbStatusSheath;lrbElastomerStacks;lrbLeadCollars;lrbTopFlanges;boatGroupA;boatGroupB;livingActors;towerMetaScratch;lastAtmosphere;lastSyncSignature="";activeStories=10;storyStepH=.56;epiWorldX=-11.4;epiWorldZ=1.6;hypDepthWorld=5.4;stationWorldX=et;stationWorldZ=Tt;vpWorld=2.35;vsWorld=1.38;pArrivalS=6.64;sArrivalS=11.39;fixedPeakDriftPct=1.44;isolatedPeakDriftPct=.4;isolatorDispCm=24;currentElapsedS=13.8;currentOverlay="wavefield";lastTimeHours=oo.coastal;hoveredId=null;selectedId=null;tmpMat4=new to;tmpPos=new X;tmpQuat=new Ao;tmpScale=new X;tmpEuler=new ps;boatTuples=[[25.5,4,-Math.PI*.5,.72],[29.5,-10.5,Math.PI*.42,.65]];calloutAnchors=[];isDisposed=!1;constructor(e,t,o){this.renderer=e,this.scene=new Co,this.fog=new ls("#dde4e8",46e-5),this.scene.fog=this.fog,this.skyPmrem=new Us(e,"vernal"),t.track(this.skyPmrem),this.sunLight=new Oo("#ffebd2",3.45),this.sunLight.castShadow=!0;const s=go(o?512:1024,o?"balanced-swiftshader":"high-gpu");this.sunLight.shadow.mapSize.set(s,s),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=220;const a=38;this.sunLight.shadow.camera.left=-a,this.sunLight.shadow.camera.right=a,this.sunLight.shadow.camera.top=a,this.sunLight.shadow.camera.bottom=-a,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.moonLight=new Oo("#9bb8eb",.15),this.moonLight.castShadow=!1,this.scene.add(this.moonLight),this.hemiLight=new Fs("#b6c8de","#63584b",.96),this.scene.add(this.hemiLight);const i=o?1:4,l=Ks({size:256,seed:207,repeatX:2,repeatY:2,normalStrength:.56,registry:t}),r=js({size:256,seed:109,repeatX:2,repeatY:2,normalStrength:.52,registry:t}),c=uo({size:256,seed:311,preset:"brushed-titanium",repeatX:2,repeatY:2,normalStrength:.48,registry:t}),h=uo({size:256,seed:319,preset:"fluted-bronze",flutedRibs:0,repeatX:2,repeatY:2,normalStrength:.52,registry:t}),d=uo({size:256,seed:327,preset:"anodized-obsidian",repeatX:2,repeatY:2,normalStrength:.45,registry:t}),u=$s({size:256,seed:411,cols:4,rows:4,normalStrength:.58,registry:t});for(const De of[l,r,c,h,d,u])for(const Ye of[De.map,De.normalMap,De.roughnessMap,De.metalnessMap])Ye&&(Ye.anisotropy=i);const m=t.track(new W({map:l.map,normalMap:l.normalMap,normalScale:new Qe(.22,.22),roughnessMap:l.roughnessMap,roughness:.82,metalness:.06})),p=t.track(new W({map:r.map,normalMap:r.normalMap,normalScale:new Qe(.2,.2),roughnessMap:r.roughnessMap,roughness:.68,metalness:.04})),f=t.track(new W({map:c.map,normalMap:c.normalMap,normalScale:new Qe(.16,.16),roughnessMap:c.roughnessMap,metalnessMap:c.metalnessMap,roughness:.34,metalness:.86})),w=t.track(new W({map:h.map,normalMap:h.normalMap,normalScale:new Qe(.18,.18),roughnessMap:h.roughnessMap,metalnessMap:h.metalnessMap,roughness:.36,metalness:.82})),M=t.track(new W({map:d.map,normalMap:d.normalMap,normalScale:new Qe(.22,.22),roughnessMap:d.roughnessMap,roughness:.62,metalness:.24,color:"#20262f"})),b=t.track(new W({color:"#10b981",emissive:"#059669",emissiveIntensity:.55,roughness:.28,metalness:.78})),S=t.track(new W({map:u.map,normalMap:u.normalMap,normalScale:new Qe(.18,.18),roughnessMap:u.roughnessMap,color:"#c9d2d8",roughness:.62,metalness:.18})),{terrainDataTex:x,headlandDataTex:C}=ca(256,t);this.skyMat=t.track(oa(.52));const P=new v(t.track(new ue(340,24,14)),this.skyMat);P.userData.isSkyDome=!0,this.scene.add(P);const A=t.track(new At(420,420,40,40));A.rotateX(-Math.PI/2),this.waterMat=t.track(Js({waveScale:.22,waveSpeed:.85,shorelineZ:-9999,shorelineWidth:1,reflectors:[{x:et,z:_t,width:3.8,heightWeight:1.9,colorHex:"#ffd79a"},{x:et,z:Ot,width:3.8,heightWeight:1.9,colorHex:"#8cece0"},{x:21.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:33.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:1.5,z:-11,width:4.5,heightWeight:1.1,colorHex:"#ffc57a"},{x:2,z:7.5,width:4.5,heightWeight:1,colorHex:"#ffbe70"}]}));const D=new v(A,this.waterMat);D.position.set(224,.02,-188),this.scene.add(D),this.bayCutMat=t.track(xa());const T=new v(t.track(Na(.02,36)),this.bayCutMat);this.scene.add(T);const g=new v(t.track(Ne(Ue+1.4,Ie+1.4,.85,.45,.06)),M);g.position.set(0,-qe-.88,0),this.scene.add(g),this.headlandMat=t.track(Ma(C)),this.scene.add(new v(t.track(La()),this.headlandMat)),this.wavefieldMat=t.track(da(x));const z=new v(t.track(Fa(96,68)),this.wavefieldMat);z.receiveShadow=!0,this.scene.add(z),this.crustPickMeshes.push(z),this.strataMat=t.track(fa());const H=new v(t.track(Ba(96,68)),this.strataMat);this.scene.add(H),this.faultPickMeshes.push(H);const U=t.track(new G(1,1,1)),O=new Ce(U,w,8),L=Ue*.5+.14,ae=Ie*.5+.14,le=-qe-.12,pe=[[0,le,ae,Ue+.56,.34,.32],[0,le,-ae,Ue+.56,.34,.32],[L,le,0,.32,.34,Ie+.56],[-L,le,0,.32,.34,Ie+.56],[-L,-qe*.45,ae,.34,qe*1.04,.34],[L,-qe*.45,ae,.34,qe*1.04,.34],[-L,-qe*.45,-ae,.34,qe*1.04,.34],[L,-qe*.45,-ae,.34,qe*1.04,.34]];for(let De=0;De<pe.length;De++){const[Ye,nt,lt,Wt,Gt,Dt]=pe[De];this.tmpPos.set(Ye,nt,lt),this.tmpQuat.identity(),this.tmpScale.set(Wt,Gt,Dt),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),O.setMatrixAt(De,this.tmpMat4)}O.instanceMatrix.needsUpdate=!0,this.scene.add(O),this.faultGroup=new de,this.scene.add(this.faultGroup),this.faultSlipMat=t.track(mo({mode:"von-mises-fea",primaryColorHex:"#f97316",accentColorHex:"#ef4444",opacity:.72,stressScale:1,additive:!1})),this.faultPlaneMesh=new v(t.track(new At(14,14,16,12)),this.faultSlipMat),this.faultGroup.add(this.faultPlaneMesh),this.faultPickMeshes.push(this.faultPlaneMesh);const Re=new v(t.track(new ue(.85,20,14)),t.track(new Le({color:"#ffedd5",toneMapped:!1})));this.faultGroup.add(Re),this.hypocenterHalo=new v(t.track(new ue(1.75,20,14)),t.track(new Le({color:"#f97316",transparent:!0,opacity:.38,depthWrite:!1,blending:Pt}))),this.faultGroup.add(this.hypocenterHalo);const Te=t.track(Va()),ye=t.track(new W({color:"#f59e0b",emissive:"#ea580c",emissiveIntensity:.65,roughness:.28,metalness:.72}));this.slipChevronA=new v(Te,ye),this.slipChevronB=new v(Te,ye),this.scene.add(this.slipChevronA,this.slipChevronB);const Me=(De,Ye)=>{const nt=new ot({transparent:!0,depthWrite:!1,side:ut,blending:Pt,uniforms:{uColor:{value:new I(De)},uOpacity:{value:Ye},uHalfBounds:{value:new X(Ue*.498,qe-.15,Ie*.498)}},vertexShader:`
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
        `});return nt.userData.tvtCustomShader="SubterraneanWaveShellGLSL",t.track(nt)},ce=t.track(new ue(1,28,18));this.pWaveShellMat=Me("#06b6d4",.42),this.sWaveShellMat=Me("#f59e0b",.48),this.pWaveCutawayShell=new v(ce,this.pWaveShellMat),this.sWaveCutawayShell=new v(ce,this.sWaveShellMat),this.pWaveCutawayShell.renderOrder=3,this.sWaveCutawayShell.renderOrder=4,this.scene.add(this.pWaveCutawayShell,this.sWaveCutawayShell),this.epicenterBeaconGroup=new de;const ie=t.track(new bt(.95,.1,10,28));ie.rotateX(Math.PI/2);const Pe=t.track(new W({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.72,roughness:.25,metalness:.7})),ze=new v(ie,Pe);ze.position.y=.12,this.epicenterBeaconGroup.add(ze);const He=new v(t.track(new se(.11,.18,1.35,10)),f);He.position.y=.68,He.castShadow=!0,this.epicenterBeaconGroup.add(He);const Ze=new v(t.track(new ds(.28,0)),Pe);Ze.position.y=1.48,this.epicenterBeaconGroup.add(Ze),this.scene.add(this.epicenterBeaconGroup),this.rayPathGroup=new de,this.pRayMat=t.track(new Le({color:"#06b6d4",transparent:!0,opacity:.84})),this.sRayMat=t.track(new Le({color:"#f59e0b",transparent:!0,opacity:.88})),this.scene.add(this.rayPathGroup);const me=We(et,Tt),ke=new v(t.track(Ne(11.4,19.2,.92,.65,.06)),p);ke.position.set(et,me-.62,Tt),ke.receiveShadow=!0,this.scene.add(ke);const Se=new v(t.track(Ne(2.2,1.8,.9,.2,.04)),m);Se.position.set(et+3.6,me+.3,Tt),Se.castShadow=!0,Se.receiveShadow=!0,this.scene.add(Se),this.fixedGlassMat=t.track(po({gridCols:4,gridRows:1,roomDepth:.65,seed:73,occupancyRatio:.72,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#596978"})),this.lrbGlassMat=t.track(po({gridCols:4,gridRows:1,roomDepth:.65,seed:137,occupancyRatio:.74,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#2f605a"})),this.cityGlassMat=t.track(po({gridCols:3,gridRows:3,roomDepth:.62,seed:211,occupancyRatio:.58,mullionWidth:.065,transomWidth:.065,mullionColorHex:"#6c7e90"}));const B=t.track(Ne(4.56,4.56,.14,.34,.025)),F=t.track(new G(4.14,.56,4.14));F.computeBoundingSphere();const j=t.track(new G(.15,.68,.15)),Y=t.track(new G(4.74,1,4.74)),Z=new de;Z.position.set(et,me+.3,_t),this.scene.add(Z);const be=new v(t.track(Ne(5.1,5.1,.62,.34,.05)),m);be.castShadow=!0,be.receiveShadow=!0,Z.add(be);const ne=new v(t.track(Ne(4.7,4.7,.11,.3,.02)),t.track(new W({color:"#e11d48",emissive:"#be123c",emissiveIntensity:.48,roughness:.32,metalness:.6})));ne.position.y=.62,Z.add(ne),this.fixedFloorSlabs=new Ce(B,m,St),this.fixedFloorSlabs.castShadow=!0,this.fixedFloorSlabs.receiveShadow=!0,Z.add(this.fixedFloorSlabs),this.fixedGlassShafts=new Ce(F,this.fixedGlassMat,St),this.fixedGlassShafts.castShadow=!0,Z.add(this.fixedGlassShafts),this.fixedTowerPickMeshes.push(this.fixedGlassShafts),this.fixedCornerMullions=new Ce(j,w,St*4),Z.add(this.fixedCornerMullions),this.fixedCrownGroup=as(t,m,f,"#e11d48"),Z.add(this.fixedCrownGroup),this.fixedShearSheathMat=t.track(mo({mode:"von-mises-fea",primaryColorHex:"#f59e0b",accentColorHex:"#e11d48",opacity:0,stressScale:1,additive:!1})),this.fixedShearSheath=new v(Y,this.fixedShearSheathMat),this.fixedShearSheath.visible=!1,Z.add(this.fixedShearSheath);const Xe=t.track(new se(.055,.075,1,8));Xe.translate(0,.5,0),this.driftGaugeMast=new v(Xe,f),this.driftGaugeMast.position.set(2.85,.65,2.35),this.driftGaugeMast.userData.ignoreSightline=!0,Z.add(this.driftGaugeMast);const K=t.track(new G(1,.11,.16));K.translate(.5,0,0);const V=t.track(new W({color:"#ffffff",roughness:.28,metalness:.35,emissive:"#111827",emissiveIntensity:.22}));this.driftGaugeBars=new Ce(K,V,St),Z.add(this.driftGaugeBars);const te=new de;te.position.set(et,me+.3,Ot),this.scene.add(te);const xe=new v(t.track(Ne(5.85,5.85,.24,.36,.04)),m);xe.receiveShadow=!0,te.add(xe);const Ae=new v(t.track(new G(5.15,.14,5.15)),t.track(new W({color:"#141d26",roughness:.9,metalness:.1})));Ae.position.y=.22,te.add(Ae);const Ge=new v(t.track(Ne(5.6,5.6,.08,.34,.02)),f);Ge.position.y=.24,te.add(Ge);const Ee=new Ce(t.track(new se(.46,.5,.14,16)),f,9);this.lrbElastomerStacks=new Ce(t.track(new se(.38,.38,.84,16)),M,9),this.lrbElastomerStacks.castShadow=!0;const Fe=t.track(new bt(.4,.06,10,20));Fe.rotateX(Math.PI/2),this.lrbLeadCollars=new Ce(Fe,b,9),this.lrbTopFlanges=new Ce(t.track(new se(.48,.46,.14,16)),f,9);let st=0;for(const De of[-1.7,0,1.7])for(const Ye of[-1.7,0,1.7])this.tmpPos.set(De,.34,Ye),this.tmpQuat.identity(),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),Ee.setMatrixAt(st++,this.tmpMat4);Ee.instanceMatrix.needsUpdate=!0,te.add(Ee,this.lrbElastomerStacks,this.lrbLeadCollars,this.lrbTopFlanges),this.lrbSuperRoot=new de,this.lrbSuperRoot.position.y=1.24,te.add(this.lrbSuperRoot);const _e=new v(t.track(Ne(4.85,4.85,.26,.34,.04)),m);_e.castShadow=!0,_e.receiveShadow=!0,this.lrbSuperRoot.add(_e);const wt=new v(t.track(Ne(4.74,4.74,.11,.32,.02)),b);wt.position.y=.26,this.lrbSuperRoot.add(wt),this.lrbFloorSlabs=new Ce(B,m,St),this.lrbFloorSlabs.castShadow=!0,this.lrbFloorSlabs.receiveShadow=!0,this.lrbSuperRoot.add(this.lrbFloorSlabs),this.lrbGlassShafts=new Ce(F,this.lrbGlassMat,St),this.lrbGlassShafts.castShadow=!0,this.lrbSuperRoot.add(this.lrbGlassShafts),this.lrbTowerPickMeshes.push(this.lrbGlassShafts),this.lrbCornerMullions=new Ce(j,f,St*4),this.lrbSuperRoot.add(this.lrbCornerMullions),this.lrbCrownGroup=as(t,m,f,"#10b981"),this.lrbSuperRoot.add(this.lrbCrownGroup),this.lrbStatusSheathMat=t.track(mo({mode:"fresnel-barrier",primaryColorHex:"#0f766e",accentColorHex:"#34d399",opacity:0,additive:!1})),this.lrbStatusSheath=new v(Y,this.lrbStatusSheathMat),this.lrbStatusSheath.visible=!1,this.lrbSuperRoot.add(this.lrbStatusSheath);const at=Xa(this.scene,t,o,{concreteMat:m,travertineMat:p,titaniumMat:f,bridgeDeckMat:S,cityGlassMat:this.cityGlassMat});this.boatGroupA=at.boatGroupA,this.boatGroupB=at.boatGroupB,this.towerMetaScratch={stationBaseX:et,towerFixedZ:_t,towerLrbZ:Ot,plazaY:me,activeStories:this.activeStories,storyStepH:this.storyStepH,fixedRoofDisp:0,lrbBearingDisp:0,lrbSuperDisp:0},this.livingActors=new Wa(this.scene,t,o,{concreteMat:m,travertineMat:p,titaniumMat:f,bronzeMat:w,leadCollarMat:b}),this.lastAtmosphere=this.applyAtmosphere(oo.coastal),this.updateTowerDeformation(0,0)}rebuildSeismicRayPaths(){const e=`${this.epiWorldX.toFixed(2)}|${this.hypDepthWorld.toFixed(2)}|${this.epiWorldZ.toFixed(2)}`;if(e===this.lastRaySignature)return;for(this.lastRaySignature=e;this.rayPathGroup.children.length>0;){const l=this.rayPathGroup.children[0];this.rayPathGroup.remove(l),l instanceof v&&l.geometry.dispose()}const t=new X(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),o=We(this.stationWorldX,this.stationWorldZ)+.35,s=new X(this.stationWorldX,o,this.stationWorldZ),a=t.clone().lerp(s,.52);a.y-=1.35,this.pRayTube=new v(new Vo(new Uo(t,a,s),14,.085,6,!1),this.pRayMat),this.rayPathGroup.add(this.pRayTube);const i=t.clone().lerp(s,.48);i.y+=1.45,this.sRayTube=new v(new Vo(new Uo(t,i,s),14,.095,6,!1),this.sRayMat),this.rayPathGroup.add(this.sRayTube)}applyAtmosphere(e){const t=this.skyPmrem.applyToScene(this.scene,this.renderer,e,"vernal",{sunLight:this.sunLight,moonLight:this.moonLight,hemiLight:this.hemiLight,fog:this.fog,sunDistance:120});return this.lastAtmosphere=t,this.lastTimeHours=e,Ko(this.skyMat,t,this.currentElapsedS),jo(this.waterMat,t,this.currentElapsedS,this.boatTuples),Ft(this.fixedGlassMat,t),Ft(this.lrbGlassMat,t),Ft(this.cityGlassMat,t),ga([this.wavefieldMat,this.strataMat,this.headlandMat,this.bayCutMat],t),t}setRuptureClock(e){this.isDisposed||(this.currentElapsedS=e,this.wavefieldMat.uniforms.uElapsed.value=e,this.strataMat.uniforms.uElapsed.value=e)}syncStateToScene(e){if(this.isDisposed)return;this.currentElapsedS=e.elapsedS,this.currentOverlay=e.overlayMode,this.hoveredId=e.hoveredTargetId,this.selectedId=e.selectedTargetId,Math.abs(e.timeOfDayHours-this.lastTimeHours)>.01&&this.applyAtmosphere(e.timeOfDayHours);const{input:t,rupture:o,eew:s,isolation:a}=e,i=[t.faultType,t.faultLengthKm,t.faultWidthKm,t.averageSlipM,t.focalDepthKm,t.epicentralDistanceKm,t.vs30Ms,t.stories,t.isolatorPeriodS,t.isolatorDampingRatio,e.overlayMode,o.momentMagnitude,o.pgaG,a.driftReductionPct].join("|");if(i!==this.lastSyncSignature){this.lastSyncSignature=i,this.activeStories=Math.max(3,Math.min(St,t.stories)),this.storyStepH=this.activeStories>16?.5:.68,this.pArrivalS=s.pArrivalS,this.sArrivalS=s.sArrivalS,this.fixedPeakDriftPct=a.fixedPeakDriftPct,this.isolatedPeakDriftPct=a.isolatedPeakDriftPct,this.isolatorDispCm=a.isolatorDisplacementCm;const l=Math.max(6.5,Math.min(34,t.epicentralDistanceKm/vo));this.epiWorldX=Math.max(-27,Math.min(2.5,this.stationWorldX-l*.96)),this.epiWorldZ=Math.max(-14,Math.min(16,Tt+l*.24)),this.hypDepthWorld=Math.max(2.6,Math.min(14.2,1.8+t.focalDepthKm*.24));const r=We(this.stationWorldX,this.stationWorldZ),c=Math.hypot(this.stationWorldX-this.epiWorldX,r+this.hypDepthWorld,this.stationWorldZ-this.epiWorldZ);this.vpWorld=c/Math.max(s.pArrivalS,.5),this.vsWorld=c/Math.max(s.sArrivalS,.8);const d=(t.faultType==="reverse"?38:t.faultType==="normal"?56:74)*Math.PI/180,u=t.faultType==="reverse"?1.65:t.faultType==="normal"?-1.55:.52,m=Math.max(6.5,Math.min(18.5,t.faultLengthKm*.14)),p=Math.max(7,Math.min(14.5,t.faultWidthKm*.36));this.faultGroup.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ);const f=Math.min(p,Math.max(4.5,this.hypDepthWorld*1.4));this.faultPlaneMesh.scale.set(m/7,f/14,1),this.faultPlaneMesh.rotation.set(0,Math.PI*.5,Math.PI*.5-d),this.faultPlaneMesh.visible=e.overlayMode==="xray";const w=Ie*.5+.06,M=Math.sin(d),b=Math.cos(d),S=-b,x=M,C=t.faultType==="normal"?-1:1,P=Math.atan2(x*C,S*C)-Math.PI*.5,A=P+Math.PI,D=Math.max(-qe+3.2,Math.min(-3.2,-this.hypDepthWorld));this.slipChevronA.position.set(this.epiWorldX+M*1.45,D+b*1.45,w),this.slipChevronA.rotation.set(0,0,P),this.slipChevronB.position.set(this.epiWorldX-M*1.45,D-b*1.45,w),this.slipChevronB.rotation.set(0,0,A);const T=We(this.epiWorldX,this.epiWorldZ),g=We(this.epiWorldX+.4,this.epiWorldZ)-We(this.epiWorldX-.4,this.epiWorldZ),z=We(this.epiWorldX,this.epiWorldZ+.4)-We(this.epiWorldX,this.epiWorldZ-.4);this.epicenterBeaconGroup.position.set(this.epiWorldX,T,this.epiWorldZ),this.tmpPos.set(-g,.8,-z).normalize(),this.epicenterBeaconGroup.quaternion.setFromUnitVectors(Bs.DEFAULT_UP,this.tmpPos);const H=this.wavefieldMat.uniforms;H.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),H.uStationXZ.value.set(this.stationWorldX,this.stationWorldZ),H.uVpWorld.value=this.vpWorld,H.uVsWorld.value=this.vsWorld,H.uWaveAmp.value=Math.min(1.15,Math.max(.28,o.pgaG*2.1)),H.uVs30Amp.value=o.siteAmplificationFactor,H.uMmiPeak.value=o.mmi,H.uFaultHalfLen.value=m,H.uOverlayMode.value=la[e.overlayMode];const U=this.strataMat.uniforms;U.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),U.uVpWorld.value=this.vpWorld,U.uVsWorld.value=this.vsWorld,U.uFaultDipRad.value=d,U.uFaultThrow.value=u*Math.min(1.4,.55+t.averageSlipM*.14),U.uFaultHalfLen.value=m;const O=e.overlayMode==="xray";this.fixedShearSheath.visible=O,this.lrbStatusSheath.visible=O,this.rayPathGroup.visible=O,this.fixedShearSheathMat.uniforms.uStressScale.value=Math.min(1.2,a.fixedPeakDriftPct/1.8),this.fixedShearSheathMat.uniforms.uOpacity.value=O?.58:0,this.lrbStatusSheathMat.uniforms.uOpacity.value=O?.36:0,Ft(this.fixedGlassMat,this.lastAtmosphere,{tintHex:"#f43f5e",strength:O?.42:0}),Ft(this.lrbGlassMat,this.lastAtmosphere,{tintHex:"#10b981",strength:O?.32:0}),this.rebuildSeismicRayPaths();const L=We(et,Tt)+1.3+this.activeStories*this.storyStepH+1.8;this.calloutAnchors=[{id:"epicenter",worldPos:[this.epiWorldX,T+1.9,this.epiWorldZ],title:`Mw ${o.momentMagnitude.toFixed(2)} | ${t.faultType.replace("_","-").toUpperCase()}`,subtitle:`h=${t.focalDepthKm}km | R=${t.epicentralDistanceKm}km | ${o.stressDropMpa.toFixed(1)} MPa`,badge:`MMI ${o.mmiRoman}`,widthPx:232,heightPx:50},{id:"tower-fixed",worldPos:[et,L,_t],title:`Tower A: Fixed-Base (${this.activeStories}F)`,subtitle:`Drift ${a.fixedPeakDriftPct.toFixed(2)}% | ${a.fixedDamageState.replace("_"," ")}`,badge:`${a.fixedPeakRoofAccelG.toFixed(2)}g`,widthPx:232,heightPx:50},{id:"tower-lrb",worldPos:[et,L,Ot],title:`Tower B: LRB Isolated (${this.activeStories}F)`,subtitle:`Drift ${a.isolatedPeakDriftPct.toFixed(2)}% (-${a.driftReductionPct.toFixed(1)}%) | Tb ${t.isolatorPeriodS.toFixed(2)}s`,badge:`-${a.driftReductionPct.toFixed(0)}%`,widthPx:244,heightPx:50}]}this.wavefieldMat.uniforms.uElapsed.value=e.elapsedS,this.strataMat.uniforms.uElapsed.value=e.elapsedS}updateFrame(e,t,o){if(this.isDisposed)return;this.currentElapsedS=t,this.wavefieldMat.uniforms.uElapsed.value=t,this.strataMat.uniforms.uElapsed.value=t;const s=e*.22,a=25.5+Math.sin(s)*2.4,i=4+Math.cos(s*.7)*5.2,l=Math.atan2(Math.cos(s)*2.4*.22,-Math.sin(s*.7)*5.2*.154);this.boatGroupA.position.set(a,.08+Math.sin(e*2.4)*.05,i),this.boatGroupA.rotation.set(Math.sin(e*1.9)*.03,l,0),this.boatTuples[0][0]=a,this.boatTuples[0][1]=i,this.boatTuples[0][2]=l;const r=e*.18+2.1,c=30+Math.cos(r)*2.8,h=-9+Math.sin(r*.8)*4.5,d=Math.atan2(-Math.sin(r)*2.8*.18,Math.cos(r*.8)*4.5*.144);this.boatGroupB.position.set(c,.08+Math.cos(e*2.1)*.05,h),this.boatGroupB.rotation.set(Math.cos(e*1.7)*.03,d,0),this.boatTuples[1][0]=c,this.boatTuples[1][1]=h,this.boatTuples[1][2]=d,Ko(this.skyMat,this.lastAtmosphere,e),jo(this.waterMat,this.lastAtmosphere,e,this.boatTuples),this.bayCutMat.uniforms.uTime.value=e,fo(this.faultSlipMat,e),fo(this.fixedShearSheathMat,e),fo(this.lrbStatusSheathMat,e);const u=1+.18*Math.sin(e*5.4);this.hypocenterHalo.scale.set(u,u,u);const m=Math.max(.25,t*this.vpWorld),p=Math.max(.25,t*this.vsWorld);this.pWaveCutawayShell.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),this.sWaveCutawayShell.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),this.pWaveCutawayShell.visible=t>.12&&m<56,this.sWaveCutawayShell.visible=t>.12&&p<54,this.pWaveCutawayShell.visible&&(this.pWaveCutawayShell.scale.setScalar(m),this.pWaveShellMat.uniforms.uOpacity.value=.44*Math.max(.12,1-m/56)),this.sWaveCutawayShell.visible&&(this.sWaveCutawayShell.scale.setScalar(p),this.sWaveShellMat.uniforms.uOpacity.value=.5*Math.max(.14,1-p/54));let f=0,w=0,M=0;if(t>=this.pArrivalS){const b=t-this.pArrivalS,S=(1-Math.exp(-b*3.2))*Math.exp(-b*.26);f+=.12*S*Math.sin(b*14),M+=.04*S*Math.sin(b*8.5)}if(t>=this.sArrivalS){const b=t-this.sArrivalS,S=(1-Math.exp(-b*2.2))*Math.exp(-b*.09),x=Math.min(1.55,.28+this.fixedPeakDriftPct*.62),C=Math.min(.45,.06+this.isolatedPeakDriftPct*.42),P=Math.min(.42,.12+this.isolatorDispCm*.0085);f+=x*S*Math.sin(b*5.4),w+=P*S*Math.sin(b*2.35-.65),M+=C*S*Math.sin(b*2.35-.3)}this.updateTowerDeformation(f,w,M),o&&(this.towerMetaScratch.activeStories=this.activeStories,this.towerMetaScratch.storyStepH=this.storyStepH,this.towerMetaScratch.fixedRoofDisp=f,this.towerMetaScratch.lrbBearingDisp=w,this.towerMetaScratch.lrbSuperDisp=M,this.livingActors.update(e,o,this.towerMetaScratch))}updateTowerDeformation(e,t,o=0){const s=this.activeStories,a=this.storyStepH,i=.74,l=.38,r=a/.68;this.fixedFloorSlabs.count=s,this.fixedGlassShafts.count=s,this.fixedCornerMullions.count=s*4,this.driftGaugeBars.count=s,this.lrbFloorSlabs.count=s,this.lrbGlassShafts.count=s,this.lrbCornerMullions.count=s*4;let c=0,h=0;for(let p=0;p<s;p++){const f=(p+1)/s,w=Math.sin(.5*Math.PI*f),M=i+p*a,b=M+a*.5,S=e*w,x=Math.abs(S-h)/Math.max(.35,a);h=S;const C=Math.min(1,this.fixedPeakDriftPct*Math.cos(.45*Math.PI*(p/s))/1.85+x*.85),P=.32+C*1.15;this.tmpQuat.identity(),this.tmpPos.set(2.88,b,2.35),this.tmpScale.set(P,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.driftGaugeBars.setMatrixAt(p,this.tmpMat4),C<.42?this.tmpColor.setRGB(.06,.72,.5):C<.72?this.tmpColor.setRGB(.96,.62,.06):this.tmpColor.setRGB(.92,.14,.28),this.driftGaugeBars.setColorAt(p,this.tmpColor);const A=e*.22*Math.sin(f*Math.PI),D=-S*.045;this.tmpEuler.set(0,0,D),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(S,M,A),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedFloorSlabs.setMatrixAt(p,this.tmpMat4),this.tmpPos.set(S,b,A),this.tmpScale.set(1,r,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedGlassShafts.setMatrixAt(p,this.tmpMat4);const T=o*w,g=l+p*a,z=g+a*.5;this.tmpEuler.set(0,0,-T*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(T,g,0),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbFloorSlabs.setMatrixAt(p,this.tmpMat4),this.tmpPos.set(T,z,0),this.tmpScale.set(1,r,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbGlassShafts.setMatrixAt(p,this.tmpMat4);for(let H=0;H<4;H++){const[U,O]=Ya[H];this.tmpEuler.set(0,0,D),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(S+U,b,A+O),this.tmpScale.set(1,r,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedCornerMullions.setMatrixAt(c,this.tmpMat4),this.tmpEuler.set(0,0,-T*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(T+U,z,O),this.tmpScale.set(1,r,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbCornerMullions.setMatrixAt(c,this.tmpMat4),c++}}this.fixedFloorSlabs.instanceMatrix.needsUpdate=!0,this.fixedGlassShafts.instanceMatrix.needsUpdate=!0,this.fixedCornerMullions.instanceMatrix.needsUpdate=!0,this.driftGaugeBars.instanceMatrix.needsUpdate=!0,this.driftGaugeBars.instanceColor&&(this.driftGaugeBars.instanceColor.needsUpdate=!0),this.lrbFloorSlabs.instanceMatrix.needsUpdate=!0,this.lrbGlassShafts.instanceMatrix.needsUpdate=!0,this.lrbCornerMullions.instanceMatrix.needsUpdate=!0;const d=s*a;this.driftGaugeMast.scale.set(1,d+.35,1),this.fixedCrownGroup.position.set(e,i+d,e*.14),this.fixedCrownGroup.rotation.set(0,0,-e*.045),this.lrbCrownGroup.position.set(o,l+d,0),this.lrbCrownGroup.rotation.set(0,0,-o*.02),this.fixedShearSheath.position.set(e*.5,i+d*.5,0),this.fixedShearSheath.scale.set(1,d+.2,1),this.fixedShearSheath.rotation.set(0,0,-e*.035),this.lrbStatusSheath.position.set(o*.5,l+d*.5,0),this.lrbStatusSheath.scale.set(1,d+.2,1),this.lrbSuperRoot.position.set(t,1.24,t*.2);const u=-Math.atan2(t,.84);let m=0;for(const p of[-1.7,0,1.7])for(const f of[-1.7,0,1.7])this.tmpPos.set(p+t*.5,.78,f+t*.1),this.tmpEuler.set(0,0,u),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbElastomerStacks.setMatrixAt(m,this.tmpMat4),this.tmpPos.set(p+t*.5,.78,f+t*.1),this.tmpQuat.identity(),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbLeadCollars.setMatrixAt(m,this.tmpMat4),this.tmpPos.set(p+t,1.2,f+t*.2),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbTopFlanges.setMatrixAt(m,this.tmpMat4),m++;this.lrbElastomerStacks.instanceMatrix.needsUpdate=!0,this.lrbLeadCollars.instanceMatrix.needsUpdate=!0,this.lrbTopFlanges.instanceMatrix.needsUpdate=!0}pickSceneAtNdc(e,t,o,s,a=!0){s.vec2A.set(e,t),s.raycaster.setFromCamera(s.vec2A,o);const i=s.raycaster.intersectObjects(this.fixedTowerPickMeshes,!1);if(i.length>0){const h=i[0].point;return{kind:"tower-fixed",worldX:h.x,worldY:h.y,worldZ:h.z}}const l=s.raycaster.intersectObjects(this.lrbTowerPickMeshes,!1);if(l.length>0){const h=l[0].point;return{kind:"tower-lrb",worldX:h.x,worldY:h.y,worldZ:h.z}}if(!a){const h=We(this.epiWorldX,this.epiWorldZ)+.75;return s.vec3B.set(this.epiWorldX,h,this.epiWorldZ),s.raycaster.ray.distanceSqToPoint(s.vec3B)<=5.76?{kind:"fault",worldX:this.epiWorldX,worldY:h,worldZ:this.epiWorldZ}:(s.vec3B.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),s.raycaster.ray.distanceSqToPoint(s.vec3B)<=6.76?{kind:"fault",worldX:this.epiWorldX,worldY:-this.hypDepthWorld,worldZ:this.epiWorldZ}:{kind:"none",worldX:0,worldY:0,worldZ:0})}const r=s.raycaster.intersectObjects(this.crustPickMeshes,!1);if(r.length>0){const h=r[0].point,d=Math.hypot(h.x-this.stationWorldX,h.z-this.stationWorldZ),u=Math.round(Math.max(5,Math.min(180,d*vo))),m=ws(h.x,h.z),p=Math.round((960-m*740)/10)*10;return{kind:"crust",worldX:h.x,worldY:h.y,worldZ:h.z,epicentralDistanceKm:u,vs30Ms:p}}const c=s.raycaster.intersectObjects(this.faultPickMeshes,!1);if(c.length>0){const h=c[0].point,d=Math.round(Math.max(4,Math.min(60,Math.abs(h.y)*3.8))),u=Math.hypot(h.x-this.stationWorldX,h.z-this.stationWorldZ),m=Math.round(Math.max(6,Math.min(180,u*vo)));return{kind:"fault",worldX:h.x,worldY:h.y,worldZ:h.z,focalDepthKm:d,epicentralDistanceKm:m}}return{kind:"none",worldX:0,worldY:0,worldZ:0}}projectCalloutPins(e,t,o){return this.calloutManager.projectVisiblePins(this.calloutAnchors,{hoveredId:this.hoveredId,selectedId:this.selectedId},e,t,o)}getOverlayMode(){return this.currentOverlay}dispose(){this.isDisposed||(this.isDisposed=!0,this.livingActors.dispose(),this.pRayTube&&(this.pRayTube.geometry.dispose(),this.pRayTube.material instanceof Xo&&this.pRayTube.material.dispose()),this.sRayTube&&(this.sRayTube.geometry.dispose(),this.sRayTube.material instanceof Xo&&this.sRayTube.material.dispose()))}}const yo=["transit","eew_brake","swave_dampen","drone_inspect"],Lt={transit:{id:"transit",order:1,durationS:9,eewAlertLevel:"normal",consoleStatusCode:"MONITORING",accentHex:"#0ea5e9"},eew_brake:{id:"eew_brake",order:2,durationS:8.5,eewAlertLevel:"p_alert",consoleStatusCode:"EEW_SENT",accentHex:"#f59e0b"},swave_dampen:{id:"swave_dampen",order:3,durationS:9.5,eewAlertLevel:"s_impact",consoleStatusCode:"LRB_DAMPING",accentHex:"#f43f5e"},drone_inspect:{id:"drone_inspect",order:4,durationS:9.5,eewAlertLevel:"all_clear",consoleStatusCode:"ALL_CLEAR",accentHex:"#10b981"}},ns=-11.4,is=11.4,It=4.6,qt=3.4,ja=3.8,Ka=3.2;function we(n,e,t,o){return o<=0?n:n+(e-n)*(1-Math.exp(-t*o))}function $a(n){return!Number.isFinite(n)||n<=0?0:Math.min(.05,n)}function wo(n,e,t){const o=Number.isFinite(e)?Math.max(1.5,e):6.6,s=Number.isFinite(t)?Math.max(o+2,t):11.4;switch(n){case"transit":return Number(Math.max(2.4,Math.min(o*.65,4.6)).toFixed(1));case"eew_brake":return Number(Math.min(s-.8,o+Math.min(1.6,(s-o)*.42)).toFixed(1));case"swave_dampen":return Number(Math.min(36,s+2.4).toFixed(1));case"drone_inspect":return Number(Math.min(40,Math.max(28.5,s+16)).toFixed(1))}}class qa{state;blinkTimerS=0;constructor(e="transit",t=!1){const o=Lt[e];this.state={phase:e,phaseIndex:o.order-1,phaseElapsedS:0,autoCycle:t,totalElapsedS:0,eewAlertLevel:o.eewAlertLevel,phaseChangedThisStep:!1,train:{shinkansenX:.8,shinkansenSpeed:It,shinkansenSpeedKmh:270,shuttleX:-5.4,shuttleSpeed:qt,brakeIntensity:0,eewBeaconsActive:!1,safeStopAchieved:!1},drone:{x:21.45,y:2.04,z:14.85,yaw:-.75,pitch:0,roll:0,rotorSpinRate:8.5,scanBeamActive:!1,scanBeamOpacity:0,beaconColorHex:"#38bdf8",inspectionProgress:0},operator:{headYaw:-.18,headPitch:-.05,rightArmRaise:.25,rightArmReach:.25,leftArmRaise:.14,torsoLean:.04,breathPhase:0,blinkClosed:0,eewButtonPressed:!1,consoleStatusCode:o.consoleStatusCode},dampers:{lrbGoldGlow:.08,tmdStrokeX:0,fixedAlertPulse:0,allClearEmeraldGlow:.15}},this.applyImmediatePhasePose(e)}get phase(){return this.state.phase}get autoCycle(){return this.state.autoCycle}getSnapshot(){return this.state}setAutoCycle(e){this.state.autoCycle=e}toggleAutoCycle(){return this.state.autoCycle=!this.state.autoCycle,this.state.autoCycle}setPhase(e,t=!0){const o=Lt[e];this.state.phase=e,this.state.phaseIndex=o.order-1,this.state.phaseElapsedS=0,this.state.eewAlertLevel=o.eewAlertLevel,this.state.operator.consoleStatusCode=o.consoleStatusCode,t&&(this.state.autoCycle=!1),this.applyImmediatePhasePose(e)}applyImmediatePhasePose(e){const{train:t,drone:o,operator:s,dampers:a}=this.state,i=Lt[e];if(this.state.eewAlertLevel=i.eewAlertLevel,s.consoleStatusCode=i.consoleStatusCode,e==="transit"){t.shinkansenSpeed=It,t.shinkansenSpeedKmh=270,t.shuttleSpeed=qt,t.brakeIntensity=0,t.eewBeaconsActive=!1,t.safeStopAchieved=!1,(t.shinkansenX<-7||t.shinkansenX>7)&&(t.shinkansenX=-1.2),o.x=21.45,o.y=2.04,o.z=14.85,o.yaw=-.75,o.pitch=0,o.roll=0,o.rotorSpinRate=9,o.scanBeamActive=!1,o.scanBeamOpacity=0,o.beaconColorHex="#38bdf8",o.inspectionProgress=0,s.headYaw=-.18,s.headPitch=-.05,s.rightArmRaise=.28,s.rightArmReach=.25,s.leftArmRaise=.14,s.torsoLean=.04,s.eewButtonPressed=!1,a.lrbGoldGlow=.06,a.fixedAlertPulse=0,a.allClearEmeraldGlow=.12;return}if(e==="eew_brake"){t.shinkansenX=Math.max(-4.5,Math.min(4.8,t.shinkansenX)),t.shinkansenSpeed=Math.min(t.shinkansenSpeed,It*.56),t.shinkansenSpeedKmh=Math.round(t.shinkansenSpeed/It*270),t.shuttleX=Math.max(-6.5,Math.min(5.5,t.shuttleX)),t.shuttleSpeed=Math.min(t.shuttleSpeed,qt*.52),t.brakeIntensity=.92,t.eewBeaconsActive=!0,t.safeStopAchieved=t.shinkansenSpeed<=.05,o.x=17.6,o.y=5.4,o.z=14.2,o.yaw=-.95,o.pitch=.12,o.roll=-.06,o.rotorSpinRate=28,o.scanBeamActive=!1,o.scanBeamOpacity=0,o.beaconColorHex="#f59e0b",s.headYaw=-.34,s.headPitch=-.1,s.rightArmRaise=.78,s.rightArmReach=.92,s.leftArmRaise=.85,s.torsoLean=.14,s.eewButtonPressed=!0,a.lrbGoldGlow=.34,a.fixedAlertPulse=.45,a.allClearEmeraldGlow=0;return}if(e==="swave_dampen"){t.shinkansenX=Math.max(-3.5,Math.min(6.2,t.shinkansenX)),t.shinkansenSpeed=0,t.shinkansenSpeedKmh=0,t.shuttleSpeed=0,t.brakeIntensity=.72,t.eewBeaconsActive=!0,t.safeStopAchieved=!0,o.x=13.8,o.y=10.6,o.z=4.2,o.yaw=-1.35,o.pitch=.08,o.roll=.04,o.rotorSpinRate=24,o.scanBeamActive=!1,o.scanBeamOpacity=0,o.beaconColorHex="#fbbf24",s.headYaw=-.46,s.headPitch=.06,s.rightArmRaise=.56,s.rightArmReach=.62,s.leftArmRaise=.52,s.torsoLean=.12,s.eewButtonPressed=!1,a.lrbGoldGlow=1,a.fixedAlertPulse=.95,a.allClearEmeraldGlow=0;return}t.shinkansenSpeed=.9,t.shinkansenSpeedKmh=53,t.shuttleSpeed=.7,t.brakeIntensity=0,t.eewBeaconsActive=!1,t.safeStopAchieved=!0,o.x=12.2,o.y=7.2,o.z=2.6,o.yaw=-1.65,o.pitch=.06,o.roll=.04,o.rotorSpinRate=26,o.scanBeamActive=!0,o.scanBeamOpacity=.88,o.beaconColorHex="#10b981",o.inspectionProgress=.25,s.headYaw=-.28,s.headPitch=.12,s.rightArmRaise=.76,s.rightArmReach=.48,s.leftArmRaise=.34,s.torsoLean=-.02,s.eewButtonPressed=!1,a.lrbGoldGlow=.14,a.fixedAlertPulse=0,a.allClearEmeraldGlow=1}step(e,t=!1){const o=$a(e),a=o*(t?.28:1);if(this.state.phaseChangedThisStep=!1,this.state.totalElapsedS+=o,this.state.phaseElapsedS+=o,this.state.autoCycle){const L=Lt[this.state.phase];if(this.state.phaseElapsedS>=L.durationS){const ae=(this.state.phaseIndex+1)%yo.length,le=yo[ae];this.state.phase=le,this.state.phaseIndex=ae,this.state.phaseElapsedS=0,this.state.phaseChangedThisStep=!0,this.applyImmediatePhasePose(le)}}const i=this.state.totalElapsedS,l=this.state.phaseElapsedS,{train:r,drone:c,operator:h,dampers:d,phase:u}=this.state;if(u==="transit")r.shinkansenSpeed=we(r.shinkansenSpeed,It,2.2,a),r.shuttleSpeed=we(r.shuttleSpeed,qt,2.2,a),r.brakeIntensity=we(r.brakeIntensity,0,5,a),r.eewBeaconsActive=!1,r.safeStopAchieved=!1;else if(u==="eew_brake"){r.shinkansenSpeed=Math.max(0,r.shinkansenSpeed-ja*a),r.shuttleSpeed=Math.max(0,r.shuttleSpeed-Ka*a);const L=r.shinkansenSpeed>.04?1:.78;r.brakeIntensity=we(r.brakeIntensity,L,7,a),r.eewBeaconsActive=!0,r.safeStopAchieved=r.shinkansenSpeed<=.04&&r.shuttleSpeed<=.04}else if(u==="swave_dampen")r.shinkansenSpeed=0,r.shuttleSpeed=0,r.brakeIntensity=.62+.16*Math.sin(i*6.5),r.eewBeaconsActive=!0,r.safeStopAchieved=!0;else{const L=l>1.8?1.65:.75;r.shinkansenSpeed=we(r.shinkansenSpeed,L,1.5,a),r.shuttleSpeed=we(r.shuttleSpeed,L*.78,1.5,a),r.brakeIntensity=we(r.brakeIntensity,0,4.5,a),r.eewBeaconsActive=!1,r.safeStopAchieved=!0}r.shinkansenX+=r.shinkansenSpeed*a,r.shinkansenX>is&&(r.shinkansenX=ns),r.shuttleX-=r.shuttleSpeed*a,r.shuttleX<ns&&(r.shuttleX=is),r.shinkansenSpeedKmh=Math.round(Math.max(0,Math.min(300,r.shinkansenSpeed/It*270)));let m=21.45,p=2.04,f=14.85,w=-.75,M=0,b=0,S=9,x=0;if(u==="transit")p=2.04+Math.sin(i*2.2)*.05,c.scanBeamActive=!1,c.beaconColorHex="#38bdf8",c.inspectionProgress=0;else if(u==="eew_brake")m=17.4+Math.sin(i*1.4)*.55,p=5.4+Math.sin(i*2.8)*.25,f=13.6+Math.cos(i*1.2)*.45,w=-1.02+Math.sin(i*.9)*.14,M=.1,b=Math.cos(i*1.4)*.08,S=29,c.scanBeamActive=!1,c.beaconColorHex="#f59e0b",c.inspectionProgress=0;else if(u==="swave_dampen"){const L=i*.55;m=13.8+Math.cos(L)*1.8,p=10.6+Math.sin(i*1.9)*.35,f=2.8+Math.sin(L)*3.2,w=Math.atan2(8.4-m,.6-f),M=.09,b=-Math.sin(L)*.08,S=25,c.scanBeamActive=!1,c.beaconColorHex="#fbbf24",c.inspectionProgress=0}else{const L=i*.72;m=12.1+Math.sin(L*2)*.85,p=6.2+Math.sin(L*1.35)*2.4,f=.6+Math.cos(L*.85)*5.8,w=Math.atan2(8.4-m,f*.8-f),M=.07,b=Math.sin(L)*.09,S=27,x=.76+.18*Math.sin(i*5.2),c.scanBeamActive=!0,c.beaconColorHex="#10b981",c.inspectionProgress=Math.min(1,.25+l/Lt.drone_inspect.durationS*.75)}c.x=we(c.x,m,3.6,a),c.y=we(c.y,p,3.6,a),c.z=we(c.z,f,3.6,a),c.yaw=we(c.yaw,w,4.2,a),c.pitch=we(c.pitch,M,4.5,a),c.roll=we(c.roll,b,4.5,a),c.rotorSpinRate=we(c.rotorSpinRate,S,5,a),c.scanBeamOpacity=we(c.scanBeamOpacity,x,6,a),h.breathPhase=i*2.15,this.blinkTimerS+=o;const C=this.blinkTimerS%3.6;h.blinkClosed=C>3.44?Math.sin((C-3.44)/.16*Math.PI):0;let P=-.18+Math.sin(i*.65)*.14,A=-.04+Math.sin(i*.9)*.04,D=.28+Math.sin(i*2.4)*.06,T=.24+Math.cos(i*1.9)*.05,g=.14+Math.sin(i*1.7+1.1)*.05,z=.04;u==="eew_brake"?(P=-.34+Math.sin(i*1.6)*.08,A=-.08,D=.76+Math.sin(i*4.5)*.07,T=.9+Math.sin(i*4.5)*.06,g=.86+Math.sin(i*2.1)*.04,z=.14,h.eewButtonPressed=!0):u==="swave_dampen"?(P=-.44+Math.sin(i*1.2)*.1,A=.07,D=.54+Math.sin(i*2.8)*.07,T=.6,g=.5+Math.cos(i*2.5)*.07,z=.12,h.eewButtonPressed=!1):(u==="drone_inspect"&&(P=-.26+Math.sin(i*.85)*.16,A=.14+Math.sin(i*1.1)*.05,D=.74+Math.sin(i*1.8)*.08,T=.46+Math.cos(i*1.6)*.06,g=.34+Math.sin(i*1.4)*.05,z=-.02),h.eewButtonPressed=!1),h.headYaw=we(h.headYaw,P,5.2,a),h.headPitch=we(h.headPitch,A,5.2,a),h.rightArmRaise=we(h.rightArmRaise,D,5.8,a),h.rightArmReach=we(h.rightArmReach,T,5.8,a),h.leftArmRaise=we(h.leftArmRaise,g,5.8,a),h.torsoLean=we(h.torsoLean,z,4.5,a);const H=u==="swave_dampen"?.88+.12*Math.sin(i*5.2):u==="eew_brake"?.36:u==="drone_inspect"?.12:.05,U=u==="swave_dampen"?.85+.15*Math.sin(i*7):u==="eew_brake"?.5+.25*Math.sin(i*8):0,O=u==="drone_inspect"?.88+.12*Math.sin(i*3.2):u==="transit"?.16:0;return d.lrbGoldGlow=we(d.lrbGoldGlow,H,5,a),d.fixedAlertPulse=we(d.fixedAlertPulse,U,5.5,a),d.allClearEmeraldGlow=we(d.allClearEmeraldGlow,O,4.8,a),d.tmdStrokeX=u==="swave_dampen"?Math.sin(i*3.8)*.55:u==="eew_brake"?Math.sin(i*7.2)*.14:Math.sin(i*1.4)*.03,this.state}}function Qa(){if(typeof window>"u")return null;const n=window;return n.AudioContext??n.webkitAudioContext??null}class Ja{ctor;ctx=null;masterGain=null;tremorFilter=null;tremorGain=null;subOsc=null;subGain=null;trainOsc=null;trainFilter=null;trainGain=null;droneOsc=null;droneGain=null;noiseSource=null;enabled=!1;disposed=!1;listenersAttached=!1;lastCuePhase=null;silenceReasons=new Set;stateListeners=new Set;constructor(e={}){this.ctor=e.audioContextCtor!==void 0?e.audioContextCtor:Qa(),e.autoAttachLifecycle!==!1&&this.attachLifecycleGuards()}isSupported(){return typeof this.ctor=="function"}isEnabled(){return this.enabled&&!this.disposed}isSilenced(){return this.silenceReasons.size>0||!this.enabled||this.disposed}hasAudioContext(){return this.ctx!==null}getSilenceReasons(){return Array.from(this.silenceReasons)}onStateChange(e){return this.stateListeners.add(e),()=>{this.stateListeners.delete(e)}}emitState(){const e=this.isEnabled(),t=this.isSilenced();for(const o of this.stateListeners)o(e,t)}buildAudioGraph(){if(this.disposed||this.ctx!==null)return this.ctx!==null;if(typeof this.ctor!="function")return!1;try{const e=new this.ctor,t=e.currentTime,o=e.createGain();o.gain.setValueAtTime(0,t),o.connect(e.destination);const s=Math.max(8e3,e.sampleRate||44100),a=Math.floor(s*2),i=e.createBuffer(1,a,s),l=i.getChannelData(0);let r=0,c=20260915;for(let x=0;x<a;x++){c=Math.imul(c,1664525)+1013904223>>>0;const C=c/4294967295*2-1;r=(r+.035*C)/1.035;const P=x<512?x/512:x>a-512?(a-x)/512:1;l[x]=Math.max(-1,Math.min(1,r*3.4*P))}const h=e.createBufferSource();h.buffer=i,h.loop=!0;const d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(68,t),d.Q.setValueAtTime(1.8,t);const u=e.createGain();u.gain.setValueAtTime(0,t),h.connect(d),d.connect(u),u.connect(o);const m=e.createOscillator();m.type="triangle",m.frequency.setValueAtTime(42,t);const p=e.createGain();p.gain.setValueAtTime(0,t),m.connect(p),p.connect(o);const f=e.createOscillator();f.type="sawtooth",f.frequency.setValueAtTime(240,t);const w=e.createBiquadFilter();w.type="bandpass",w.frequency.setValueAtTime(480,t),w.Q.setValueAtTime(4.2,t);const M=e.createGain();M.gain.setValueAtTime(0,t),f.connect(w),w.connect(M),M.connect(o);const b=e.createOscillator();b.type="sine",b.frequency.setValueAtTime(168,t);const S=e.createGain();return S.gain.setValueAtTime(0,t),b.connect(S),S.connect(o),h.start(t),m.start(t),f.start(t),b.start(t),this.ctx=e,this.masterGain=o,this.tremorFilter=d,this.tremorGain=u,this.subOsc=m,this.subGain=p,this.trainOsc=f,this.trainFilter=w,this.trainGain=M,this.droneOsc=b,this.droneGain=S,this.noiseSource=h,!0}catch{return!1}}applyMasterGainImmediate(){if(!this.ctx||!this.masterGain||this.disposed)return;const e=this.ctx.currentTime,t=this.enabled&&this.silenceReasons.size===0;try{this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(t?.82:0,e,t?.06:.025),t&&this.ctx.state==="suspended"&&typeof this.ctx.resume=="function"?this.ctx.resume().catch(()=>{}):!t&&this.ctx.state==="running"&&typeof this.ctx.suspend=="function"&&this.silenceReasons.size>0&&this.ctx.suspend().catch(()=>{})}catch{}}setEnabled(e,t){return this.disposed?!1:e?this.buildAudioGraph()?(this.enabled=!0,this.applyMasterGainImmediate(),t&&this.silenceReasons.size===0&&this.triggerPhaseCue(t),this.emitState(),!0):(this.enabled=!1,this.emitState(),!1):(this.enabled=!1,this.applyMasterGainImmediate(),this.emitState(),!1)}toggle(e){return this.setEnabled(!this.enabled,e)}setSilenceReason(e,t){if(this.disposed)return;const o=this.silenceReasons.has(e);t!==o&&(t?this.silenceReasons.add(e):this.silenceReasons.delete(e),this.applyMasterGainImmediate(),this.emitState())}update(e){if(this.disposed||!this.enabled||this.silenceReasons.size>0||!this.ctx||!this.tremorFilter||!this.tremorGain||!this.subOsc||!this.subGain||!this.trainOsc||!this.trainFilter||!this.trainGain||!this.droneOsc||!this.droneGain)return;const t=this.ctx.currentTime,o=Math.max(.15,Math.min(1,e.pgaG/.85)),s=Math.max(0,Math.min(1,e.shinkansenSpeedKmh/270)),a=Math.max(0,Math.min(1,e.brakeIntensity)),i=e.ruptureClockS>=e.pArrivalS&&e.ruptureClockS<e.sArrivalS,l=e.ruptureClockS>=e.sArrivalS&&e.ruptureClockS<=e.sArrivalS+16;let r=.02,c=62,h=40,d=.006,u=185+s*135,m=380+s*420,p=s>.04?.016*s:0,f=166,w=0;if((e.phase==="eew_brake"||i)&&(r=.08+o*.08,c=98+Math.sin(e.elapsedSec*7.5)*14,h=48+Math.sin(e.elapsedSec*5.2)*4,d=.038*o,!e.safeStopAchieved&&s>.02?(u=92+s*410,m=240+s*880,p=Math.max(.015,a*.058*(.25+s*.75))):p=0),e.phase==="swave_dampen"||l){const M=.72+.28*Math.sin(e.elapsedSec*4.4);r=(.14+o*.14)*M,c=74+M*32,h=34+M*12,d=.075*o*M,e.phase==="swave_dampen"&&(p=0)}e.phase==="drone_inspect"&&(r=.016,c=55,d=.004,f=162+Math.sin(e.elapsedSec*3.1)*14,w=.02);try{this.tremorFilter.frequency.setTargetAtTime(c,t,.09),this.tremorGain.gain.setTargetAtTime(r,t,.09),this.subOsc.frequency.setTargetAtTime(h,t,.09),this.subGain.gain.setTargetAtTime(d,t,.09),this.trainOsc.frequency.setTargetAtTime(u,t,.07),this.trainFilter.frequency.setTargetAtTime(m,t,.07),this.trainGain.gain.setTargetAtTime(p,t,.07),this.droneOsc.frequency.setTargetAtTime(f,t,.08),this.droneGain.gain.setTargetAtTime(w,t,.08)}catch{}}triggerPhaseCue(e){if(this.disposed||!this.enabled||this.silenceReasons.size>0||!this.ctx||!this.masterGain)return;this.lastCuePhase=e;const t=this.ctx,o=this.masterGain,s=t.currentTime,a=(i,l,r,c,h)=>{try{const d=t.createOscillator(),u=t.createGain();d.type=h,d.frequency.setValueAtTime(i,s+l),u.gain.setValueAtTime(1e-4,s+l),u.gain.linearRampToValueAtTime(c,s+l+.014),u.gain.exponentialRampToValueAtTime(1e-4,s+l+r),d.connect(u),u.connect(o),d.start(s+l),d.stop(s+l+r+.02)}catch{}};if(e==="eew_brake"){a(880,0,.14,.095,"triangle"),a(1174.66,.13,.16,.105,"sine"),a(880,.28,.18,.085,"triangle");return}if(e==="swave_dampen"){a(220,0,.36,.095,"sine"),a(329.63,.03,.34,.075,"triangle"),a(523.25,.09,.28,.055,"sine");return}if(e==="drone_inspect"){a(523.25,0,.16,.07,"sine"),a(659.25,.11,.17,.075,"sine"),a(783.99,.22,.26,.08,"triangle");return}a(440,0,.12,.045,"sine"),a(523.25,.09,.14,.045,"sine")}getLastCuePhase(){return this.lastCuePhase}handleVisibilityChange=()=>{typeof document>"u"||this.setSilenceReason("hidden",document.hidden)};handleExternalPause=e=>{const t=e.detail;this.setSilenceReason("external",!!t?.paused)};attachLifecycleGuards(){this.listenersAttached||this.disposed||(this.listenersAttached=!0,typeof document<"u"&&(document.hidden&&this.silenceReasons.add("hidden"),document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&window.addEventListener("tvt:pause-bg-webgl",this.handleExternalPause))}dispose(){if(!this.disposed){this.disposed=!0,this.enabled=!1,this.listenersAttached&&(this.listenersAttached=!1,typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&window.removeEventListener("tvt:pause-bg-webgl",this.handleExternalPause));try{this.noiseSource?.stop()}catch{}try{this.subOsc?.stop()}catch{}try{this.trainOsc?.stop()}catch{}try{this.droneOsc?.stop()}catch{}if(this.noiseSource?.disconnect(),this.tremorFilter?.disconnect(),this.tremorGain?.disconnect(),this.subOsc?.disconnect(),this.subGain?.disconnect(),this.trainOsc?.disconnect(),this.trainFilter?.disconnect(),this.trainGain?.disconnect(),this.droneOsc?.disconnect(),this.droneGain?.disconnect(),this.masterGain?.disconnect(),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close().catch(()=>{})}catch{}this.ctx=null,this.masterGain=null,this.tremorFilter=null,this.tremorGain=null,this.subOsc=null,this.subGain=null,this.trainOsc=null,this.trainFilter=null,this.trainGain=null,this.droneOsc=null,this.droneGain=null,this.noiseSource=null,this.stateListeners.clear()}}}const vt=[{id:"operator",index:0,pos:[23.8,5.1,24.4],target:[19.4,3.15,16.5],phase:"eew_brake",glideDurationS:1.15,holdDurationS:5.5,orbitDriftRadPerSec:.028},{id:"viaduct",index:1,pos:[12.5,7.6,30.8],target:[1.5,3.5,18.2],phase:"eew_brake",glideDurationS:1.35,holdDurationS:5.5,orbitDriftRadPerSec:-.024},{id:"lrb_core",index:2,pos:[21.6,6.2,4.8],target:[8.4,3.6,-1.2],phase:"swave_dampen",glideDurationS:1.45,holdDurationS:5.5,orbitDriftRadPerSec:.026},{id:"basin_fault",index:3,pos:[24,16.8,46.5],target:[-1.5,.2,1],phase:"drone_inspect",glideDurationS:1.55,holdDurationS:6,orbitDriftRadPerSec:-.018}];function en(n){return!Number.isFinite(n)||n<=0?0:n>=1?1:n*n*n*(n*(n*6-15)+10)}function tn(n,e){const t=e-n;return Math.atan2(Math.sin(t),Math.cos(t))}function ko(n,e,t,o,s,a,i){const l=n-o,r=e-s,c=t-a,h=Math.max(.001,Math.hypot(l,r,c)),d=Math.max(-1,Math.min(1,r/h));i.radius=h,i.phi=Math.max(.12,Math.min(Math.PI*.485,Math.acos(d))),i.theta=Math.atan2(l,c)}const Ct={radius:1,phi:1,theta:0},Qt={radius:1,phi:1,theta:0};function rs(n,e,t,o,s,a,i,l=0){const r=en(s),c=e.x+(o[0]-e.x)*r,h=e.y+(o[1]-e.y)*r,d=e.z+(o[2]-e.z)*r;i.x=c,i.y=h,i.z=d,ko(n.x,n.y,n.z,e.x,e.y,e.z,Ct),ko(t[0],t[1],t[2],o[0],o[1],o[2],Qt);const u=Ct.radius+(Qt.radius-Ct.radius)*r,m=Ct.phi+(Qt.phi-Ct.phi)*r,p=tn(Ct.theta,Qt.theta),f=Ct.theta+p*r+l,w=Math.sin(m);return a.x=c+u*w*Math.sin(f),a.y=h+u*Math.cos(m),a.z=d+u*w*Math.cos(f),r}class on{active=!1;stopIndex=0;elapsedInStopS=0;fromPos={x:28.5,y:11.4,z:41.2};fromTarget={x:-.2,y:2,z:-1.5};holdSpherical={radius:10,phi:1.1,theta:.6};isActive(){return this.active}getCurrentStopIndex(){return this.stopIndex}getCurrentStop(){return vt[this.stopIndex]??vt[0]}start(e,t,o=0){const s=(Math.floor(o)%vt.length+vt.length)%vt.length;return this.fromPos.x=e.x,this.fromPos.y=e.y,this.fromPos.z=e.z,this.fromTarget.x=t.x,this.fromTarget.y=t.y,this.fromTarget.z=t.z,this.stopIndex=s,this.elapsedInStopS=0,this.active=!0,this.getCurrentStop()}jumpToStop(e,t,o){return this.start(t,o,e)}nextStop(e,t){const o=(this.stopIndex+1)%vt.length;return this.start(e,t,o)}stop(){this.active=!1}cancelOnUserInput(){return this.active?(this.active=!1,!0):!1}step(e,t,o,s=!1,a=1.6){const i=this.getCurrentStop();if(!this.active)return{active:!1,stopIndex:this.stopIndex,stop:i,gliding:!1,stopChangedThisStep:!1,glideProgress:0};const l=!Number.isFinite(e)||e<=0?0:Math.min(a,e);this.elapsedInStopS+=l;let r=!1;const c=i.glideDurationS+i.holdDurationS;if(this.elapsedInStopS>=c){const w=s?0:i.orbitDriftRadPerSec*i.holdDurationS*.35;rs(this.fromPos,this.fromTarget,i.pos,i.target,1,this.fromPos,this.fromTarget,w),this.stopIndex=(this.stopIndex+1)%vt.length,this.elapsedInStopS=0,r=!0}const h=this.getCurrentStop();if(this.elapsedInStopS<h.glideDurationS){const w=h.glideDurationS>0?this.elapsedInStopS/h.glideDurationS:1,M=rs(this.fromPos,this.fromTarget,h.pos,h.target,w,t,o,0);return{active:!0,stopIndex:this.stopIndex,stop:h,gliding:!0,stopChangedThisStep:r,glideProgress:M}}const d=this.elapsedInStopS-h.glideDurationS,u=s?0:.35,m=h.orbitDriftRadPerSec*d*u;o.x=h.target[0],o.y=h.target[1],o.z=h.target[2],ko(h.pos[0],h.pos[1],h.pos[2],h.target[0],h.target[1],h.target[2],this.holdSpherical);const p=this.holdSpherical.theta+m,f=Math.sin(this.holdSpherical.phi);return t.x=o.x+this.holdSpherical.radius*f*Math.sin(p),t.y=o.y+this.holdSpherical.radius*Math.cos(this.holdSpherical.phi),t.z=o.z+this.holdSpherical.radius*f*Math.cos(p),{active:!0,stopIndex:this.stopIndex,stop:h,gliding:!1,stopChangedThisStep:r,glideProgress:1}}}const nn=ys.memo(({input:n,rupture:e,eew:t,isolation:o,overlayMode:s,probeMode:a,cameraPreset:i,diurnalPreset:l,ruptureClockS:r,liveClockRef:c,dockClockRef:h,dockScrubberRef:d,paused:u,docsOpen:m=!1,resetCameraToken:p,activeDrawer:f,onCrustInject:w,onOpenDrawer:M,onDirectorPhaseClock:b,t:S})=>{const x=E.useRef(null),C=E.useRef(null),P=E.useRef(null),A=E.useRef(null),D=E.useRef(null),[T,g]=E.useState(!1),[z,H]=E.useState([]),[U,O]=E.useState(null),[L,ae]=E.useState(null),[le,pe]=E.useState("transit"),[Re,Te]=E.useState(!1),[ye,Me]=E.useState(!1),[ce,ie]=E.useState(0),[Pe,ze]=E.useState("operator"),[He,Ze]=E.useState(!1),me=E.useRef(null),ke=E.useRef(null),Se=E.useRef(new qa("transit",!1)),B=E.useRef(new on),F=E.useRef(null),j=E.useRef(null),Y=E.useRef(null),Z=E.useRef(new X().fromArray(Bt.basin.pos)),be=E.useRef(new X().fromArray(Bt.basin.target)),ne=E.useRef(new X),Xe=E.useRef(new X),K=E.useRef(0),V=E.useRef(!1),te=E.useRef(!1),xe=E.useRef(""),Ae=E.useRef(u),Ge=E.useRef(m),Ee=E.useRef(a),Fe=E.useRef(U),st=E.useRef(L),_e=E.useRef(t),wt=E.useRef(e.pgaG),at=E.useRef(S.viewport),De=E.useRef(w),Ye=E.useRef(M),nt=E.useRef(b);Ae.current=u,Ge.current=m,Ee.current=a,Fe.current=U,st.current=L,_e.current=t,wt.current=e.pgaG,at.current=S.viewport,De.current=w,Ye.current=M,nt.current=b;const lt=E.useCallback((y,$=!0)=>{Se.current.setPhase(y,!0),pe(y),Te(!1);const oe=wo(y,_e.current.pArrivalS,_e.current.sArrivalS);c.current=oe,me.current?.setRuptureClock(oe),nt.current(oe),$&&F.current?.triggerPhaseCue(y),ke.current?.requestImmediateFrame()},[c]),Wt=E.useCallback(y=>{lt(y,!0)},[lt]),Gt=E.useCallback(()=>{const y=Se.current.toggleAutoCycle();Te(y),y&&B.current.isActive()&&(B.current.stop(),Me(!1)),ke.current?.requestImmediateFrame()},[]),Dt=E.useCallback(()=>{const y=B.current;if(y.isActive()){y.stop(),Me(!1),ke.current?.requestImmediateFrame();return}const $=j.current,_=Y.current,oe=$?$.position:Z.current,q=_?_.target:be.current;V.current=!1;const Ke=y.start(oe,q,0);K.current=performance.now(),Me(!0),ie(Ke.index),ze(Ke.id),lt(Ke.phase,!0)},[lt]),jt=E.useCallback(()=>{const y=B.current,$=j.current,_=Y.current,oe=$?$.position:Z.current,q=_?_.target:be.current;V.current=!1;const Ke=y.nextStop(oe,q);K.current=performance.now(),Me(!0),ie(Ke.index),ze(Ke.id),lt(Ke.phase,!0)},[lt]),N=E.useCallback(()=>{const y=F.current;if(!y)return;const $=y.toggle(Se.current.phase);Ze($)},[]),J=E.useCallback(()=>{const y=me.current,$=j.current,_=x.current;if(!y||!$||!_)return;if(Fe.current===null&&st.current===null){H(Ke=>Ke.length===0?Ke:[]);return}const oe=_.clientWidth||1e3,q=_.clientHeight||640;H(y.projectCalloutPins($,oe,q))},[]),fe=E.useCallback(y=>{const $=j.current,_=Y.current,oe=ke.current;if(!$||!_)return;V.current=!1,B.current.cancelOnUserInput()&&Me(!1);const q=oe?oe.scratch.vec3A.copy($.position).sub(_.target):$.position.clone().sub(_.target),Ke=Math.max(_.minDistance,Math.min(_.maxDistance,q.length()*y));q.setLength(Ke),$.position.copy(_.target).add(q),_.update()},[]);E.useEffect(()=>{F.current?.setSilenceReason("docs",!!m)},[m]),E.useEffect(()=>{F.current?.setSilenceReason("sim",u)},[u]),E.useEffect(()=>{te.current&&B.current.cancelOnUserInput()&&Me(!1),te.current=!0;const y=Bt[i];Z.current.fromArray(y.pos),be.current.fromArray(y.target),V.current=!0},[i,p]),E.useEffect(()=>{c.current=r,me.current?.setRuptureClock(r);const y=`${at.current.waveClock}${r.toFixed(1)}s`;P.current&&(P.current.textContent=y),h.current&&(h.current.textContent=y),d.current&&(d.current.value=r.toFixed(1))},[r,c,h,d]),E.useEffect(()=>{const y=x.current;if(!y)return;const $=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;let _,oe,q;try{const Ke=new Co,bs=Math.max(y.clientWidth||1e3,300),xs=Math.max(y.clientHeight||640,300),Je=new us(42,bs/xs,.4,700);Je.position.fromArray(Bt.basin.pos),j.current=Je;let ro=y.getBoundingClientRect();for(_=new Ra({container:y,scene:Ke,camera:Je,hasRaycast:!0,preserveDrawingBuffer:!1,swiftshaderMaxDpr:.5,swiftshaderMinFrameIntervalMs:380,enablePostBloomOnHighGpu:!1,onResize:(re,ge)=>{const ve=y.getBoundingClientRect();ro={...ve,left:ve.left,top:ve.top,width:re,height:ge}},onTelemetry:re=>{const ge=C.current;if(!ge)return;const ve=re.renderTier==="high-gpu"?"GPU":"SW";if(re.paused){ge.textContent=`PAUSED | 0ms | ${ve}`;return}const Be=Math.min(60,Math.round(re.fpsRolling)),Q=re.cpuFrameMs!==void 0?re.cpuFrameMs.toFixed(1):"1.4";ge.textContent=`${Be} FPS | ${Q}ms | ${ve}`}}),oe=new Za(_.renderer,_.registry,_.renderTier==="balanced-swiftshader"),_.scene.fog=oe.scene.fog;oe.scene.children.length>0;)_.scene.add(oe.scene.children[0]);_.scene.environment=oe.scene.environment,_.scene.environmentIntensity=oe.scene.environmentIntensity,Object.defineProperty(oe,"scene",{value:_.scene,writable:!1}),oe.applyAtmosphere(oo.coastal),q=new Ls(Je,_.renderer.domElement),Y.current=q,q.target.fromArray(Bt.basin.target),q.enableDamping=!0,q.dampingFactor=.065,q.enableZoom=!1,q.maxPolarAngle=Math.PI*.49,q.minDistance=6.2,q.maxDistance=115,q.update();const yt=new Ja({autoAttachLifecycle:!0});yt.setSilenceReason("docs",Ge.current),yt.setSilenceReason("sim",Ae.current),F.current=yt;let Go=0,lo=!1;const Do=()=>{V.current=!1,B.current.cancelOnUserInput()&&Me(!1),lo=!0},Ro=()=>{lo=!1},To=()=>{if(Fe.current===null&&st.current===null)return;const re=performance.now();if(re-Go<180)return;Go=re;const ge=_.getContainerSize();H(oe.projectCalloutPins(Je,ge.width||1e3,ge.height||640))};q.addEventListener("start",Do),q.addEventListener("end",Ro),q.addEventListener("change",To);const ct=_.renderer.domElement;let Io=0,Eo=0,Wo=0;const Ho=re=>{ro=ct.getBoundingClientRect(),Io=re.clientX,Eo=re.clientY},zo=re=>{if(lo)return;const ge=performance.now();if(ge-Wo<50)return;Wo=ge;const ve=ro;if(ve.width<=0||ve.height<=0)return;const Be=(re.clientX-ve.left)/ve.width*2-1,Q=-((re.clientY-ve.top)/ve.height)*2+1,Mt=oe.pickSceneAtNdc(Be,Q,Je,_.scratch,!1),$e=Mt.kind==="tower-fixed"?"tower-fixed":Mt.kind==="tower-lrb"?"tower-lrb":Mt.kind==="fault"?"epicenter":null;$e!==Fe.current&&O($e)},Fo=re=>{if(Math.hypot(re.clientX-Io,re.clientY-Eo)>6)return;const ge=ct.getBoundingClientRect();if(ge.width<=0||ge.height<=0)return;const ve=(re.clientX-ge.left)/ge.width*2-1,Be=-((re.clientY-ge.top)/ge.height)*2+1,Q=oe.pickSceneAtNdc(ve,Be,Je,_.scratch);if(Q.kind==="tower-fixed"){ae("tower-fixed"),Ee.current==="inspect"&&Ye.current("lrb");return}if(Q.kind==="tower-lrb"){ae("tower-lrb"),Ee.current==="inspect"&&Ye.current("lrb");return}if(Q.kind==="fault"&&Q.focalDepthKm!==void 0){ae("epicenter"),De.current({focalDepthKm:Q.focalDepthKm,...Q.epicentralDistanceKm!==void 0?{epicentralDistanceKm:Q.epicentralDistanceKm}:{}},!0);return}Q.kind==="crust"&&Q.epicentralDistanceKm!==void 0&&(ae("epicenter"),Ee.current==="station"&&Q.vs30Ms!==void 0?De.current({epicentralDistanceKm:Q.epicentralDistanceKm,vs30Ms:Q.vs30Ms},!1):De.current({epicentralDistanceKm:Q.epicentralDistanceKm,...Q.vs30Ms!==void 0?{vs30Ms:Q.vs30Ms}:{}},!0))},Bo=re=>{if(!(re.ctrlKey||re.metaKey||re.altKey))return;re.preventDefault(),V.current=!1,B.current.cancelOnUserInput()&&Me(!1);const ge=re.deltaY>0?1.09:.92,ve=_.scratch.vec3A.copy(Je.position).sub(q.target),Be=Math.max(q.minDistance,Math.min(q.maxDistance,ve.length()*ge));ve.setLength(Be),Je.position.copy(q.target).add(ve),q.update()};ct.addEventListener("pointerdown",Ho),ct.addEventListener("pointermove",zo),ct.addEventListener("pointerup",Fo),ct.addEventListener("wheel",Bo,{passive:!1}),me.current=oe,ke.current=_;let Lo=-1;const gs=$?.25:1;return _.start((re,ge)=>{const ve=Math.min(re,.05);if(!Ae.current){let Q=c.current+ve*1.15*gs;Q>45&&(Q=0),c.current=Q;const Mt=`${at.current.waveClock}${Q.toFixed(1)}s`;P.current&&(P.current.textContent=Mt),h.current&&(h.current.textContent=Mt),d.current&&(d.current.value=Q.toFixed(1));const $e=_e.current,mt=Q>=$e.sArrivalS?2:Q>=$e.pArrivalS?1:0;mt!==Lo&&(Lo=mt,A.current&&(A.current.className=mt===2?"obs-frosted-pill status-s":mt===1?"obs-frosted-pill status-p":"obs-frosted-pill status-waiting"),D.current&&(D.current.textContent=mt===2?at.current.stationStatusS:mt===1?at.current.stationStatusP:at.current.stationStatusWaiting))}if(B.current.isActive()){const Q=performance.now(),Mt=K.current>0?Math.max(0,(Q-K.current)*.001):ve;K.current=Q;const $e=B.current.step(Mt,ne.current,Xe.current,$);if(Je.position.copy(ne.current),q.target.copy(Xe.current),$e.stopChangedThisStep&&(ie($e.stopIndex),ze($e.stop.id),Se.current.phase!==$e.stop.phase)){Se.current.setPhase($e.stop.phase,!0);const mt=wo($e.stop.phase,_e.current.pArrivalS,_e.current.sArrivalS);c.current=mt,pe($e.stop.phase),nt.current(mt),yt.triggerPhaseCue($e.stop.phase)}}else if(V.current){const Q=1-Math.exp(-6.5*ve);Je.position.lerp(Z.current,Q),q.target.lerp(be.current,Q),Je.position.distanceTo(Z.current)<.08&&q.target.distanceTo(be.current)<.08&&(V.current=!1)}const Be=Ae.current?Se.current.getSnapshot():Se.current.step(ve,$);if(Be.phaseChangedThisStep){const Q=wo(Be.phase,_e.current.pArrivalS,_e.current.sArrivalS);c.current=Q,pe(Be.phase),nt.current(Q),yt.triggerPhaseCue(Be.phase)}yt.update({phase:Be.phase,pgaG:wt.current,ruptureClockS:c.current,pArrivalS:_e.current.pArrivalS,sArrivalS:_e.current.sArrivalS,shinkansenSpeedKmh:Be.train.shinkansenSpeedKmh,brakeIntensity:Be.train.brakeIntensity,safeStopAchieved:Be.train.safeStopAchieved,elapsedSec:ge}),q.update(),oe.updateFrame(ge,c.current,Be)}),()=>{q.removeEventListener("start",Do),q.removeEventListener("end",Ro),q.removeEventListener("change",To),ct.removeEventListener("pointerdown",Ho),ct.removeEventListener("pointermove",zo),ct.removeEventListener("pointerup",Fo),ct.removeEventListener("wheel",Bo),yt.dispose(),F.current=null,q.dispose(),oe.dispose(),_.dispose(),me.current=null,ke.current=null,j.current=null,Y.current=null}}catch{g(!0);return}},[c,h,d]),E.useEffect(()=>{const y=me.current,$=ke.current;if(!y)return;y.syncStateToScene({input:n,rupture:e,eew:t,isolation:o,overlayMode:s,timeOfDayHours:oo[l],elapsedS:c.current,hoveredTargetId:U,selectedTargetId:L});const _=$?.renderTier==="balanced-swiftshader"?l:`${l}|${n.stories}`;_!==xe.current&&(xe.current=_,$?.invalidateShadows()),$?.requestImmediateFrame(),J()},[n,e,t,o,s,l,U,L,c,J]);const he=r>=t.sArrivalS?{cls:"status-s",label:S.viewport.stationStatusS}:r>=t.pArrivalS?{cls:"status-p",label:S.viewport.stationStatusP}:{cls:"status-waiting",label:S.viewport.stationStatusWaiting},je=["eew","lrb","compare","export"];return R.jsxs("section",{className:"obs-stage-viewport","aria-label":"3D Stratified Coastal Seismic Basin",children:[R.jsx("div",{className:"obs-canvas-mount",ref:x}),T&&R.jsxs("div",{className:"obs-fallback-box",children:[R.jsx("strong",{children:S.viewport.fallbackBanner}),R.jsxs("span",{children:["Mw ",e.momentMagnitude.toFixed(2)," | PGA ",e.pgaG.toFixed(3),"g | MMI"," ",e.mmiRoman," | LRB -",o.driftReductionPct.toFixed(1),"%"]})]}),R.jsxs("div",{className:"obs-hud-tl",children:[R.jsxs("div",{ref:A,className:`obs-frosted-pill ${he.cls}`,children:[R.jsx("span",{className:"obs-status-dot"}),R.jsx("span",{ref:D,children:he.label}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsxs("span",{ref:P,children:[S.viewport.waveClock,r.toFixed(1),"s"]}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{"data-testid":"hud-sky-mood",children:S.viewport.skyMoodLabels[l]})]}),R.jsxs("div",{className:"obs-frosted-pill muted",children:[R.jsx("span",{ref:C,children:"60 FPS | 1.8ms | SW"}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{"data-testid":"living-world-status",className:`obs-live-tag phase-${le}`,children:S.viewport.livingWorld.statusTags[le]}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{children:S.viewport.probeHint[a]})]}),ye&&R.jsxs("div",{className:"obs-tour-caption","data-testid":"guided-tour-caption",children:[R.jsxs("span",{children:[S.viewport.tour.activeLabel," ",ce+1,"/",vt.length]}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{children:S.viewport.tour.stops[Pe]}),R.jsx("button",{type:"button","data-testid":"btn-tour-next",className:"obs-tour-caption-next",onClick:jt,children:S.viewport.tour.nextStop})]})]}),R.jsx("div",{className:"obs-hud-tr",role:"toolbar","aria-label":"Analytical Workbenches",children:je.map(y=>R.jsx("button",{type:"button","data-testid":`hud-drawer-${y}`,className:`obs-hud-drawer-btn ${f===y?"active":""}`,onClick:()=>M(y),children:S.drawerTabs[y]},y))}),z.length>0&&R.jsxs("div",{className:"obs-callout-layer","aria-hidden":"true",children:[R.jsx("svg",{className:"obs-callout-svg",children:z.map(y=>R.jsxs("g",{children:[R.jsx("line",{x1:y.anchorX,y1:y.anchorY,x2:y.cardX+12,y2:y.cardY+y.heightPx,stroke:"#38bdf8",strokeWidth:"1.5"}),R.jsx("circle",{cx:y.anchorX,cy:y.anchorY,r:"4",fill:"#f59e0b",stroke:"#0b1628",strokeWidth:"1.5"})]},y.id))}),z.map(y=>R.jsxs("div",{className:"obs-callout-card",style:{left:y.cardX,top:y.cardY,minWidth:y.widthPx},children:[R.jsxs("div",{className:"obs-callout-head",children:[R.jsx("strong",{children:y.title}),y.badge&&R.jsx("span",{className:"obs-callout-badge",children:y.badge})]}),y.subtitle&&R.jsx("div",{className:"obs-callout-sub",children:y.subtitle})]},y.id))]}),R.jsxs("div",{className:"obs-director-bar",role:"toolbar","aria-label":S.viewport.livingWorld.ariaLabel,"data-testid":"living-world-director",children:[yo.map(y=>{const $=le===y;return R.jsxs("button",{type:"button","data-testid":`phase-${y}`,className:`obs-phase-btn phase-${y} ${$?"active":""}`,"aria-pressed":$,onClick:()=>Wt(y),children:[R.jsx("span",{className:"obs-phase-dot","aria-hidden":"true"}),R.jsx("span",{children:S.viewport.livingWorld.phases[y]})]},y)}),R.jsx("button",{type:"button","data-testid":"btn-auto-cycle",className:`obs-auto-btn ${Re?"active":""}`,"aria-pressed":Re,onClick:Gt,children:Re?S.viewport.livingWorld.autoOn:S.viewport.livingWorld.autoOff}),R.jsxs("button",{type:"button","data-testid":"btn-guided-tour",className:`obs-tour-btn ${ye?"active":""}`,"aria-pressed":ye,onClick:Dt,children:[R.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[R.jsx("path",{d:"M3 7h4l2-2h6l2 2h4v12H3V7Z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"}),R.jsx("circle",{cx:"12",cy:"13",r:"3.2",stroke:"currentColor",strokeWidth:"2"})]}),R.jsx("span",{children:ye?`${S.viewport.tour.activeLabel} ${ce+1}/${vt.length}`:S.viewport.tour.start})]}),R.jsxs("button",{type:"button","data-testid":"btn-audio-toggle",className:`obs-sound-btn ${He?"active":""}`,"aria-pressed":He,title:S.viewport.sound.ariaToggle,onClick:N,children:[R.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[R.jsx("path",{d:"M4 9v6h4l5 4V5L8 9H4Z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"}),He?R.jsx("path",{d:"M16.5 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}):R.jsx("path",{d:"M17 9l4 6M21 9l-4 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),R.jsx("span",{children:He?S.viewport.sound.on:S.viewport.sound.off})]})]}),R.jsx("div",{className:"obs-hud-bl",children:R.jsxs("div",{className:"obs-frosted-legend",children:[R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#6366f1"}}),S.viewport.pWaveShort," (",t.pArrivalS.toFixed(1),"s)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#f43f5e"}}),S.viewport.sWaveShort," (",t.sArrivalS.toFixed(1),"s)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#e11d48"}}),S.viewport.fixedTower," (",o.fixedPeakDriftPct.toFixed(2),"%)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#10b981"}}),S.viewport.isolatedTower," (-",o.driftReductionPct.toFixed(0),"%)"]})]})}),R.jsxs("div",{className:"obs-hud-br",role:"group","aria-label":"3D Camera Zoom",children:[R.jsx("button",{type:"button","data-testid":"btn-zoom-in",className:"obs-hud-zoom-btn",onClick:()=>fe(.84),title:"Zoom In (Ctrl + Scroll)","aria-label":"Zoom In",children:"+"}),R.jsx("button",{type:"button","data-testid":"btn-zoom-out",className:"obs-hud-zoom-btn",onClick:()=>fe(1.18),title:"Zoom Out (Ctrl + Scroll)","aria-label":"Zoom Out",children:"-"})]})]})});export{nn as Seismic3DViewport,nn as default};
