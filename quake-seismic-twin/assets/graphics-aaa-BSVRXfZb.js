const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./three-vendor-qDiyyMgu.js"])))=>i.map(i=>d[i]);
import{_ as $t,R as ks,r as W,j as R}from"./react-vendor-Sj3wWqGW.js";import{P as Cs,F as cs,S as Ao,a as Re,b as st,C as I,B as Po,M as f,c as xt,d as ge,D as Ke,T as Ut,e as bo,R as So,U as yo,f as to,L as Zt,g as xo,h as oo,N as Xt,V as Z,i as Ht,A as wt,j as As,k as qe,l as _o,W as Ps,m as Gs,n as hs,o as ds,p as us,q as Ds,r as Rs,s as Ts,t as Is,u as Es,Q as Go,v as so,I as Me,w as Ws,G as de,x as B,y as Ls,z as $e,E as D,H as U,J as Oo,K as qt,O as ps,X as no,Y as rt,Z as io,_ as ro,$ as Hs,a0 as zs,a1 as ms,a2 as Vo,a3 as Bs,a4 as Uo,a5 as Xo,a6 as Fs,a7 as Zo,a8 as Ns}from"./three-vendor-qDiyyMgu.js";const uo={dawnToNoon:8.5,noonToGolden:16,goldenToNight:18.75},_s={dawn:6,noon:12.5,golden:17.25,night:20.5},Os={vernal:0,summer:21.5,autumnal:-2,winter:-21.5};function P(i){const e=i.replace("#",""),t=parseInt(e,16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function ht(i){const e=Math.round(it(i.r)*255),t=Math.round(it(i.g)*255),o=Math.round(it(i.b)*255);return`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function it(i){return i<0?0:i>1?1:i}function fs(i){const e=it(i);return e*e*(3-2*e)}function Rt(i,e,t){return i+(e-i)*t}function ft(i,e,t){return{r:i.r+(e.r-i.r)*t,g:i.g+(e.g-i.g)*t,b:i.b+(e.b-i.b)*t}}function He(i,e,t){return e===i?t<i?0:1:fs((t-i)/(e-i))}const At=[{hour:4.5,zenith:P("#070d1c"),midSky:P("#0f1a33"),horizon:P("#1c2a48"),sun:P("#6c84b8"),ambientSky:P("#1a2a4c"),ambientGround:P("#111622"),cloudTint:P("#243352"),waterDeep:P("#06101f"),waterShallow:P("#112238"),sunIntensity:.12,hemiIntensity:.36,envIntensity:.72,exposure:.94,fogDensity:72e-5},{hour:6,zenith:P("#223868"),midSky:P("#676898"),horizon:P("#f0a173"),sun:P("#ffbe88"),ambientSky:P("#95a3cb"),ambientGround:P("#473b36"),cloudTint:P("#f6c3a4"),waterDeep:P("#11263d"),waterShallow:P("#24475e"),sunIntensity:2.15,hemiIntensity:.78,envIntensity:.92,exposure:1.04,fogDensity:58e-5},{hour:8.5,zenith:P("#1f5aa8"),midSky:P("#5d96d6"),horizon:P("#c8dff2"),sun:P("#fff0d6"),ambientSky:P("#a6c9ee"),ambientGround:P("#59564e"),cloudTint:P("#f6f8fc"),waterDeep:P("#0e3252"),waterShallow:P("#1f5c78"),sunIntensity:3.05,hemiIntensity:.96,envIntensity:1.02,exposure:1.06,fogDensity:44e-5},{hour:12.5,zenith:P("#1450a3"),midSky:P("#4c8fd8"),horizon:P("#c9e4f7"),sun:P("#fff9ee"),ambientSky:P("#b8d7f5"),ambientGround:P("#68645a"),cloudTint:P("#ffffff"),waterDeep:P("#0c385a"),waterShallow:P("#1c6985"),sunIntensity:3.55,hemiIntensity:1.08,envIntensity:1.12,exposure:1.05,fogDensity:38e-5},{hour:15.5,zenith:P("#0e4b96"),midSky:P("#3d86cf"),horizon:P("#c4def2"),sun:P("#fff2d6"),ambientSky:P("#b0d2f0"),ambientGround:P("#565b53"),cloudTint:P("#ffffff"),waterDeep:P("#073252"),waterShallow:P("#177291"),sunIntensity:3.85,hemiIntensity:1.02,envIntensity:1.12,exposure:1.07,fogDensity:42e-5},{hour:17.25,zenith:P("#23345e"),midSky:P("#7d566d"),horizon:P("#f39c55"),sun:P("#ffb464"),ambientSky:P("#c49888"),ambientGround:P("#503d32"),cloudTint:P("#ffc184"),waterDeep:P("#10243b"),waterShallow:P("#2b495f"),sunIntensity:2.95,hemiIntensity:.84,envIntensity:.98,exposure:1.12,fogDensity:54e-5},{hour:18.75,zenith:P("#0d1936"),midSky:P("#21315c"),horizon:P("#6f4f5c"),sun:P("#d87b56"),ambientSky:P("#465a8a"),ambientGround:P("#222129"),cloudTint:P("#7d5e72"),waterDeep:P("#091529"),waterShallow:P("#162c47"),sunIntensity:.68,hemiIntensity:.56,envIntensity:.82,exposure:1.04,fogDensity:66e-5},{hour:20.5,zenith:P("#050a18"),midSky:P("#0c1730"),horizon:P("#202f4d"),sun:P("#7b96cc"),ambientSky:P("#263a66"),ambientGround:P("#141720"),cloudTint:P("#223254"),waterDeep:P("#040c1a"),waterShallow:P("#0d1e36"),sunIntensity:.24,hemiIntensity:.44,envIntensity:.72,exposure:.98,fogDensity:74e-5},{hour:24,zenith:P("#050916"),midSky:P("#0a142a"),horizon:P("#192742"),sun:P("#6d88bf"),ambientSky:P("#1f3159"),ambientGround:P("#10131c"),cloudTint:P("#1d2c4a"),waterDeep:P("#040b17"),waterShallow:P("#0b1b30"),sunIntensity:.18,hemiIntensity:.38,envIntensity:.68,exposure:.95,fogDensity:76e-5}];function Vs(i){return i<uo.dawnToNoon?i<4.75?"night":"dawn":i<uo.noonToGolden?"noon":i<uo.goldenToNight?"golden":"night"}function Ko(i,e="vernal",t=10.77){const o=(i%24+24)%24;let a=At[0],s=At[At.length-1];for(let Oe=0;Oe<At.length-1;Oe++){const Ve=At[Oe],Je=At[Oe+1];if(o>=Ve.hour&&o<=Je.hour){a=Ve,s=Je;break}}const n=Math.max(s.hour-a.hour,1e-4),l=o<At[0].hour?0:fs((o-a.hour)/n),r=Os[e]*Math.PI/180,c=t*Math.PI/180,h=(o-12.15)*15*Math.PI/180,d=Math.sin(c)*Math.sin(r)+Math.cos(c)*Math.cos(r)*Math.cos(h),u=Math.max(-1,Math.min(1,d)),p=Math.asin(u),m=p*180/Math.PI,v=Math.max(Math.cos(p),1e-4),S=Math.max(-1,Math.min(1,(Math.sin(r)-Math.sin(c)*u)/(Math.cos(c)*v)));let M=Math.acos(S)*180/Math.PI;h>0&&(M=360-M);const w=M*Math.PI/180,b=Math.max(p,-12*Math.PI/180),y=Math.cos(b)*Math.sin(w),g=Math.sin(b),k=-Math.cos(b)*Math.cos(w),C=Math.hypot(y,g,k)||1,G=[y/C,g/C,k/C],T=w+Math.PI*.78,x=34*Math.PI/180,L=Math.cos(x)*Math.sin(T),H=Math.sin(x),F=-Math.cos(x)*Math.cos(T),E=Math.hypot(L,H,F)||1,K=[L/E,H/E,F/E],oe=it((m+4)/72),ne=He(5.2,6.1,o)*(1-He(6.8,8.2,o)),fe=He(15.6,17.2,o)*(1-He(17.7,18.8,o)),Ce=it(Math.max(ne,fe)),Te=He(4.7,5.4,o)*(1-He(5.7,6.4,o)),Ae=He(17.9,18.65,o)*(1-He(19.1,20.1,o)),ce=it(Math.max(Te,Ae)),We=it(Math.max(1-He(5.1,6.2,o),He(18,19.6,o))),Se=it(Math.max(1-He(5.8,7.2,o),.18+.82*He(16.2,18.9,o))),Y=it(Math.max(1-He(4.8,5.7,o),He(18.6,20.2,o))),X=it(Math.max(1-He(5,6.1,o),He(17.6,19.5,o))),j=ft(a.zenith,s.zenith,l),Qe=ft(a.midSky,s.midSky,l),ue=ft(a.horizon,s.horizon,l),Pe=ft(a.sun,s.sun,l),ye=ft(a.ambientSky,s.ambientSky,l),we=ft(a.ambientGround,s.ambientGround,l),O=ft(a.cloudTint,s.cloudTint,l),z=ft(a.waterDeep,s.waterDeep,l),$=ft(a.waterShallow,s.waterShallow,l),V=e==="summer"?.03:e==="winter"?-.03:0,he=Rt(a.envIntensity,s.envIntensity,l)+V,se=Math.max(.65,Math.min(1.15,he)),Ye=Rt(a.sunIntensity,s.sunIntensity,l),Be=Rt(.05,.72,We),Ge=Rt(a.hemiIntensity,s.hemiIntensity,l),Ne=Rt(a.exposure,s.exposure,l),pt=Rt(a.fogDensity,s.fogDensity,l),_e=.55+.65*Ce+.35*We;return{hours:o,season:e,activeKeyframe:Vs(o),sunElevationDeg:m,sunAzimuthDeg:M,sunDirection:G,moonDirection:K,sunAltitudeFactor:oe,goldenFactor:Ce,blueHourFactor:ce,nightFactor:We,interiorWarmthFactor:Se,starVisibility:Y,cityGlowIntensity:X,sunIntensity:Ye,moonIntensity:Be,hemiIntensity:Ge,envIntensity:se,exposure:Ne,fogDensity:pt,specularGlitterStrength:_e,zenithColorHex:ht(j),midSkyColorHex:ht(Qe),horizonColorHex:ht(ue),fogColorHex:ht(ue),sunColorHex:ht(Pe),moonColorHex:"#9bb8eb",ambientSkyHex:ht(ye),ambientGroundHex:ht(we),cloudTintHex:ht(O),cityGlowColorHex:"#ff9d52",waterDeepHex:ht(z),waterShallowHex:ht($)}}function Us(i,e,t,o,a,s=.035){const n=new Ao,l=[],r=new Re(48,32,20),c=new st({side:Po,depthWrite:!1,uniforms:{uZenith:{value:new I(e)},uHorizon:{value:new I(t)},uGround:{value:new I(o)}},vertexShader:`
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
    `}),h=new f(r,c);n.add(h),l.push(r,c);const d=new xt(1,1);l.push(d);for(const p of a){const m=new I(p.colorHex).multiplyScalar(p.intensity),v=new ge({color:m,side:Ke,toneMapped:!1}),S=new f(d,v);S.position.set(p.position[0],p.position[1],p.position[2]),S.scale.set(p.size[0],p.size[1],1),S.lookAt(p.lookAt[0],p.lookAt[1],p.lookAt[2]),n.add(S),l.push(v)}const u=i.fromScene(n,s);for(const p of l)p.dispose();return u}class Xs{renderer;defaultSeason;targets={};lastKeyframe=null;lastShadowHours=null;lastShadowSeason=null;isDisposed=!1;constructor(e,t="vernal"){this.renderer=e,this.defaultSeason=t}ensureKeyframe(e,t=this.defaultSeason){const o=this.targets[e];if(o)return o;const a=new Cs(this.renderer);a.compileEquirectangularShader();const s=this.bakeKeyframe(a,e,t);return a.dispose(),this.targets[e]=s,s}bakeKeyframe(e,t,o){const a=Ko(_s[t],o),[s,n,l]=a.sunDirection,r=[s*24,Math.max(n*24,3.2),l*24],c=[];if(t==="night"){const[h,d,u]=a.moonDirection;c.push({position:[h*24,d*24,u*24],lookAt:[0,0,0],size:[7.5,7.5],colorHex:"#a8c6ff",intensity:3.4},{position:[-18,2.2,-16],lookAt:[0,2,0],size:[26,4.2],colorHex:"#ffab5e",intensity:1.55},{position:[18,2.4,-14],lookAt:[0,2,0],size:[22,3.6],colorHex:"#4f9eff",intensity:1.15},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182b54",intensity:.9})}else t==="golden"?c.push({position:r,lookAt:[0,0,0],size:[11,11],colorHex:"#ffba6b",intensity:5.2},{position:[r[0]*.9,3,r[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f5924d",intensity:1.85},{position:[-r[0],11,-r[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#6a82bd",intensity:1.15}):t==="dawn"?c.push({position:r,lookAt:[0,0,0],size:[10,10],colorHex:"#ffc794",intensity:4.4},{position:[r[0]*.85,3.2,r[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f0a67d",intensity:1.65},{position:[-r[0],12,-r[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#7e97d1",intensity:1.1}):c.push({position:r,lookAt:[0,0,0],size:[10,10],colorHex:"#fff9eb",intensity:4.9},{position:[0,24,0],lookAt:[0,0,0],size:[26,26],colorHex:"#b8dbfa",intensity:1.35},{position:[20,6,12],lookAt:[0,2,0],size:[24,8],colorHex:"#e6f1fa",intensity:1.1});return Us(e,a.zenithColorHex,a.horizonColorHex,a.ambientGroundHex,c,.032)}getKeyframeTexture(e){return this.ensureKeyframe(e).texture}applyToScene(e,t,o,a="vernal",s){const n=Ko(o,a);if(!this.isDisposed&&this.lastKeyframe!==n.activeKeyframe&&(e.environment=this.ensureKeyframe(n.activeKeyframe,a).texture,this.lastKeyframe=n.activeKeyframe),e.environmentIntensity=n.envIntensity,t.toneMappingExposure=n.exposure,s){const l=s.sunDistance??180;if(s.sunLight){const[r,c,h]=n.sunDirection;s.sunLight.position.set(r*l,Math.max(c*l,12),h*l),s.sunLight.color.set(n.sunColorHex),s.sunLight.intensity=n.sunIntensity,!t.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-o)>.001||this.lastShadowSeason!==a)&&(t.shadowMap.needsUpdate=!0,this.lastShadowHours=o,this.lastShadowSeason=a)}if(s.moonLight){const[r,c,h]=n.moonDirection;s.moonLight.position.set(r*l,c*l,h*l),s.moonLight.color.set(n.moonColorHex),s.moonLight.intensity=n.moonIntensity}s.hemiLight&&(s.hemiLight.color.set(n.ambientSkyHex),s.hemiLight.groundColor.set(n.ambientGroundHex),s.hemiLight.intensity=n.hemiIntensity),s.fog&&(s.fog.color.set(n.fogColorHex),s.fog instanceof cs&&(s.fog.density=n.fogDensity))}return n}dispose(){if(!this.isDisposed){this.isDisposed=!0;for(const e of Object.values(this.targets))e?.dispose()}}}class Zs{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof Ut&&(this.trackedTextures+=1)),e}trackMany(e){for(const t of e)this.track(t)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function dt(i,e,t,o){const a=(i%t+t)%t,s=(e%t+t)%t;let n=a*374761393+s*668265263+o*1442695041|0;return n=(n^n>>>13)*1274126177|0,n=n^n>>>16,(n>>>0)/4294967295}function Yo(i){return i*i*i*(i*(i*6-15)+10)}function vs(i,e,t,o){const a=Math.max(1,Math.round(t)),s=i*a,n=e*a,l=Math.floor(s),r=Math.floor(n),c=Yo(s-l),h=Yo(n-r),d=dt(l,r,a,o),u=dt(l+1,r,a,o),p=dt(l,r+1,a,o),m=dt(l+1,r+1,a,o),v=d+(u-d)*c,S=p+(m-p)*c;return v+(S-v)*h}function gt(i,e,t,o,a,s=.5){let n=0,l=.5,r=0,c=t;for(let h=0;h<o;h++)n+=l*vs(i,e,c,a+h*97),r+=l,c*=2,l*=s;return r>0?n/r:0}function Ks(i,e,t,o){const a=Math.max(1,Math.round(t)),s=i*a,n=e*a,l=Math.floor(s),r=Math.floor(n);let c=9,h=9,d=0;for(let u=-1;u<=1;u++)for(let p=-1;p<=1;p++){const m=l+p,v=r+u,S=dt(m,v,a,o+17),M=dt(m,v,a,o+53),w=m+S-s,b=v+M-n,y=Math.hypot(w,b);y<c?(h=c,c=y,d=dt(m,v,a,o+131)):y<h&&(h=y)}return{f1:Math.min(1,c),f2MinusF1:Math.min(1,h-c),cellId:d}}function te(i){const e=Math.round(i*255);return e<0?0:e>255?255:e}function ut(i){return i<0?0:i>1?1:i}function Wt(i,e,t){return i+(e-i)*t}function ot(i){return new Uint8Array(new ArrayBuffer(i*i*4))}function Ys(i,e,t){const o=ot(e),a=e-1,s=(e&a)===0,n=(l,r)=>{const c=s?l&a:(l%e+e)%e,h=s?r&a:(r%e+e)%e;return i[h*e+c]};for(let l=0;l<e;l++)for(let r=0;r<e;r++){const c=n(r-1,l-1),h=n(r,l-1),d=n(r+1,l-1),u=n(r-1,l),p=n(r+1,l),m=n(r-1,l+1),v=n(r,l+1),S=n(r+1,l+1),M=(d+2*p+S-(c+2*u+m))*t,w=(m+2*v+S-(c+2*h+d))*t,b=-M,y=-w,g=1,k=1/Math.hypot(b,y,g),C=(l*e+r)*4;o[C]=te(b*k*.5+.5),o[C+1]=te(y*k*.5+.5),o[C+2]=te(g*k*.5+.5),o[C+3]=255}return o}function zt(i,e,t,o,a){const s=new bo(i,e,e,So,yo);return s.colorSpace=t,s.wrapS=to,s.wrapT=to,s.repeat.set(o,a),s.magFilter=Zt,s.minFilter=xo,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}function lo(i,e,t,o,a,s,n,l,r=!1){const c=s.repeatX??1,h=s.repeatY??1,d=s.normalStrength??2.4,u=Ys(o,e,d),p=zt(t,e,oo,c,h),m=zt(u,e,Xt,c,h),v=zt(a,e,Xt,c,h),S=n?zt(n,e,Xt,c,h):void 0,M=l?zt(l,e,oo,c,h):void 0,w=[p,m,v];S&&w.push(S),M&&w.push(M),s.registry&&s.registry.trackMany(w);const b={id:i,size:e,map:p,normalMap:m,roughnessMap:v,metalnessMap:S,emissiveMap:M,heightData:r?o:void 0,setRepeat(y,g){for(const k of w)k.repeat.set(y,g);return b},dispose(){for(const y of w)y.dispose()}};return b}function js(i={}){const e=i.size??512,t=i.seed??101,o=ot(e),a=ot(e),s=new Float32Array(e*e);for(let n=0;n<e;n++){const l=n/e;for(let r=0;r<e;r++){const c=r/e,h=gt(c,l,4,4,t,.55)*.18,d=.5+.35*Math.sin((l*14+h*10)*Math.PI*2)+.15*Math.sin((l*34-h*16)*Math.PI*2),u=gt(c,l,16,4,t+31,.52),p=Ks(c*2,l*.65,18,t+73),m=p.f1<.14?(.14-p.f1)/.14:0,v=c*2%1,S=l*4%1,M=v<.008||S<.01?1:0,w=ut(d*.65+u*.35),b=Wt(.76,.91,w)-m*.16-M*.18,y=Wt(.71,.87,w)-m*.15-M*.17,g=Wt(.62,.78,w)-m*.13-M*.15,k=ut(.58+(w-.5)*.22-m*.42-M*.52),C=ut(.42+(1-w)*.18+m*.28+M*.3),G=(n*e+r)*4;o[G]=te(b),o[G+1]=te(y),o[G+2]=te(g),o[G+3]=255;const T=te(C);a[G]=T,a[G+1]=T,a[G+2]=T,a[G+3]=255,s[n*e+r]=k}}return lo("italian-travertine",e,o,s,a,{normalStrength:2.2,...i})}function $s(i={}){const e=i.size??512,t=i.seed??202,o=ot(e),a=ot(e),s=new Float32Array(e*e),n=8;for(let l=0;l<e;l++){const r=l/e,c=Math.floor(r*n),h=r*n%1,d=dt(c,3,64,t)*.08-.04,u=h<.025||h>.975?1:0;for(let p=0;p<e;p++){const m=p/e,v=gt(m,r,12,5,t+11,.55),S=gt(m,r,3,3,t+47,.5),M=gt(m*.5,r*4,8,3,t+89+c*7,.5),w=(m*2+.25)%1-.5,b=(r*4+.5)%1-.5,y=Math.hypot(w,b*.5),g=y<.032?1-y/.032:0,k=.52+d+(S-.5)*.14+(v-.5)*.12,C=ut(k-u*.14-g*.22),G=ut(.55+(v-.5)*.24+(M-.5)*.1-u*.35-g*.55),T=ut(.68+(1-v)*.2+u*.12),x=(l*e+p)*4;o[x]=te(C*.99),o[x+1]=te(C*.98),o[x+2]=te(C*.95),o[x+3]=255;const L=te(T);a[x]=L,a[x+1]=L,a[x+2]=L,a[x+3]=255,s[l*e+p]=G}}return lo("architectural-concrete",e,o,s,a,{normalStrength:2.6,...i})}function po(i={}){const e=i.size??512,t=i.seed??303,o=i.preset??"fluted-bronze",a=i.flutedRibs??(o==="fluted-bronze"?24:0),n={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[o],l=ot(e),r=ot(e),c=ot(e),h=new Float32Array(e*e);for(let d=0;d<e;d++){const u=d/e;for(let p=0;p<e;p++){const m=p/e,v=gt(m*12,u*.35,8,4,t,.52),S=vs(m*48,u*1.5,4,t+41),M=a>0?.5+.5*Math.cos(m*a*Math.PI*2):.5,w=gt(m,u,4,3,t+83,.5),b=.86+v*.18+(M-.5)*.14-(1-w)*.06,y=(d*e+p)*4;l[y]=te(n.base[0]*b),l[y+1]=te(n.base[1]*b),l[y+2]=te(n.base[2]*b),l[y+3]=255;const g=ut(n.roughBase+(v-.5)*.14+(S-.5)*.08+(1-M)*.08),k=te(g);r[y]=k,r[y+1]=k,r[y+2]=k,r[y+3]=255;const C=te(ut(n.metal-(1-w)*.08));c[y]=C,c[y+1]=C,c[y+2]=C,c[y+3]=255,h[d*e+p]=ut(.45+M*.42+(v-.5)*.14)}}return lo(`brushed-metal-${o}`,e,l,h,r,{normalStrength:a>0?3.2:1.6,...i},c)}function qs(i={}){const e=i.size??512,t=i.seed??404,o=i.cols??4,a=i.rows??4,s=i.includeEmissive??!0,n=ot(e),l=ot(e),r=ot(e),c=s?ot(e):void 0,h=new Float32Array(e*e);for(let d=0;d<e;d++){const u=d/e,p=Math.floor(u*a),m=u*a%1;for(let v=0;v<e;v++){const S=v/e,M=Math.floor(S*o),w=S*o%1,b=w<.055||w>.945,y=m<.045||m>.955,g=m<.2,k=b||y,C=gt(S,u,6,3,t+19,.45),T=dt(M,p,Math.max(o,a),t+61)>.36?1:0,x=(d*e+v)*4;if(k){n[x]=te(.16),n[x+1]=te(.14),n[x+2]=te(.12),n[x+3]=255;const L=te(.32);l[x]=L,l[x+1]=L,l[x+2]=L,l[x+3]=255;const H=te(.88);r[x]=H,r[x+1]=H,r[x+2]=H,r[x+3]=255,h[d*e+v]=.88}else if(g){n[x]=te(.18+C*.05),n[x+1]=te(.22+C*.05),n[x+2]=te(.26+C*.05),n[x+3]=255;const L=te(.24);l[x]=L,l[x+1]=L,l[x+2]=L,l[x+3]=255;const H=te(.45);r[x]=H,r[x+1]=H,r[x+2]=H,r[x+3]=255,h[d*e+v]=.56}else{n[x]=te(.11+C*.04),n[x+1]=te(.18+C*.05),n[x+2]=te(.24+C*.06),n[x+3]=255;const L=te(.06+C*.04);l[x]=L,l[x+1]=L,l[x+2]=L,l[x+3]=255;const H=te(.15);if(r[x]=H,r[x+1]=H,r[x+2]=H,r[x+3]=255,h[d*e+v]=.25+C*.04,c&&T){const F=ut(.4+.6*((m-.2)/.75)),E=dt(M+7,p+3,32,t+97);c[x]=te(Wt(.95,1,E)*F*.85),c[x+1]=te(Wt(.68,.86,E)*F*.85),c[x+2]=te(Wt(.38,.65,E)*F*.85),c[x+3]=255}}c&&(k||g||!T)&&(c[x]=0,c[x+1]=0,c[x+2]=0,c[x+3]=255)}}return lo("curtain-wall-mullion",e,n,h,l,{normalStrength:3.4,...i},r,c)}const Qs=`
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
`,Js=`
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
`;function ea(i={}){const e=[],t=[],o=i.reflectors??[];for(let n=0;n<12;n++){const l=o[n];l?(e.push(new Ht(l.x,l.z,l.width,l.heightWeight)),t.push(new I(l.colorHex))):(e.push(new Ht(0,0,1,0)),t.push(new I(0)))}const a=[new Ht(0,0,0,0),new Ht(0,0,0,0),new Ht(0,0,0,0)],s=new st({vertexShader:Qs,fragmentShader:Js,uniforms:{uTime:{value:0},uWaveScale:{value:i.waveScale??.22},uWaveSpeed:{value:i.waveSpeed??1},uSunDirection:{value:new Z(-.85,.24,-.45).normalize()},uSunColor:{value:new I("#ffb464")},uMoonDirection:{value:new Z(.55,.56,.62).normalize()},uMoonColor:{value:new I("#9bb8eb")},uNightFactor:{value:0},uHorizonColor:{value:new I("#f39c55")},uZenithColor:{value:new I("#23345e")},uWaterDeepColor:{value:new I("#10243b")},uWaterShallowColor:{value:new I("#2b495f")},uSpecularGlitter:{value:1.1},uFogDensity:{value:54e-5},uShorelineZ:{value:i.shorelineZ??0},uShorelineWidth:{value:i.shorelineWidth??3.5},uReflectorCount:{value:Math.min(o.length,12)},uReflectors:{value:e},uReflectorColors:{value:t},uBoatPos:{value:a}}});return s.userData.tvtCustomShader="WaterFresnelGLSL",s}function jo(i,e,t,o){const a=i.uniforms;if(a.uTime.value=t,a.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),a.uSunColor.value.set(e.sunColorHex),a.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),a.uMoonColor.value.set(e.moonColorHex),a.uNightFactor.value=e.nightFactor,a.uHorizonColor.value.set(e.horizonColorHex),a.uZenithColor.value.set(e.zenithColorHex),a.uWaterDeepColor.value.set(e.waterDeepHex),a.uWaterShallowColor.value.set(e.waterShallowHex),a.uSpecularGlitter.value=e.specularGlitterStrength,a.uFogDensity.value=e.fogDensity,o){const s=a.uBoatPos.value;for(let n=0;n<3;n++){const l=o[n];l?s[n].set(l[0],l[1],l[2],l[3]):s[n].set(0,0,0,0)}}}const ta=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,oa=`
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
`;function sa(i=.62){const e=new st({side:Po,depthWrite:!1,vertexShader:ta,fragmentShader:oa,uniforms:{uTime:{value:0},uSunDirection:{value:new Z(-.85,.24,-.45).normalize()},uSunColor:{value:new I("#ffb464")},uMoonDirection:{value:new Z(.55,.56,.62).normalize()},uZenithColor:{value:new I("#23345e")},uMidSkyColor:{value:new I("#7d566d")},uHorizonColor:{value:new I("#f39c55")},uCloudTint:{value:new I("#ffc184")},uCityGlowColor:{value:new I("#ff9d52")},uCityGlowIntensity:{value:.15},uStarVisibility:{value:0},uGoldenFactor:{value:.9},uCloudCoverage:{value:i}}});return e.userData.tvtCustomShader="AtmosphericSkyGLSL",e}function $o(i,e,t){const o=i.uniforms;o.uTime.value=t,o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),o.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),o.uZenithColor.value.set(e.zenithColorHex),o.uMidSkyColor.value.set(e.midSkyColorHex),o.uHorizonColor.value.set(e.horizonColorHex),o.uCloudTint.value.set(e.cloudTintHex),o.uCityGlowColor.value.set(e.cityGlowColorHex),o.uCityGlowIntensity.value=e.cityGlowIntensity,o.uStarVisibility.value=e.starVisibility,o.uGoldenFactor.value=e.goldenFactor}const aa=`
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
`,na=`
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
`;function mo(i={}){const e=new st({vertexShader:aa,fragmentShader:na,uniforms:{uGridScale:{value:new qe(i.gridCols??6,i.gridRows??12)},uRoomDepth:{value:i.roomDepth??.68},uSeed:{value:i.seed??42},uOccupancyRatio:{value:i.occupancyRatio??.68},uNightWarmth:{value:.72},uMullionWidth:{value:i.mullionWidth??.045},uTransomWidth:{value:i.transomWidth??.04},uMullionColor:{value:new I(i.mullionColorHex??"#2b241d")},uHorizonColor:{value:new I("#f39c55")},uZenithColor:{value:new I("#23345e")},uSunDirection:{value:new Z(-.85,.24,-.45).normalize()},uSunColor:{value:new I("#ffb464")},uOverlayTint:{value:new I("#d4a853")},uOverlayStrength:{value:0}}});return e.userData.tvtCustomShader="InteriorParallaxGLSL",e}function Bt(i,e,t){const o=i.uniforms;o.uNightWarmth.value=e.interiorWarmthFactor,o.uHorizonColor.value.set(e.horizonColorHex),o.uZenithColor.value.set(e.zenithColorHex),o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),t&&(t.tintHex&&o.uOverlayTint.value.set(t.tintHex),t.strength!==void 0&&(o.uOverlayStrength.value=t.strength))}const ia={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},ra=`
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
`,la=`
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
`;function fo(i={}){const e=i.mode??"fresnel-barrier",t=i.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),o=new st({transparent:!0,depthWrite:e==="von-mises-fea",side:Ke,blending:t?wt:As,vertexShader:ra,fragmentShader:la,uniforms:{uTime:{value:0},uFieldMode:{value:ia[e]},uPrimaryColor:{value:new I(i.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new I(i.accentColorHex??"#f59e0b")},uOpacity:{value:i.opacity??.85},uStressScale:{value:i.stressScale??1},uPulseOrigin:{value:new Z(0,0,0)},uPulseRadius:{value:0}}});return o.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,o}function vo(i,e,t){const o=i.uniforms;o.uTime.value=e}const ca={wavefield:0,shakemap:1,vs30:2,xray:3},ze=64,xe=44,je=17.5,Kt=16.5;function Qt(i,e,t){let o=i*374761393+e*668265263+t*1442695041|0;return o=(o^o>>>13)*1274126177|0,o=o^o>>>16,(o>>>0)/4294967295}function qo(i){return i*i*i*(i*(i*6-15)+10)}function ws(i,e,t){const o=Math.floor(i),a=Math.floor(e),s=qo(i-o),n=qo(e-a),l=Qt(o,a,t),r=Qt(o+1,a,t),c=Qt(o,a+1,t),h=Qt(o+1,a+1,t);return l+(r-l)*s+(c-l)*n+(l-r-c+h)*s*n}function _t(i,e,t,o){let a=0,s=.5,n=0,l=1;for(let r=0;r<t;r++)a+=s*ws(i*l,e*l,o+r*79),n+=s,l*=2.02,s*=.5;return n>0?a/n:0}function yt(i,e,t){const o=e-i;if(Math.abs(o)<1e-6)return t>=e?1:0;const a=Math.max(0,Math.min(1,(t-i)/o));return a*a*(3-2*a)}function ke(i,e){const t=Kt+Math.sin(e*.14+.4)*1.4+Math.cos(e*.08-.9)*.8;if(i>t){const v=i-t,S=yt(0,7.5,v)*2.55,M=(_t(i*.18,e*.18,2,311)-.5)*.25;return .72-S+M}const o=t-i,s=.72+yt(0,1.35,o)*.42,n=yt(-6.5,-24,i),l=_t(i*.075+4.2,e*.075-1.8,4,107),r=1-Math.abs(_t(i*.11-2.1,e*.11+3.4,3,219)*2-1),c=n*(1.2+l*3.6+r*r*2.45),d=yt(-12.5,-21,e)*yt(2,-14,i)*(1.1+l*2.1),u=Math.hypot((i-8.4)*.13,(e-.6)*.095),p=yt(.75,1.55,u),m=(_t(i*.16,e*.16,2,419)-.5)*.22*p;return s+c+d+m}function Ms(i,e){const t=Kt+Math.sin(e*.14+.4)*1.4+Math.cos(e*.08-.9)*.8,o=yt(-16,-4.5,i),a=1-.25*yt(t,t+10,i),s=.82+.18*Math.exp(-Math.pow((i-6)/14,2)-Math.pow((e+1)/16,2));return Math.max(.05,Math.min(1,o*a*s))}function ha(i=256,e){const t=new Uint8Array(new ArrayBuffer(i*i*4)),o=xe*.5,a=i+2,s=new Float32Array(a*a),n=ze/Math.max(1,i-1),l=xe/Math.max(1,i-1);for(let u=0;u<a;u++){const m=(.5-(u-1)/Math.max(1,i-1))*xe;for(let v=0;v<a;v++){const M=((v-1)/Math.max(1,i-1)-.5)*ze;s[u*a+v]=ke(M,m)}}for(let u=0;u<i;u++){const m=(.5-u/(i-1))*xe,v=u+1;for(let S=0;S<i;S++){const w=(S/(i-1)-.5)*ze,b=S+1,y=s[v*a+b],g=s[v*a+b+1]-s[v*a+b-1],k=s[(v+1)*a+b]-s[(v-1)*a+b],C=Math.min(1,Math.hypot(g/(2*n),k/(2*l))*1.35),G=Ms(w,m);let T=0;const x=w>-8.5&&w<Kt-.6,L=Math.abs(m)<o-2.2;if(x&&L&&y>.92&&C<.22){const E=Math.abs((w+24)%4.5-2.25),K=Math.abs((m+24)%4.5-2.25),oe=E>1.92||K>1.92;T=w>Kt-2.4?.95:oe?.72:.42}const H=Math.max(0,Math.min(1,(y+2.2)/9.2)),F=(u*i+S)*4;t[F]=Math.round(H*255),t[F+1]=Math.round(C*255),t[F+2]=Math.round(G*255),t[F+3]=Math.round(T*255)}}const r=new bo(t,i,i,So,yo);r.colorSpace=Xt,r.wrapS=_o,r.wrapT=_o,r.magFilter=Zt,r.minFilter=xo,r.generateMipmaps=!0,r.needsUpdate=!0;const c=new Uint8Array(new ArrayBuffer(i*i*4)),h=new Float32Array(i*i);for(let u=0;u<i;u++){const p=u/(i-1);for(let m=0;m<i;m++){const v=m/(i-1),S=_t(v*6+1.3,p*6-2.7,3,701),M=1-Math.abs(ws(v*11,p*11,733)*2-1);h[u*i+m]=Math.max(0,Math.min(1,S*.62+M*M*.38))}}for(let u=0;u<i;u++){const p=Math.min(i-1,u+1);for(let m=0;m<i;m++){const v=Math.min(i-1,m+1),S=h[u*i+m],M=h[u*i+v]-S,w=h[p*i+m]-S,b=Math.max(0,Math.min(1,Math.hypot(M,w)*(i*.12))),y=(u*i+m)*4;c[y]=Math.round(S*255),c[y+1]=Math.round(b*255),c[y+2]=Math.round(Math.max(0,Math.min(1,(S-.58)*2.5))*255),c[y+3]=255}}const d=new bo(c,i,i,So,yo);return d.colorSpace=Xt,d.wrapS=to,d.wrapT=to,d.magFilter=Zt,d.minFilter=xo,d.generateMipmaps=!0,d.needsUpdate=!0,e&&e.trackMany([r,d]),{terrainDataTex:r,headlandDataTex:d}}const da=`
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
`;function pa(i){const e=new st({vertexShader:da,fragmentShader:ua,uniforms:{uTerrainData:{value:i},uElapsed:{value:11.5},uHypocenter:{value:new Z(-12,-5,2)},uStationXZ:{value:new qe(7.5,-1.8)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uWaveAmp:{value:.65},uVs30Amp:{value:1.49},uMmiPeak:{value:7.8},uFaultStrikeRad:{value:.18},uFaultHalfLen:{value:11},uBlockHalfSize:{value:new qe(ze*.5,xe*.5)},uOverlayMode:{value:0},uSunDirection:{value:new Z(-.6,.55,.45).normalize()},uSunColor:{value:new I("#ffe2b5")},uAmbientSky:{value:new I("#b6c8de")},uAmbientGround:{value:new I("#63584b")},uHorizonColor:{value:new I("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return e.userData.tvtCustomShader="SeismicWavefieldGLSL",e}const ma=`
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
`,fa=`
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
`;function va(){const i=new st({vertexShader:ma,fragmentShader:fa,uniforms:{uElapsed:{value:11.5},uHypocenter:{value:new Z(-12,-5,2)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uFaultDipRad:{value:78*Math.PI/180},uFaultThrow:{value:.65},uFaultHalfLen:{value:12},uSunDirection:{value:new Z(-.6,.55,.45).normalize()},uSunColor:{value:new I("#ffe2b5")},uAmbientSky:{value:new I("#b6c8de")},uAmbientGround:{value:new I("#63584b")},uHorizonColor:{value:new I("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return i.userData.tvtCustomShader="TerrainSplatFogGLSL",i}const wa=`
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
`,Ma=`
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
`;function ba(i){const e=new st({vertexShader:wa,fragmentShader:Ma,uniforms:{uHeadlandData:{value:i},uSunDirection:{value:new Z(-.6,.55,.45).normalize()},uSunColor:{value:new I("#fff6e5")},uAmbientSky:{value:new I("#b6d4f0")},uAmbientGround:{value:new I("#5d6159")},uHorizonColor:{value:new I("#cde2f3")},uFogDensity:{value:4e-4},uNightFactor:{value:0}}});return e.userData.tvtCustomShader="TerrainSplatFogGLSL:Headland",e}const Sa=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ya=`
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
`;function xa(){const i=new st({vertexShader:Sa,fragmentShader:ya,transparent:!0,depthWrite:!1,side:Ke,uniforms:{uTime:{value:0},uWaterShallowColor:{value:new I("#1f7996")},uWaterDeepColor:{value:new I("#0b3b5e")},uSunColor:{value:new I("#fff6e5")},uHorizonColor:{value:new I("#cde2f3")},uNightFactor:{value:0}}});return i.userData.tvtCustomShader="BayWaterCutawayGLSL",i}function ga(i,e){for(const t of i){const o=t.uniforms;o.uSunDirection&&o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor&&o.uSunColor.value.set(e.sunColorHex),o.uAmbientSky&&o.uAmbientSky.value.set(e.ambientSkyHex),o.uAmbientGround&&o.uAmbientGround.value.set(e.ambientGroundHex),o.uHorizonColor&&o.uHorizonColor.value.set(e.horizonColorHex),o.uWaterShallowColor&&o.uWaterShallowColor.value.set(e.waterShallowHex),o.uWaterDeepColor&&o.uWaterDeepColor.value.set(e.waterDeepHex),o.uFogDensity&&(o.uFogDensity.value=e.fogDensity),o.uNightFactor&&(o.uNightFactor.value=e.nightFactor)}}function go(i,e){const t=Number.isFinite(i)?Math.max(256,Math.round(i)):512;return Math.min(e==="balanced-swiftshader"?512:1024,t)}const Qo=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i,Jo=/intel|iris|uhd|hd\s*graphics|adreno|mali|apple\s+gpu|radeon\(tm\)\s+graphics|vega\s*[0-9]/i,es=[1,.85,.72];function bs(i){let e="unknown",t="unknown";if(i)try{const s=i.getExtension("WEBGL_debug_renderer_info");if(s){const n=i.getParameter(s.UNMASKED_RENDERER_WEBGL),l=i.getParameter(s.UNMASKED_VENDOR_WEBGL);typeof n=="string"&&(e=n),typeof l=="string"&&(t=l)}else{const n=i.getParameter(i.RENDERER),l=i.getParameter(i.VENDOR);typeof n=="string"&&(e=n),typeof l=="string"&&(t=l)}}catch{}if(!i||Qo.test(e)||Qo.test(t))return{tier:"balanced-swiftshader",isIntegratedGpu:!1,rendererString:e,vendorString:t,maxDpr:.5,shadowMapSize:go(512,"balanced-swiftshader"),shadowMapType:ds,enableBloom:!1,minFrameIntervalMs:380,shadowAutoUpdate:!1};const a=Jo.test(e)||Jo.test(t);return{tier:"high-gpu",isIntegratedGpu:a,rendererString:e,vendorString:t,maxDpr:a?1.25:1.5,shadowMapSize:go(1024,"high-gpu"),shadowMapType:hs,enableBloom:!a,minFrameIntervalMs:0,shadowAutoUpdate:!1}}function ka(){if(typeof document>"u")return!0;try{const i=document.createElement("canvas");i.width=1,i.height=1;const e=i.getContext("webgl2",{powerPreference:"high-performance"})??i.getContext("webgl",{powerPreference:"high-performance"});if(!e)return!0;const t=bs(e).tier;return e.getExtension("WEBGL_lose_context")?.loseContext(),t==="balanced-swiftshader"}catch{return!1}}function Ca(){return{vec3A:new Z,vec3B:new Z,vec3C:new Z,vec3D:new Z,vec2A:new qe,vec2B:new qe,mat4A:new so,mat4B:new so,quatA:new Go,colorA:new I,colorB:new I,raycaster:new Es,box3A:new Is,frustumA:new Ts}}function ts(i,e=.05){return!Number.isFinite(i)||i<=0?0:Math.min(i,e)}async function Aa(i,e,t,o={}){const[{EffectComposer:a},{RenderPass:s},{UnrealBloomPass:n},{OutputPass:l}]=await Promise.all([$t(()=>import("./three-postprocessing-B7Ue1AiO.js").then(m=>m.E),__vite__mapDeps([0]),import.meta.url),$t(()=>import("./three-postprocessing-B7Ue1AiO.js").then(m=>m.R),__vite__mapDeps([0]),import.meta.url),$t(()=>import("./three-postprocessing-B7Ue1AiO.js").then(m=>m.U),__vite__mapDeps([0]),import.meta.url),$t(()=>import("./three-postprocessing-B7Ue1AiO.js").then(m=>m.O),__vite__mapDeps([0]),import.meta.url)]),r=o.resolutionScale??.5,c=i.getSize(new qe),h=new a(i),d=new s(e,t),u=new n(new qe(Math.max(1,Math.floor(c.x*r)),Math.max(1,Math.floor(c.y*r))),o.strength??.24,o.radius??.42,o.threshold??1.08),p=new l;return h.addPass(d),h.addPass(u),h.addPass(p),{render(m){h.render(m)},setSize(m,v){h.setSize(m,v),u.resolution.set(Math.max(1,Math.floor(m*r)),Math.max(1,Math.floor(v*r)))},dispose(){u.dispose(),p.dispose(),h.dispose()}}}const Ss=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"],os=[[0,0],[.5,.35],[-.5,.35],[.5,-.35],[-.5,-.35]];function Pa(i){const e=i.getIndex();if(e)return Math.floor(e.count/3);const t=i.getAttribute("position");return t?Math.floor(t.count/3):0}function Ga(i,e,t,o,a){const s=e.position;if(s.distanceTo(t)<=o+.5)return{ratio:1,clear:!0};const l=[];if(i.traverse(d=>{if(d.visible&&d instanceof f&&!(d instanceof Me)){const u=Array.isArray(d.material)?d.material[0]:d.material;if(!u||u.transparent||u.side===Po||!u.depthWrite||d.userData?.isSkyDome||d.userData?.ignoreSightline)return;l.push(d)}}),l.length===0)return{ratio:1,clear:!0};a.vec3A.subVectors(t,s).normalize(),a.vec3B.set(0,1,0),Math.abs(a.vec3A.y)>.94&&a.vec3B.set(1,0,0),a.vec3C.crossVectors(a.vec3A,a.vec3B).normalize(),a.vec3B.crossVectors(a.vec3C,a.vec3A).normalize();let r=0;const c=Math.max(.5,o*.4);for(const[d,u]of os){a.vec3D.copy(t).addScaledVector(a.vec3C,d*c).addScaledVector(a.vec3B,u*c);const p=s.distanceTo(a.vec3D);a.vec3D.sub(s).normalize(),a.raycaster.set(s,a.vec3D),a.raycaster.near=.4,a.raycaster.far=Math.max(.8,p-o*.65),a.raycaster.intersectObjects(l,!1).length===0&&(r+=1)}const h=r/os.length;return{ratio:h,clear:h>=.8}}function Da(i,e,t){const o=new Set,a=new Set;let s=0,n=!1;i.environment instanceof Ut&&a.add(i.environment.uuid),i.traverse(h=>{if(h.visible&&(h instanceof Ws&&h.castShadow&&(n=!0),h instanceof f)){(h.castShadow||h.receiveShadow)&&(n=!0);const d=Pa(h.geometry);h instanceof Me?s+=d*h.count:s+=d;const u=Array.isArray(h.material)?h.material:[h.material];for(const p of u){if(!p)continue;if(p instanceof st||p.userData?.tvtCustomShader){const v=typeof p.userData?.tvtCustomShader=="string"?p.userData.tvtCustomShader:p.uuid;if(o.add(v),p instanceof st)for(const S of Object.values(p.uniforms))S&&S.value instanceof Ut&&a.add(S.value.uuid)}const m=p;for(const v of Ss){const S=m[v];S instanceof Ut&&a.add(S.uuid)}}}});const l=e.info.render.triangles,r=e.info.render.calls,c=Math.round(t.cpuFrameMs*10)/10;return{mode:t.mode??"threejs",sceneHasEnvironment:i.environment!==null&&i.environment!==void 0,totalTriangles:l>0?l:s,drawCalls:r,activeCustomShaders:o.size,pbrTextureCount:a.size,hasShadows:e.shadowMap.enabled&&n,hasRaycast:t.hasRaycast,renderTier:t.renderTier,fpsRolling:t.fpsRolling,cpuFrameMs:c,frameMsAvg:c,heroLineOfSightRatio:t.heroLineOfSightRatio,heroLineOfSightClear:t.heroLineOfSightClear,paused:t.paused,disposed:t.disposed}}function Ra(i){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=i)}class Ta{container;scene;camera;renderer;tierProfile;registry=new Zs;scratch=Ca();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;onTelemetryCallback;postProcessor=null;activeTier;adaptiveDprIndex=0;hasRaycast;heroAnchor=new Z(8.4,4.8,.6);heroRadius=5.5;rafId=null;resizeRafId=null;swTimerId=null;pendingSync=null;pendingSyncSubmittedMs=0;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;cpuFrameMsEma=2.1;slowFrameStreak=0;scrollingUntilMs=0;uiYieldUntilMs=0;isDocumentHidden=!1;isInViewport=!0;isExternalPaused=!1;isDisposed=!1;cachedWidth=1e3;cachedHeight=640;resizeObserver=null;intersectionObserver=null;constructor(e){if(this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??380,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??.5,this.onResizeCallback=e.onResize,this.onTelemetryCallback=e.onTelemetry,e.heroAnchor&&this.heroAnchor.copy(e.heroAnchor),e.heroRadius!==void 0&&(this.heroRadius=e.heroRadius),e.renderer)this.renderer=e.renderer,this.ownsRenderer=!1;else{const a=e.antialias===void 0?ka():!1;this.renderer=new Ps({antialias:e.antialias??!a,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0}const t=this.renderer.getContext();this.tierProfile=bs(t),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=oo,this.renderer.toneMapping=Gs,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?hs:ds,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.parentElement||(o.style.display="block",o.style.width="100%",o.style.height="100%",this.container.replaceChildren(o)),this.activeTier==="high-gpu"&&!this.tierProfile.isIntegratedGpu&&this.tierProfile.enableBloom&&e.enablePostBloomOnHighGpu===!0&&Aa(this.renderer,this.scene,this.camera,e.bloomOptions).then(a=>{if(this.isDisposed){a.dispose();return}this.postProcessor=a,this.postProcessor.setSize(this.cachedWidth,this.cachedHeight)}).catch(()=>{}),this.resize(),this.attachLifecycleObservers()}get renderTier(){return this.activeTier}get cpuFrameMs(){return Math.max(.1,Math.round(this.cpuFrameMsEma*10)/10)}get unifiedFps(){if(this.isExternalPaused)return 0;const e=1e3/this.cpuFrameMs;return Math.min(60,Math.max(1,Math.min(Math.ceil(e),Math.round(e))))}getContainerSize(){return{width:this.cachedWidth,height:this.cachedHeight}}setHeroTarget(e,t=5.5){this.heroAnchor.copy(e),this.heroRadius=t}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}cancelScheduledWork(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null)}requestImmediateFrame(){if(!(this.isDisposed||!this.frameCallback||this.isExternalPaused)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0){this.uiYieldUntilMs=Math.max(this.uiYieldUntilMs,performance.now()+460),this.cancelScheduledWork(),this.scheduleNextFrame(465);return}this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.lastRenderMs=0,this.scrollingUntilMs=0,this.rafId===null&&!this.isDocumentHidden&&this.isInViewport&&(this.rafId=requestAnimationFrame(this.tick))}}resize(){if(this.isDisposed)return;const e=Math.max(1,Math.floor(this.container.clientWidth||1e3)),t=Math.max(1,Math.floor(this.container.clientHeight||640));this.cachedWidth=e,this.cachedHeight=t;const o=typeof window<"u"&&window.devicePixelRatio||1,a=es[this.adaptiveDprIndex]??1,s=this.activeTier==="high-gpu"?Math.max(.7,Math.min(o,this.tierProfile.maxDpr)*a):Math.min(o,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(s),this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.camera instanceof us&&(this.camera.aspect=e/t,this.camera.updateProjectionMatrix()),this.postProcessor?.setSize(e,t),this.invalidateShadows(),this.onResizeCallback?.(e,t,s),this.requestImmediateFrame()}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0))}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const t=ts(e);this.elapsedSec+=t;const o=performance.now();this.frameCallback?.(t,this.elapsedSec,this.scratch),this.postProcessor&&this.activeTier==="high-gpu"?this.postProcessor.render(t):this.renderer.render(this.scene,this.camera);const a=Math.max(.1,performance.now()-o);return this.cpuFrameMsEma=this.cpuFrameMsEma*.8+a*.2,this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=Ga(this.scene,this.camera,this.heroAnchor,this.heroRadius,this.scratch),t=Da(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.unifiedFps,cpuFrameMs:this.cpuFrameMs,heroLineOfSightRatio:e.ratio,heroLineOfSightClear:e.clear,paused:this.isExternalPaused,disposed:this.isDisposed,mode:this.mode});return Ra(t),this.onTelemetryCallback?.(t),t}scheduleNextFrame(e){this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused||this.rafId!==null||this.swTimerId!==null||(this.activeTier==="balanced-swiftshader"&&e>8&&typeof window<"u"?this.swTimerId=window.setTimeout(()=>{this.swTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e):this.rafId=requestAnimationFrame(this.tick))}handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))};handlePassiveScroll=()=>{const e=this.activeTier==="balanced-swiftshader"?560:240;this.scrollingUntilMs=performance.now()+e,this.cancelScheduledWork(),this.scheduleNextFrame(e+10)};handleDomUiInteraction=e=>{if(!(this.activeTier!=="balanced-swiftshader"||this.frameCounter===0)){if(e.target===this.renderer.domElement){e.type==="pointerup"&&(this.uiYieldUntilMs=Math.max(this.uiYieldUntilMs,performance.now()+380),this.cancelScheduledWork(),this.scheduleNextFrame(385));return}this.uiYieldUntilMs=performance.now()+460,this.cancelScheduledWork(),this.scheduleNextFrame(465)}};handleExternalPause=e=>{const o=!!e.detail?.paused;o!==this.isExternalPaused&&(this.isExternalPaused=o,o?(this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.publishTelemetrySnapshot()):!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&(window.addEventListener("scroll",this.handlePassiveScroll,{passive:!0}),window.addEventListener("wheel",this.handlePassiveScroll,{passive:!0}),window.addEventListener("pointerdown",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("pointerup",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("click",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("input",this.handleDomUiInteraction,{capture:!0,passive:!0}),window.addEventListener("tvt:pause-bg-webgl",this.handleExternalPause)),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId!==null||this.isDisposed||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const t=e[0];t&&(this.isInViewport=t.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame(0)))},{threshold:.05}),this.intersectionObserver.observe(this.container))}tick=e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused)return;const t=this.activeTier==="balanced-swiftshader"?Math.max(this.scrollingUntilMs,this.uiYieldUntilMs):this.scrollingUntilMs;if(this.frameCounter>0&&e<t){this.lastTimestampMs=e,this.scheduleNextFrame(Math.max(40,Math.ceil(t-e)));return}const o=this.renderer.getContext();if(this.pendingSync!==null&&typeof WebGL2RenderingContext<"u"&&o instanceof WebGL2RenderingContext){if(o.clientWaitSync(this.pendingSync,0,0)===o.TIMEOUT_EXPIRED&&e-this.pendingSyncSubmittedMs<240){this.scheduleNextFrame(24);return}o.deleteSync(this.pendingSync),this.pendingSync=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0){const c=e-this.lastRenderMs;if(c<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame(this.swiftshaderMinFrameIntervalMs-c);return}}const a=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const s=ts(a*.001,.05);this.elapsedSec+=s;const n=performance.now();this.frameCallback?.(s,this.elapsedSec,this.scratch),this.postProcessor&&this.activeTier==="high-gpu"?this.postProcessor.render(s):this.renderer.render(this.scene,this.camera);const l=Math.max(.1,performance.now()-n);this.frameCounter>0&&(this.cpuFrameMsEma=this.cpuFrameMsEma*.84+l*.16),this.pendingSync===null&&typeof WebGL2RenderingContext<"u"&&o instanceof WebGL2RenderingContext&&(this.pendingSync=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0),this.pendingSyncSubmittedMs=e,o.flush()),this.activeTier==="high-gpu"&&this.frameCounter>4&&a<500&&(a>22||l>18?(this.slowFrameStreak+=1,this.slowFrameStreak>=6&&(this.slowFrameStreak=0,this.postProcessor?(this.postProcessor.dispose(),this.postProcessor=null):this.adaptiveDprIndex<es.length-1&&(this.adaptiveDprIndex+=1,this.resize()))):this.slowFrameStreak=0),this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===4||this.frameCounter%90===0)&&this.publishTelemetrySnapshot();const r=this.activeTier==="balanced-swiftshader"?this.swiftshaderMinFrameIntervalMs:0;this.scheduleNextFrame(r)};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null),this.swTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.pendingSync!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.pendingSync),this.pendingSync=null}typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&(window.removeEventListener("scroll",this.handlePassiveScroll),window.removeEventListener("wheel",this.handlePassiveScroll),window.removeEventListener("pointerdown",this.handleDomUiInteraction,!0),window.removeEventListener("pointerup",this.handleDomUiInteraction,!0),window.removeEventListener("click",this.handleDomUiInteraction,!0),window.removeEventListener("input",this.handleDomUiInteraction,!0),window.removeEventListener("tvt:pause-bg-webgl",this.handleExternalPause)),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof f||e instanceof Ds||e instanceof Rs){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const o of t){if(!o)continue;const a=o;for(const s of Ss){const n=a[s];n instanceof Ut&&n.dispose()}o.dispose()}}}),this.ownsRenderer&&(this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.replaceChildren()),this.publishTelemetrySnapshot()}}}const Ia=19.6,Ea=1.48,Wa=16.2,ss=18.2,De=2.9,La=8.8;function as(i){i.traverse(e=>{e.userData.ignoreSightline=!0})}class Ha{rootGroup=new de;leadCollarMat;isSwiftShader;eewDishGroup=new de;eewDishTiltGroup=new de;eewPulseRings=[];eewPulseMats=[];eewBeamMesh;eewBeamMat;seismicLockBeaconMat;seismicLockHaloMat;seismicLockHaloMesh;boreholeRingMat;phasedArrayPanelMat;fiberBarMat;monolithAccentMat;triaxialBarZ;triaxialBarN;triaxialBarE;consoleCtx;consoleTexture;lastConsoleDrawSec=-10;lastConsolePhase="";shinkansenGroup=new de;shuttleGroup=new de;brakeGlowMat;brakeHaloMat;shinkansenBrakeHalo;shuttleBrakeHalo;viaductBeaconMat;gantryMatrixMat;gantryGreenLensMat;gantryAmberLensMat;gantryRedLensMat;brakeArcGroup=new de;brakeArcMeshes=[];brakeArcMats=[];brakeRailStripMat;brakeCarpetMat;brakeArcOffsets=[.35,1.05,1.75,2.45];lrbMoatHaloMesh;lrbMoatHaloMat;lrbTmdGroup=new de;lrbTmdMassMesh;lrbTmdMat;fixedAlertHaloMesh;fixedAlertHaloMat;droneGroup=new de;droneRotors=[];droneBeaconMat;droneScanCone;droneScanMat;droneScanSweepRing;droneScanSweepMat;droneRingMesh;droneRingMat;colorEmerald=new I("#10b981");colorEmeraldEmissive=new I("#059669");colorGold=new I("#fbbf24");colorGoldEmissive=new I("#f59e0b");colorCyan=new I("#06b6d4");colorSkyCyan=new I("#38bdf8");colorAmber=new I("#f59e0b");colorCrimson=new I("#f43f5e");colorDarkOff=new I("#1e293b");colorSlateDim=new I("#334155");tmpColorA=new I;tmpColorB=new I;isDisposed=!1;constructor(e,t,o,a){this.isSwiftShader=o,this.leadCollarMat=a.leadCollarMat,this.rootGroup.name="LivingSeismicWorld";const s=t.track(new B({color:"#182232",roughness:.56,metalness:.38})),n=t.track(new B({color:"#1e293b",roughness:.4,metalness:.56})),l=t.track(new B({color:"#d97706",emissive:"#92400e",emissiveIntensity:.22,roughness:.34,metalness:.48})),r=t.track(new B({color:"#bae6fd",roughness:.14,metalness:.12,transparent:!0,opacity:.34}));if(this.seismicLockBeaconMat=t.track(new B({color:"#10b981",emissive:"#059669",emissiveIntensity:1.05,roughness:.18,metalness:.22})),this.seismicLockHaloMat=t.track(new ge({color:"#34d399",transparent:!0,opacity:.45,depthWrite:!1,blending:wt,side:Ke})),this.boreholeRingMat=t.track(new B({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.72,roughness:.24,metalness:.45})),this.phasedArrayPanelMat=t.track(new B({color:"#f8fafc",emissive:"#0ea5e9",emissiveIntensity:.35,roughness:.28,metalness:.32})),this.fiberBarMat=t.track(new B({color:"#38bdf8",emissive:"#0ea5e9",emissiveIntensity:.65,roughness:.22,metalness:.25})),this.monolithAccentMat=t.track(new B({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.75,roughness:.24,metalness:.3})),this.eewBeamMat=t.track(new ge({color:"#06b6d4",transparent:!0,opacity:0,depthWrite:!1,side:Ke})),this.brakeGlowMat=t.track(new B({color:"#334155",emissive:"#f43f5e",emissiveIntensity:0,roughness:.28,metalness:.45})),this.brakeHaloMat=t.track(new ge({color:"#fb7185",transparent:!0,opacity:0,depthWrite:!1,blending:wt,side:Ke})),this.viaductBeaconMat=t.track(new B({color:"#475569",emissive:"#06b6d4",emissiveIntensity:.15,roughness:.28,metalness:.4})),this.gantryMatrixMat=t.track(new B({color:"#10b981",emissive:"#059669",emissiveIntensity:.68,roughness:.24,metalness:.3})),this.gantryGreenLensMat=t.track(new B({color:"#10b981",emissive:"#10b981",emissiveIntensity:1.15,roughness:.18})),this.gantryAmberLensMat=t.track(new B({color:"#1e293b",emissive:"#f59e0b",emissiveIntensity:.04,roughness:.18})),this.gantryRedLensMat=t.track(new B({color:"#1e293b",emissive:"#f43f5e",emissiveIntensity:.04,roughness:.18})),this.brakeRailStripMat=t.track(new B({color:"#f59e0b",emissive:"#f43f5e",emissiveIntensity:0,roughness:.22,metalness:.3})),this.brakeCarpetMat=t.track(new ge({color:"#f43f5e",transparent:!0,opacity:0,depthWrite:!1,blending:wt,side:Ke})),typeof document<"u"){const v=document.createElement("canvas");v.width=512,v.height=256,this.consoleCtx=v.getContext("2d");const S=new Ls(v);S.colorSpace=oo,S.minFilter=Zt,S.magFilter=Zt,S.generateMipmaps=!1,this.consoleTexture=t.track(S)}else this.consoleCtx=null,this.consoleTexture=null;const c=this.buildObservatoryDeck(t,a,s,n,l,r);this.eewBeamMesh=c.eewBeamMesh,this.seismicLockHaloMesh=c.seismicLockHaloMesh,this.triaxialBarZ=c.triaxialBarZ,this.triaxialBarN=c.triaxialBarN,this.triaxialBarE=c.triaxialBarE,this.rootGroup.add(c.deck);const h=this.buildViaductAndTrains(t,a,s,l);this.shinkansenBrakeHalo=h.shinkansenBrakeHalo,this.shuttleBrakeHalo=h.shuttleBrakeHalo,this.lrbMoatHaloMat=t.track(new B({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:.25,roughness:.25,metalness:.65,transparent:!0,opacity:.72}));const d=t.track(new $e(3.22,.11,10,40));d.rotateX(Math.PI/2),this.lrbMoatHaloMesh=new f(d,this.lrbMoatHaloMat),this.lrbMoatHaloMesh.userData.ignoreSightline=!0,this.rootGroup.add(this.lrbMoatHaloMesh),this.lrbTmdMat=t.track(new B({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.35,roughness:.26,metalness:.72}));const u=new f(t.track(new D(2.3,.16,1.35)),a.titaniumMat);u.position.y=.08,this.lrbTmdGroup.add(u),this.lrbTmdMassMesh=new f(t.track(new U(.46,.52,.42,16)),this.lrbTmdMat),this.lrbTmdMassMesh.position.y=.36,this.lrbTmdGroup.add(this.lrbTmdMassMesh),as(this.lrbTmdGroup),this.rootGroup.add(this.lrbTmdGroup),this.fixedAlertHaloMat=t.track(new B({color:"#f43f5e",emissive:"#e11d48",emissiveIntensity:.25,roughness:.25,metalness:.5,transparent:!0,opacity:.18}));const p=t.track(new $e(2.85,.09,10,36));p.rotateX(Math.PI/2),this.fixedAlertHaloMesh=new f(p,this.fixedAlertHaloMat),this.fixedAlertHaloMesh.userData.ignoreSightline=!0,this.rootGroup.add(this.fixedAlertHaloMesh),this.droneBeaconMat=t.track(new B({color:"#10b981",emissive:"#10b981",emissiveIntensity:1,roughness:.2,metalness:.3})),this.droneScanMat=t.track(new ge({color:"#38bdf8",transparent:!0,opacity:0,depthWrite:!1,blending:wt,side:Ke})),this.droneScanSweepMat=t.track(new ge({color:"#7dd3fc",transparent:!0,opacity:0,depthWrite:!1,blending:wt,side:Ke})),this.droneRingMat=t.track(new ge({color:"#34d399",transparent:!0,opacity:.48,depthWrite:!1,blending:wt,side:Ke}));const m=this.buildInspectionDrone(t,a.titaniumMat,s);this.droneScanCone=m.scanCone,this.droneScanSweepRing=m.sweepRing,this.droneRingMesh=m.ringMesh,this.rootGroup.add(this.droneGroup),as(this.rootGroup),e.add(this.rootGroup),this.redrawSeismogramConsole(0,"transit",270,!1)}buildObservatoryDeck(e,t,o,a,s,n){const l=new de;l.position.set(Ia,Ea,Wa);const r=new f(e.track(new D(5.8,.34,5)),t.travertineMat);r.position.set(0,-.05,0),r.receiveShadow=!0,r.castShadow=!this.isSwiftShader,l.add(r);const c=new f(e.track(new D(5.96,.12,5.16)),t.titaniumMat);c.position.set(0,.12,0),l.add(c);const h=new f(e.track(new D(5.2,.04,4.4)),o);h.position.set(0,.15,0),h.receiveShadow=!0,l.add(h);const d=new f(e.track(new D(2.15,.34,2.1)),t.concreteMat);d.position.set(-3.1,-.08,-.25),d.receiveShadow=!0,l.add(d);const u=e.track(new U(.28,.36,4.4,10));for(const[oe,ne]of[[-2.2,-1.9],[2.2,-1.9],[-2.2,1.9],[2.2,1.9],[-3.55,-.95],[-3.55,.45]]){const fe=new f(u,t.concreteMat);fe.position.set(oe,-2.3,ne),l.add(fe)}const p=e.track(new U(.035,.035,.82,8));for(const oe of[-2.65,-.9,.9,2.65]){const ne=new f(p,t.titaniumMat);ne.position.set(oe,.54,-2.35),l.add(ne)}for(const oe of[-2.35,-.8,.8,2.35]){const ne=new f(p,t.titaniumMat);ne.position.set(2.75,.54,oe),l.add(ne)}const m=new f(e.track(new D(5.5,.05,.05)),t.titaniumMat);m.position.set(0,.95,-2.35),l.add(m);const v=new f(e.track(new D(.05,.05,4.75)),t.titaniumMat);v.position.set(2.75,.95,0),l.add(v);const S=new f(e.track(new D(5.35,.65,.03)),n);S.position.set(0,.54,-2.35),l.add(S);const M=new f(e.track(new D(.03,.65,4.6)),n);M.position.set(2.75,.54,0),l.add(M);const w=e.track(new Oo(.68,.82,24));w.rotateX(-Math.PI/2);const b=e.track(new ge({color:"#14b8a6",side:Ke})),y=new f(w,b);y.position.set(1.85,.185,-1.35),l.add(y);const g=e.track(new ge({color:"#e2e8f0"})),k=new f(e.track(new D(.1,.01,.62)),g);k.position.set(1.63,.19,-1.35);const C=new f(e.track(new D(.1,.01,.62)),g);C.position.set(2.07,.19,-1.35);const G=new f(e.track(new D(.46,.01,.1)),g);G.position.set(1.85,.19,-1.35),l.add(k,C,G);const T=this.buildBoreholeObservatoryTower(e,t,o,a,s);l.add(T.towerGroup);const x=this.buildTelemetryMonolith(e,t,o,a,s);l.add(x.monolithGroup);const L=new de;L.position.set(-2.22,.17,-1.38);const H=new f(e.track(new U(.22,.28,1.38,12)),t.concreteMat);H.position.y=.69,L.add(H);const F=new f(e.track(new U(.32,.3,.09,16)),t.bronzeMat);F.position.y=1.42,L.add(F);const E=new f(e.track(new Re(.25,14,10,0,Math.PI*2,0,Math.PI*.52)),t.travertineMat);E.position.y=1.46,L.add(E);const K=new f(e.track(new $e(.24,.025,8,20)),this.fiberBarMat);return K.rotation.x=Math.PI*.5,K.position.y=1.35,L.add(K),l.add(L),{deck:l,eewBeamMesh:T.eewBeamMesh,seismicLockHaloMesh:T.seismicLockHaloMesh,triaxialBarZ:x.barZ,triaxialBarN:x.barN,triaxialBarE:x.barE}}buildBoreholeObservatoryTower(e,t,o,a,s){const n=new de;n.position.set(.88,.17,.48);const l=new f(e.track(new U(.24,.24,4.4,12)),t.titaniumMat);l.position.y=-2.35,n.add(l);const r=new f(e.track(new U(.76,.86,.24,16)),t.titaniumMat);r.position.y=.12,r.castShadow=!this.isSwiftShader,r.receiveShadow=!0,n.add(r);const c=e.track(new $e(.8,.048,8,28));c.rotateX(Math.PI*.5);const h=new f(c,this.boreholeRingMat);h.position.y=.24,n.add(h);const d=e.track(new U(.042,.042,.07,6));for(let Y=0;Y<8;Y++){const X=Y/8*Math.PI*2,j=new f(d,o);j.position.set(Math.cos(X)*.68,.26,Math.sin(X)*.68),n.add(j)}const u=new f(e.track(new U(.58,.68,1.12,8)),t.titaniumMat);u.position.y=.8,u.rotation.y=Math.PI*.125,u.castShadow=!this.isSwiftShader,n.add(u);const p=new f(e.track(new U(.615,.64,.34,8)),a);p.position.y=.66,p.rotation.y=Math.PI*.125,n.add(p);const m=new f(e.track(new U(.605,.618,.22,8)),s);m.position.y=1.06,m.rotation.y=Math.PI*.125,n.add(m);const v=e.track(new D(.055,.88,.055));for(let Y=0;Y<4;Y++){const X=Y/4*Math.PI*2+Math.PI*.25,j=new f(v,this.fiberBarMat);j.position.set(Math.cos(X)*.62,.82,Math.sin(X)*.62),n.add(j)}const S=new f(e.track(new U(.68,.62,.12,12)),o);S.position.y=1.4,n.add(S);const M=e.track(new U(.045,.058,1.05,8));for(let Y=0;Y<4;Y++){const X=Y/4*Math.PI*2+Math.PI*.25,j=new f(M,t.titaniumMat);j.position.set(Math.cos(X)*.44,1.94,Math.sin(X)*.44),j.rotation.z=Math.cos(X)*.1,j.rotation.x=-Math.sin(X)*.1,n.add(j)}const w=new f(e.track(new U(.16,.2,1.08,12)),t.bronzeMat);w.position.y=1.94,n.add(w);const b=e.track(new D(.46,.56,.08)),y=e.track(new D(.36,.46,.04));for(let Y=0;Y<4;Y++){const X=Y/4*Math.PI*2,j=new de;j.position.set(Math.cos(X)*.44,1.92,Math.sin(X)*.44),j.rotation.y=-X+Math.PI*.5;const Qe=new f(b,a),ue=new f(y,this.phasedArrayPanelMat);ue.position.z=.042,j.add(Qe,ue),n.add(j)}const g=new f(e.track(new U(.56,.5,.14,14)),t.titaniumMat);g.position.y=2.48,n.add(g);const k=new f(e.track(new $e(.54,.036,8,24)),s);k.rotation.x=Math.PI*.5,k.position.y=2.52,n.add(k),this.eewDishGroup.position.set(0,2.86,0),n.add(this.eewDishGroup);const C=new f(e.track(new U(.24,.28,.26,12)),a);C.position.y=-.22,this.eewDishGroup.add(C);const G=e.track(new D(.08,.42,.14));for(const Y of[-1,1]){const X=new f(G,t.titaniumMat);X.position.set(Y*.26,-.02,0),this.eewDishGroup.add(X)}this.eewDishTiltGroup.position.set(0,.08,.14),this.eewDishGroup.add(this.eewDishTiltGroup);const T=new f(e.track(new Re(.72,20,12,0,Math.PI*2,0,Math.PI*.36)),t.travertineMat);T.rotation.x=Math.PI*.5,T.position.z=-.34,this.eewDishTiltGroup.add(T);const x=new f(e.track(new U(.22,.28,.28,12)),s);x.rotation.x=Math.PI*.5,x.position.z=-.38,this.eewDishTiltGroup.add(x);const L=new f(e.track(new $e(.65,.036,8,28)),t.bronzeMat);L.position.z=.04,this.eewDishTiltGroup.add(L);const H=new f(e.track(new U(.036,.055,.62,10)),t.titaniumMat);H.rotation.x=Math.PI*.5,H.position.z=.28,this.eewDishTiltGroup.add(H);const F=new f(e.track(new Re(.09,10,8)),this.boreholeRingMat);F.position.z=.6,this.eewDishTiltGroup.add(F);const E=e.track(new $e(.46,.04,8,28));for(let Y=0;Y<4;Y++){const X=e.track(new ge({color:"#06b6d4",transparent:!0,opacity:0,depthWrite:!1,side:Ke,toneMapped:!1})),j=new f(E,X);j.position.z=.65+Y*2.4,j.visible=!1,this.eewDishTiltGroup.add(j),this.eewPulseRings.push(j),this.eewPulseMats.push(X)}const K=e.track(new qt(.95,11,18,1,!0));K.translate(0,-5.5,0),K.rotateX(-Math.PI*.5);const oe=new f(K,this.eewBeamMat);oe.position.z=.62,oe.visible=!1,this.eewDishTiltGroup.add(oe);const ne=new f(e.track(new U(.065,.09,.92,10)),t.titaniumMat);ne.position.set(0,3.02,-.34),n.add(ne);const fe=new f(e.track(new U(.28,.24,.14,12)),a);fe.position.set(0,3.52,-.34),n.add(fe);const Ce=new f(e.track(new Re(.25,16,12)),this.seismicLockBeaconMat);Ce.position.set(0,3.78,-.34),n.add(Ce);const Te=e.track(new U(.018,.018,.5,6));for(let Y=0;Y<4;Y++){const X=Y/4*Math.PI*2+Math.PI*.25,j=new f(Te,t.titaniumMat);j.position.set(Math.cos(X)*.28,3.78,-.34+Math.sin(X)*.28),n.add(j)}const Ae=new f(e.track(new qt(.3,.2,12)),a);Ae.position.set(0,4.12,-.34),n.add(Ae);const ce=new f(e.track(new U(.014,.024,.45,6)),t.titaniumMat);ce.position.set(0,4.42,-.34),n.add(ce);const We=e.track(new $e(.42,.048,8,28));We.rotateX(Math.PI*.5);const Se=new f(We,this.seismicLockHaloMat);return Se.position.set(0,3.78,-.34),n.add(Se),{towerGroup:n,eewBeamMesh:oe,seismicLockHaloMesh:Se}}buildTelemetryMonolith(e,t,o,a,s){const n=new de;n.position.set(-1.12,.17,.78),n.rotation.y=.44;const l=new f(e.track(new D(2.58,.18,.76)),t.titaniumMat);l.position.set(0,.09,0),l.receiveShadow=!0,n.add(l);const r=new f(e.track(new D(2.38,.72,.56)),a);r.position.set(0,.54,0),r.castShadow=!this.isSwiftShader,n.add(r);const c=new f(e.track(new D(2.42,.12,.6)),s);c.position.set(0,.86,0),n.add(c);const h=new f(e.track(new D(2.32,.055,.055)),this.monolithAccentMat);h.position.set(0,.64,.295),n.add(h);const d=new f(e.track(new D(2.52,1.24,.22)),a);d.position.set(0,1.56,-.02),d.rotation.x=-.1,d.castShadow=!this.isSwiftShader,n.add(d);const u=new f(e.track(new D(2.6,.08,.42)),t.titaniumMat);u.position.set(0,2.21,.03),u.rotation.x=-.05,n.add(u);const p=e.track(new B({color:"#ffffff",map:this.consoleTexture,emissive:"#ffffff",emissiveMap:this.consoleTexture,emissiveIntensity:.96,roughness:.2,metalness:.08})),m=new f(e.track(new xt(2.04,1.02)),p);m.position.set(-.14,1.56,.095),m.rotation.x=-.1,n.add(m);const v=new f(e.track(new D(.28,1.02,.04)),o);v.position.set(1.06,1.56,.082),v.rotation.x=-.1,n.add(v);const S=e.track(new D(.052,.86,.035));S.translate(0,.43,0);const M=(g,k)=>{const C=e.track(new B({color:g,emissive:g,emissiveIntensity:1.15,roughness:.2})),G=new f(S,C);return G.position.set(k,1.12,.142),G.rotation.x=-.1,G.scale.y=.25,n.add(G),G},w=M("#38bdf8",.985),b=M("#f59e0b",1.06),y=M("#10b981",1.135);return{monolithGroup:n,barZ:w,barN:b,barE:y}}buildViaductAndTrains(e,t,o,a){const s=new de;s.position.set(0,0,ss),this.rootGroup.add(s);const n=new f(e.track(new D(30.8,.56,2.55)),t.concreteMat);n.position.set(0,De-.28,0),n.receiveShadow=!0,n.castShadow=!this.isSwiftShader,s.add(n);const l=e.track(new D(30.8,.34,.14));for(const O of[-1,1]){const z=new f(l,t.travertineMat);z.position.set(0,De+.14,O*1.24),s.add(z)}const r=new f(e.track(new D(30.6,.05,2.2)),o);r.position.set(0,De+.02,0),s.add(r);const c=e.track(new D(30.6,.05,.06));for(const O of[-.74,-.32,.32,.74]){const z=new f(c,t.titaniumMat);z.position.set(0,De+.06,O),s.add(z)}const h=[-13.2,-9.9,-6.6,-3.3,0,3.3,6.6,9.9,13.2],d=e.track(new D(.95,.32,2.25));for(const O of h){const z=ke(O,ss),$=De-.52,V=Math.max(1.2,$-(z-.9)),he=new f(e.track(new D(.72,V,1.25)),t.concreteMat);he.position.set(O,$-V*.5,0),he.castShadow=!this.isSwiftShader,s.add(he);const se=new f(d,t.travertineMat);se.position.set(O,$-.1,0),s.add(se)}const u=new f(e.track(new D(1.15,2.35,3.35)),t.concreteMat);u.position.set(-15.35,De+.65,0),s.add(u);const p=new f(e.track(new D(1.22,1.48,2.18)),o);p.position.set(-15.35,De+.72,0),s.add(p);const m=new f(e.track(new D(2.8,.16,3.05)),t.travertineMat);m.position.set(14,De+2.25,0),s.add(m);const v=new f(e.track(new D(2.84,.08,3.1)),t.titaniumMat);v.position.set(14,De+2.16,0),s.add(v);const S=e.track(new U(.075,.09,2.18,8));for(const O of[12.9,15.1])for(const z of[-1.25,1.25]){const $=new f(S,t.titaniumMat);$.position.set(O,De+1.1,z),s.add($)}const M=e.track(new D(.28,.42,.72));for(const O of[-.53,.53]){const z=new f(M,o);z.position.set(15.25,De+.25,O),s.add(z)}const w=e.track(new U(.055,.068,2.15,8)),b=e.track(new D(.1,.1,2.65)),y=e.track(new Re(.155,10,8));for(const O of[-11.5,-7.7,-3.8,0,4,11.6]){for(const $ of[-1,1]){const V=new f(w,t.titaniumMat);V.position.set(O,De+1.05,$*1.22),s.add(V)}const z=new f(b,t.titaniumMat);z.position.set(O,De+2.08,0),s.add(z);for(const $ of[-.72,.72]){const V=new f(y,this.viaductBeaconMat);V.position.set(O,De+2.28,$),s.add(V)}}this.buildEmergencyBrakeSignalGantry(s,e,t,o,a),this.buildShinkansenBrakingArcs(s,e);const g=e.track(new B({color:"#f8fafc",roughness:.24,metalness:.22})),k=e.track(new B({color:"#0d9488",emissive:"#0f766e",emissiveIntensity:.2,roughness:.28,metalness:.45})),C=e.track(new B({color:"#4f46e5",emissive:"#3730a3",emissiveIntensity:.2,roughness:.3,metalness:.4})),G=e.track(new B({color:"#fef3c7",emissive:"#fde68a",emissiveIntensity:.58,roughness:.16,metalness:.3})),T=e.track(new B({color:"#0f172a",roughness:.12,metalness:.75})),x=e.track(new ge({color:"#fef9c3"}));this.shinkansenGroup.position.set(-1.2,De+.11,.53),s.add(this.shinkansenGroup);const L=[-2.85,0,2.85],H=e.track(new D(2.55,.66,.68)),F=e.track(new D(2.5,.14,.58)),E=e.track(new D(2.57,.1,.7)),K=e.track(new D(2.22,.17,.71)),oe=e.track(new D(2.42,.11,.73)),ne=e.track(new D(.62,.18,.52));for(let O=0;O<L.length;O++){const z=L[O],$=new f(H,g);$.position.set(z,.44,0),$.castShadow=!this.isSwiftShader,this.shinkansenGroup.add($);const V=new f(F,g);V.position.set(z,.8,0),this.shinkansenGroup.add(V);const he=new f(E,k);he.position.set(z,.34,0),this.shinkansenGroup.add(he);const se=new f(K,G);se.position.set(z,.56,0),this.shinkansenGroup.add(se);const Ye=new f(oe,this.brakeGlowMat);Ye.position.set(z,.16,0),this.shinkansenGroup.add(Ye);for(const Be of[-.72,.72]){const Ge=new f(ne,o);Ge.position.set(z+Be,.1,0),this.shinkansenGroup.add(Ge)}}const fe=e.track(new D(.32,.56,.58));for(const O of[-1.425,1.425]){const z=new f(fe,o);z.position.set(O,.44,0),this.shinkansenGroup.add(z)}const Ce=e.track(new qt(.36,1.38,12));Ce.rotateZ(-Math.PI*.5);const Te=new f(Ce,g);Te.scale.set(1,.85,.94),Te.position.set(4.78,.34,0),this.shinkansenGroup.add(Te);const Ae=new f(e.track(new D(.75,.28,.52)),T);Ae.position.set(4.32,.58,0),Ae.rotation.z=-.34,this.shinkansenGroup.add(Ae);const ce=new f(Ce,g);ce.rotation.y=Math.PI,ce.scale.set(1,.85,.94),ce.position.set(-4.78,.34,0),this.shinkansenGroup.add(ce);const We=e.track(new Re(.065,8,6));for(const O of[-1,1]){const z=new f(We,x);z.position.set(5.15,.32,O*.16),this.shinkansenGroup.add(z)}const Se=new f(e.track(new D(.75,.05,.36)),t.titaniumMat);Se.position.set(0,1.05,0),Se.rotation.z=.28,this.shinkansenGroup.add(Se);const Y=new f(e.track(new D(.14,.04,.52)),t.bronzeMat);Y.position.set(.28,1.24,0),this.shinkansenGroup.add(Y);const X=new f(e.track(new xt(9.6,1.45)),this.brakeHaloMat);X.rotation.x=-Math.PI*.5,X.position.set(0,.03,0),this.shinkansenGroup.add(X),this.shuttleGroup.position.set(-5.4,De+.11,-.53),s.add(this.shuttleGroup);const j=e.track(new D(2.15,.62,.62)),Qe=e.track(new D(2.18,.11,.64)),ue=e.track(new D(1.88,.18,.65)),Pe=e.track(new D(2.05,.1,.67));for(const O of[-1.18,1.18]){const z=new f(j,g);z.position.set(O,.42,0),this.shuttleGroup.add(z);const $=new f(Qe,C);$.position.set(O,.31,0),this.shuttleGroup.add($);const V=new f(ue,G);V.position.set(O,.54,0),this.shuttleGroup.add(V);const he=new f(Pe,this.brakeGlowMat);he.position.set(O,.14,0),this.shuttleGroup.add(he)}const ye=new f(e.track(new D(.45,.36,.56)),T);ye.position.set(-2.32,.48,0),ye.rotation.z=.22,this.shuttleGroup.add(ye);const we=new f(e.track(new xt(5,1.2)),this.brakeHaloMat);return we.rotation.x=-Math.PI*.5,we.position.set(0,.03,0),this.shuttleGroup.add(we),{shinkansenBrakeHalo:X,shuttleBrakeHalo:we}}buildEmergencyBrakeSignalGantry(e,t,o,a,s){const n=new de;n.position.set(La,De,0),e.add(n);const l=t.track(new D(.18,2.75,.18)),r=t.track(new D(.12,2.65,.12));for(const M of[-1,1]){const w=M*1.28;for(const y of[-.26,.26]){const g=new f(l,o.titaniumMat);g.position.set(y,1.38,w),g.rotation.z=y>0?.06:-.06,n.add(g)}const b=new f(r,s);b.position.set(0,1.38,w),b.rotation.z=.22*M,n.add(b)}const c=new f(t.track(new D(.68,.54,2.86)),a);c.position.set(0,2.52,0),c.castShadow=!this.isSwiftShader,n.add(c);const h=new f(t.track(new D(.74,.09,2.92)),s);h.position.set(0,2.82,0),n.add(h);const d=t.track(new D(.05,.28,1.75));for(const M of[-1,1]){const w=new f(d,this.gantryMatrixMat);w.position.set(M*.355,2.52,0),n.add(w)}const u=t.track(new D(.2,.66,.26)),p=t.track(new U(.072,.072,.05,10));p.rotateZ(Math.PI*.5);for(const M of[-1,1])for(const w of[-.55,.55]){const b=new f(u,a);b.position.set(M*.42,2.18,w),n.add(b);const y=new f(p,this.gantryGreenLensMat);y.position.set(M*.52,2.38,w),n.add(y);const g=new f(p,this.gantryAmberLensMat);g.position.set(M*.52,2.18,w),n.add(g);const k=new f(p,this.gantryRedLensMat);k.position.set(M*.52,1.98,w),n.add(k)}const m=new f(t.track(new U(.045,.06,.46,8)),o.titaniumMat);m.position.set(.18,3.08,.45),n.add(m);const v=new f(t.track(new Re(.32,14,10,0,Math.PI*2,0,Math.PI*.38)),o.travertineMat);v.rotation.z=-Math.PI*.5,v.position.set(.12,3.3,.45),n.add(v);const S=t.track(new Re(.17,12,10));for(const M of[-1.05,1.05]){const w=new f(S,this.viaductBeaconMat);w.position.set(0,3.04,M),n.add(w)}}buildShinkansenBrakingArcs(e,t){this.brakeArcGroup.position.set(4.1,De+.08,.53),this.brakeArcGroup.visible=!1,e.add(this.brakeArcGroup);const o=t.track(new $e(.72,.064,8,24,Math.PI));o.rotateY(Math.PI*.5);for(let n=0;n<this.brakeArcOffsets.length;n++){const l=t.track(new B({color:n%2===0?"#f59e0b":"#e11d48",emissive:n%2===0?"#d97706":"#e11d48",emissiveIntensity:1.5,roughness:.2,transparent:!0,opacity:.94})),r=new f(o,l);r.position.set(this.brakeArcOffsets[n],.06,0),this.brakeArcGroup.add(r),this.brakeArcMeshes.push(r),this.brakeArcMats.push(l)}const a=t.track(new D(2.65,.07,.1));for(const n of[-1,1]){const l=new f(a,this.brakeRailStripMat);l.position.set(1.4,.04,n*.44),this.brakeArcGroup.add(l)}const s=new f(t.track(new xt(2.85,1.15)),this.brakeCarpetMat);s.rotation.x=-Math.PI*.5,s.position.set(1.4,.025,0),this.brakeArcGroup.add(s)}buildInspectionDrone(e,t,o){this.droneGroup.scale.setScalar(1.3);const a=e.track(new B({color:"#f8fafc",roughness:.28,metalness:.34})),s=e.track(new ge({color:"#a7f3d0",transparent:!0,opacity:.46,side:Ke,depthWrite:!1})),n=new f(e.track(new ps(.34,1)),a);n.scale.set(1.25,.5,1.08),this.droneGroup.add(n);const l=new f(e.track(new Re(.16,12,8)),this.droneBeaconMat);l.position.set(0,.16,0),this.droneGroup.add(l);const r=e.track(new U(.022,.022,.72,6));r.rotateX(Math.PI*.5);const c=e.track(new U(.018,.018,.24,6));for(const C of[-1,1]){const G=new f(r,o);G.position.set(C*.34,-.25,0),this.droneGroup.add(G);for(const T of[-.2,.2]){const x=new f(c,t);x.position.set(C*.28,-.15,T),x.rotation.z=C*-.28,this.droneGroup.add(x)}}const h=new f(e.track(new Re(.14,12,10)),o);h.position.set(0,-.14,.25),this.droneGroup.add(h);const d=new f(e.track(new U(.068,.068,.07,10)),this.droneBeaconMat);d.rotation.x=Math.PI*.5,d.position.set(0,-.14,.36),this.droneGroup.add(d);const u=e.track(new D(.76,.055,.07)),p=e.track(new U(.08,.09,.12,10)),m=e.track(new Oo(.05,.32,16));m.rotateX(-Math.PI/2);const v=e.track(new D(.58,.014,.055)),S=[Math.PI*.25,Math.PI*.75,-Math.PI*.25,-Math.PI*.75];for(let C=0;C<S.length;C++){const G=S[C],T=new f(u,o);T.rotation.y=G,T.position.set(Math.cos(G)*.34,.03,Math.sin(G)*.34),this.droneGroup.add(T);const x=Math.cos(G)*.62,L=Math.sin(G)*.62,H=new f(p,t);H.position.set(x,.07,L),this.droneGroup.add(H);const F=new f(m,s);F.position.set(x,.145,L);const E=new f(v,o);F.add(E),this.droneGroup.add(F),this.droneRotors.push(F)}const M=e.track(new qt(1.42,4.9,20,1,!0));M.translate(0,-2.45,0);const w=new f(M,this.droneScanMat);w.position.set(0,-.14,.34),w.rotation.x=-Math.PI*.36,this.droneGroup.add(w);const b=e.track(new $e(1,.045,8,28));b.rotateX(Math.PI*.5);const y=new f(b,this.droneScanSweepMat);y.position.set(0,-2.2,0),w.add(y);const g=e.track(new $e(.72,.032,8,28));g.rotateX(Math.PI/2);const k=new f(g,this.droneRingMat);return k.position.set(0,-.28,0),this.droneGroup.add(k),{scanCone:w,sweepRing:y,ringMesh:k}}redrawSeismogramConsole(e,t,o,a){const s=this.consoleCtx,n=this.consoleTexture;if(!s||!n)return;const l=512,r=256;s.fillStyle="#07111f",s.fillRect(0,0,l,r),s.strokeStyle="rgba(56, 189, 248, 0.16)",s.lineWidth=1;for(let v=24;v<l;v+=32)s.beginPath(),s.moveTo(v,42),s.lineTo(v,r-46),s.stroke();for(let v=52;v<r-44;v+=34)s.beginPath(),s.moveTo(14,v),s.lineTo(l-14,v),s.stroke();const c=t==="eew_brake"?"#f59e0b":t==="swave_dampen"?"#f43f5e":t==="drone_inspect"?"#10b981":"#0ea5e9";s.fillStyle=c,s.fillRect(0,0,l,34),s.fillStyle="#06101c",s.font="bold 15px monospace";const h=t==="eew_brake"?"JMA BOREHOLE TK-09 :: EEW PHASED-ARRAY TX":t==="swave_dampen"?"JMA BOREHOLE TK-09 :: SEISMIC LOCK + LIDAR":t==="drone_inspect"?"JMA BOREHOLE TK-09 :: ALL-CLEAR VERIFIED":"JMA BOREHOLE TK-09 :: 3-AXIS BHZ/BHN/BHE";s.fillText(h,14,23);const d=t==="swave_dampen"?26:t==="eew_brake"?14:t==="drone_inspect"?3.5:4.5,u=t==="eew_brake"?.32:t==="swave_dampen"?.19:.12,p=[["BHZ",74,"#38bdf8",0],["BHN",124,"#f59e0b",1.7],["BHE",174,"#10b981",3.1]];for(const[v,S,M,w]of p){s.fillStyle="#94a3b8",s.font="bold 13px monospace",s.fillText(v,14,S+4),s.strokeStyle=M,s.lineWidth=2.5,s.beginPath();for(let b=58;b<=l-18;b+=4){const y=(b-58)/(l-76),g=t==="eew_brake"?y>.42?1:.22:t==="swave_dampen"?.55+.45*Math.sin(y*Math.PI):.5,k=Math.sin(b*u+e*9+w)*.65+Math.sin(b*u*2.3-e*14+w)*.35,C=S+k*d*g;b===58?s.moveTo(b,C):s.lineTo(b,C)}s.stroke()}s.fillStyle="#0f1d33",s.fillRect(14,r-38,l-28,28),s.strokeStyle=c,s.lineWidth=1.5,s.strokeRect(14,r-38,l-28,28),s.fillStyle="#f8fafc",s.font="bold 14px monospace";const m=o<=2?"SHINKANSEN: 0 KM/H [SAFE STOP]":a?`SHINKANSEN: ${o} KM/H [E-BRAKE]`:`SHINKANSEN: ${o} KM/H [CRUISE]`;s.fillText(m,22,r-19),s.fillStyle=c,s.fillText(t==="drone_inspect"?"DRONE: LIDAR OK":t==="swave_dampen"?"LIDAR: LRB SCAN":t==="eew_brake"?"GANTRY: E-BRAKE":"BEACON: NOMINAL",334,r-19),n.needsUpdate=!0}update(e,t,o){if(this.isDisposed)return;const{train:a,drone:s,station:n,dampers:l,phase:r}=t,c=.5+.5*Math.sin(e*9.5);this.eewDishGroup.rotation.y=n.dishAzimuthRad,this.eewDishTiltGroup.rotation.x=n.dishElevationRad,this.triaxialBarZ.scale.y=Math.max(.12,Math.min(1,n.boreholeTelemetryLevelZ)),this.triaxialBarN.scale.y=Math.max(.12,Math.min(1,n.boreholeTelemetryLevelN)),this.triaxialBarE.scale.y=Math.max(.12,Math.min(1,n.boreholeTelemetryLevelE));const h=1+.14*Math.sin(e*5.2);if(this.seismicLockHaloMesh.scale.set(h,h,1),n.seismicLockState==="eew_broadcast"){this.seismicLockBeaconMat.color.copy(this.colorCrimson),this.seismicLockBeaconMat.emissive.copy(this.colorCrimson),this.seismicLockBeaconMat.emissiveIntensity=1.45+c*.65,this.seismicLockHaloMat.color.copy(this.colorCrimson),this.seismicLockHaloMat.opacity=.68+c*.24,this.boreholeRingMat.color.copy(this.colorSkyCyan),this.boreholeRingMat.emissive.copy(this.colorCyan),this.boreholeRingMat.emissiveIntensity=1.15+c*.5,this.phasedArrayPanelMat.emissive.copy(this.colorSkyCyan),this.phasedArrayPanelMat.emissiveIntensity=.7+c*.75,this.fiberBarMat.color.copy(this.colorAmber),this.fiberBarMat.emissive.copy(this.colorAmber),this.fiberBarMat.emissiveIntensity=1.05+c*.55,this.monolithAccentMat.color.copy(this.colorAmber),this.monolithAccentMat.emissive.copy(this.colorAmber),this.monolithAccentMat.emissiveIntensity=1.15,this.eewBeamMesh.visible=!0,this.eewBeamMat.color.copy(this.colorCyan),this.eewBeamMat.opacity=.14+c*.06;for(let M=0;M<this.eewPulseRings.length;M++){const w=(e*.95+M*.25)%1,b=this.eewPulseRings[M],y=this.eewPulseMats[M];b.visible=!0,b.position.z=.68+w*10.6,b.scale.setScalar(.5+w*1.45),y.color.copy(M%2===0?this.colorCyan:this.colorSkyCyan),y.opacity=Math.max(.18,(1-w*.62)*.94)}}else if(n.seismicLockState==="seismic_lock"){this.seismicLockBeaconMat.color.copy(this.colorCrimson),this.seismicLockBeaconMat.emissive.copy(this.colorCrimson),this.seismicLockBeaconMat.emissiveIntensity=1.35+c*.5,this.seismicLockHaloMat.color.copy(this.colorCrimson),this.seismicLockHaloMat.opacity=.58+c*.22,this.boreholeRingMat.color.copy(this.colorCrimson),this.boreholeRingMat.emissive.copy(this.colorCrimson),this.boreholeRingMat.emissiveIntensity=1.25,this.phasedArrayPanelMat.emissive.copy(this.colorAmber),this.phasedArrayPanelMat.emissiveIntensity=.65,this.fiberBarMat.color.copy(this.colorCrimson),this.fiberBarMat.emissive.copy(this.colorCrimson),this.fiberBarMat.emissiveIntensity=1.05,this.monolithAccentMat.color.copy(this.colorCrimson),this.monolithAccentMat.emissive.copy(this.colorCrimson),this.monolithAccentMat.emissiveIntensity=1.1,this.eewBeamMesh.visible=!1;for(let M=0;M<this.eewPulseRings.length;M++)this.eewPulseRings[M].visible=!1}else if(n.seismicLockState==="all_clear"){this.seismicLockBeaconMat.color.copy(this.colorEmerald),this.seismicLockBeaconMat.emissive.copy(this.colorEmerald),this.seismicLockBeaconMat.emissiveIntensity=1.25,this.seismicLockHaloMat.color.copy(this.colorEmerald),this.seismicLockHaloMat.opacity=.55,this.boreholeRingMat.color.copy(this.colorEmerald),this.boreholeRingMat.emissive.copy(this.colorEmeraldEmissive),this.boreholeRingMat.emissiveIntensity=.95,this.phasedArrayPanelMat.emissive.copy(this.colorEmerald),this.phasedArrayPanelMat.emissiveIntensity=.45,this.fiberBarMat.color.copy(this.colorEmerald),this.fiberBarMat.emissive.copy(this.colorEmerald),this.fiberBarMat.emissiveIntensity=.9,this.monolithAccentMat.color.copy(this.colorEmerald),this.monolithAccentMat.emissive.copy(this.colorEmeraldEmissive),this.monolithAccentMat.emissiveIntensity=.95,this.eewBeamMesh.visible=!1;for(let M=0;M<this.eewPulseRings.length;M++)this.eewPulseRings[M].visible=!1}else{this.seismicLockBeaconMat.color.copy(this.colorEmerald),this.seismicLockBeaconMat.emissive.copy(this.colorEmeraldEmissive),this.seismicLockBeaconMat.emissiveIntensity=1.05,this.seismicLockHaloMat.color.copy(this.colorEmerald),this.seismicLockHaloMat.opacity=.36,this.boreholeRingMat.color.copy(this.colorSkyCyan),this.boreholeRingMat.emissive.copy(this.colorCyan),this.boreholeRingMat.emissiveIntensity=.68,this.phasedArrayPanelMat.emissive.copy(this.colorCyan),this.phasedArrayPanelMat.emissiveIntensity=.32,this.fiberBarMat.color.copy(this.colorSkyCyan),this.fiberBarMat.emissive.copy(this.colorCyan),this.fiberBarMat.emissiveIntensity=.68,this.monolithAccentMat.color.copy(this.colorSkyCyan),this.monolithAccentMat.emissive.copy(this.colorCyan),this.monolithAccentMat.emissiveIntensity=.72,this.eewBeamMesh.visible=!1;for(let M=0;M<this.eewPulseRings.length;M++)this.eewPulseRings[M].visible=!1}(r!==this.lastConsolePhase||e-this.lastConsoleDrawSec>=.15)&&(this.lastConsolePhase=r,this.lastConsoleDrawSec=e,this.redrawSeismogramConsole(e,r,a.shinkansenSpeedKmh,a.eewBeaconsActive)),this.shinkansenGroup.position.x=a.shinkansenX,this.shuttleGroup.position.x=a.shuttleX;const d=a.brakeIntensity;if(this.brakeGlowMat.emissiveIntensity=d*1.9,this.brakeGlowMat.color.copy(d>.15?this.tmpColorA.copy(this.colorSlateDim).lerp(this.colorCrimson,d):this.colorSlateDim),this.brakeHaloMat.opacity=d*(.48+.18*c),this.shinkansenBrakeHalo.visible=d>.05,this.shuttleBrakeHalo.visible=d>.05,a.signalGantryAlertActive){const M=Math.sin(e*10.5)>0;this.viaductBeaconMat.color.copy(M?this.colorAmber:this.colorCrimson),this.viaductBeaconMat.emissive.copy(this.viaductBeaconMat.color),this.viaductBeaconMat.emissiveIntensity=1.5,this.gantryMatrixMat.color.copy(M?this.colorAmber:this.colorCrimson),this.gantryMatrixMat.emissive.copy(this.gantryMatrixMat.color),this.gantryMatrixMat.emissiveIntensity=1.45+c*.45,this.gantryGreenLensMat.color.copy(this.colorDarkOff),this.gantryGreenLensMat.emissiveIntensity=.02;const w=r==="eew_brake"&&M;this.gantryAmberLensMat.color.copy(w?this.colorAmber:this.colorDarkOff),this.gantryAmberLensMat.emissiveIntensity=w?1.7:.1;const b=r==="swave_dampen"||!M;this.gantryRedLensMat.color.copy(b?this.colorCrimson:this.colorDarkOff),this.gantryRedLensMat.emissiveIntensity=b?1.85:.18}else r==="drone_inspect"?(this.viaductBeaconMat.color.copy(this.colorEmerald),this.viaductBeaconMat.emissive.copy(this.colorEmerald),this.viaductBeaconMat.emissiveIntensity=.95,this.gantryMatrixMat.color.copy(this.colorEmerald),this.gantryMatrixMat.emissive.copy(this.colorEmerald),this.gantryMatrixMat.emissiveIntensity=1.05,this.gantryGreenLensMat.color.copy(this.colorEmerald),this.gantryGreenLensMat.emissiveIntensity=1.45,this.gantryAmberLensMat.color.copy(this.colorDarkOff),this.gantryAmberLensMat.emissiveIntensity=.02,this.gantryRedLensMat.color.copy(this.colorDarkOff),this.gantryRedLensMat.emissiveIntensity=.02):(this.viaductBeaconMat.color.copy(this.colorSlateDim),this.viaductBeaconMat.emissive.copy(this.colorCyan),this.viaductBeaconMat.emissiveIntensity=.18,this.gantryMatrixMat.color.copy(this.colorEmerald),this.gantryMatrixMat.emissive.copy(this.colorEmeraldEmissive),this.gantryMatrixMat.emissiveIntensity=.68,this.gantryGreenLensMat.color.copy(this.colorEmerald),this.gantryGreenLensMat.emissiveIntensity=1.15,this.gantryAmberLensMat.color.copy(this.colorDarkOff),this.gantryAmberLensMat.emissiveIntensity=.02,this.gantryRedLensMat.color.copy(this.colorDarkOff),this.gantryRedLensMat.emissiveIntensity=.02);const u=a.brakingArcsIntensity;if(u>.05){const M=Math.max(-6.2,Math.min(10.6,a.shinkansenX+5.25));this.brakeArcGroup.visible=!0,this.brakeArcGroup.position.x=M;for(let w=0;w<this.brakeArcMeshes.length;w++){const b=this.brakeArcMeshes[w],y=M+this.brakeArcOffsets[w];if(b.visible=y<=14.3,!b.visible)continue;const g=.5+.5*Math.sin(e*12-w*1.15),k=(w+Math.floor(e*4.5))%2===0,C=this.brakeArcMats[w];C.color.copy(k?this.colorAmber:this.colorCrimson),C.emissive.copy(C.color),C.emissiveIntensity=u*(1.1+g*1.15),C.opacity=u*(.58+g*.36);const G=.94+g*.1;b.scale.set(1,G,G)}this.brakeRailStripMat.color.copy(c>.5?this.colorAmber:this.colorCrimson),this.brakeRailStripMat.emissive.copy(this.brakeRailStripMat.color),this.brakeRailStripMat.emissiveIntensity=u*(1.35+c*.65),this.brakeCarpetMat.color.copy(c>.5?this.colorAmber:this.colorCrimson),this.brakeCarpetMat.opacity=u*(.34+c*.16)}else this.brakeArcGroup.visible=!1;const p=l.lrbGoldGlow;this.tmpColorA.copy(this.colorEmerald).lerp(this.colorGold,p),this.tmpColorB.copy(this.colorEmeraldEmissive).lerp(this.colorGoldEmissive,p),this.leadCollarMat.color.copy(this.tmpColorA),this.leadCollarMat.emissive.copy(this.tmpColorB),this.leadCollarMat.emissiveIntensity=.55+p*1.35+l.allClearEmeraldGlow*.55,this.lrbMoatHaloMesh.position.set(o.stationBaseX,o.plazaY+.95,o.towerLrbZ),this.lrbMoatHaloMat.color.copy(l.allClearEmeraldGlow>.4?this.colorEmerald:this.colorGold),this.lrbMoatHaloMat.emissive.copy(this.lrbMoatHaloMat.color),this.lrbMoatHaloMat.emissiveIntensity=.22+p*1.45+l.allClearEmeraldGlow*.85,this.lrbMoatHaloMat.opacity=Math.min(.92,.18+p*.72+l.allClearEmeraldGlow*.42);const m=o.activeStories*o.storyStepH;this.lrbTmdGroup.position.set(o.stationBaseX+o.lrbBearingDisp+o.lrbSuperDisp,o.plazaY+1.62+m+1.28,o.towerLrbZ+o.lrbBearingDisp*.2),this.lrbTmdMassMesh.position.x=l.tmdStrokeX,this.lrbTmdMat.color.copy(l.allClearEmeraldGlow>.4?this.colorEmerald:this.colorGold),this.lrbTmdMat.emissive.copy(this.lrbTmdMat.color),this.lrbTmdMat.emissiveIntensity=.3+p*1.4+l.allClearEmeraldGlow*.6,this.fixedAlertHaloMesh.position.set(o.stationBaseX+o.fixedRoofDisp,o.plazaY+1.15+m,o.towerFixedZ+o.fixedRoofDisp*.14),this.fixedAlertHaloMat.color.copy(l.allClearEmeraldGlow>.4?this.colorEmerald:this.colorCrimson),this.fixedAlertHaloMat.emissive.copy(this.fixedAlertHaloMat.color),this.fixedAlertHaloMat.emissiveIntensity=.2+l.fixedAlertPulse*1.4+l.allClearEmeraldGlow*.9,this.fixedAlertHaloMat.opacity=Math.min(.9,.12+l.fixedAlertPulse*.76+l.allClearEmeraldGlow*.52),this.droneGroup.position.set(s.x,s.y,s.z),this.droneGroup.rotation.set(s.pitch,s.yaw,s.roll);for(let M=0;M<this.droneRotors.length;M++){const w=M%2===0?1:-1;this.droneRotors[M].rotation.y=e*s.rotorSpinRate*w}this.droneBeaconMat.color.set(s.beaconColorHex),this.droneBeaconMat.emissive.set(s.beaconColorHex),this.droneBeaconMat.emissiveIntensity=1.05+.35*Math.sin(e*7);const v=s.scanBeamActive&&s.scanBeamOpacity>.03;if(this.droneScanCone.visible=v,v){this.droneScanMat.color.set(s.scanBeamColorHex),this.droneScanMat.opacity=s.scanBeamOpacity*.4;const M=s.lidarSweepPhase;this.droneScanSweepRing.position.y=-.35-M*4.45;const w=.16+M*1.24;this.droneScanSweepRing.scale.set(w,w,1),this.droneScanSweepMat.color.set(s.scanBeamColorHex),this.droneScanSweepMat.opacity=s.scanBeamOpacity*(.85-M*.25)}this.droneRingMat.color.set(s.beaconColorHex),this.droneRingMat.opacity=r==="transit"?.28:.62;const S=1+.12*Math.sin(e*4.5);this.droneRingMesh.scale.set(S,S,1)}dispose(){this.isDisposed=!0}}function za(i,e,t,o,a,s=24){a.set(i[0],i[1],i[2]);const n=e.position.distanceTo(a);a.project(e);const l=a.z>1||a.z<-1,r=(a.x*.5+.5)*t,c=(-a.y*.5+.5)*o,h=!l&&r>=-s&&r<=t+s&&c>=-s&&c<=o+s;return{x:r,y:c,ndcX:a.x,ndcY:a.y,visible:h,behindCamera:l,distanceM:n}}class Ba{scratch=new Z;projectVisiblePins(e,t,o,a,s,n=14){const l=t.maxCompared??3,r=new Set((t.comparedIds??[]).slice(0,l)),c=[];for(const d of e){let u=null;if(t.hoveredId===d.id?u="hovered":t.selectedId===d.id?u="selected":r.has(d.id)&&(u="compared"),!u)continue;const p=za(d.worldPos,o,a,s,this.scratch);if(!p.visible)continue;const m=d.widthPx??176,v=d.heightPx??48,S=Math.min(Math.max(p.x+18,n),Math.max(n,a-m-n)),M=Math.min(Math.max(p.y-v-14,n),Math.max(n,s-v-n));c.push({anchor:d,role:u,proj:p,w:m,h:v,cx:S,cy:M})}const h=8;for(let d=0;d<4;d++)for(let u=0;u<c.length;u++)for(let p=u+1;p<c.length;p++){const m=c[u],v=c[p],S=Math.min(m.cx+m.w,v.cx+v.w)-Math.max(m.cx,v.cx)+h,M=Math.min(m.cy+m.h,v.cy+v.h)-Math.max(m.cy,v.cy)+h;if(S>0&&M>0){const w=M*.55;m.cy<=v.cy?(m.cy=Math.max(n,m.cy-w),v.cy=Math.min(Math.max(n,s-v.h-n),v.cy+w)):(v.cy=Math.max(n,v.cy-w),m.cy=Math.min(Math.max(n,s-m.h-n),m.cy+w))}}return c.map(d=>({id:d.anchor.id,anchorX:d.proj.x,anchorY:d.proj.y,cardX:d.cx,cardY:d.cy,widthPx:d.w,heightPx:d.h,role:d.role,title:d.anchor.title,subtitle:d.anchor.subtitle,badge:d.anchor.badge}))}}function Yt(i,e=.28){const t=i.getAttribute("position"),o=i.getAttribute("normal");if(!t||!o)return i;const a=new Float32Array(t.count*2);for(let s=0;s<t.count;s++){const n=t.getX(s),l=t.getY(s),r=t.getZ(s),c=Math.abs(o.getX(s)),h=Math.abs(o.getY(s)),d=Math.abs(o.getZ(s));h>=c&&h>=d?(a[s*2]=n*e+.5,a[s*2+1]=r*e+.5):c>=h&&c>=d?(a[s*2]=r*e+.5,a[s*2+1]=l*e+.5):(a[s*2]=n*e+.5,a[s*2+1]=l*e+.5)}return i.setAttribute("uv",new Hs(a,2)),i}function Ee(i,e,t,o=.24,a=.05){const s=i*.5,n=e*.5,l=Math.min(o,s*.35,n*.35),r=new io;r.moveTo(-s+l,-n),r.lineTo(s-l,-n),r.lineTo(s,-n+l),r.lineTo(s,n-l),r.lineTo(s-l,n),r.lineTo(-s+l,n),r.lineTo(-s,n-l),r.lineTo(-s,-n+l),r.closePath();const c=new ro(r,{depth:t,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:2,curveSegments:4});return c.rotateX(-Math.PI/2),c.computeVertexNormals(),Yt(c,.34)}function Fa(i=96,e=68){const t=new xt(ze,xe,i,e);t.rotateX(-Math.PI/2);const o=t.getAttribute("position");for(let a=0;a<o.count;a++){const s=o.getX(a),n=o.getZ(a);o.setY(a,ke(s,n))}return o.needsUpdate=!0,t.computeVertexNormals(),t}function Na(i=96,e=68){const t=ze*.5,o=xe*.5,a=-je,s=[],n=[],l=[],r=[],c=(u,p,m)=>{const v=s.length/3,S=4;for(let w=0;w<=S;w++){const b=w/S;for(let y=0;y<=u;y++){const g=y/u,[k,C]=p(g),G=ke(k,C),T=G+(a-G)*b;s.push(k,T,C),n.push(m[0],m[1],m[2]),l.push(g,1-b)}}const M=u+1;for(let w=0;w<S;w++)for(let b=0;b<u;b++){const y=v+w*M+b,g=y+1,k=y+M,C=k+1;r.push(y,k,g,g,k,C)}};c(i,u=>[-t+u*ze,o],[0,0,1]),c(e,u=>[t,o-u*xe],[1,0,0]),c(i,u=>[t-u*ze,-o],[0,0,-1]),c(e,u=>[-t,-o+u*xe],[-1,0,0]);const h=s.length/3;s.push(-t,a,-o,t,a,-o,t,a,o,-t,a,o);for(let u=0;u<4;u++)n.push(0,-1,0);l.push(0,0,1,0,1,1,0,1),r.push(h,h+1,h+2,h,h+2,h+3);const d=new no;return d.setAttribute("position",new rt(s,3)),d.setAttribute("normal",new rt(n,3)),d.setAttribute("uv",new rt(l,2)),d.setIndex(r),d}function _a(){const t=[],o=[],a=[];for(let l=0;l<=20;l++){const r=l/20,c=58+r*124;for(let h=0;h<=84;h++){const d=h/84,u=-Math.PI*.36+d*Math.PI*1.56,p=-Math.cos(u)*c-10,m=-Math.sin(u)*c-12,v=Math.sin(r*Math.PI),S=Math.sin(d*Math.PI),M=Math.pow(Math.sin(d*16+.6)*.5+.5,1.35),w=Math.cos(d*31-r*4.5)*.5+.5,b=Math.sin(d*9-.4)*.5+.5,y=-2.6+v*S*(5.2+M*7.8+w*3.6+b*2.8);t.push(p,y,m),o.push(d*4,r*2)}}const s=85;for(let l=0;l<20;l++)for(let r=0;r<84;r++){const c=l*s+r,h=c+1,d=c+s,u=d+1;a.push(c,d,h,h,d,u)}const n=new no;return n.setAttribute("position",new rt(t,3)),n.setAttribute("uv",new rt(o,2)),n.setIndex(a),n.computeVertexNormals(),n}function Oa(i=.02,e=36){const t=ze*.5,o=xe*.5+.03,a=14.5,s=t,n=[],l=[],r=[],c=[];for(let d=0;d<=e;d++){const u=d/e,p=a+u*(s-a),m=Math.min(i-.01,ke(p,o-.03)),v=Math.max(m,i);n.push(p,m,o),l.push(0,0,1),r.push(u,0),n.push(p,v,o),l.push(0,0,1),r.push(u,1)}for(let d=0;d<e;d++){const u=d*2,p=u+1,m=u+2,v=u+3;c.push(u,m,p,p,m,v)}const h=new no;return h.setAttribute("position",new rt(n,3)),h.setAttribute("normal",new rt(l,3)),h.setAttribute("uv",new rt(r,2)),h.setIndex(c),h}function Va(){const i=[{y:.48,r:.74,h:.88,lobes:6,ox:.02,oz:-.02,ao:.56},{y:.98,r:.63,h:.84,lobes:6,ox:-.03,oz:.03,ao:.68},{y:1.46,r:.5,h:.78,lobes:5,ox:.04,oz:.01,ao:.8},{y:1.9,r:.37,h:.7,lobes:5,ox:-.02,oz:-.03,ao:.91},{y:2.28,r:.22,h:.58,lobes:4,ox:.01,oz:.02,ao:1}],e=[],t=[],o=[],a=new Z,s=new Z,n=new Z,l=new Z,r=new Z,c=new Z,h=new Z;for(let u=0;u<i.length;u++){const p=i[u],m=p.lobes*2,v=[],S=[],M=[],w=[];for(let y=0;y<m;y++){const g=y%2===1,k=(u*31+y*17+7)*1103515245>>>16&255,C=.84+k/255*.3,G=y/m*Math.PI*2+u*.82,T=p.r*(g?.62:1)*C,x=g?.14:-.08*(k/255);v.push(p.ox+Math.cos(G)*T),S.push(p.y+x),M.push(p.oz+Math.sin(G)*T),w.push(g?p.ao*.82:p.ao)}const b=(y,g,k)=>{h.set(y,(g-1.3)*.45+.55,k).normalize().lerp(c,.38).normalize(),t.push(h.x,h.y,h.z)};for(let y=0;y<m;y++){const g=(y+1)%m;a.set(p.ox*.6,p.y+p.h,p.oz*.6),s.set(v[g],S[g],M[g]),n.set(v[y],S[y],M[y]),l.subVectors(s,a),r.subVectors(n,a),c.crossVectors(l,r).normalize(),e.push(a.x,a.y,a.z,s.x,s.y,s.z,n.x,n.y,n.z),b(a.x,a.y,a.z),b(s.x,s.y,s.z),b(n.x,n.y,n.z);const k=Math.min(1.06,p.ao*1.05);o.push(k*.96,k,k*.94,w[g]*.94,w[g],w[g]*.92,w[y]*.94,w[y],w[y]*.92)}}const d=new no;return d.setAttribute("position",new rt(e,3)),d.setAttribute("normal",new rt(t,3)),d.setAttribute("color",new rt(o,3)),d}function Ua(){const i=new zs(1,2),e=i.getAttribute("position");for(let t=0;t<e.count;t++){const o=e.getX(t),a=e.getY(t),s=e.getZ(t),n=1+.14*Math.sin(o*3.1+s*2.4)+.09*Math.cos(a*4.2-o*2.7);e.setXYZ(t,o*n*1.15,a*n*.68,s*n*.96)}return e.needsUpdate=!0,i.computeVertexNormals(),Yt(i,.42)}function Xa(){const i=new io;i.moveTo(-.18,-.95),i.lineTo(.18,-.95),i.lineTo(.18,.25),i.lineTo(.46,.25),i.lineTo(0,1),i.lineTo(-.46,.25),i.lineTo(-.18,.25),i.closePath();const e=new ro(i,{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});return e.computeVertexNormals(),Yt(e,.5)}function Za(){const i=new io;i.moveTo(-1.55,-.38),i.quadraticCurveTo(-.35,-.48,.82,-.38),i.quadraticCurveTo(1.42,-.24,1.82,0),i.quadraticCurveTo(1.42,.24,.82,.38),i.quadraticCurveTo(-.35,.48,-1.55,.38),i.lineTo(-1.62,.24),i.lineTo(-1.62,-.24),i.closePath();const e=new ro(i,{depth:.36,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:2,curveSegments:8});e.rotateX(-Math.PI/2);const t=e.getAttribute("position");for(let o=0;o<t.count;o++){const a=t.getX(o),s=t.getY(o),n=t.getZ(o),l=a>.3?Math.pow((a-.3)/1.52,1.5)*.18:0,r=s<.14?.72+s/.14*.28:1;t.setXYZ(o,a,s+l,n*r)}return e.computeVertexNormals(),Yt(e,.5)}function ns(i,e,t,o){const a=new de,s=i.track(Ee(4.45,4.45,.34,.32,.03));a.add(new f(s,e));const n=i.track(Ee(2.65,2.65,.78,.24,.03)),l=new f(n,t);l.position.y=.34,l.castShadow=!0,a.add(l);const r=i.track(Ee(3.25,3.25,.14,.28,.02)),c=new f(r,e);c.position.y=1.12,a.add(c);const h=i.track(new U(.045,.1,2.2,10)),d=new f(h,t);d.position.set(.58,2.2,-.45),a.add(d);const u=i.track(new Re(.16,12,10)),p=i.track(new ge({color:o,toneMapped:!1})),m=new f(u,p);return m.position.set(.58,3.35,-.45),a.add(m),a}function Ka(i,e,t,o){const a=new so,s=new Z,n=new Go,l=new Z,r=new ms,c=[[-2.4,-14.8,3.4,2.6,4.4],[2.4,-15.4,3.8,2.8,5.2],[7.6,-15.6,3.2,2.6,4],[12.2,-14.2,3,2.4,3],[-6.6,-10.4,3.2,2.5,3],[-1.8,-9.2,3.6,2.8,4.6],[-6.8,-4.6,3,2.4,2.8],[-2,-3.4,3.4,2.6,3.8],[-6.6,1.4,3,2.6,2.6],[-1.6,2.6,3.2,2.6,3.5],[-5.8,7.6,3.2,2.4,2.5],[-1.4,8.8,3,2.4,3],[-5.2,-16.8,3.2,2.4,2.9],[.4,-18.2,3.4,2.4,3.2],[5.8,-18.8,3.6,2.4,3.4],[10.8,-18.2,3,2.2,2.5],[-9,-11.4,2.6,2.4,2.2],[-8.8,-1.8,2.6,2.2,2.2]],h=e.track(new D(1,1,1)),d=e.track(Ee(1,1,.24,.14,.02)),u=new Me(h,o.cityGlassMat,c.length),p=new Me(h,o.travertineMat,c.length),m=new Me(d,o.titaniumMat,c.length);u.castShadow=!0,u.receiveShadow=!0,p.receiveShadow=!0;for(let N=0;N<c.length;N++){const[ee,pe,le,Ue,A]=c[N],q=ke(ee,pe);s.set(ee,q+.34,pe),n.identity(),l.set(le*1.08,.72,Ue*1.08),a.compose(s,n,l),p.setMatrixAt(N,a),s.set(ee,q+.7+A*.5,pe),l.set(le,A,Ue),a.compose(s,n,l),u.setMatrixAt(N,a),s.set(ee,q+.7+A,pe),l.set(le*.94,1,Ue*.94),a.compose(s,n,l),m.setMatrixAt(N,a)}p.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,i.add(p,u,m);const v=-2.2,S=13.8,M=ke(v,S),w=new de;w.position.set(v,M,S);const b=new f(e.track(Ee(4.2,3.2,.55,.35,.04)),o.travertineMat);b.receiveShadow=!0,w.add(b);const y=new f(e.track(new U(1.05,1.18,.95,20)),o.concreteMat);y.position.set(-.4,.98,0),y.castShadow=!0,w.add(y);const g=new f(e.track(new Re(1.02,20,12,0,Math.PI*2,0,Math.PI*.52)),o.titaniumMat);g.position.set(-.4,1.44,0),g.castShadow=!0,w.add(g);const k=new f(e.track(new U(.05,.09,2.2,10)),o.titaniumMat);k.position.set(1.2,1.55,-.35),w.add(k);const C=new f(e.track(new Re(.14,10,8)),e.track(new ge({color:"#38bdf8",toneMapped:!1})));C.position.set(1.2,2.7,-.35),w.add(C),i.add(w);const G=36,T=new io,x=-xe*.5,L=xe*.5,H=N=>Kt+Math.sin(N*.14+.4)*1.4+Math.cos(N*.08-.9)*.8;for(let N=0;N<=G;N++){const ee=x+N/G*(L-x),pe=H(ee)+.15;N===0?T.moveTo(pe,-ee):T.lineTo(pe,-ee)}for(let N=G;N>=0;N--){const ee=x+N/G*(L-x),pe=H(ee)-1.35;T.lineTo(pe,-ee)}T.closePath();const F=e.track(Yt(new ro(T,{depth:1.42,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1}).rotateX(-Math.PI/2),.24)),E=new f(F,o.concreteMat);E.position.y=-.18,E.receiveShadow=!0,i.add(E);const K=new de;K.position.set(0,0,-15.6),i.add(K);const oe=e.track(new D(34,.48,2.35)),ne=new f(oe,o.bridgeDeckMat);ne.position.set(27.5,3.1,0),ne.castShadow=!0,ne.receiveShadow=!0,K.add(ne);const fe=new Me(h,o.concreteMat,12),Ce=[21.5,33.5];let Te=0;for(const N of Ce){s.set(N,.35,0),n.identity(),l.set(1.6,1.4,3.8),a.compose(s,n,l),fe.setMatrixAt(Te++,a);for(const ee of[-1.25,1.25])s.set(N,5.4,ee),l.set(.62,10.6,.56),a.compose(s,n,l),fe.setMatrixAt(Te++,a);for(const ee of[3.1,8.2,10.2])s.set(N,ee,0),l.set(.55,.46,2.8),a.compose(s,n,l),fe.setMatrixAt(Te++,a)}fe.instanceMatrix.needsUpdate=!0,fe.castShadow=!0,K.add(fe);const Ae=e.track(new U(.032,.032,1,5)),ce=new Me(Ae,o.titaniumMat,32),We=new Z(0,1,0),Se=new Z,Y=new Z,X=new Z,j=new Z;let Qe=0;for(const N of Ce)for(const ee of[-1.18,1.18])for(const pe of[-1,1])for(let le=1;le<=4;le++){Se.set(N,5.8+le*1.12,ee),Y.set(N+pe*(1.6+le*1.45),3.3,ee),X.subVectors(Y,Se);const Ue=X.length();j.addVectors(Se,Y).multiplyScalar(.5),n.setFromUnitVectors(We,X.normalize()),l.set(1,Ue,1),a.compose(j,n,l),ce.setMatrixAt(Qe++,a)}ce.instanceMatrix.needsUpdate=!0,K.add(ce);const ue=78,Pe=e.track(new U(.065,.135,1.05,7));Pe.translate(0,.44,0);const ye=e.track(new B({color:"#4a3525",roughness:.92,metalness:.02})),we=e.track(Va()),O=e.track(new B({color:"#ffffff",vertexColors:!0,roughness:.84,metalness:.02})),z=new Me(Pe,ye,ue),$=new Me(we,O,ue);$.castShadow=!t;let V=0,he=1337;const se=()=>(he=he*1664525+1013904223>>>0,he/4294967296),Ye=new I;let Be=0;for(;V<ue&&Be<900;){Be++;const N=-ze*.45+se()*21,ee=(se()-.5)*(xe*.86);if(Math.hypot(N+12,ee-2)<3.6||Math.abs(ee-18.2)<2.8&&N>-17.5)continue;const pe=ke(N,ee);if(pe<1.38)continue;const le=.72+se()*.58,Ue=(se()-.5)*.09,A=(se()-.5)*.09;r.set(Ue,se()*Math.PI*2,A),n.setFromEuler(r),l.set(le,le*(.92+se()*.2),le),s.set(N,pe-.08*le,ee),a.compose(s,n,l),z.setMatrixAt(V,a),$.setMatrixAt(V,a),Ye.setHSL(.31+(se()-.5)*.05,.36,.24+se()*.11),$.setColorAt(V,Ye),V++}z.count=V,$.count=V,z.instanceMatrix.needsUpdate=!0,$.instanceMatrix.needsUpdate=!0,$.instanceColor&&($.instanceColor.needsUpdate=!0),i.add(z,$);const Ge=22,Ne=e.track(Ua()),pt=e.track(new B({color:"#8f8b80",roughness:.86,metalness:.05})),_e=new Me(Ne,pt,Ge);let Oe=0,Ve=0;for(;Oe<Ge&&Ve<300;){Ve++;const N=-ze*.44+se()*19.5,ee=(se()-.5)*(xe*.84);if(Math.abs(ee-18.2)<2.8&&N>-17.5)continue;const pe=ke(N,ee);if(pe<1.65)continue;const le=.48+se()*.65;r.set((se()-.5)*.35,se()*Math.PI*2,(se()-.5)*.35),n.setFromEuler(r),l.set(le*(.9+se()*.35),le*.72,le*(.85+se()*.35)),s.set(N,pe-.14*le,ee),a.compose(s,n,l),_e.setMatrixAt(Oe++,a)}_e.count=Oe,_e.instanceMatrix.needsUpdate=!0,i.add(_e);const Je=e.track(Za()),kt=e.track(Ee(1.06,.56,.28,.14,.03)),Le=e.track(Ee(.68,.48,.26,.12,.02)),Mt=e.track(new U(.024,.028,.68,6)),at=e.track(new D(.1,.06,.44)),be=e.track(new U(.055,.055,.36,8));be.rotateZ(Math.PI/2);const Fe=e.track(new B({color:"#f1f5f9",roughness:.32,metalness:.22})),nt=e.track(new B({color:"#0f766e",roughness:.34,metalness:.42})),lt=e.track(new B({color:"#0f172a",roughness:.18,metalness:.65})),Lt=e.track(new B({color:"#f97316",roughness:.36,metalness:.28})),Gt=()=>{const N=new de,ee=new f(Je,Fe);ee.position.y=-.06,ee.userData.ignoreSightline=!0,N.add(ee);const pe=new f(kt,nt);pe.position.set(-.08,.32,0),pe.userData.ignoreSightline=!0,N.add(pe);const le=new f(Le,lt);le.position.set(.1,.58,0),le.rotation.z=-.08,le.userData.ignoreSightline=!0,N.add(le);const Ue=new f(Mt,o.titaniumMat);Ue.position.set(.08,1.02,0),Ue.scale.set(.85,.72,.85),Ue.userData.ignoreSightline=!0,N.add(Ue);const A=new f(at,Fe);A.position.set(.08,1.28,0),A.userData.ignoreSightline=!0,N.add(A);for(const q of[-1,1]){const _=new f(Mt,o.titaniumMat);_.position.set(-1.26,.56,q*.22),_.rotation.set(q*-.18,0,.28),_.userData.ignoreSightline=!0,N.add(_);const ae=new f(be,Lt);ae.position.set(-1.02,.42,q*.2),ae.userData.ignoreSightline=!0,N.add(ae)}return N},Dt=Gt(),jt=Gt();return i.add(Dt,jt),{boatGroupA:Dt,boatGroupB:jt}}const ao={dawn:6.2,coastal:15.5,golden:17.25,night:20.5},Ft={basin:{pos:[28.5,11.4,41.2],target:[-.2,2,-1.5]},fault:{pos:[-14,2.8,52],target:[-12,-6.2,16]},lrb:{pos:[20.2,4.4,3],target:[8.4,2.2,-3.5]},aerial:{pos:[2,48,32],target:[.5,.5,-1]}},tt=8.4,Ot=5.4,Vt=-4.2,Tt=(Ot+Vt)*.5,St=24,wo=2,Ya=[[-2.08,-2.08],[2.08,-2.08],[2.08,2.08],[-2.08,2.08]];class ja{scene;skyPmrem;calloutManager=new Ba;renderer;sunLight;moonLight;hemiLight;fog;skyMat;waterMat;bayCutMat;wavefieldMat;strataMat;headlandMat;fixedGlassMat;lrbGlassMat;cityGlassMat;faultSlipMat;fixedShearSheathMat;lrbStatusSheathMat;crustPickMeshes=[];faultPickMeshes=[];fixedTowerPickMeshes=[];lrbTowerPickMeshes=[];faultGroup;faultPlaneMesh;hypocenterHalo;epicenterBeaconGroup;slipChevronA;slipChevronB;pWaveCutawayShell;sWaveCutawayShell;pWaveShellMat;sWaveShellMat;pRayMat;sRayMat;pRayTube=null;sRayTube=null;rayPathGroup;lastRaySignature="";fixedFloorSlabs;fixedGlassShafts;fixedCornerMullions;fixedCrownGroup;fixedShearSheath;driftGaugeBars;driftGaugeMast;tmpColor=new I;lrbSuperRoot;lrbFloorSlabs;lrbGlassShafts;lrbCornerMullions;lrbCrownGroup;lrbStatusSheath;lrbElastomerStacks;lrbLeadCollars;lrbTopFlanges;boatGroupA;boatGroupB;livingActors;towerMetaScratch;lastAtmosphere;lastSyncSignature="";activeStories=10;storyStepH=.56;epiWorldX=-11.4;epiWorldZ=1.6;hypDepthWorld=5.4;stationWorldX=tt;stationWorldZ=Tt;vpWorld=2.35;vsWorld=1.38;pArrivalS=6.64;sArrivalS=11.39;fixedPeakDriftPct=1.44;isolatedPeakDriftPct=.4;isolatorDispCm=24;currentElapsedS=13.8;currentOverlay="wavefield";lastTimeHours=ao.coastal;hoveredId=null;selectedId=null;tmpMat4=new so;tmpPos=new Z;tmpQuat=new Go;tmpScale=new Z;tmpEuler=new ms;boatTuples=[[25.5,4,-Math.PI*.5,.72],[29.5,-10.5,Math.PI*.42,.65]];calloutAnchors=[];isDisposed=!1;constructor(e,t,o){this.renderer=e,this.scene=new Ao,this.fog=new cs("#dde4e8",46e-5),this.scene.fog=this.fog,this.skyPmrem=new Xs(e,"vernal"),t.track(this.skyPmrem),this.sunLight=new Vo("#ffebd2",3.45),this.sunLight.castShadow=!0;const a=go(o?512:1024,o?"balanced-swiftshader":"high-gpu");this.sunLight.shadow.mapSize.set(a,a),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=220;const s=38;this.sunLight.shadow.camera.left=-s,this.sunLight.shadow.camera.right=s,this.sunLight.shadow.camera.top=s,this.sunLight.shadow.camera.bottom=-s,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.moonLight=new Vo("#9bb8eb",.15),this.moonLight.castShadow=!1,this.scene.add(this.moonLight),this.hemiLight=new Bs("#b6c8de","#63584b",.96),this.scene.add(this.hemiLight);const n=o?1:4,l=$s({size:256,seed:207,repeatX:2,repeatY:2,normalStrength:.56,registry:t}),r=js({size:256,seed:109,repeatX:2,repeatY:2,normalStrength:.52,registry:t}),c=po({size:256,seed:311,preset:"brushed-titanium",repeatX:2,repeatY:2,normalStrength:.48,registry:t}),h=po({size:256,seed:319,preset:"fluted-bronze",flutedRibs:0,repeatX:2,repeatY:2,normalStrength:.52,registry:t}),d=po({size:256,seed:327,preset:"anodized-obsidian",repeatX:2,repeatY:2,normalStrength:.45,registry:t}),u=qs({size:256,seed:411,cols:4,rows:4,normalStrength:.58,registry:t});for(const be of[l,r,c,h,d,u])for(const Fe of[be.map,be.normalMap,be.roughnessMap,be.metalnessMap])Fe&&(Fe.anisotropy=n);const p=t.track(new B({map:l.map,normalMap:l.normalMap,normalScale:new qe(.22,.22),roughnessMap:l.roughnessMap,roughness:.82,metalness:.06})),m=t.track(new B({map:r.map,normalMap:r.normalMap,normalScale:new qe(.2,.2),roughnessMap:r.roughnessMap,roughness:.68,metalness:.04})),v=t.track(new B({map:c.map,normalMap:c.normalMap,normalScale:new qe(.16,.16),roughnessMap:c.roughnessMap,metalnessMap:c.metalnessMap,roughness:.34,metalness:.86})),S=t.track(new B({map:h.map,normalMap:h.normalMap,normalScale:new qe(.18,.18),roughnessMap:h.roughnessMap,metalnessMap:h.metalnessMap,roughness:.36,metalness:.82})),M=t.track(new B({map:d.map,normalMap:d.normalMap,normalScale:new qe(.22,.22),roughnessMap:d.roughnessMap,roughness:.62,metalness:.24,color:"#20262f"})),w=t.track(new B({color:"#10b981",emissive:"#059669",emissiveIntensity:.55,roughness:.28,metalness:.78})),b=t.track(new B({map:u.map,normalMap:u.normalMap,normalScale:new qe(.18,.18),roughnessMap:u.roughnessMap,color:"#c9d2d8",roughness:.62,metalness:.18})),{terrainDataTex:y,headlandDataTex:g}=ha(256,t);this.skyMat=t.track(sa(.52));const k=new f(t.track(new Re(340,24,14)),this.skyMat);k.userData.isSkyDome=!0,this.scene.add(k);const C=t.track(new xt(420,420,40,40));C.rotateX(-Math.PI/2),this.waterMat=t.track(ea({waveScale:.22,waveSpeed:.85,shorelineZ:-9999,shorelineWidth:1,reflectors:[{x:tt,z:Ot,width:3.8,heightWeight:1.9,colorHex:"#ffd79a"},{x:tt,z:Vt,width:3.8,heightWeight:1.9,colorHex:"#8cece0"},{x:21.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:33.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:1.5,z:-11,width:4.5,heightWeight:1.1,colorHex:"#ffc57a"},{x:2,z:7.5,width:4.5,heightWeight:1,colorHex:"#ffbe70"}]}));const G=new f(C,this.waterMat);G.position.set(224,.02,-188),this.scene.add(G),this.bayCutMat=t.track(xa());const T=new f(t.track(Oa(.02,36)),this.bayCutMat);this.scene.add(T);const x=new f(t.track(Ee(ze+1.4,xe+1.4,.85,.45,.06)),M);x.position.set(0,-je-.88,0),this.scene.add(x),this.headlandMat=t.track(ba(g)),this.scene.add(new f(t.track(_a()),this.headlandMat)),this.wavefieldMat=t.track(pa(y));const L=new f(t.track(Fa(96,68)),this.wavefieldMat);L.receiveShadow=!0,this.scene.add(L),this.crustPickMeshes.push(L),this.strataMat=t.track(va());const H=new f(t.track(Na(96,68)),this.strataMat);this.scene.add(H),this.faultPickMeshes.push(H);const F=t.track(new D(1,1,1)),E=new Me(F,S,8),K=ze*.5+.14,oe=xe*.5+.14,ne=-je-.12,fe=[[0,ne,oe,ze+.56,.34,.32],[0,ne,-oe,ze+.56,.34,.32],[K,ne,0,.32,.34,xe+.56],[-K,ne,0,.32,.34,xe+.56],[-K,-je*.45,oe,.34,je*1.04,.34],[K,-je*.45,oe,.34,je*1.04,.34],[-K,-je*.45,-oe,.34,je*1.04,.34],[K,-je*.45,-oe,.34,je*1.04,.34]];for(let be=0;be<fe.length;be++){const[Fe,nt,lt,Lt,Gt,Dt]=fe[be];this.tmpPos.set(Fe,nt,lt),this.tmpQuat.identity(),this.tmpScale.set(Lt,Gt,Dt),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),E.setMatrixAt(be,this.tmpMat4)}E.instanceMatrix.needsUpdate=!0,this.scene.add(E),this.faultGroup=new de,this.scene.add(this.faultGroup),this.faultSlipMat=t.track(fo({mode:"von-mises-fea",primaryColorHex:"#f97316",accentColorHex:"#ef4444",opacity:.72,stressScale:1,additive:!1})),this.faultPlaneMesh=new f(t.track(new xt(14,14,16,12)),this.faultSlipMat),this.faultGroup.add(this.faultPlaneMesh),this.faultPickMeshes.push(this.faultPlaneMesh);const Ce=new f(t.track(new Re(.85,20,14)),t.track(new ge({color:"#ffedd5",toneMapped:!1})));this.faultGroup.add(Ce),this.hypocenterHalo=new f(t.track(new Re(1.75,20,14)),t.track(new ge({color:"#f97316",transparent:!0,opacity:.38,depthWrite:!1,blending:wt}))),this.faultGroup.add(this.hypocenterHalo);const Te=t.track(Xa()),Ae=t.track(new B({color:"#f59e0b",emissive:"#ea580c",emissiveIntensity:.65,roughness:.28,metalness:.72}));this.slipChevronA=new f(Te,Ae),this.slipChevronB=new f(Te,Ae),this.scene.add(this.slipChevronA,this.slipChevronB);const ce=(be,Fe)=>{const nt=new st({transparent:!0,depthWrite:!1,side:Ke,blending:wt,uniforms:{uColor:{value:new I(be)},uOpacity:{value:Fe},uHalfBounds:{value:new Z(ze*.498,je-.15,xe*.498)}},vertexShader:`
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
        `});return nt.userData.tvtCustomShader="SubterraneanWaveShellGLSL",t.track(nt)},We=t.track(new Re(1,28,18));this.pWaveShellMat=ce("#06b6d4",.42),this.sWaveShellMat=ce("#f59e0b",.48),this.pWaveCutawayShell=new f(We,this.pWaveShellMat),this.sWaveCutawayShell=new f(We,this.sWaveShellMat),this.pWaveCutawayShell.renderOrder=3,this.sWaveCutawayShell.renderOrder=4,this.scene.add(this.pWaveCutawayShell,this.sWaveCutawayShell),this.epicenterBeaconGroup=new de;const Se=t.track(new $e(.95,.1,10,28));Se.rotateX(Math.PI/2);const Y=t.track(new B({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.72,roughness:.25,metalness:.7})),X=new f(Se,Y);X.position.y=.12,this.epicenterBeaconGroup.add(X);const j=new f(t.track(new U(.11,.18,1.35,10)),v);j.position.y=.68,j.castShadow=!0,this.epicenterBeaconGroup.add(j);const Qe=new f(t.track(new ps(.28,0)),Y);Qe.position.y=1.48,this.epicenterBeaconGroup.add(Qe),this.scene.add(this.epicenterBeaconGroup),this.rayPathGroup=new de,this.pRayMat=t.track(new ge({color:"#06b6d4",transparent:!0,opacity:.84})),this.sRayMat=t.track(new ge({color:"#f59e0b",transparent:!0,opacity:.88})),this.scene.add(this.rayPathGroup);const ue=ke(tt,Tt),Pe=new f(t.track(Ee(11.4,19.2,.92,.65,.06)),m);Pe.position.set(tt,ue-.62,Tt),Pe.receiveShadow=!0,this.scene.add(Pe);const ye=new f(t.track(Ee(2.2,1.8,.9,.2,.04)),p);ye.position.set(tt+3.6,ue+.3,Tt),ye.castShadow=!0,ye.receiveShadow=!0,this.scene.add(ye),this.fixedGlassMat=t.track(mo({gridCols:4,gridRows:1,roomDepth:.65,seed:73,occupancyRatio:.72,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#596978"})),this.lrbGlassMat=t.track(mo({gridCols:4,gridRows:1,roomDepth:.65,seed:137,occupancyRatio:.74,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#2f605a"})),this.cityGlassMat=t.track(mo({gridCols:3,gridRows:3,roomDepth:.62,seed:211,occupancyRatio:.58,mullionWidth:.065,transomWidth:.065,mullionColorHex:"#6c7e90"}));const we=t.track(Ee(4.56,4.56,.14,.34,.025)),O=t.track(new D(4.14,.56,4.14));O.computeBoundingSphere();const z=t.track(new D(.15,.68,.15)),$=t.track(new D(4.74,1,4.74)),V=new de;V.position.set(tt,ue+.3,Ot),this.scene.add(V);const he=new f(t.track(Ee(5.1,5.1,.62,.34,.05)),p);he.castShadow=!0,he.receiveShadow=!0,V.add(he);const se=new f(t.track(Ee(4.7,4.7,.11,.3,.02)),t.track(new B({color:"#e11d48",emissive:"#be123c",emissiveIntensity:.48,roughness:.32,metalness:.6})));se.position.y=.62,V.add(se),this.fixedFloorSlabs=new Me(we,p,St),this.fixedFloorSlabs.castShadow=!0,this.fixedFloorSlabs.receiveShadow=!0,V.add(this.fixedFloorSlabs),this.fixedGlassShafts=new Me(O,this.fixedGlassMat,St),this.fixedGlassShafts.castShadow=!0,V.add(this.fixedGlassShafts),this.fixedTowerPickMeshes.push(this.fixedGlassShafts),this.fixedCornerMullions=new Me(z,S,St*4),V.add(this.fixedCornerMullions),this.fixedCrownGroup=ns(t,p,v,"#e11d48"),V.add(this.fixedCrownGroup),this.fixedShearSheathMat=t.track(fo({mode:"von-mises-fea",primaryColorHex:"#f59e0b",accentColorHex:"#e11d48",opacity:0,stressScale:1,additive:!1})),this.fixedShearSheath=new f($,this.fixedShearSheathMat),this.fixedShearSheath.visible=!1,V.add(this.fixedShearSheath);const Ye=t.track(new U(.055,.075,1,8));Ye.translate(0,.5,0),this.driftGaugeMast=new f(Ye,v),this.driftGaugeMast.position.set(2.85,.65,2.35),this.driftGaugeMast.userData.ignoreSightline=!0,V.add(this.driftGaugeMast);const Be=t.track(new D(1,.11,.16));Be.translate(.5,0,0);const Ge=t.track(new B({color:"#ffffff",roughness:.28,metalness:.35,emissive:"#111827",emissiveIntensity:.22}));this.driftGaugeBars=new Me(Be,Ge,St),V.add(this.driftGaugeBars);const Ne=new de;Ne.position.set(tt,ue+.3,Vt),this.scene.add(Ne);const pt=new f(t.track(Ee(5.85,5.85,.24,.36,.04)),p);pt.receiveShadow=!0,Ne.add(pt);const _e=new f(t.track(new D(5.15,.14,5.15)),t.track(new B({color:"#141d26",roughness:.9,metalness:.1})));_e.position.y=.22,Ne.add(_e);const Oe=new f(t.track(Ee(5.6,5.6,.08,.34,.02)),v);Oe.position.y=.24,Ne.add(Oe);const Ve=new Me(t.track(new U(.46,.5,.14,16)),v,9);this.lrbElastomerStacks=new Me(t.track(new U(.38,.38,.84,16)),M,9),this.lrbElastomerStacks.castShadow=!0;const Je=t.track(new $e(.4,.06,10,20));Je.rotateX(Math.PI/2),this.lrbLeadCollars=new Me(Je,w,9),this.lrbTopFlanges=new Me(t.track(new U(.48,.46,.14,16)),v,9);let kt=0;for(const be of[-1.7,0,1.7])for(const Fe of[-1.7,0,1.7])this.tmpPos.set(be,.34,Fe),this.tmpQuat.identity(),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),Ve.setMatrixAt(kt++,this.tmpMat4);Ve.instanceMatrix.needsUpdate=!0,Ne.add(Ve,this.lrbElastomerStacks,this.lrbLeadCollars,this.lrbTopFlanges),this.lrbSuperRoot=new de,this.lrbSuperRoot.position.y=1.24,Ne.add(this.lrbSuperRoot);const Le=new f(t.track(Ee(4.85,4.85,.26,.34,.04)),p);Le.castShadow=!0,Le.receiveShadow=!0,this.lrbSuperRoot.add(Le);const Mt=new f(t.track(Ee(4.74,4.74,.11,.32,.02)),w);Mt.position.y=.26,this.lrbSuperRoot.add(Mt),this.lrbFloorSlabs=new Me(we,p,St),this.lrbFloorSlabs.castShadow=!0,this.lrbFloorSlabs.receiveShadow=!0,this.lrbSuperRoot.add(this.lrbFloorSlabs),this.lrbGlassShafts=new Me(O,this.lrbGlassMat,St),this.lrbGlassShafts.castShadow=!0,this.lrbSuperRoot.add(this.lrbGlassShafts),this.lrbTowerPickMeshes.push(this.lrbGlassShafts),this.lrbCornerMullions=new Me(z,v,St*4),this.lrbSuperRoot.add(this.lrbCornerMullions),this.lrbCrownGroup=ns(t,p,v,"#10b981"),this.lrbSuperRoot.add(this.lrbCrownGroup),this.lrbStatusSheathMat=t.track(fo({mode:"fresnel-barrier",primaryColorHex:"#0f766e",accentColorHex:"#34d399",opacity:0,additive:!1})),this.lrbStatusSheath=new f($,this.lrbStatusSheathMat),this.lrbStatusSheath.visible=!1,this.lrbSuperRoot.add(this.lrbStatusSheath);const at=Ka(this.scene,t,o,{concreteMat:p,travertineMat:m,titaniumMat:v,bridgeDeckMat:b,cityGlassMat:this.cityGlassMat});this.boatGroupA=at.boatGroupA,this.boatGroupB=at.boatGroupB,this.towerMetaScratch={stationBaseX:tt,towerFixedZ:Ot,towerLrbZ:Vt,plazaY:ue,activeStories:this.activeStories,storyStepH:this.storyStepH,fixedRoofDisp:0,lrbBearingDisp:0,lrbSuperDisp:0},this.livingActors=new Ha(this.scene,t,o,{concreteMat:p,travertineMat:m,titaniumMat:v,bronzeMat:S,leadCollarMat:w}),this.lastAtmosphere=this.applyAtmosphere(ao.coastal),this.updateTowerDeformation(0,0)}rebuildSeismicRayPaths(){const e=`${this.epiWorldX.toFixed(2)}|${this.hypDepthWorld.toFixed(2)}|${this.epiWorldZ.toFixed(2)}`;if(e===this.lastRaySignature)return;for(this.lastRaySignature=e;this.rayPathGroup.children.length>0;){const l=this.rayPathGroup.children[0];this.rayPathGroup.remove(l),l instanceof f&&l.geometry.dispose()}const t=new Z(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),o=ke(this.stationWorldX,this.stationWorldZ)+.35,a=new Z(this.stationWorldX,o,this.stationWorldZ),s=t.clone().lerp(a,.52);s.y-=1.35,this.pRayTube=new f(new Uo(new Xo(t,s,a),14,.085,6,!1),this.pRayMat),this.rayPathGroup.add(this.pRayTube);const n=t.clone().lerp(a,.48);n.y+=1.45,this.sRayTube=new f(new Uo(new Xo(t,n,a),14,.095,6,!1),this.sRayMat),this.rayPathGroup.add(this.sRayTube)}applyAtmosphere(e){const t=this.skyPmrem.applyToScene(this.scene,this.renderer,e,"vernal",{sunLight:this.sunLight,moonLight:this.moonLight,hemiLight:this.hemiLight,fog:this.fog,sunDistance:120});return this.lastAtmosphere=t,this.lastTimeHours=e,$o(this.skyMat,t,this.currentElapsedS),jo(this.waterMat,t,this.currentElapsedS,this.boatTuples),Bt(this.fixedGlassMat,t),Bt(this.lrbGlassMat,t),Bt(this.cityGlassMat,t),ga([this.wavefieldMat,this.strataMat,this.headlandMat,this.bayCutMat],t),t}setRuptureClock(e){this.isDisposed||(this.currentElapsedS=e,this.wavefieldMat.uniforms.uElapsed.value=e,this.strataMat.uniforms.uElapsed.value=e)}syncStateToScene(e){if(this.isDisposed)return;this.currentElapsedS=e.elapsedS,this.currentOverlay=e.overlayMode,this.hoveredId=e.hoveredTargetId,this.selectedId=e.selectedTargetId,Math.abs(e.timeOfDayHours-this.lastTimeHours)>.01&&this.applyAtmosphere(e.timeOfDayHours);const{input:t,rupture:o,eew:a,isolation:s}=e,n=[t.faultType,t.faultLengthKm,t.faultWidthKm,t.averageSlipM,t.focalDepthKm,t.epicentralDistanceKm,t.vs30Ms,t.stories,t.isolatorPeriodS,t.isolatorDampingRatio,e.overlayMode,o.momentMagnitude,o.pgaG,s.driftReductionPct].join("|");if(n!==this.lastSyncSignature){this.lastSyncSignature=n,this.activeStories=Math.max(3,Math.min(St,t.stories)),this.storyStepH=this.activeStories>16?.5:.68,this.pArrivalS=a.pArrivalS,this.sArrivalS=a.sArrivalS,this.fixedPeakDriftPct=s.fixedPeakDriftPct,this.isolatedPeakDriftPct=s.isolatedPeakDriftPct,this.isolatorDispCm=s.isolatorDisplacementCm;const l=Math.max(6.5,Math.min(34,t.epicentralDistanceKm/wo));this.epiWorldX=Math.max(-27,Math.min(2.5,this.stationWorldX-l*.96)),this.epiWorldZ=Math.max(-14,Math.min(16,Tt+l*.24)),this.hypDepthWorld=Math.max(2.6,Math.min(14.2,1.8+t.focalDepthKm*.24));const r=ke(this.stationWorldX,this.stationWorldZ),c=Math.hypot(this.stationWorldX-this.epiWorldX,r+this.hypDepthWorld,this.stationWorldZ-this.epiWorldZ);this.vpWorld=c/Math.max(a.pArrivalS,.5),this.vsWorld=c/Math.max(a.sArrivalS,.8);const d=(t.faultType==="reverse"?38:t.faultType==="normal"?56:74)*Math.PI/180,u=t.faultType==="reverse"?1.65:t.faultType==="normal"?-1.55:.52,p=Math.max(6.5,Math.min(18.5,t.faultLengthKm*.14)),m=Math.max(7,Math.min(14.5,t.faultWidthKm*.36));this.faultGroup.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ);const v=Math.min(m,Math.max(4.5,this.hypDepthWorld*1.4));this.faultPlaneMesh.scale.set(p/7,v/14,1),this.faultPlaneMesh.rotation.set(0,Math.PI*.5,Math.PI*.5-d),this.faultPlaneMesh.visible=e.overlayMode==="xray";const S=xe*.5+.06,M=Math.sin(d),w=Math.cos(d),b=-w,y=M,g=t.faultType==="normal"?-1:1,k=Math.atan2(y*g,b*g)-Math.PI*.5,C=k+Math.PI,G=Math.max(-je+3.2,Math.min(-3.2,-this.hypDepthWorld));this.slipChevronA.position.set(this.epiWorldX+M*1.45,G+w*1.45,S),this.slipChevronA.rotation.set(0,0,k),this.slipChevronB.position.set(this.epiWorldX-M*1.45,G-w*1.45,S),this.slipChevronB.rotation.set(0,0,C);const T=ke(this.epiWorldX,this.epiWorldZ),x=ke(this.epiWorldX+.4,this.epiWorldZ)-ke(this.epiWorldX-.4,this.epiWorldZ),L=ke(this.epiWorldX,this.epiWorldZ+.4)-ke(this.epiWorldX,this.epiWorldZ-.4);this.epicenterBeaconGroup.position.set(this.epiWorldX,T,this.epiWorldZ),this.tmpPos.set(-x,.8,-L).normalize(),this.epicenterBeaconGroup.quaternion.setFromUnitVectors(Fs.DEFAULT_UP,this.tmpPos);const H=this.wavefieldMat.uniforms;H.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),H.uStationXZ.value.set(this.stationWorldX,this.stationWorldZ),H.uVpWorld.value=this.vpWorld,H.uVsWorld.value=this.vsWorld,H.uWaveAmp.value=Math.min(1.15,Math.max(.28,o.pgaG*2.1)),H.uVs30Amp.value=o.siteAmplificationFactor,H.uMmiPeak.value=o.mmi,H.uFaultHalfLen.value=p,H.uOverlayMode.value=ca[e.overlayMode];const F=this.strataMat.uniforms;F.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),F.uVpWorld.value=this.vpWorld,F.uVsWorld.value=this.vsWorld,F.uFaultDipRad.value=d,F.uFaultThrow.value=u*Math.min(1.4,.55+t.averageSlipM*.14),F.uFaultHalfLen.value=p;const E=e.overlayMode==="xray";this.fixedShearSheath.visible=E,this.lrbStatusSheath.visible=E,this.rayPathGroup.visible=E,this.fixedShearSheathMat.uniforms.uStressScale.value=Math.min(1.2,s.fixedPeakDriftPct/1.8),this.fixedShearSheathMat.uniforms.uOpacity.value=E?.58:0,this.lrbStatusSheathMat.uniforms.uOpacity.value=E?.36:0,Bt(this.fixedGlassMat,this.lastAtmosphere,{tintHex:"#f43f5e",strength:E?.42:0}),Bt(this.lrbGlassMat,this.lastAtmosphere,{tintHex:"#10b981",strength:E?.32:0}),this.rebuildSeismicRayPaths();const K=ke(tt,Tt)+1.3+this.activeStories*this.storyStepH+1.8;this.calloutAnchors=[{id:"epicenter",worldPos:[this.epiWorldX,T+1.9,this.epiWorldZ],title:`Mw ${o.momentMagnitude.toFixed(2)} | ${t.faultType.replace("_","-").toUpperCase()}`,subtitle:`h=${t.focalDepthKm}km | R=${t.epicentralDistanceKm}km | ${o.stressDropMpa.toFixed(1)} MPa`,badge:`MMI ${o.mmiRoman}`,widthPx:232,heightPx:50},{id:"tower-fixed",worldPos:[tt,K,Ot],title:`Tower A: Fixed-Base (${this.activeStories}F)`,subtitle:`Drift ${s.fixedPeakDriftPct.toFixed(2)}% | ${s.fixedDamageState.replace("_"," ")}`,badge:`${s.fixedPeakRoofAccelG.toFixed(2)}g`,widthPx:232,heightPx:50},{id:"tower-lrb",worldPos:[tt,K,Vt],title:`Tower B: LRB Isolated (${this.activeStories}F)`,subtitle:`Drift ${s.isolatedPeakDriftPct.toFixed(2)}% (-${s.driftReductionPct.toFixed(1)}%) | Tb ${t.isolatorPeriodS.toFixed(2)}s`,badge:`-${s.driftReductionPct.toFixed(0)}%`,widthPx:244,heightPx:50}]}this.wavefieldMat.uniforms.uElapsed.value=e.elapsedS,this.strataMat.uniforms.uElapsed.value=e.elapsedS}updateFrame(e,t,o){if(this.isDisposed)return;this.currentElapsedS=t,this.wavefieldMat.uniforms.uElapsed.value=t,this.strataMat.uniforms.uElapsed.value=t;const a=e*.22,s=25.5+Math.sin(a)*2.4,n=4+Math.cos(a*.7)*5.2,l=Math.atan2(Math.cos(a)*2.4*.22,-Math.sin(a*.7)*5.2*.154);this.boatGroupA.position.set(s,.08+Math.sin(e*2.4)*.05,n),this.boatGroupA.rotation.set(Math.sin(e*1.9)*.03,l,0),this.boatTuples[0][0]=s,this.boatTuples[0][1]=n,this.boatTuples[0][2]=l;const r=e*.18+2.1,c=30+Math.cos(r)*2.8,h=-9+Math.sin(r*.8)*4.5,d=Math.atan2(-Math.sin(r)*2.8*.18,Math.cos(r*.8)*4.5*.144);this.boatGroupB.position.set(c,.08+Math.cos(e*2.1)*.05,h),this.boatGroupB.rotation.set(Math.cos(e*1.7)*.03,d,0),this.boatTuples[1][0]=c,this.boatTuples[1][1]=h,this.boatTuples[1][2]=d,$o(this.skyMat,this.lastAtmosphere,e),jo(this.waterMat,this.lastAtmosphere,e,this.boatTuples),this.bayCutMat.uniforms.uTime.value=e,vo(this.faultSlipMat,e),vo(this.fixedShearSheathMat,e),vo(this.lrbStatusSheathMat,e);const u=1+.18*Math.sin(e*5.4);this.hypocenterHalo.scale.set(u,u,u);const p=Math.max(.25,t*this.vpWorld),m=Math.max(.25,t*this.vsWorld);this.pWaveCutawayShell.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),this.sWaveCutawayShell.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),this.pWaveCutawayShell.visible=t>.12&&p<56,this.sWaveCutawayShell.visible=t>.12&&m<54,this.pWaveCutawayShell.visible&&(this.pWaveCutawayShell.scale.setScalar(p),this.pWaveShellMat.uniforms.uOpacity.value=.44*Math.max(.12,1-p/56)),this.sWaveCutawayShell.visible&&(this.sWaveCutawayShell.scale.setScalar(m),this.sWaveShellMat.uniforms.uOpacity.value=.5*Math.max(.14,1-m/54));let v=0,S=0,M=0;if(t>=this.pArrivalS){const w=t-this.pArrivalS,b=(1-Math.exp(-w*3.2))*Math.exp(-w*.26);v+=.12*b*Math.sin(w*14),M+=.04*b*Math.sin(w*8.5)}if(t>=this.sArrivalS){const w=t-this.sArrivalS,b=(1-Math.exp(-w*2.2))*Math.exp(-w*.09),y=Math.min(1.55,.28+this.fixedPeakDriftPct*.62),g=Math.min(.45,.06+this.isolatedPeakDriftPct*.42),k=Math.min(.42,.12+this.isolatorDispCm*.0085);v+=y*b*Math.sin(w*5.4),S+=k*b*Math.sin(w*2.35-.65),M+=g*b*Math.sin(w*2.35-.3)}this.updateTowerDeformation(v,S,M),o&&(this.towerMetaScratch.activeStories=this.activeStories,this.towerMetaScratch.storyStepH=this.storyStepH,this.towerMetaScratch.fixedRoofDisp=v,this.towerMetaScratch.lrbBearingDisp=S,this.towerMetaScratch.lrbSuperDisp=M,this.livingActors.update(e,o,this.towerMetaScratch))}updateTowerDeformation(e,t,o=0){const a=this.activeStories,s=this.storyStepH,n=.74,l=.38,r=s/.68;this.fixedFloorSlabs.count=a,this.fixedGlassShafts.count=a,this.fixedCornerMullions.count=a*4,this.driftGaugeBars.count=a,this.lrbFloorSlabs.count=a,this.lrbGlassShafts.count=a,this.lrbCornerMullions.count=a*4;let c=0,h=0;for(let m=0;m<a;m++){const v=(m+1)/a,S=Math.sin(.5*Math.PI*v),M=n+m*s,w=M+s*.5,b=e*S,y=Math.abs(b-h)/Math.max(.35,s);h=b;const g=Math.min(1,this.fixedPeakDriftPct*Math.cos(.45*Math.PI*(m/a))/1.85+y*.85),k=.32+g*1.15;this.tmpQuat.identity(),this.tmpPos.set(2.88,w,2.35),this.tmpScale.set(k,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.driftGaugeBars.setMatrixAt(m,this.tmpMat4),g<.42?this.tmpColor.setRGB(.06,.72,.5):g<.72?this.tmpColor.setRGB(.96,.62,.06):this.tmpColor.setRGB(.92,.14,.28),this.driftGaugeBars.setColorAt(m,this.tmpColor);const C=e*.22*Math.sin(v*Math.PI),G=-b*.045;this.tmpEuler.set(0,0,G),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(b,M,C),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedFloorSlabs.setMatrixAt(m,this.tmpMat4),this.tmpPos.set(b,w,C),this.tmpScale.set(1,r,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedGlassShafts.setMatrixAt(m,this.tmpMat4);const T=o*S,x=l+m*s,L=x+s*.5;this.tmpEuler.set(0,0,-T*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(T,x,0),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbFloorSlabs.setMatrixAt(m,this.tmpMat4),this.tmpPos.set(T,L,0),this.tmpScale.set(1,r,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbGlassShafts.setMatrixAt(m,this.tmpMat4);for(let H=0;H<4;H++){const[F,E]=Ya[H];this.tmpEuler.set(0,0,G),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(b+F,w,C+E),this.tmpScale.set(1,r,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedCornerMullions.setMatrixAt(c,this.tmpMat4),this.tmpEuler.set(0,0,-T*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(T+F,L,E),this.tmpScale.set(1,r,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbCornerMullions.setMatrixAt(c,this.tmpMat4),c++}}this.fixedFloorSlabs.instanceMatrix.needsUpdate=!0,this.fixedGlassShafts.instanceMatrix.needsUpdate=!0,this.fixedCornerMullions.instanceMatrix.needsUpdate=!0,this.driftGaugeBars.instanceMatrix.needsUpdate=!0,this.driftGaugeBars.instanceColor&&(this.driftGaugeBars.instanceColor.needsUpdate=!0),this.lrbFloorSlabs.instanceMatrix.needsUpdate=!0,this.lrbGlassShafts.instanceMatrix.needsUpdate=!0,this.lrbCornerMullions.instanceMatrix.needsUpdate=!0;const d=a*s;this.driftGaugeMast.scale.set(1,d+.35,1),this.fixedCrownGroup.position.set(e,n+d,e*.14),this.fixedCrownGroup.rotation.set(0,0,-e*.045),this.lrbCrownGroup.position.set(o,l+d,0),this.lrbCrownGroup.rotation.set(0,0,-o*.02),this.fixedShearSheath.position.set(e*.5,n+d*.5,0),this.fixedShearSheath.scale.set(1,d+.2,1),this.fixedShearSheath.rotation.set(0,0,-e*.035),this.lrbStatusSheath.position.set(o*.5,l+d*.5,0),this.lrbStatusSheath.scale.set(1,d+.2,1),this.lrbSuperRoot.position.set(t,1.24,t*.2);const u=-Math.atan2(t,.84);let p=0;for(const m of[-1.7,0,1.7])for(const v of[-1.7,0,1.7])this.tmpPos.set(m+t*.5,.78,v+t*.1),this.tmpEuler.set(0,0,u),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbElastomerStacks.setMatrixAt(p,this.tmpMat4),this.tmpPos.set(m+t*.5,.78,v+t*.1),this.tmpQuat.identity(),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbLeadCollars.setMatrixAt(p,this.tmpMat4),this.tmpPos.set(m+t,1.2,v+t*.2),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbTopFlanges.setMatrixAt(p,this.tmpMat4),p++;this.lrbElastomerStacks.instanceMatrix.needsUpdate=!0,this.lrbLeadCollars.instanceMatrix.needsUpdate=!0,this.lrbTopFlanges.instanceMatrix.needsUpdate=!0}pickSceneAtNdc(e,t,o,a,s=!0){a.vec2A.set(e,t),a.raycaster.setFromCamera(a.vec2A,o);const n=a.raycaster.intersectObjects(this.fixedTowerPickMeshes,!1);if(n.length>0){const h=n[0].point;return{kind:"tower-fixed",worldX:h.x,worldY:h.y,worldZ:h.z}}const l=a.raycaster.intersectObjects(this.lrbTowerPickMeshes,!1);if(l.length>0){const h=l[0].point;return{kind:"tower-lrb",worldX:h.x,worldY:h.y,worldZ:h.z}}if(!s){const h=ke(this.epiWorldX,this.epiWorldZ)+.75;return a.vec3B.set(this.epiWorldX,h,this.epiWorldZ),a.raycaster.ray.distanceSqToPoint(a.vec3B)<=5.76?{kind:"fault",worldX:this.epiWorldX,worldY:h,worldZ:this.epiWorldZ}:(a.vec3B.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),a.raycaster.ray.distanceSqToPoint(a.vec3B)<=6.76?{kind:"fault",worldX:this.epiWorldX,worldY:-this.hypDepthWorld,worldZ:this.epiWorldZ}:{kind:"none",worldX:0,worldY:0,worldZ:0})}const r=a.raycaster.intersectObjects(this.crustPickMeshes,!1);if(r.length>0){const h=r[0].point,d=Math.hypot(h.x-this.stationWorldX,h.z-this.stationWorldZ),u=Math.round(Math.max(5,Math.min(180,d*wo))),p=Ms(h.x,h.z),m=Math.round((960-p*740)/10)*10;return{kind:"crust",worldX:h.x,worldY:h.y,worldZ:h.z,epicentralDistanceKm:u,vs30Ms:m}}const c=a.raycaster.intersectObjects(this.faultPickMeshes,!1);if(c.length>0){const h=c[0].point,d=Math.round(Math.max(4,Math.min(60,Math.abs(h.y)*3.8))),u=Math.hypot(h.x-this.stationWorldX,h.z-this.stationWorldZ),p=Math.round(Math.max(6,Math.min(180,u*wo)));return{kind:"fault",worldX:h.x,worldY:h.y,worldZ:h.z,focalDepthKm:d,epicentralDistanceKm:p}}return{kind:"none",worldX:0,worldY:0,worldZ:0}}projectCalloutPins(e,t,o){return this.calloutManager.projectVisiblePins(this.calloutAnchors,{hoveredId:this.hoveredId,selectedId:this.selectedId},e,t,o)}getOverlayMode(){return this.currentOverlay}dispose(){this.isDisposed||(this.isDisposed=!0,this.livingActors.dispose(),this.pRayTube&&(this.pRayTube.geometry.dispose(),this.pRayTube.material instanceof Zo&&this.pRayTube.material.dispose()),this.sRayTube&&(this.sRayTube.geometry.dispose(),this.sRayTube.material instanceof Zo&&this.sRayTube.material.dispose()))}}const ko=["transit","eew_brake","swave_dampen","drone_inspect"],It={transit:{id:"transit",order:1,durationS:9,eewAlertLevel:"normal",consoleStatusCode:"MONITORING",accentHex:"#0ea5e9"},eew_brake:{id:"eew_brake",order:2,durationS:8.5,eewAlertLevel:"p_alert",consoleStatusCode:"EEW_SENT",accentHex:"#f59e0b"},swave_dampen:{id:"swave_dampen",order:3,durationS:9.5,eewAlertLevel:"s_impact",consoleStatusCode:"LRB_DAMPING",accentHex:"#f43f5e"},drone_inspect:{id:"drone_inspect",order:4,durationS:9.5,eewAlertLevel:"all_clear",consoleStatusCode:"ALL_CLEAR",accentHex:"#10b981"}},is=-11.4,rs=11.4,Et=4.6,Jt=3.4,$a=3.8,qa=3.2,Nt=-1.442;function re(i,e,t,o){return o<=0?i:i+(e-i)*(1-Math.exp(-t*o))}function Qa(i){return!Number.isFinite(i)||i<=0?0:Math.min(.05,i)}function Mo(i,e,t){const o=Number.isFinite(e)?Math.max(1.5,e):6.6,a=Number.isFinite(t)?Math.max(o+2,t):11.4;switch(i){case"transit":return Number(Math.max(2.4,Math.min(o*.65,4.6)).toFixed(1));case"eew_brake":return Number(Math.min(a-.8,o+Math.min(1.6,(a-o)*.42)).toFixed(1));case"swave_dampen":return Number(Math.min(36,a+2.4).toFixed(1));case"drone_inspect":return Number(Math.min(40,Math.max(28.5,a+16)).toFixed(1))}}class Ja{state;constructor(e="transit",t=!1){const o=It[e];this.state={phase:e,phaseIndex:o.order-1,phaseElapsedS:0,autoCycle:t,totalElapsedS:0,eewAlertLevel:o.eewAlertLevel,phaseChangedThisStep:!1,train:{shinkansenX:-1.2,shinkansenSpeed:Et,shinkansenSpeedKmh:270,shuttleX:-5.4,shuttleSpeed:Jt,brakeIntensity:0,eewBeaconsActive:!1,signalGantryAlertActive:!1,brakingArcsIntensity:0,safeStopAchieved:!1},drone:{x:21.45,y:2.02,z:14.85,yaw:-.75,pitch:0,roll:0,rotorSpinRate:8.5,scanBeamActive:!1,scanBeamOpacity:0,scanBeamColorHex:"#38bdf8",lidarSweepPhase:0,beaconColorHex:"#38bdf8",inspectionProgress:0},station:{dishAzimuthRad:Nt+.25,dishElevationRad:.04,phasedArrayPulse:.22,eewBroadcastActive:!1,seismicLockState:"nominal",boreholeTelemetryLevelZ:.22,boreholeTelemetryLevelN:.18,boreholeTelemetryLevelE:.2,consoleStatusCode:o.consoleStatusCode},dampers:{lrbGoldGlow:.08,tmdStrokeX:0,fixedAlertPulse:0,allClearEmeraldGlow:.15}},this.applyImmediatePhasePose(e)}get phase(){return this.state.phase}get autoCycle(){return this.state.autoCycle}getSnapshot(){return this.state}setAutoCycle(e){this.state.autoCycle=e}toggleAutoCycle(){return this.state.autoCycle=!this.state.autoCycle,this.state.autoCycle}setPhase(e,t=!0){const o=It[e];this.state.phase=e,this.state.phaseIndex=o.order-1,this.state.phaseElapsedS=0,this.state.eewAlertLevel=o.eewAlertLevel,this.state.station.consoleStatusCode=o.consoleStatusCode,t&&(this.state.autoCycle=!1),this.applyImmediatePhasePose(e)}applyImmediatePhasePose(e){const{train:t,drone:o,station:a,dampers:s}=this.state,n=It[e];if(this.state.eewAlertLevel=n.eewAlertLevel,a.consoleStatusCode=n.consoleStatusCode,e==="transit"){t.shinkansenSpeed=Et,t.shinkansenSpeedKmh=270,t.shuttleSpeed=Jt,t.brakeIntensity=0,t.eewBeaconsActive=!1,t.signalGantryAlertActive=!1,t.brakingArcsIntensity=0,t.safeStopAchieved=!1,(t.shinkansenX<-7||t.shinkansenX>4.5)&&(t.shinkansenX=-1.2),o.x=21.45,o.y=2.02,o.z=14.85,o.yaw=-.75,o.pitch=0,o.roll=0,o.rotorSpinRate=9,o.scanBeamActive=!1,o.scanBeamOpacity=0,o.scanBeamColorHex="#38bdf8",o.beaconColorHex="#38bdf8",o.inspectionProgress=0,a.dishAzimuthRad=Nt+.22,a.dishElevationRad=.05,a.phasedArrayPulse=.25,a.eewBroadcastActive=!1,a.seismicLockState="nominal",a.boreholeTelemetryLevelZ=.22,a.boreholeTelemetryLevelN=.18,a.boreholeTelemetryLevelE=.2,s.lrbGoldGlow=.06,s.fixedAlertPulse=0,s.allClearEmeraldGlow=.12;return}if(e==="eew_brake"){t.shinkansenX=Math.max(-1,Math.min(.6,t.shinkansenX)),t.shinkansenSpeed=Math.min(t.shinkansenSpeed,Et*.56),t.shinkansenSpeedKmh=Math.round(t.shinkansenSpeed/Et*270),t.shuttleX=Math.max(-6.5,Math.min(4.8,t.shuttleX)),t.shuttleSpeed=Math.min(t.shuttleSpeed,Jt*.52),t.brakeIntensity=.94,t.eewBeaconsActive=!0,t.signalGantryAlertActive=!0,t.brakingArcsIntensity=.98,t.safeStopAchieved=t.shinkansenSpeed<=.05,o.x=16.2,o.y=6.2,o.z=13.4,o.yaw=-1.18,o.pitch=.1,o.roll=-.05,o.rotorSpinRate=28,o.scanBeamActive=!1,o.scanBeamOpacity=0,o.scanBeamColorHex="#38bdf8",o.beaconColorHex="#f59e0b",a.dishAzimuthRad=Nt,a.dishElevationRad=-.14,a.phasedArrayPulse=1,a.eewBroadcastActive=!0,a.seismicLockState="eew_broadcast",a.boreholeTelemetryLevelZ=.78,a.boreholeTelemetryLevelN=.52,a.boreholeTelemetryLevelE=.48,s.lrbGoldGlow=.34,s.fixedAlertPulse=.45,s.allClearEmeraldGlow=0;return}if(e==="swave_dampen"){t.shinkansenX=Math.max(-1.2,Math.min(1,t.shinkansenX)),t.shinkansenSpeed=0,t.shinkansenSpeedKmh=0,t.shuttleSpeed=0,t.brakeIntensity=.76,t.eewBeaconsActive=!0,t.signalGantryAlertActive=!0,t.brakingArcsIntensity=.78,t.safeStopAchieved=!0,o.x=13.4,o.y=8.4,o.z=-1.8,o.yaw=Math.atan2(8.4-o.x,-4.2-o.z),o.pitch=.08,o.roll=.04,o.rotorSpinRate=26.5,o.scanBeamActive=!0,o.scanBeamOpacity=.86,o.scanBeamColorHex="#38bdf8",o.beaconColorHex="#fbbf24",o.inspectionProgress=.15,a.dishAzimuthRad=-2.35,a.dishElevationRad=.08,a.phasedArrayPulse=.85,a.eewBroadcastActive=!1,a.seismicLockState="seismic_lock",a.boreholeTelemetryLevelZ=.84,a.boreholeTelemetryLevelN=.96,a.boreholeTelemetryLevelE=.92,s.lrbGoldGlow=1,s.fixedAlertPulse=.95,s.allClearEmeraldGlow=0;return}t.shinkansenSpeed=.9,t.shinkansenSpeedKmh=53,t.shuttleSpeed=.7,t.brakeIntensity=0,t.eewBeaconsActive=!1,t.signalGantryAlertActive=!1,t.brakingArcsIntensity=0,t.safeStopAchieved=!0,o.x=12.2,o.y=7.2,o.z=1.6,o.yaw=Math.atan2(8.4-o.x,-.5-o.z),o.pitch=.06,o.roll=.04,o.rotorSpinRate=26,o.scanBeamActive=!0,o.scanBeamOpacity=.88,o.scanBeamColorHex="#10b981",o.beaconColorHex="#10b981",o.inspectionProgress=.25,a.dishAzimuthRad=-2.05,a.dishElevationRad=.14,a.phasedArrayPulse=.45,a.eewBroadcastActive=!1,a.seismicLockState="all_clear",a.boreholeTelemetryLevelZ=.18,a.boreholeTelemetryLevelN=.16,a.boreholeTelemetryLevelE=.15,s.lrbGoldGlow=.14,s.fixedAlertPulse=0,s.allClearEmeraldGlow=1}step(e,t=!1){const o=Qa(e),s=o*(t?.28:1);if(this.state.phaseChangedThisStep=!1,this.state.totalElapsedS+=o,this.state.phaseElapsedS+=o,this.state.autoCycle){const E=It[this.state.phase];if(this.state.phaseElapsedS>=E.durationS){const K=(this.state.phaseIndex+1)%ko.length,oe=ko[K];this.state.phase=oe,this.state.phaseIndex=K,this.state.phaseElapsedS=0,this.state.phaseChangedThisStep=!0,this.applyImmediatePhasePose(oe)}}const n=this.state.totalElapsedS,l=this.state.phaseElapsedS,{train:r,drone:c,station:h,dampers:d,phase:u}=this.state;if(u==="transit")r.shinkansenSpeed=re(r.shinkansenSpeed,Et,2.2,s),r.shuttleSpeed=re(r.shuttleSpeed,Jt,2.2,s),r.brakeIntensity=re(r.brakeIntensity,0,5,s),r.brakingArcsIntensity=re(r.brakingArcsIntensity,0,5.5,s),r.eewBeaconsActive=!1,r.signalGantryAlertActive=!1,r.safeStopAchieved=!1;else if(u==="eew_brake"){r.shinkansenSpeed=Math.max(0,r.shinkansenSpeed-$a*s),r.shuttleSpeed=Math.max(0,r.shuttleSpeed-qa*s);const E=r.shinkansenSpeed>.04?1:.82;r.brakeIntensity=re(r.brakeIntensity,E,7,s),r.brakingArcsIntensity=re(r.brakingArcsIntensity,.88+.12*Math.sin(n*11),8,s),r.eewBeaconsActive=!0,r.signalGantryAlertActive=!0,r.safeStopAchieved=r.shinkansenSpeed<=.04&&r.shuttleSpeed<=.04}else if(u==="swave_dampen")r.shinkansenSpeed=0,r.shuttleSpeed=0,r.brakeIntensity=.66+.16*Math.sin(n*6.5),r.brakingArcsIntensity=.68+.18*Math.sin(n*7.5),r.eewBeaconsActive=!0,r.signalGantryAlertActive=!0,r.safeStopAchieved=!0;else{const E=l>1.8?1.65:.75;r.shinkansenSpeed=re(r.shinkansenSpeed,E,1.5,s),r.shuttleSpeed=re(r.shuttleSpeed,E*.78,1.5,s),r.brakeIntensity=re(r.brakeIntensity,0,4.5,s),r.brakingArcsIntensity=re(r.brakingArcsIntensity,0,5,s),r.eewBeaconsActive=!1,r.signalGantryAlertActive=!1,r.safeStopAchieved=!0}r.shinkansenX+=r.shinkansenSpeed*s,r.shinkansenX>rs&&(r.shinkansenX=is),r.shuttleX-=r.shuttleSpeed*s,r.shuttleX<is&&(r.shuttleX=rs),r.shinkansenSpeedKmh=Math.round(Math.max(0,Math.min(300,r.shinkansenSpeed/Et*270)));let p=21.45,m=2.02,v=14.85,S=-.75,M=0,w=0,b=9,y=0;if(c.lidarSweepPhase=n*1.35%1,u==="transit")m=2.02+Math.sin(n*2.2)*.04,c.scanBeamActive=!1,c.scanBeamColorHex="#38bdf8",c.beaconColorHex="#38bdf8",c.inspectionProgress=0;else if(u==="eew_brake")p=16.4+Math.sin(n*1.4)*.45,m=5.9+Math.sin(n*2.6)*.22,v=13.5+Math.cos(n*1.2)*.45,S=-1.16+Math.sin(n*.9)*.12,M=.09,w=Math.cos(n*1.4)*.07,b=29,c.scanBeamActive=!1,c.scanBeamColorHex="#38bdf8",c.beaconColorHex="#f59e0b",c.inspectionProgress=0;else if(u==="swave_dampen"){const E=n*.62;p=13.4+Math.cos(E)*1.1,m=8+Math.sin(n*1.55)*1.65,v=-1.4+Math.sin(E*.85)*3.8,S=Math.atan2(8.4-p,-3.6-v),M=.08,w=-Math.sin(E)*.07,b=27,y=.78+.18*Math.sin(n*6.2),c.scanBeamActive=!0,c.scanBeamColorHex="#38bdf8",c.beaconColorHex="#fbbf24",c.inspectionProgress=Math.min(.65,.15+l/It.swave_dampen.durationS*.5)}else{const E=n*.72;p=12.1+Math.sin(E*2)*.85,m=6.2+Math.sin(E*1.35)*2.4,v=.6+Math.cos(E*.85)*5.8;const K=v>=.6?5.4:-4.2;S=Math.atan2(8.4-p,K-v),M=.07,w=Math.sin(E)*.09,b=27,y=.78+.18*Math.sin(n*5.2),c.scanBeamActive=!0,c.scanBeamColorHex="#10b981",c.beaconColorHex="#10b981",c.inspectionProgress=Math.min(1,.25+l/It.drone_inspect.durationS*.75)}c.x=re(c.x,p,3.6,s),c.y=re(c.y,m,3.6,s),c.z=re(c.z,v,3.6,s),c.yaw=re(c.yaw,S,4.2,s),c.pitch=re(c.pitch,M,4.5,s),c.roll=re(c.roll,w,4.5,s),c.rotorSpinRate=re(c.rotorSpinRate,b,5,s),c.scanBeamOpacity=re(c.scanBeamOpacity,y,6,s);let g=Nt+Math.sin(n*.55)*.42,k=.04+Math.sin(n*.9)*.04,C=.24+.08*Math.sin(n*2.4),G=.2+.08*Math.abs(Math.sin(n*2.8)),T=.16+.07*Math.abs(Math.sin(n*2.2+1.1)),x=.18+.07*Math.abs(Math.sin(n*2.5+2.3));u==="eew_brake"?(g=Nt+Math.sin(n*1.8)*.025,k=-.14,C=.88+.12*Math.sin(n*10),G=.65+.32*Math.abs(Math.sin(n*13)),T=.42+.24*Math.abs(Math.sin(n*11+.8)),x=.4+.22*Math.abs(Math.sin(n*12+1.9)),h.eewBroadcastActive=!0,h.seismicLockState="eew_broadcast"):u==="swave_dampen"?(g=-2.35+Math.sin(n*.9)*.18,k=.08,C=.78+.18*Math.sin(n*7.2),G=.62+.3*Math.abs(Math.sin(n*7.8)),T=.74+.25*Math.abs(Math.sin(n*6.4+.6)),x=.72+.26*Math.abs(Math.sin(n*5.9+1.7)),h.eewBroadcastActive=!1,h.seismicLockState="seismic_lock"):u==="drone_inspect"?(g=Math.atan2(c.x-20.45,c.z-16.55),k=.16,C=.42+.1*Math.sin(n*3),G=.16+.05*Math.abs(Math.sin(n*2.2)),T=.14+.05*Math.abs(Math.sin(n*1.9+1.2)),x=.14+.05*Math.abs(Math.sin(n*2.1+2.4)),h.eewBroadcastActive=!1,h.seismicLockState="all_clear"):(h.eewBroadcastActive=!1,h.seismicLockState="nominal"),h.dishAzimuthRad=re(h.dishAzimuthRad,g,5.2,s),h.dishElevationRad=re(h.dishElevationRad,k,5,s),h.phasedArrayPulse=re(h.phasedArrayPulse,C,6,s),h.boreholeTelemetryLevelZ=re(h.boreholeTelemetryLevelZ,G,8.5,s),h.boreholeTelemetryLevelN=re(h.boreholeTelemetryLevelN,T,8.5,s),h.boreholeTelemetryLevelE=re(h.boreholeTelemetryLevelE,x,8.5,s);const L=u==="swave_dampen"?.88+.12*Math.sin(n*5.2):u==="eew_brake"?.36:u==="drone_inspect"?.12:.05,H=u==="swave_dampen"?.85+.15*Math.sin(n*7):u==="eew_brake"?.5+.25*Math.sin(n*8):0,F=u==="drone_inspect"?.88+.12*Math.sin(n*3.2):u==="transit"?.16:0;return d.lrbGoldGlow=re(d.lrbGoldGlow,L,5,s),d.fixedAlertPulse=re(d.fixedAlertPulse,H,5.5,s),d.allClearEmeraldGlow=re(d.allClearEmeraldGlow,F,4.8,s),d.tmdStrokeX=u==="swave_dampen"?Math.sin(n*3.8)*.55:u==="eew_brake"?Math.sin(n*7.2)*.14:Math.sin(n*1.4)*.03,this.state}}function en(){if(typeof window>"u")return null;const i=window;return i.AudioContext??i.webkitAudioContext??null}class tn{ctor;ctx=null;masterGain=null;tremorFilter=null;tremorGain=null;subOsc=null;subGain=null;trainOsc=null;trainFilter=null;trainGain=null;droneOsc=null;droneGain=null;noiseSource=null;enabled=!1;disposed=!1;listenersAttached=!1;lastCuePhase=null;silenceReasons=new Set;stateListeners=new Set;constructor(e={}){this.ctor=e.audioContextCtor!==void 0?e.audioContextCtor:en(),e.autoAttachLifecycle!==!1&&this.attachLifecycleGuards()}isSupported(){return typeof this.ctor=="function"}isEnabled(){return this.enabled&&!this.disposed}isSilenced(){return this.silenceReasons.size>0||!this.enabled||this.disposed}hasAudioContext(){return this.ctx!==null}getSilenceReasons(){return Array.from(this.silenceReasons)}onStateChange(e){return this.stateListeners.add(e),()=>{this.stateListeners.delete(e)}}emitState(){const e=this.isEnabled(),t=this.isSilenced();for(const o of this.stateListeners)o(e,t)}buildAudioGraph(){if(this.disposed||this.ctx!==null)return this.ctx!==null;if(typeof this.ctor!="function")return!1;try{const e=new this.ctor,t=e.currentTime,o=e.createGain();o.gain.setValueAtTime(0,t),o.connect(e.destination);const a=Math.max(8e3,e.sampleRate||44100),s=Math.floor(a*2),n=e.createBuffer(1,s,a),l=n.getChannelData(0);let r=0,c=20260915;for(let y=0;y<s;y++){c=Math.imul(c,1664525)+1013904223>>>0;const g=c/4294967295*2-1;r=(r+.035*g)/1.035;const k=y<512?y/512:y>s-512?(s-y)/512:1;l[y]=Math.max(-1,Math.min(1,r*3.4*k))}const h=e.createBufferSource();h.buffer=n,h.loop=!0;const d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(68,t),d.Q.setValueAtTime(1.8,t);const u=e.createGain();u.gain.setValueAtTime(0,t),h.connect(d),d.connect(u),u.connect(o);const p=e.createOscillator();p.type="triangle",p.frequency.setValueAtTime(42,t);const m=e.createGain();m.gain.setValueAtTime(0,t),p.connect(m),m.connect(o);const v=e.createOscillator();v.type="sawtooth",v.frequency.setValueAtTime(240,t);const S=e.createBiquadFilter();S.type="bandpass",S.frequency.setValueAtTime(480,t),S.Q.setValueAtTime(4.2,t);const M=e.createGain();M.gain.setValueAtTime(0,t),v.connect(S),S.connect(M),M.connect(o);const w=e.createOscillator();w.type="sine",w.frequency.setValueAtTime(168,t);const b=e.createGain();return b.gain.setValueAtTime(0,t),w.connect(b),b.connect(o),h.start(t),p.start(t),v.start(t),w.start(t),this.ctx=e,this.masterGain=o,this.tremorFilter=d,this.tremorGain=u,this.subOsc=p,this.subGain=m,this.trainOsc=v,this.trainFilter=S,this.trainGain=M,this.droneOsc=w,this.droneGain=b,this.noiseSource=h,!0}catch{return!1}}applyMasterGainImmediate(){if(!this.ctx||!this.masterGain||this.disposed)return;const e=this.ctx.currentTime,t=this.enabled&&this.silenceReasons.size===0;try{this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(t?.82:0,e,t?.06:.025),t&&this.ctx.state==="suspended"&&typeof this.ctx.resume=="function"?this.ctx.resume().catch(()=>{}):!t&&this.ctx.state==="running"&&typeof this.ctx.suspend=="function"&&this.silenceReasons.size>0&&this.ctx.suspend().catch(()=>{})}catch{}}setEnabled(e,t){return this.disposed?!1:e?this.buildAudioGraph()?(this.enabled=!0,this.applyMasterGainImmediate(),t&&this.silenceReasons.size===0&&this.triggerPhaseCue(t),this.emitState(),!0):(this.enabled=!1,this.emitState(),!1):(this.enabled=!1,this.applyMasterGainImmediate(),this.emitState(),!1)}toggle(e){return this.setEnabled(!this.enabled,e)}setSilenceReason(e,t){if(this.disposed)return;const o=this.silenceReasons.has(e);t!==o&&(t?this.silenceReasons.add(e):this.silenceReasons.delete(e),this.applyMasterGainImmediate(),this.emitState())}update(e){if(this.disposed||!this.enabled||this.silenceReasons.size>0||!this.ctx||!this.tremorFilter||!this.tremorGain||!this.subOsc||!this.subGain||!this.trainOsc||!this.trainFilter||!this.trainGain||!this.droneOsc||!this.droneGain)return;const t=this.ctx.currentTime,o=Math.max(.15,Math.min(1,e.pgaG/.85)),a=Math.max(0,Math.min(1,e.shinkansenSpeedKmh/270)),s=Math.max(0,Math.min(1,e.brakeIntensity)),n=e.ruptureClockS>=e.pArrivalS&&e.ruptureClockS<e.sArrivalS,l=e.ruptureClockS>=e.sArrivalS&&e.ruptureClockS<=e.sArrivalS+16;let r=.02,c=62,h=40,d=.006,u=185+a*135,p=380+a*420,m=a>.04?.016*a:0,v=166,S=0;if((e.phase==="eew_brake"||n)&&(r=.08+o*.08,c=98+Math.sin(e.elapsedSec*7.5)*14,h=48+Math.sin(e.elapsedSec*5.2)*4,d=.038*o,!e.safeStopAchieved&&a>.02?(u=92+a*410,p=240+a*880,m=Math.max(.015,s*.058*(.25+a*.75))):m=0),e.phase==="swave_dampen"||l){const M=.72+.28*Math.sin(e.elapsedSec*4.4);r=(.14+o*.14)*M,c=74+M*32,h=34+M*12,d=.075*o*M,e.phase==="swave_dampen"&&(m=0)}e.phase==="drone_inspect"&&(r=.016,c=55,d=.004,v=162+Math.sin(e.elapsedSec*3.1)*14,S=.02);try{this.tremorFilter.frequency.setTargetAtTime(c,t,.09),this.tremorGain.gain.setTargetAtTime(r,t,.09),this.subOsc.frequency.setTargetAtTime(h,t,.09),this.subGain.gain.setTargetAtTime(d,t,.09),this.trainOsc.frequency.setTargetAtTime(u,t,.07),this.trainFilter.frequency.setTargetAtTime(p,t,.07),this.trainGain.gain.setTargetAtTime(m,t,.07),this.droneOsc.frequency.setTargetAtTime(v,t,.08),this.droneGain.gain.setTargetAtTime(S,t,.08)}catch{}}triggerPhaseCue(e){if(this.disposed||!this.enabled||this.silenceReasons.size>0||!this.ctx||!this.masterGain)return;this.lastCuePhase=e;const t=this.ctx,o=this.masterGain,a=t.currentTime,s=(n,l,r,c,h)=>{try{const d=t.createOscillator(),u=t.createGain();d.type=h,d.frequency.setValueAtTime(n,a+l),u.gain.setValueAtTime(1e-4,a+l),u.gain.linearRampToValueAtTime(c,a+l+.014),u.gain.exponentialRampToValueAtTime(1e-4,a+l+r),d.connect(u),u.connect(o),d.start(a+l),d.stop(a+l+r+.02)}catch{}};if(e==="eew_brake"){s(880,0,.14,.095,"triangle"),s(1174.66,.13,.16,.105,"sine"),s(880,.28,.18,.085,"triangle");return}if(e==="swave_dampen"){s(220,0,.36,.095,"sine"),s(329.63,.03,.34,.075,"triangle"),s(523.25,.09,.28,.055,"sine");return}if(e==="drone_inspect"){s(523.25,0,.16,.07,"sine"),s(659.25,.11,.17,.075,"sine"),s(783.99,.22,.26,.08,"triangle");return}s(440,0,.12,.045,"sine"),s(523.25,.09,.14,.045,"sine")}getLastCuePhase(){return this.lastCuePhase}handleVisibilityChange=()=>{typeof document>"u"||this.setSilenceReason("hidden",document.hidden)};handleExternalPause=e=>{const t=e.detail;this.setSilenceReason("external",!!t?.paused)};attachLifecycleGuards(){this.listenersAttached||this.disposed||(this.listenersAttached=!0,typeof document<"u"&&(document.hidden&&this.silenceReasons.add("hidden"),document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&window.addEventListener("tvt:pause-bg-webgl",this.handleExternalPause))}dispose(){if(!this.disposed){this.disposed=!0,this.enabled=!1,this.listenersAttached&&(this.listenersAttached=!1,typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),typeof window<"u"&&window.removeEventListener("tvt:pause-bg-webgl",this.handleExternalPause));try{this.noiseSource?.stop()}catch{}try{this.subOsc?.stop()}catch{}try{this.trainOsc?.stop()}catch{}try{this.droneOsc?.stop()}catch{}if(this.noiseSource?.disconnect(),this.tremorFilter?.disconnect(),this.tremorGain?.disconnect(),this.subOsc?.disconnect(),this.subGain?.disconnect(),this.trainOsc?.disconnect(),this.trainFilter?.disconnect(),this.trainGain?.disconnect(),this.droneOsc?.disconnect(),this.droneGain?.disconnect(),this.masterGain?.disconnect(),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close().catch(()=>{})}catch{}this.ctx=null,this.masterGain=null,this.tremorFilter=null,this.tremorGain=null,this.subOsc=null,this.subGain=null,this.trainOsc=null,this.trainFilter=null,this.trainGain=null,this.droneOsc=null,this.droneGain=null,this.noiseSource=null,this.stateListeners.clear()}}}const vt=[{id:"eew_station",index:0,pos:[24.2,6.8,30.8],target:[13.2,3.4,16.8],phase:"eew_brake",glideDurationS:1.05,holdDurationS:5.5,orbitDriftRadPerSec:.022},{id:"viaduct",index:1,pos:[12.8,7.2,30.2],target:[2.8,3.6,18.2],phase:"eew_brake",glideDurationS:1.35,holdDurationS:5.5,orbitDriftRadPerSec:-.024},{id:"lrb_core",index:2,pos:[21.6,6.4,4.8],target:[8.4,4,-1.6],phase:"swave_dampen",glideDurationS:1.45,holdDurationS:5.5,orbitDriftRadPerSec:.026},{id:"basin_fault",index:3,pos:[24,16.8,46.5],target:[-1.5,.2,1],phase:"drone_inspect",glideDurationS:1.55,holdDurationS:6,orbitDriftRadPerSec:-.018}];function on(i){return!Number.isFinite(i)||i<=0?0:i>=1?1:i*i*i*(i*(i*6-15)+10)}function sn(i,e){const t=e-i;return Math.atan2(Math.sin(t),Math.cos(t))}function Co(i,e,t,o,a,s,n){const l=i-o,r=e-a,c=t-s,h=Math.max(.001,Math.hypot(l,r,c)),d=Math.max(-1,Math.min(1,r/h));n.radius=h,n.phi=Math.max(.12,Math.min(Math.PI*.485,Math.acos(d))),n.theta=Math.atan2(l,c)}const Pt={radius:1,phi:1,theta:0},eo={radius:1,phi:1,theta:0};function ls(i,e,t,o,a,s,n,l=0){const r=on(a),c=e.x+(o[0]-e.x)*r,h=e.y+(o[1]-e.y)*r,d=e.z+(o[2]-e.z)*r;n.x=c,n.y=h,n.z=d,Co(i.x,i.y,i.z,e.x,e.y,e.z,Pt),Co(t[0],t[1],t[2],o[0],o[1],o[2],eo);const u=Pt.radius+(eo.radius-Pt.radius)*r,p=Pt.phi+(eo.phi-Pt.phi)*r,m=sn(Pt.theta,eo.theta),v=Pt.theta+m*r+l,S=Math.sin(p);return s.x=c+u*S*Math.sin(v),s.y=h+u*Math.cos(p),s.z=d+u*S*Math.cos(v),r}class an{active=!1;stopIndex=0;elapsedInStopS=0;fromPos={x:28.5,y:11.4,z:41.2};fromTarget={x:-.2,y:2,z:-1.5};holdSpherical={radius:10,phi:1.1,theta:.6};isActive(){return this.active}getCurrentStopIndex(){return this.stopIndex}getCurrentStop(){return vt[this.stopIndex]??vt[0]}start(e,t,o=0){const a=(Math.floor(o)%vt.length+vt.length)%vt.length;return this.fromPos.x=e.x,this.fromPos.y=e.y,this.fromPos.z=e.z,this.fromTarget.x=t.x,this.fromTarget.y=t.y,this.fromTarget.z=t.z,this.stopIndex=a,this.elapsedInStopS=0,this.active=!0,this.getCurrentStop()}jumpToStop(e,t,o){return this.start(t,o,e)}nextStop(e,t){const o=(this.stopIndex+1)%vt.length;return this.start(e,t,o)}stop(){this.active=!1}cancelOnUserInput(){return this.active?(this.active=!1,!0):!1}step(e,t,o,a=!1,s=1.6){const n=this.getCurrentStop();if(!this.active)return{active:!1,stopIndex:this.stopIndex,stop:n,gliding:!1,stopChangedThisStep:!1,glideProgress:0};const l=!Number.isFinite(e)||e<=0?0:Math.min(s,e);this.elapsedInStopS+=l;let r=!1;const c=n.glideDurationS+n.holdDurationS;if(this.elapsedInStopS>=c){const S=a?0:n.orbitDriftRadPerSec*n.holdDurationS*.35;ls(this.fromPos,this.fromTarget,n.pos,n.target,1,this.fromPos,this.fromTarget,S),this.stopIndex=(this.stopIndex+1)%vt.length,this.elapsedInStopS=0,r=!0}const h=this.getCurrentStop();if(this.elapsedInStopS<h.glideDurationS){const S=h.glideDurationS>0?this.elapsedInStopS/h.glideDurationS:1,M=ls(this.fromPos,this.fromTarget,h.pos,h.target,S,t,o,0);return{active:!0,stopIndex:this.stopIndex,stop:h,gliding:!0,stopChangedThisStep:r,glideProgress:M}}const d=this.elapsedInStopS-h.glideDurationS,u=a?0:.35,p=h.orbitDriftRadPerSec*d*u;o.x=h.target[0],o.y=h.target[1],o.z=h.target[2],Co(h.pos[0],h.pos[1],h.pos[2],h.target[0],h.target[1],h.target[2],this.holdSpherical);const m=this.holdSpherical.theta+p,v=Math.sin(this.holdSpherical.phi);return t.x=o.x+this.holdSpherical.radius*v*Math.sin(m),t.y=o.y+this.holdSpherical.radius*Math.cos(this.holdSpherical.phi),t.z=o.z+this.holdSpherical.radius*v*Math.cos(m),{active:!0,stopIndex:this.stopIndex,stop:h,gliding:!1,stopChangedThisStep:r,glideProgress:1}}}const ln=ks.memo(({input:i,rupture:e,eew:t,isolation:o,overlayMode:a,probeMode:s,cameraPreset:n,diurnalPreset:l,ruptureClockS:r,liveClockRef:c,dockClockRef:h,dockScrubberRef:d,paused:u,docsOpen:p=!1,resetCameraToken:m,activeDrawer:v,onCrustInject:S,onOpenDrawer:M,onDirectorPhaseClock:w,t:b})=>{const y=W.useRef(null),g=W.useRef(null),k=W.useRef(null),C=W.useRef(null),G=W.useRef(null),[T,x]=W.useState(!1),[L,H]=W.useState([]),[F,E]=W.useState(null),[K,oe]=W.useState(null),[ne,fe]=W.useState("transit"),[Ce,Te]=W.useState(!1),[Ae,ce]=W.useState(!1),[We,Se]=W.useState(0),[Y,X]=W.useState("eew_station"),[j,Qe]=W.useState(!1),ue=W.useRef(null),Pe=W.useRef(null),ye=W.useRef(new Ja("transit",!1)),we=W.useRef(new an),O=W.useRef(null),z=W.useRef(null),$=W.useRef(null),V=W.useRef(new Z().fromArray(Ft.basin.pos)),he=W.useRef(new Z().fromArray(Ft.basin.target)),se=W.useRef(new Z),Ye=W.useRef(new Z),Be=W.useRef(0),Ge=W.useRef(!1),Ne=W.useRef(!1),pt=W.useRef(""),_e=W.useRef(u),Oe=W.useRef(p),Ve=W.useRef(s),Je=W.useRef(F),kt=W.useRef(K),Le=W.useRef(t),Mt=W.useRef(e.pgaG),at=W.useRef(b.viewport),be=W.useRef(S),Fe=W.useRef(M),nt=W.useRef(w);_e.current=u,Oe.current=p,Ve.current=s,Je.current=F,kt.current=K,Le.current=t,Mt.current=e.pgaG,at.current=b.viewport,be.current=S,Fe.current=M,nt.current=w;const lt=W.useCallback((A,q=!0)=>{ye.current.setPhase(A,!0),fe(A),Te(!1);const ae=Mo(A,Le.current.pArrivalS,Le.current.sArrivalS);c.current=ae,ue.current?.setRuptureClock(ae),nt.current(ae),q&&O.current?.triggerPhaseCue(A),Pe.current?.requestImmediateFrame()},[c]),Lt=W.useCallback(A=>{lt(A,!0)},[lt]),Gt=W.useCallback(()=>{const A=ye.current.toggleAutoCycle();Te(A),A&&we.current.isActive()&&(we.current.stop(),ce(!1)),Pe.current?.requestImmediateFrame()},[]),Dt=W.useCallback(()=>{const A=we.current;if(A.isActive()){A.stop(),ce(!1),Pe.current?.requestImmediateFrame();return}const q=z.current,_=$.current,ae=q?q.position:V.current,Q=_?_.target:he.current;Ge.current=!1;const Xe=A.start(ae,Q,0);Be.current=performance.now(),ce(!0),Se(Xe.index),X(Xe.id),lt(Xe.phase,!0)},[lt]),jt=W.useCallback(()=>{const A=we.current,q=z.current,_=$.current,ae=q?q.position:V.current,Q=_?_.target:he.current;Ge.current=!1;const Xe=A.nextStop(ae,Q);Be.current=performance.now(),ce(!0),Se(Xe.index),X(Xe.id),lt(Xe.phase,!0)},[lt]),N=W.useCallback(()=>{const A=O.current;if(!A)return;const q=A.toggle(ye.current.phase);Qe(q)},[]),ee=W.useCallback(()=>{const A=ue.current,q=z.current,_=y.current;if(!A||!q||!_)return;if(Je.current===null&&kt.current===null){H(Xe=>Xe.length===0?Xe:[]);return}const ae=_.clientWidth||1e3,Q=_.clientHeight||640;H(A.projectCalloutPins(q,ae,Q))},[]),pe=W.useCallback(A=>{const q=z.current,_=$.current,ae=Pe.current;if(!q||!_)return;Ge.current=!1,we.current.cancelOnUserInput()&&ce(!1);const Q=ae?ae.scratch.vec3A.copy(q.position).sub(_.target):q.position.clone().sub(_.target),Xe=Math.max(_.minDistance,Math.min(_.maxDistance,Q.length()*A));Q.setLength(Xe),q.position.copy(_.target).add(Q),_.update()},[]);W.useEffect(()=>{O.current?.setSilenceReason("docs",!!p)},[p]),W.useEffect(()=>{O.current?.setSilenceReason("sim",u)},[u]),W.useEffect(()=>{Ne.current&&we.current.cancelOnUserInput()&&ce(!1),Ne.current=!0;const A=Ft[n];V.current.fromArray(A.pos),he.current.fromArray(A.target),Ge.current=!0},[n,m]),W.useEffect(()=>{c.current=r,ue.current?.setRuptureClock(r);const A=`${at.current.waveClock}${r.toFixed(1)}s`;k.current&&(k.current.textContent=A),h.current&&(h.current.textContent=A),d.current&&(d.current.value=r.toFixed(1))},[r,c,h,d]),W.useEffect(()=>{const A=y.current;if(!A)return;const q=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;let _,ae,Q;try{const Xe=new Ao,ys=Math.max(A.clientWidth||1e3,300),xs=Math.max(A.clientHeight||640,300),et=new us(42,ys/xs,.4,700);et.position.fromArray(Ft.basin.pos),z.current=et;let co=A.getBoundingClientRect();for(_=new Ta({container:A,scene:Xe,camera:et,hasRaycast:!0,preserveDrawingBuffer:!1,swiftshaderMaxDpr:.5,swiftshaderMinFrameIntervalMs:380,enablePostBloomOnHighGpu:!1,onResize:(ie,ve)=>{const me=A.getBoundingClientRect();co={...me,left:me.left,top:me.top,width:ie,height:ve}},onTelemetry:ie=>{const ve=g.current;if(!ve)return;const me=ie.renderTier==="high-gpu"?"GPU":"SW";if(ie.paused){ve.textContent=`PAUSED | 0ms | ${me}`;return}const Ie=Math.min(60,Math.round(ie.fpsRolling)),J=ie.cpuFrameMs!==void 0?ie.cpuFrameMs.toFixed(1):"1.4";ve.textContent=`${Ie} FPS | ${J}ms | ${me}`}}),ae=new ja(_.renderer,_.registry,_.renderTier==="balanced-swiftshader"),_.scene.fog=ae.scene.fog;ae.scene.children.length>0;)_.scene.add(ae.scene.children[0]);_.scene.environment=ae.scene.environment,_.scene.environmentIntensity=ae.scene.environmentIntensity,Object.defineProperty(ae,"scene",{value:_.scene,writable:!1}),ae.applyAtmosphere(ao.coastal),Q=new Ns(et,_.renderer.domElement),$.current=Q,Q.target.fromArray(Ft.basin.target),Q.enableDamping=!0,Q.dampingFactor=.065,Q.enableZoom=!1,Q.maxPolarAngle=Math.PI*.49,Q.minDistance=6.2,Q.maxDistance=115,Q.update();const Ct=new tn({autoAttachLifecycle:!0});Ct.setSilenceReason("docs",Oe.current),Ct.setSilenceReason("sim",_e.current),O.current=Ct;let Do=0,ho=!1;const Ro=()=>{Ge.current=!1,we.current.cancelOnUserInput()&&ce(!1),ho=!0},To=()=>{ho=!1},Io=()=>{if(Je.current===null&&kt.current===null)return;const ie=performance.now();if(ie-Do<180)return;Do=ie;const ve=_.getContainerSize();H(ae.projectCalloutPins(et,ve.width||1e3,ve.height||640))};Q.addEventListener("start",Ro),Q.addEventListener("end",To),Q.addEventListener("change",Io);const ct=_.renderer.domElement;let Eo=0,Wo=0,Lo=0;const Ho=ie=>{co=ct.getBoundingClientRect(),Eo=ie.clientX,Wo=ie.clientY},zo=ie=>{if(ho)return;const ve=performance.now();if(ve-Lo<50)return;Lo=ve;const me=co;if(me.width<=0||me.height<=0)return;const Ie=(ie.clientX-me.left)/me.width*2-1,J=-((ie.clientY-me.top)/me.height)*2+1,bt=ae.pickSceneAtNdc(Ie,J,et,_.scratch,!1),Ze=bt.kind==="tower-fixed"?"tower-fixed":bt.kind==="tower-lrb"?"tower-lrb":bt.kind==="fault"?"epicenter":null;Ze!==Je.current&&E(Ze)},Bo=ie=>{if(Math.hypot(ie.clientX-Eo,ie.clientY-Wo)>6)return;const ve=ct.getBoundingClientRect();if(ve.width<=0||ve.height<=0)return;const me=(ie.clientX-ve.left)/ve.width*2-1,Ie=-((ie.clientY-ve.top)/ve.height)*2+1,J=ae.pickSceneAtNdc(me,Ie,et,_.scratch);if(J.kind==="tower-fixed"){oe("tower-fixed"),Ve.current==="inspect"&&Fe.current("lrb");return}if(J.kind==="tower-lrb"){oe("tower-lrb"),Ve.current==="inspect"&&Fe.current("lrb");return}if(J.kind==="fault"&&J.focalDepthKm!==void 0){oe("epicenter"),be.current({focalDepthKm:J.focalDepthKm,...J.epicentralDistanceKm!==void 0?{epicentralDistanceKm:J.epicentralDistanceKm}:{}},!0);return}J.kind==="crust"&&J.epicentralDistanceKm!==void 0&&(oe("epicenter"),Ve.current==="station"&&J.vs30Ms!==void 0?be.current({epicentralDistanceKm:J.epicentralDistanceKm,vs30Ms:J.vs30Ms},!1):be.current({epicentralDistanceKm:J.epicentralDistanceKm,...J.vs30Ms!==void 0?{vs30Ms:J.vs30Ms}:{}},!0))},Fo=ie=>{if(!(ie.ctrlKey||ie.metaKey||ie.altKey))return;ie.preventDefault(),Ge.current=!1,we.current.cancelOnUserInput()&&ce(!1);const ve=ie.deltaY>0?1.09:.92,me=_.scratch.vec3A.copy(et.position).sub(Q.target),Ie=Math.max(Q.minDistance,Math.min(Q.maxDistance,me.length()*ve));me.setLength(Ie),et.position.copy(Q.target).add(me),Q.update()};ct.addEventListener("pointerdown",Ho),ct.addEventListener("pointermove",zo),ct.addEventListener("pointerup",Bo),ct.addEventListener("wheel",Fo,{passive:!1}),ue.current=ae,Pe.current=_;let No=-1;const gs=q?.25:1;return _.start((ie,ve)=>{const me=Math.min(ie,.05);if(!_e.current){let J=c.current+me*1.15*gs;J>45&&(J=0),c.current=J;const bt=`${at.current.waveClock}${J.toFixed(1)}s`;k.current&&(k.current.textContent=bt),h.current&&(h.current.textContent=bt),d.current&&(d.current.value=J.toFixed(1));const Ze=Le.current,mt=J>=Ze.sArrivalS?2:J>=Ze.pArrivalS?1:0;mt!==No&&(No=mt,C.current&&(C.current.className=mt===2?"obs-frosted-pill status-s":mt===1?"obs-frosted-pill status-p":"obs-frosted-pill status-waiting"),G.current&&(G.current.textContent=mt===2?at.current.stationStatusS:mt===1?at.current.stationStatusP:at.current.stationStatusWaiting))}if(we.current.isActive()){const J=performance.now(),bt=Be.current>0?Math.max(0,(J-Be.current)*.001):me;Be.current=J;const Ze=we.current.step(bt,se.current,Ye.current,q);if(et.position.copy(se.current),Q.target.copy(Ye.current),Ze.stopChangedThisStep&&(Se(Ze.stopIndex),X(Ze.stop.id),ye.current.phase!==Ze.stop.phase)){ye.current.setPhase(Ze.stop.phase,!0);const mt=Mo(Ze.stop.phase,Le.current.pArrivalS,Le.current.sArrivalS);c.current=mt,fe(Ze.stop.phase),nt.current(mt),Ct.triggerPhaseCue(Ze.stop.phase)}}else if(Ge.current){const J=1-Math.exp(-6.5*me);et.position.lerp(V.current,J),Q.target.lerp(he.current,J),et.position.distanceTo(V.current)<.08&&Q.target.distanceTo(he.current)<.08&&(Ge.current=!1)}const Ie=_e.current?ye.current.getSnapshot():ye.current.step(me,q);if(Ie.phaseChangedThisStep){const J=Mo(Ie.phase,Le.current.pArrivalS,Le.current.sArrivalS);c.current=J,fe(Ie.phase),nt.current(J),Ct.triggerPhaseCue(Ie.phase)}Ct.update({phase:Ie.phase,pgaG:Mt.current,ruptureClockS:c.current,pArrivalS:Le.current.pArrivalS,sArrivalS:Le.current.sArrivalS,shinkansenSpeedKmh:Ie.train.shinkansenSpeedKmh,brakeIntensity:Ie.train.brakeIntensity,safeStopAchieved:Ie.train.safeStopAchieved,elapsedSec:ve}),Q.update(),ae.updateFrame(ve,c.current,Ie)}),()=>{Q.removeEventListener("start",Ro),Q.removeEventListener("end",To),Q.removeEventListener("change",Io),ct.removeEventListener("pointerdown",Ho),ct.removeEventListener("pointermove",zo),ct.removeEventListener("pointerup",Bo),ct.removeEventListener("wheel",Fo),Ct.dispose(),O.current=null,Q.dispose(),ae.dispose(),_.dispose(),ue.current=null,Pe.current=null,z.current=null,$.current=null}}catch{x(!0);return}},[c,h,d]),W.useEffect(()=>{const A=ue.current,q=Pe.current;if(!A)return;A.syncStateToScene({input:i,rupture:e,eew:t,isolation:o,overlayMode:a,timeOfDayHours:ao[l],elapsedS:c.current,hoveredTargetId:F,selectedTargetId:K});const _=q?.renderTier==="balanced-swiftshader"?l:`${l}|${i.stories}`;_!==pt.current&&(pt.current=_,q?.invalidateShadows()),q?.requestImmediateFrame(),ee()},[i,e,t,o,a,l,F,K,c,ee]);const le=r>=t.sArrivalS?{cls:"status-s",label:b.viewport.stationStatusS}:r>=t.pArrivalS?{cls:"status-p",label:b.viewport.stationStatusP}:{cls:"status-waiting",label:b.viewport.stationStatusWaiting},Ue=["eew","lrb","compare","export"];return R.jsxs("section",{className:"obs-stage-viewport","aria-label":"3D Stratified Coastal Seismic Basin",children:[R.jsx("div",{className:"obs-canvas-mount",ref:y}),T&&R.jsxs("div",{className:"obs-fallback-box",children:[R.jsx("strong",{children:b.viewport.fallbackBanner}),R.jsxs("span",{children:["Mw ",e.momentMagnitude.toFixed(2)," | PGA ",e.pgaG.toFixed(3),"g | MMI"," ",e.mmiRoman," | LRB -",o.driftReductionPct.toFixed(1),"%"]})]}),R.jsxs("div",{className:"obs-hud-tl",children:[R.jsxs("div",{ref:C,className:`obs-frosted-pill ${le.cls}`,children:[R.jsx("span",{className:"obs-status-dot"}),R.jsx("span",{ref:G,children:le.label}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsxs("span",{ref:k,children:[b.viewport.waveClock,r.toFixed(1),"s"]}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{"data-testid":"hud-sky-mood",children:b.viewport.skyMoodLabels[l]})]}),R.jsxs("div",{className:"obs-frosted-pill muted",children:[R.jsx("span",{ref:g,children:"60 FPS | 1.8ms | SW"}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{"data-testid":"living-world-status",className:`obs-live-tag phase-${ne}`,children:b.viewport.livingWorld.statusTags[ne]}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{children:b.viewport.probeHint[s]})]}),Ae&&R.jsxs("div",{className:"obs-tour-caption","data-testid":"guided-tour-caption",children:[R.jsxs("span",{children:[b.viewport.tour.activeLabel," ",We+1,"/",vt.length]}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{children:b.viewport.tour.stops[Y]}),R.jsx("button",{type:"button","data-testid":"btn-tour-next",className:"obs-tour-caption-next",onClick:jt,children:b.viewport.tour.nextStop})]})]}),R.jsx("div",{className:"obs-hud-tr",role:"toolbar","aria-label":"Analytical Workbenches",children:Ue.map(A=>R.jsx("button",{type:"button","data-testid":`hud-drawer-${A}`,className:`obs-hud-drawer-btn ${v===A?"active":""}`,onClick:()=>M(A),children:b.drawerTabs[A]},A))}),L.length>0&&R.jsxs("div",{className:"obs-callout-layer","aria-hidden":"true",children:[R.jsx("svg",{className:"obs-callout-svg",children:L.map(A=>R.jsxs("g",{children:[R.jsx("line",{x1:A.anchorX,y1:A.anchorY,x2:A.cardX+12,y2:A.cardY+A.heightPx,stroke:"#38bdf8",strokeWidth:"1.5"}),R.jsx("circle",{cx:A.anchorX,cy:A.anchorY,r:"4",fill:"#f59e0b",stroke:"#0b1628",strokeWidth:"1.5"})]},A.id))}),L.map(A=>R.jsxs("div",{className:"obs-callout-card",style:{left:A.cardX,top:A.cardY,minWidth:A.widthPx},children:[R.jsxs("div",{className:"obs-callout-head",children:[R.jsx("strong",{children:A.title}),A.badge&&R.jsx("span",{className:"obs-callout-badge",children:A.badge})]}),A.subtitle&&R.jsx("div",{className:"obs-callout-sub",children:A.subtitle})]},A.id))]}),R.jsxs("div",{className:"obs-director-bar",role:"toolbar","aria-label":b.viewport.livingWorld.ariaLabel,"data-testid":"living-world-director",children:[ko.map(A=>{const q=ne===A;return R.jsxs("button",{type:"button","data-testid":`phase-${A}`,className:`obs-phase-btn phase-${A} ${q?"active":""}`,"aria-pressed":q,onClick:()=>Lt(A),children:[R.jsx("span",{className:"obs-phase-dot","aria-hidden":"true"}),R.jsx("span",{children:b.viewport.livingWorld.phases[A]})]},A)}),R.jsx("button",{type:"button","data-testid":"btn-auto-cycle",className:`obs-auto-btn ${Ce?"active":""}`,"aria-pressed":Ce,onClick:Gt,children:Ce?b.viewport.livingWorld.autoOn:b.viewport.livingWorld.autoOff}),R.jsxs("button",{type:"button","data-testid":"btn-guided-tour",className:`obs-tour-btn ${Ae?"active":""}`,"aria-pressed":Ae,onClick:Dt,children:[R.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[R.jsx("path",{d:"M3 7h4l2-2h6l2 2h4v12H3V7Z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"}),R.jsx("circle",{cx:"12",cy:"13",r:"3.2",stroke:"currentColor",strokeWidth:"2"})]}),R.jsx("span",{children:Ae?`${b.viewport.tour.activeLabel} ${We+1}/${vt.length}`:b.viewport.tour.start})]}),R.jsxs("button",{type:"button","data-testid":"btn-audio-toggle",className:`obs-sound-btn ${j?"active":""}`,"aria-pressed":j,title:b.viewport.sound.ariaToggle,onClick:N,children:[R.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:[R.jsx("path",{d:"M4 9v6h4l5 4V5L8 9H4Z",stroke:"currentColor",strokeWidth:"2",strokeLinejoin:"round"}),j?R.jsx("path",{d:"M16.5 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}):R.jsx("path",{d:"M17 9l4 6M21 9l-4 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})]}),R.jsx("span",{children:j?b.viewport.sound.on:b.viewport.sound.off})]})]}),R.jsx("div",{className:"obs-hud-bl",children:R.jsxs("div",{className:"obs-frosted-legend",children:[R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#6366f1"}}),b.viewport.pWaveShort," (",t.pArrivalS.toFixed(1),"s)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#f43f5e"}}),b.viewport.sWaveShort," (",t.sArrivalS.toFixed(1),"s)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#e11d48"}}),b.viewport.fixedTower," (",o.fixedPeakDriftPct.toFixed(2),"%)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#10b981"}}),b.viewport.isolatedTower," (-",o.driftReductionPct.toFixed(0),"%)"]})]})}),R.jsxs("div",{className:"obs-hud-br",role:"group","aria-label":"3D Camera Zoom",children:[R.jsx("button",{type:"button","data-testid":"btn-zoom-in",className:"obs-hud-zoom-btn",onClick:()=>pe(.84),title:"Zoom In (Ctrl + Scroll)","aria-label":"Zoom In",children:"+"}),R.jsx("button",{type:"button","data-testid":"btn-zoom-out",className:"obs-hud-zoom-btn",onClick:()=>pe(1.18),title:"Zoom Out (Ctrl + Scroll)","aria-label":"Zoom Out",children:"-"})]})]})});export{ln as Seismic3DViewport,ln as default};
