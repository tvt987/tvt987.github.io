var $t=Object.defineProperty;var Kt=(s,e,t)=>e in s?$t(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var u=(s,e,t)=>Kt(s,typeof e!="symbol"?e+"":e,t);import{r as $,j as C}from"./vendor-react-CEfoZQ0_.js";import{P as qt,F as Rt,S as Ht,a as ge,b as ve,C as F,B as $e,M as I,c as At,d as je,D as ze,T as Ze,e as Gt,R as It,U as zt,f as nt,L as Lt,g as Ft,h as rt,N as Ye,V as O,A as Et,i as lt,j as Fe,W as Jt,k as Qt,l as eo,m as to,n as Nt,o as oo,p as Wt,q as so,r as io,s as ao,Q as Ot,t as ht,u as T,E as no,v as ro,w as lo,O as co,x as ho,I as Se,y as uo,G as be,z as mo,H as fo,J as ut,K as po,X as dt,Y as mt,Z as qe,_ as He,$ as q,a0 as Ne,a1 as Ke,a2 as ye,a3 as ft,a4 as vo,a5 as Bt,a6 as Vt,a7 as wo,a8 as pe,a9 as yo}from"./vendor-three-B-tO7pEY.js";const Je={dawnToNoon:8.5,noonToGolden:15.25,goldenToNight:18.75},go={dawn:6,noon:12.5,golden:17.25,night:20.5},Mo={vernal:0,summer:21.5,autumnal:-2,winter:-21.5};function y(s){const e=s.replace("#",""),t=parseInt(e,16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function le(s){const e=Math.round(se(s.r)*255),t=Math.round(se(s.g)*255),o=Math.round(se(s.b)*255);return`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function se(s){return s<0?0:s>1?1:s}function _t(s){const e=se(s);return e*e*(3-2*e)}function Ae(s,e,t){return s+(e-s)*t}function fe(s,e,t){return{r:s.r+(e.r-s.r)*t,g:s.g+(e.g-s.g)*t,b:s.b+(e.b-s.b)*t}}function Y(s,e,t){return e===s?t<s?0:1:_t((t-s)/(e-s))}const xe=[{hour:4.5,zenith:y("#070d1c"),midSky:y("#0f1a33"),horizon:y("#1c2a48"),sun:y("#6c84b8"),ambientSky:y("#1a2a4c"),ambientGround:y("#111622"),cloudTint:y("#243352"),waterDeep:y("#06101f"),waterShallow:y("#112238"),sunIntensity:.12,hemiIntensity:.36,envIntensity:.72,exposure:.94,fogDensity:72e-5},{hour:6,zenith:y("#223868"),midSky:y("#676898"),horizon:y("#f0a173"),sun:y("#ffbe88"),ambientSky:y("#95a3cb"),ambientGround:y("#473b36"),cloudTint:y("#f6c3a4"),waterDeep:y("#11263d"),waterShallow:y("#24475e"),sunIntensity:2.15,hemiIntensity:.78,envIntensity:.92,exposure:1.04,fogDensity:58e-5},{hour:8.5,zenith:y("#1f5aa8"),midSky:y("#5d96d6"),horizon:y("#c8dff2"),sun:y("#fff0d6"),ambientSky:y("#a6c9ee"),ambientGround:y("#59564e"),cloudTint:y("#f6f8fc"),waterDeep:y("#0e3252"),waterShallow:y("#1f5c78"),sunIntensity:3.05,hemiIntensity:.96,envIntensity:1.02,exposure:1.06,fogDensity:44e-5},{hour:12.5,zenith:y("#1450a3"),midSky:y("#4c8fd8"),horizon:y("#c9e4f7"),sun:y("#fff9ee"),ambientSky:y("#b8d7f5"),ambientGround:y("#68645a"),cloudTint:y("#ffffff"),waterDeep:y("#0c385a"),waterShallow:y("#1c6985"),sunIntensity:3.55,hemiIntensity:1.08,envIntensity:1.12,exposure:1.05,fogDensity:38e-5},{hour:15.25,zenith:y("#1d5299"),midSky:y("#6491c4"),horizon:y("#e7cfb4"),sun:y("#ffe2b5"),ambientSky:y("#b6c8de"),ambientGround:y("#63584b"),cloudTint:y("#fff0dc"),waterDeep:y("#0e314d"),waterShallow:y("#245a73"),sunIntensity:3.15,hemiIntensity:.96,envIntensity:1.04,exposure:1.08,fogDensity:46e-5},{hour:17.25,zenith:y("#23345e"),midSky:y("#7d566d"),horizon:y("#f39c55"),sun:y("#ffb464"),ambientSky:y("#c49888"),ambientGround:y("#503d32"),cloudTint:y("#ffc184"),waterDeep:y("#10243b"),waterShallow:y("#2b495f"),sunIntensity:2.95,hemiIntensity:.84,envIntensity:.98,exposure:1.12,fogDensity:54e-5},{hour:18.75,zenith:y("#0d1936"),midSky:y("#21315c"),horizon:y("#6f4f5c"),sun:y("#d87b56"),ambientSky:y("#465a8a"),ambientGround:y("#222129"),cloudTint:y("#7d5e72"),waterDeep:y("#091529"),waterShallow:y("#162c47"),sunIntensity:.68,hemiIntensity:.56,envIntensity:.82,exposure:1.04,fogDensity:66e-5},{hour:20.5,zenith:y("#050a18"),midSky:y("#0c1730"),horizon:y("#202f4d"),sun:y("#7b96cc"),ambientSky:y("#263a66"),ambientGround:y("#141720"),cloudTint:y("#223254"),waterDeep:y("#040c1a"),waterShallow:y("#0d1e36"),sunIntensity:.24,hemiIntensity:.44,envIntensity:.72,exposure:.98,fogDensity:74e-5},{hour:24,zenith:y("#050916"),midSky:y("#0a142a"),horizon:y("#192742"),sun:y("#6d88bf"),ambientSky:y("#1f3159"),ambientGround:y("#10131c"),cloudTint:y("#1d2c4a"),waterDeep:y("#040b17"),waterShallow:y("#0b1b30"),sunIntensity:.18,hemiIntensity:.38,envIntensity:.68,exposure:.95,fogDensity:76e-5}];function bo(s){return s<Je.dawnToNoon?s<4.75?"night":"dawn":s<Je.noonToGolden?"noon":s<Je.goldenToNight?"golden":"night"}function pt(s,e="vernal",t=10.77){const o=(s%24+24)%24;let i=xe[0],a=xe[xe.length-1];for(let Me=0;Me<xe.length-1;Me++){const Le=xe[Me],me=xe[Me+1];if(o>=Le.hour&&o<=me.hour){i=Le,a=me;break}}const r=Math.max(a.hour-i.hour,1e-4),n=o<xe[0].hour?0:_t((o-i.hour)/r),c=Mo[e]*Math.PI/180,l=t*Math.PI/180,d=(o-12.15)*15*Math.PI/180,h=Math.sin(l)*Math.sin(c)+Math.cos(l)*Math.cos(c)*Math.cos(d),m=Math.max(-1,Math.min(1,h)),p=Math.asin(m),f=p*180/Math.PI,v=Math.max(Math.cos(p),1e-4),w=Math.max(-1,Math.min(1,(Math.sin(c)-Math.sin(l)*m)/(Math.cos(l)*v)));let g=Math.acos(w)*180/Math.PI;d>0&&(g=360-g);const b=g*Math.PI/180,S=Math.max(p,-12*Math.PI/180),x=Math.cos(S)*Math.sin(b),R=Math.sin(S),z=-Math.cos(S)*Math.cos(b),D=Math.hypot(x,R,z)||1,j=[x/D,R/D,z/D],_=b+Math.PI*.78,M=34*Math.PI/180,G=Math.cos(M)*Math.sin(_),A=Math.sin(M),k=-Math.cos(M)*Math.cos(_),P=Math.hypot(G,A,k)||1,L=[G/P,A/P,k/P],U=se((f+4)/72),B=Y(5.2,6.1,o)*(1-Y(6.8,8.2,o)),J=Y(15.6,17.2,o)*(1-Y(17.7,18.8,o)),Z=se(Math.max(B,J)),H=Y(4.7,5.4,o)*(1-Y(5.7,6.4,o)),V=Y(17.9,18.65,o)*(1-Y(19.1,20.1,o)),W=se(Math.max(H,V)),ie=se(Math.max(1-Y(5.1,6.2,o),Y(18,19.6,o))),ee=se(Math.max(1-Y(5.8,7.2,o),.18+.82*Y(16.2,18.9,o))),te=se(Math.max(1-Y(4.8,5.7,o),Y(18.6,20.2,o))),we=se(Math.max(1-Y(5,6.1,o),Y(17.6,19.5,o))),he=fe(i.zenith,a.zenith,n),ae=fe(i.midSky,a.midSky,n),ne=fe(i.horizon,a.horizon,n),re=fe(i.sun,a.sun,n),ke=fe(i.ambientSky,a.ambientSky,n),Pe=fe(i.ambientGround,a.ambientGround,n),We=fe(i.cloudTint,a.cloudTint,n),Te=fe(i.waterDeep,a.waterDeep,n),Oe=fe(i.waterShallow,a.waterShallow,n),N=e==="summer"?.03:e==="winter"?-.03:0,X=Ae(i.envIntensity,a.envIntensity,n)+N,K=Math.max(.65,Math.min(1.15,X)),oe=Ae(i.sunIntensity,a.sunIntensity,n),ue=Ae(.05,.72,ie),de=Ae(i.hemiIntensity,a.hemiIntensity,n),Re=Ae(i.exposure,a.exposure,n),Be=Ae(i.fogDensity,a.fogDensity,n),Ve=.55+.65*Z+.35*ie;return{hours:o,season:e,activeKeyframe:bo(o),sunElevationDeg:f,sunAzimuthDeg:g,sunDirection:j,moonDirection:L,sunAltitudeFactor:U,goldenFactor:Z,blueHourFactor:W,nightFactor:ie,interiorWarmthFactor:ee,starVisibility:te,cityGlowIntensity:we,sunIntensity:oe,moonIntensity:ue,hemiIntensity:de,envIntensity:K,exposure:Re,fogDensity:Be,specularGlitterStrength:Ve,zenithColorHex:le(he),midSkyColorHex:le(ae),horizonColorHex:le(ne),fogColorHex:le(ne),sunColorHex:le(re),moonColorHex:"#9bb8eb",ambientSkyHex:le(ke),ambientGroundHex:le(Pe),cloudTintHex:le(We),cityGlowColorHex:"#ff9d52",waterDeepHex:le(Te),waterShallowHex:le(Oe)}}function xo(s,e,t,o,i,a=.035){const r=new Ht,n=[],c=new ge(48,32,20),l=new ve({side:$e,depthWrite:!1,uniforms:{uZenith:{value:new F(e)},uHorizon:{value:new F(t)},uGround:{value:new F(o)}},vertexShader:`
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
    `}),d=new I(c,l);r.add(d),n.push(c,l);const h=new At(1,1);n.push(h);for(const p of i){const f=new F(p.colorHex).multiplyScalar(p.intensity),v=new je({color:f,side:ze,toneMapped:!1}),w=new I(h,v);w.position.set(p.position[0],p.position[1],p.position[2]),w.scale.set(p.size[0],p.size[1],1),w.lookAt(p.lookAt[0],p.lookAt[1],p.lookAt[2]),r.add(w),n.push(v)}const m=s.fromScene(r,a);for(const p of n)p.dispose();return m}class So{constructor(e,t="vernal"){u(this,"targets");u(this,"lastKeyframe",null);u(this,"lastShadowHours",null);u(this,"lastShadowSeason",null);u(this,"isDisposed",!1);const o=new qt(e);o.compileEquirectangularShader(),this.targets={dawn:this.bakeKeyframe(o,"dawn",t),noon:this.bakeKeyframe(o,"noon",t),golden:this.bakeKeyframe(o,"golden",t),night:this.bakeKeyframe(o,"night",t)},o.dispose()}bakeKeyframe(e,t,o){const i=pt(go[t],o),[a,r,n]=i.sunDirection,c=[a*24,Math.max(r*24,3.2),n*24],l=[];if(t==="night"){const[d,h,m]=i.moonDirection;l.push({position:[d*24,h*24,m*24],lookAt:[0,0,0],size:[7.5,7.5],colorHex:"#a8c6ff",intensity:3.4},{position:[-18,2.2,-16],lookAt:[0,2,0],size:[26,4.2],colorHex:"#ffab5e",intensity:1.55},{position:[18,2.4,-14],lookAt:[0,2,0],size:[22,3.6],colorHex:"#4f9eff",intensity:1.15},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182b54",intensity:.9})}else t==="golden"?l.push({position:c,lookAt:[0,0,0],size:[11,11],colorHex:"#ffba6b",intensity:5.2},{position:[c[0]*.9,3,c[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f5924d",intensity:1.85},{position:[-c[0],11,-c[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#6a82bd",intensity:1.15}):t==="dawn"?l.push({position:c,lookAt:[0,0,0],size:[10,10],colorHex:"#ffc794",intensity:4.4},{position:[c[0]*.85,3.2,c[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f0a67d",intensity:1.65},{position:[-c[0],12,-c[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#7e97d1",intensity:1.1}):l.push({position:c,lookAt:[0,0,0],size:[10,10],colorHex:"#fff9eb",intensity:4.9},{position:[0,24,0],lookAt:[0,0,0],size:[26,26],colorHex:"#b8dbfa",intensity:1.35},{position:[20,6,12],lookAt:[0,2,0],size:[24,8],colorHex:"#e6f1fa",intensity:1.1});return xo(e,i.zenithColorHex,i.horizonColorHex,i.ambientGroundHex,l,.032)}getKeyframeTexture(e){return this.targets[e].texture}applyToScene(e,t,o,i="vernal",a){const r=pt(o,i);if(!this.isDisposed&&this.lastKeyframe!==r.activeKeyframe&&(e.environment=this.targets[r.activeKeyframe].texture,this.lastKeyframe=r.activeKeyframe),e.environmentIntensity=r.envIntensity,t.toneMappingExposure=r.exposure,a){const n=a.sunDistance??180;if(a.sunLight){const[c,l,d]=r.sunDirection;a.sunLight.position.set(c*n,Math.max(l*n,12),d*n),a.sunLight.color.set(r.sunColorHex),a.sunLight.intensity=r.sunIntensity,!t.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-o)>.001||this.lastShadowSeason!==i)&&(t.shadowMap.needsUpdate=!0,this.lastShadowHours=o,this.lastShadowSeason=i)}if(a.moonLight){const[c,l,d]=r.moonDirection;a.moonLight.position.set(c*n,l*n,d*n),a.moonLight.color.set(r.moonColorHex),a.moonLight.intensity=r.moonIntensity}a.hemiLight&&(a.hemiLight.color.set(r.ambientSkyHex),a.hemiLight.groundColor.set(r.ambientGroundHex),a.hemiLight.intensity=r.hemiIntensity),a.fog&&(a.fog.color.set(r.fogColorHex),a.fog instanceof Rt&&(a.fog.density=r.fogDensity))}return r}dispose(){this.isDisposed||(this.isDisposed=!0,this.targets.dawn.dispose(),this.targets.noon.dispose(),this.targets.golden.dispose(),this.targets.night.dispose())}}class Co{constructor(){u(this,"resources",new Set);u(this,"trackedTextures",0)}track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof Ze&&(this.trackedTextures+=1)),e}trackMany(e){for(const t of e)this.track(t)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function Ce(s,e,t,o){const i=(s%t+t)%t,a=(e%t+t)%t;let r=i*374761393+a*668265263+o*1442695041|0;return r=(r^r>>>13)*1274126177|0,r=r^r>>>16,(r>>>0)/4294967295}function vt(s){return s*s*s*(s*(s*6-15)+10)}function Ut(s,e,t,o){const i=Math.max(1,Math.round(t)),a=s*i,r=e*i,n=Math.floor(a),c=Math.floor(r),l=vt(a-n),d=vt(r-c),h=Ce(n,c,i,o),m=Ce(n+1,c,i,o),p=Ce(n,c+1,i,o),f=Ce(n+1,c+1,i,o),v=h+(m-h)*l,w=p+(f-p)*l;return v+(w-v)*d}function Ie(s,e,t,o,i,a=.5){let r=0,n=.5,c=0,l=t;for(let d=0;d<o;d++)r+=n*Ut(s,e,l,i+d*97),c+=n,l*=2,n*=a;return c>0?r/c:0}function E(s){const e=Math.round(s*255);return e<0?0:e>255?255:e}function De(s){return s<0?0:s>1?1:s}function Qe(s,e,t){return s+(e-s)*t}function ce(s){return new Uint8Array(new ArrayBuffer(s*s*4))}function Do(s,e,t){const o=ce(e),i=e-1,a=(e&i)===0,r=(n,c)=>{const l=a?n&i:(n%e+e)%e,d=a?c&i:(c%e+e)%e;return s[d*e+l]};for(let n=0;n<e;n++)for(let c=0;c<e;c++){const l=r(c-1,n-1),d=r(c,n-1),h=r(c+1,n-1),m=r(c-1,n),p=r(c+1,n),f=r(c-1,n+1),v=r(c,n+1),w=r(c+1,n+1),g=(h+2*p+w-(l+2*m+f))*t,b=(f+2*v+w-(l+2*d+h))*t,S=-g,x=-b,R=1,z=1/Math.hypot(S,x,R),D=(n*e+c)*4;o[D]=E(S*z*.5+.5),o[D+1]=E(x*z*.5+.5),o[D+2]=E(R*z*.5+.5),o[D+3]=255}return o}function Ee(s,e,t,o,i){const a=new Gt(s,e,e,It,zt);return a.colorSpace=t,a.wrapS=nt,a.wrapT=nt,a.repeat.set(o,i),a.magFilter=Lt,a.minFilter=Ft,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function ct(s,e,t,o,i,a,r,n,c=!1){const l=a.repeatX??1,d=a.repeatY??1,h=a.normalStrength??2.4,m=Do(o,e,h),p=Ee(t,e,rt,l,d),f=Ee(m,e,Ye,l,d),v=Ee(i,e,Ye,l,d),w=r?Ee(r,e,Ye,l,d):void 0,g=n?Ee(n,e,rt,l,d):void 0,b=[p,f,v];w&&b.push(w),g&&b.push(g),a.registry&&a.registry.trackMany(b);const S={id:s,size:e,map:p,normalMap:f,roughnessMap:v,metalnessMap:w,emissiveMap:g,heightData:c?o:void 0,setRepeat(x,R){for(const z of b)z.repeat.set(x,R);return S},dispose(){for(const x of b)x.dispose()}};return S}function ko(s={}){const e=s.size??512,t=s.seed??202,o=ce(e),i=ce(e),a=new Float32Array(e*e),r=8;for(let n=0;n<e;n++){const c=n/e,l=Math.floor(c*r),d=c*r%1,h=Ce(l,3,64,t)*.08-.04,m=d<.025||d>.975?1:0;for(let p=0;p<e;p++){const f=p/e,v=Ie(f,c,12,5,t+11,.55),w=Ie(f,c,3,3,t+47,.5),g=Ie(f*.5,c*4,8,3,t+89+l*7,.5),b=(f*2+.25)%1-.5,S=(c*4+.5)%1-.5,x=Math.hypot(b,S*.5),R=x<.032?1-x/.032:0,z=.52+h+(w-.5)*.14+(v-.5)*.12,D=De(z-m*.14-R*.22),j=De(.55+(v-.5)*.24+(g-.5)*.1-m*.35-R*.55),_=De(.68+(1-v)*.2+m*.12),M=(n*e+p)*4;o[M]=E(D*.99),o[M+1]=E(D*.98),o[M+2]=E(D*.95),o[M+3]=255;const G=E(_);i[M]=G,i[M+1]=G,i[M+2]=G,i[M+3]=255,a[n*e+p]=j}}return ct("architectural-concrete",e,o,a,i,{normalStrength:2.6,...s})}function wt(s={}){const e=s.size??512,t=s.seed??303,o=s.preset??"fluted-bronze",i=s.flutedRibs??(o==="fluted-bronze"?24:0),r={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[o],n=ce(e),c=ce(e),l=ce(e),d=new Float32Array(e*e);for(let h=0;h<e;h++){const m=h/e;for(let p=0;p<e;p++){const f=p/e,v=Ie(f*12,m*.35,8,4,t,.52),w=Ut(f*48,m*1.5,4,t+41),g=i>0?.5+.5*Math.cos(f*i*Math.PI*2):.5,b=Ie(f,m,4,3,t+83,.5),S=.86+v*.18+(g-.5)*.14-(1-b)*.06,x=(h*e+p)*4;n[x]=E(r.base[0]*S),n[x+1]=E(r.base[1]*S),n[x+2]=E(r.base[2]*S),n[x+3]=255;const R=De(r.roughBase+(v-.5)*.14+(w-.5)*.08+(1-g)*.08),z=E(R);c[x]=z,c[x+1]=z,c[x+2]=z,c[x+3]=255;const D=E(De(r.metal-(1-b)*.08));l[x]=D,l[x+1]=D,l[x+2]=D,l[x+3]=255,d[h*e+p]=De(.45+g*.42+(v-.5)*.14)}}return ct(`brushed-metal-${o}`,e,n,d,c,{normalStrength:i>0?3.2:1.6,...s},l)}function Po(s={}){const e=s.size??512,t=s.seed??404,o=s.cols??4,i=s.rows??4,a=s.includeEmissive??!0,r=ce(e),n=ce(e),c=ce(e),l=a?ce(e):void 0,d=new Float32Array(e*e);for(let h=0;h<e;h++){const m=h/e,p=Math.floor(m*i),f=m*i%1;for(let v=0;v<e;v++){const w=v/e,g=Math.floor(w*o),b=w*o%1,S=b<.055||b>.945,x=f<.045||f>.955,R=f<.2,z=S||x,D=Ie(w,m,6,3,t+19,.45),_=Ce(g,p,Math.max(o,i),t+61)>.36?1:0,M=(h*e+v)*4;if(z){r[M]=E(.16),r[M+1]=E(.14),r[M+2]=E(.12),r[M+3]=255;const G=E(.32);n[M]=G,n[M+1]=G,n[M+2]=G,n[M+3]=255;const A=E(.88);c[M]=A,c[M+1]=A,c[M+2]=A,c[M+3]=255,d[h*e+v]=.88}else if(R){r[M]=E(.18+D*.05),r[M+1]=E(.22+D*.05),r[M+2]=E(.26+D*.05),r[M+3]=255;const G=E(.24);n[M]=G,n[M+1]=G,n[M+2]=G,n[M+3]=255;const A=E(.45);c[M]=A,c[M+1]=A,c[M+2]=A,c[M+3]=255,d[h*e+v]=.56}else{r[M]=E(.11+D*.04),r[M+1]=E(.18+D*.05),r[M+2]=E(.24+D*.06),r[M+3]=255;const G=E(.06+D*.04);n[M]=G,n[M+1]=G,n[M+2]=G,n[M+3]=255;const A=E(.15);if(c[M]=A,c[M+1]=A,c[M+2]=A,c[M+3]=255,d[h*e+v]=.25+D*.04,l&&_){const k=De(.4+.6*((f-.2)/.75)),P=Ce(g+7,p+3,32,t+97);l[M]=E(Qe(.95,1,P)*k*.85),l[M+1]=E(Qe(.68,.86,P)*k*.85),l[M+2]=E(Qe(.38,.65,P)*k*.85),l[M+3]=255}}l&&(z||R||!_)&&(l[M]=0,l[M+1]=0,l[M+2]=0,l[M+3]=255)}}return ct("curtain-wall-mullion",e,r,d,n,{normalStrength:3.4,...s},c,l)}const To=`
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
`,Ro=`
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

  // 4-octave Gerstner wave height + FBM micro-ripple field
  float evaluateWaveHeight(vec2 xz, float t) {
    vec2 p = xz * uWaveScale;
    float h = 0.0;
    h += sin(dot(p, vec2(0.84, 0.54)) * 1.4 + t * 1.45) * 0.28;
    h += sin(dot(p, vec2(-0.52, 0.85)) * 2.3 - t * 1.85) * 0.19;
    h += sin(dot(p, vec2(0.28, -0.96)) * 4.1 + t * 2.45) * 0.11;
    h += sin(dot(p, vec2(-0.91, -0.41)) * 6.8 - t * 3.10) * 0.06;
    h += (fbm3(p * 2.6 + vec2(t * 0.35, -t * 0.28)) - 0.5) * 0.18;
    return h;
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

    // Finite-difference wave normal with distance anti-aliasing
    float eps = 0.18 + vDistToCam * 0.0018;
    float hC = evaluateWaveHeight(vWorldPos.xz, t);
    float hX = evaluateWaveHeight(vWorldPos.xz + vec2(eps, 0.0), t);
    float hZ = evaluateWaveHeight(vWorldPos.xz + vec2(0.0, eps), t);
    vec2 waveGrad = vec2(hX - hC, hZ - hC) / eps;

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

    // Shoreline quay & wake cellular lacy foam
    float foamNoise = fbm3(vWorldPos.xz * 0.45 + vec2(t * 0.25, -t * 0.18));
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
`;function Ho(s={}){const e=[],t=[],o=s.reflectors??[];for(let r=0;r<12;r++){const n=o[r];n?(e.push(new Fe(n.x,n.z,n.width,n.heightWeight)),t.push(new F(n.colorHex))):(e.push(new Fe(0,0,1,0)),t.push(new F(0)))}const i=[new Fe(0,0,0,0),new Fe(0,0,0,0),new Fe(0,0,0,0)],a=new ve({vertexShader:To,fragmentShader:Ro,uniforms:{uTime:{value:0},uWaveScale:{value:s.waveScale??.22},uWaveSpeed:{value:s.waveSpeed??1},uSunDirection:{value:new O(-.85,.24,-.45).normalize()},uSunColor:{value:new F("#ffb464")},uMoonDirection:{value:new O(.55,.56,.62).normalize()},uMoonColor:{value:new F("#9bb8eb")},uNightFactor:{value:0},uHorizonColor:{value:new F("#f39c55")},uZenithColor:{value:new F("#23345e")},uWaterDeepColor:{value:new F("#10243b")},uWaterShallowColor:{value:new F("#2b495f")},uSpecularGlitter:{value:1.1},uFogDensity:{value:54e-5},uShorelineZ:{value:s.shorelineZ??0},uShorelineWidth:{value:s.shorelineWidth??3.5},uReflectorCount:{value:Math.min(o.length,12)},uReflectors:{value:e},uReflectorColors:{value:t},uBoatPos:{value:i}}});return a.userData.tvtCustomShader="WaterFresnelGLSL",a}function Ao(s,e,t,o){const i=s.uniforms;if(i.uTime.value=t,i.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),i.uSunColor.value.set(e.sunColorHex),i.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),i.uMoonColor.value.set(e.moonColorHex),i.uNightFactor.value=e.nightFactor,i.uHorizonColor.value.set(e.horizonColorHex),i.uZenithColor.value.set(e.zenithColorHex),i.uWaterDeepColor.value.set(e.waterDeepHex),i.uWaterShallowColor.value.set(e.waterShallowHex),i.uSpecularGlitter.value=e.specularGlitterStrength,i.uFogDensity.value=e.fogDensity,o){const a=i.uBoatPos.value;for(let r=0;r<3;r++){const n=o[r];n?a[r].set(n[0],n[1],n[2],n[3]):a[r].set(0,0,0,0)}}}const Go=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Io=`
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

  float fbm4(vec2 p) {
    float sum = 0.0;
    float amp = 0.55;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      sum += amp * vnoise(p);
      p = rot * p * 2.04;
      amp *= 0.48;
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

    // 2-layer animated FBM clouds with solar silver-lining
    if (dir.y > 0.015 && uCloudCoverage > 0.01) {
      vec2 cloudUv = dir.xz / (dir.y + 0.16);
      float layer1 = fbm4(cloudUv * 0.95 + vec2(uTime * 0.008, uTime * 0.004));
      float layer2 = fbm4(cloudUv * 2.15 - vec2(uTime * 0.013, -uTime * 0.006));
      float density = smoothstep(0.54 - uCloudCoverage * 0.18, 0.84, layer1 * 0.68 + layer2 * 0.32);
      float horizonFade = smoothstep(0.015, 0.22, dir.y);
      float silverLining = pow(mu, 7.0) * 0.65 * sunVis;
      vec3 cloudColor = uCloudTint * (0.82 + layer2 * 0.22) + uSunColor * silverLining;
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

    // Exact horizon color lock below horizon plane so water reflection seam = 0
    if (dir.y < 0.0) {
      sky = mix(uHorizonColor, uHorizonColor * 0.72, clamp(-dir.y * 4.0, 0.0, 1.0));
    }

    gl_FragColor = vec4(sky, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function zo(s=.62){const e=new ve({side:$e,depthWrite:!1,vertexShader:Go,fragmentShader:Io,uniforms:{uTime:{value:0},uSunDirection:{value:new O(-.85,.24,-.45).normalize()},uSunColor:{value:new F("#ffb464")},uMoonDirection:{value:new O(.55,.56,.62).normalize()},uZenithColor:{value:new F("#23345e")},uMidSkyColor:{value:new F("#7d566d")},uHorizonColor:{value:new F("#f39c55")},uCloudTint:{value:new F("#ffc184")},uCityGlowColor:{value:new F("#ff9d52")},uCityGlowIntensity:{value:.15},uStarVisibility:{value:0},uGoldenFactor:{value:.9},uCloudCoverage:{value:s}}});return e.userData.tvtCustomShader="AtmosphericSkyGLSL",e}function Lo(s,e,t){const o=s.uniforms;o.uTime.value=t,o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),o.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),o.uZenithColor.value.set(e.zenithColorHex),o.uMidSkyColor.value.set(e.midSkyColorHex),o.uHorizonColor.value.set(e.horizonColorHex),o.uCloudTint.value.set(e.cloudTintHex),o.uCityGlowColor.value.set(e.cityGlowColorHex),o.uCityGlowIntensity.value=e.cityGlowIntensity,o.uStarVisibility.value=e.starVisibility,o.uGoldenFactor.value=e.goldenFactor}const Fo={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},Eo=`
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
`,No=`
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
`;function yt(s={}){const e=s.mode??"fresnel-barrier",t=s.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),o=new ve({transparent:!0,depthWrite:e==="von-mises-fea",side:ze,blending:t?Et:lt,vertexShader:Eo,fragmentShader:No,uniforms:{uTime:{value:0},uFieldMode:{value:Fo[e]},uPrimaryColor:{value:new F(s.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new F(s.accentColorHex??"#f59e0b")},uOpacity:{value:s.opacity??.85},uStressScale:{value:s.stressScale??1},uPulseOrigin:{value:new O(0,0,0)},uPulseRadius:{value:0}}});return o.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,o}function et(s,e,t){const o=s.uniforms;o.uTime.value=e}const gt=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function Wo(s){let e="unknown",t="unknown";if(s)try{const i=s.getExtension("WEBGL_debug_renderer_info");if(i){const a=s.getParameter(i.UNMASKED_RENDERER_WEBGL),r=s.getParameter(i.UNMASKED_VENDOR_WEBGL);typeof a=="string"&&(e=a),typeof r=="string"&&(t=r)}else{const a=s.getParameter(s.RENDERER),r=s.getParameter(s.VENDOR);typeof a=="string"&&(e=a),typeof r=="string"&&(t=r)}}catch{}return!s||gt.test(e)||gt.test(t)?{tier:"balanced-swiftshader",rendererString:e,vendorString:t,maxDpr:1,shadowMapSize:512,enableBloom:!1,minFrameIntervalMs:100,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:t,maxDpr:2,shadowMapSize:2048,enableBloom:!0,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function Oo(){return{vec3A:new O,vec3B:new O,vec3C:new O,vec3D:new O,vec2A:new T,vec2B:new T,mat4A:new ht,mat4B:new ht,quatA:new Ot,colorA:new F,colorB:new F,raycaster:new ao,box3A:new io,frustumA:new so}}function Mt(s,e=.05){return!Number.isFinite(s)||s<=0?0:s>e?e:s}function Bo(s,e){return 1-Math.exp(-Math.max(0,s)*Math.max(0,e))}function bt(s,e,t,o){const i=Bo(t,o);return s.x+=(e.x-s.x)*i,s.y+=(e.y-s.y)*i,s.z+=(e.z-s.z)*i,s}function Vo(s,e,t,o={}){const i=o.resolutionScale??.5,a=s.getSize(new T),r=new no(s),n=new ro(e,t),c=new lo(new T(Math.max(1,Math.floor(a.x*i)),Math.max(1,Math.floor(a.y*i))),o.strength??.28,o.radius??.45,o.threshold??1.05),l=new co;return r.addPass(n),r.addPass(c),r.addPass(l),{render(d){r.render(d)},setSize(d,h){r.setSize(d,h),c.resolution.set(Math.max(1,Math.floor(d*i)),Math.max(1,Math.floor(h*i)))},dispose(){c.dispose(),l.dispose(),r.dispose()}}}const jt=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"];function _o(s){const e=s.getIndex();if(e)return Math.floor(e.count/3);const t=s.getAttribute("position");return t?Math.floor(t.count/3):0}function Uo(s,e,t){const o=new Set,i=new Set;let a=0,r=!1;s.environment instanceof Ze&&i.add(s.environment.uuid),s.traverse(l=>{if(l.visible&&(l instanceof ho&&l.castShadow&&(r=!0),l instanceof I)){(l.castShadow||l.receiveShadow)&&(r=!0);const d=_o(l.geometry);l instanceof Se?a+=d*l.count:a+=d;const h=Array.isArray(l.material)?l.material:[l.material];for(const m of h){if(!m)continue;if(m instanceof ve||m.userData?.tvtCustomShader){const f=typeof m.userData?.tvtCustomShader=="string"?m.userData.tvtCustomShader:m.uuid;o.add(f)}const p=m;for(const f of jt){const v=p[f];v instanceof Ze&&i.add(v.uuid)}}}});const n=e.info.render.triangles,c=e.info.render.calls;return{mode:t.mode??"threejs",sceneHasEnvironment:s.environment!==null&&s.environment!==void 0,totalTriangles:n>0?n:a,drawCalls:c,activeCustomShaders:o.size,pbrTextureCount:i.size,hasShadows:e.shadowMap.enabled&&r,hasRaycast:t.hasRaycast,renderTier:t.renderTier,fpsRolling:Math.round(t.fpsRolling*10)/10,disposed:t.disposed}}function jo(s){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=s)}class Yo{constructor(e){u(this,"container");u(this,"scene");u(this,"camera");u(this,"renderer");u(this,"tierProfile");u(this,"registry",new Co);u(this,"scratch",Oo());u(this,"ownsRenderer");u(this,"mode");u(this,"swiftshaderMinFrameIntervalMs");u(this,"swiftshaderMaxDpr");u(this,"onResizeCallback");u(this,"postProcessor",null);u(this,"activeTier");u(this,"hasRaycast");u(this,"rafId",null);u(this,"frameCallback",null);u(this,"lastTimestampMs",0);u(this,"lastRenderMs",0);u(this,"elapsedSec",0);u(this,"frameCounter",0);u(this,"fpsEma",60);u(this,"frameMsEma",4.2);u(this,"workMsEma",2.4);u(this,"slowFrameStreak",0);u(this,"isDocumentHidden",!1);u(this,"isInViewport",!0);u(this,"isDisposed",!1);u(this,"resizeObserver",null);u(this,"intersectionObserver",null);u(this,"handleVisibilityChange",()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))});u(this,"tick",e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0&&e-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}const t=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const o=t*.001,i=Mt(o,.05);this.elapsedSec+=i;const a=performance.now();this.frameCallback?.(i,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(i):this.renderer.render(this.scene,this.camera);const r=Math.max(.1,performance.now()-a);if(this.workMsEma=this.workMsEma*.85+r*.15,this.activeTier==="balanced-swiftshader"){const n=Math.min(60,1e3/Math.max(this.workMsEma,16.666));this.fpsEma=this.fpsEma*.82+n*.18}else if(t>.5&&t<1e3){this.frameMsEma=this.frameMsEma*.9+t*.1;const n=Math.min(120,1e3/Math.max(this.frameMsEma,1));this.fpsEma=this.fpsEma*.85+n*.15,this.frameMsEma>45?(this.slowFrameStreak+=1,this.slowFrameStreak>=24&&(this.activeTier="balanced-swiftshader",this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.postProcessor&&(this.postProcessor.dispose(),this.postProcessor=null),this.resize())):this.slowFrameStreak=0}this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%15===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()});this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??100,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??1,this.onResizeCallback=e.onResize,e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new Jt({antialias:e.antialias??!0,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0);const t=this.renderer.getContext();this.tierProfile=Wo(t),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=rt,this.renderer.toneMapping=Qt,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?eo:to,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.style.display="block",o.style.width="100%",o.style.height="100%",o.parentElement||this.container.appendChild(o),this.activeTier==="high-gpu"&&e.enablePostBloomOnHighGpu===!0&&(this.postProcessor=Vo(this.renderer,this.scene,this.camera,e.bloomOptions)),this.resize(),this.attachLifecycleObservers()}setHasRaycast(e){this.hasRaycast=e}get renderTier(){return this.activeTier}getFrameWorkMs(){return Math.round(this.workMsEma*10)/10}getFpsRolling(){return Math.round(this.fpsEma*10)/10}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),t=Math.max(1,Math.floor(e.width||this.container.clientWidth||1280)),o=Math.max(1,Math.floor(e.height||this.container.clientHeight||720)),i=typeof window<"u"&&window.devicePixelRatio||1,a=this.activeTier==="high-gpu"?Math.min(i,this.tierProfile.maxDpr):Math.min(i,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(a),this.renderer.setSize(t,o,!1),this.invalidateShadows(),this.camera instanceof Nt&&(this.camera.aspect=t/o,this.camera.updateProjectionMatrix()),this.postProcessor&&this.postProcessor.setSize(t,o),this.onResizeCallback?.(t,o,a)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const t=Mt(e);return this.elapsedSec+=t,this.frameCallback?.(t,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(t):this.renderer.render(this.scene,this.camera),this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=Uo(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsEma,disposed:this.isDisposed,mode:this.mode});return jo(e),e}attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const t=e[0];t&&(this.isInViewport=t.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(){this.isDisposed||this.rafId!==null||(this.rafId=requestAnimationFrame(this.tick))}dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof I||e instanceof oo||e instanceof Wt){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const o of t){if(!o)continue;const i=o;for(const a of jt){const r=i[a];r instanceof Ze&&r.dispose()}o.dispose()}}}),this.ownsRenderer){this.renderer.dispose();const e=this.renderer.domElement;e.parentElement===this.container&&this.container.removeChild(e)}this.publishTelemetrySnapshot()}}}function Xo(s,e,t,o,i,a=24){i.set(s[0],s[1],s[2]);const r=e.position.distanceTo(i);i.project(e);const n=i.z>1||i.z<-1,c=(i.x*.5+.5)*t,l=(-i.y*.5+.5)*o,d=!n&&c>=-a&&c<=t+a&&l>=-a&&l<=o+a;return{x:c,y:l,ndcX:i.x,ndcY:i.y,visible:d,behindCamera:n,distanceM:r}}class Zo{constructor(){u(this,"scratch",new O)}projectVisiblePins(e,t,o,i,a,r=14){const n=t.maxCompared??3,c=new Set((t.comparedIds??[]).slice(0,n)),l=[];for(const h of e){let m=null;if(t.hoveredId===h.id?m="hovered":t.selectedId===h.id?m="selected":c.has(h.id)&&(m="compared"),!m)continue;const p=Xo(h.worldPos,o,i,a,this.scratch);if(!p.visible)continue;const f=h.widthPx??176,v=h.heightPx??48,w=Math.min(Math.max(p.x+18,r),Math.max(r,i-f-r)),g=Math.min(Math.max(p.y-v-14,r),Math.max(r,a-v-r));l.push({anchor:h,role:m,proj:p,w:f,h:v,cx:w,cy:g})}const d=8;for(let h=0;h<4;h++)for(let m=0;m<l.length;m++)for(let p=m+1;p<l.length;p++){const f=l[m],v=l[p],w=Math.min(f.cx+f.w,v.cx+v.w)-Math.max(f.cx,v.cx)+d,g=Math.min(f.cy+f.h,v.cy+v.h)-Math.max(f.cy,v.cy)+d;if(w>0&&g>0){const b=g*.55;f.cy<=v.cy?(f.cy=Math.max(r,f.cy-b),v.cy=Math.min(Math.max(r,a-v.h-r),v.cy+b)):(v.cy=Math.max(r,v.cy-b),f.cy=Math.min(Math.max(r,a-f.h-r),f.cy+b))}}return l.map(h=>({id:h.anchor.id,anchorX:h.proj.x,anchorY:h.proj.y,cardX:h.cx,cardY:h.cy,widthPx:h.w,heightPx:h.h,role:h.role,title:h.anchor.title,subtitle:h.anchor.subtitle,badge:h.anchor.badge}))}}function _e(s,e,t,o,i){const a=(s%t+t)%t,r=(e%o+o)%o;let n=a*374761393+r*668265263+i*1442695041|0;return n=(n^n>>>13)*1274126177|0,n=n^n>>>16,(n>>>0)/4294967295}function xt(s){return s*s*s*(s*(s*6-15)+10)}function $o(s,e,t,o,i){const a=s*t,r=e*o,n=Math.floor(a),c=Math.floor(r),l=xt(a-n),d=xt(r-c),h=_e(n,c,t,o,i),m=_e(n+1,c,t,o,i),p=_e(n,c+1,t,o,i),f=_e(n+1,c+1,t,o,i),v=h+(m-h)*l,w=p+(f-p)*l;return v+(w-v)*d}function tt(s,e,t,o,i,a){let r=0,n=.5,c=0,l=t,d=o;for(let h=0;h<i;h++)r+=n*$o(s,e,l,d,a+h*131),c+=n,l*=2,d*=2,n*=.5;return c>0?r/c:0}function Xe(s){return s<0?0:s>1?1:s}function ot(s,e,t){const o=Xe((t-s)/Math.max(1e-6,e-s));return o*o*(3-2*o)}const St=[{lon:7,lat:48.5,rx:13,ry:7.2,weight:.74},{lon:21,lat:52,rx:16,ry:9,weight:.78},{lon:-4.2,lat:40.2,rx:6.2,ry:4.3,weight:.68},{lon:12.8,lat:43,rx:3.5,ry:4.8,weight:.58},{lon:-2.4,lat:54,rx:3.6,ry:4.5,weight:.66},{lon:-7.8,lat:53.3,rx:2,ry:2.1,weight:.55},{lon:13.5,lat:63.5,rx:7.8,ry:7.2,weight:.75},{lon:25.5,lat:64,rx:8.2,ry:5.8,weight:.7},{lon:-42,lat:72,rx:15,ry:10.5,weight:.8},{lon:-19,lat:65,rx:3.5,ry:2,weight:.58},{lon:10,lat:24,rx:24,ry:12.5,weight:.86},{lon:24,lat:5,rx:18,ry:21,weight:.8},{lon:46,lat:25,rx:13,ry:9,weight:.74},{lon:55,lat:56,rx:34,ry:16,weight:.86},{lon:98,lat:48,rx:36,ry:18,weight:.88},{lon:108,lat:26,rx:22,ry:14,weight:.78},{lon:78,lat:21,rx:11,ry:11,weight:.72},{lon:-100,lat:48,rx:30,ry:18,weight:.86},{lon:-82,lat:34,rx:16,ry:11,weight:.74},{lon:-60,lat:-15,rx:18,ry:24,weight:.82},{lon:134,lat:-25,rx:18,ry:11,weight:.78}],Ct=[{lon:3.3,lat:55.8,rx:5.2,ry:4.5,weight:.56},{lon:14,lat:36.2,rx:18,ry:4.2,weight:.62},{lon:20,lat:58,rx:4,ry:4,weight:.45},{lon:34,lat:43.2,rx:6.5,ry:2.5,weight:.5},{lon:-4.5,lat:45.8,rx:4.2,ry:3,weight:.42}],Dt=[{lon:-.1,lat:51.5,radius:1.4,power:1},{lon:-2.2,lat:53.5,radius:1.1,power:.85},{lon:4.5,lat:51.9,radius:1.5,power:.96},{lon:2.3,lat:48.8,radius:1.4,power:1},{lon:7.4,lat:51.4,radius:1.6,power:.94},{lon:8.7,lat:50.1,radius:1.2,power:.88},{lon:11.6,lat:48.1,radius:1.1,power:.84},{lon:13.4,lat:52.5,radius:1.3,power:.88},{lon:9.2,lat:45.4,radius:1.5,power:.96},{lon:12.5,lat:41.9,radius:1.2,power:.86},{lon:-3.7,lat:40.4,radius:1.2,power:.9},{lon:2.1,lat:41.4,radius:1.1,power:.84},{lon:12.5,lat:55.7,radius:1,power:.82},{lon:10.7,lat:59.9,radius:.9,power:.78},{lon:18,lat:59.3,radius:1,power:.8},{lon:21,lat:52.2,radius:1.3,power:.84},{lon:16.4,lat:48.2,radius:1.1,power:.82},{lon:29,lat:41,radius:1.5,power:.92},{lon:31.2,lat:30,radius:1.6,power:.95},{lon:37.6,lat:55.7,radius:1.8,power:.92},{lon:-74,lat:40.7,radius:2.2,power:1},{lon:116.4,lat:39.9,radius:2.4,power:.96},{lon:121.5,lat:31.2,radius:2.2,power:.98},{lon:139.7,lat:35.7,radius:1.8,power:.98}];function Ko(s=512,e){const t=s*2,o=new Uint8Array(new ArrayBuffer(t*s*4));for(let a=0;a<s;a++){const r=a/s,n=(r-.5)*180,c=Math.abs(n);for(let l=0;l<t;l++){const d=l/t,h=d*360-180;let m=0;for(let A=0;A<St.length;A++){const k=St[A];let P=h-k.lon;P>180&&(P-=360),P<-180&&(P+=360);const L=P/k.rx,U=(n-k.lat)/k.ry,B=L*L+U*U;B<4.2&&(m+=k.weight*Math.exp(-B*1.18))}for(let A=0;A<Ct.length;A++){const k=Ct[A];let P=h-k.lon;P>180&&(P-=360),P<-180&&(P+=360);const L=P/k.rx,U=(n-k.lat)/k.ry,B=L*L+U*U;B<3.6&&(m-=k.weight*Math.exp(-B*1.38))}const p=tt(d,r,10,5,4,709),f=tt(d,r,28,14,3,1031),v=tt(d,r,20,10,3,919),w=m+(p-.5)*.42+(f-.5)*.14+(v-.5)*.1,g=.465,b=w>g,S=w-g,x=Xe(.48+S*.68+(b?Math.pow(v,2.2)*.14:0)),R=Math.exp(-Math.pow((c-23)/11.5,2))*ot(-18,52,h),z=ot(67.5,80,c+(p-.5)*8),D=Xe(.16+R*.65+z*.85+(f-.5)*.22);let j=0;if(b)for(let A=0;A<Dt.length;A++){const k=Dt[A];let P=h-k.lon;P>180&&(P-=360),P<-180&&(P+=360);const L=Math.hypot(P,(n-k.lat)*1.25);if(L<k.radius*3){const U=Math.exp(-Math.pow(L/k.radius,1.75))*k.power,B=Math.exp(-Math.pow(L/(k.radius*2.2),1.35))*k.power*.38;j=Math.max(j,U+B)}}const _=Xe(j),M=b?0:ot(.26,g,w),G=(a*t+l)*4;o[G]=Math.round(x*255),o[G+1]=Math.round(D*255),o[G+2]=Math.round(_*255),o[G+3]=Math.round(M*255)}}const i=new Gt(o,t,s,It,zt);return i.colorSpace=Ye,i.wrapS=nt,i.wrapT=uo,i.magFilter=Lt,i.minFilter=Ft,i.generateMipmaps=!0,i.needsUpdate=!0,e?.track(i),i}const qo=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalDir;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vLocalDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Jo=`
  uniform sampler2D uEarthData;
  uniform float uTime;
  uniform vec3 uSunDirection;
  uniform vec3 uCycloneDir;
  uniform float uCycloneIntensity;
  uniform float uCycloneRadius;
  uniform float uHemisphereSign;
  uniform float uCloudOpacity;
  uniform float uCityLightsStrength;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalDir;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.12);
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

  // Strictly 3-octave FBM for SwiftShader 60 FPS compliance
  float fbmCloud(vec2 p) {
    float sum = 0.0;
    float amp = 0.55;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      sum += amp * vnoise(p);
      p = rot * p * 2.12;
      amp *= 0.48;
    }
    return sum;
  }

  float ggxSpec(vec3 N, vec3 V, vec3 L, float rough) {
    vec3 H = normalize(V + L);
    float NdotH = max(dot(N, H), 0.0);
    float a = rough * rough;
    float a2 = a * a;
    float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
    return a2 / (3.14159265 * denom * denom + 1e-4);
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDirection);
    vec3 localN = normalize(vLocalDir);

    vec4 earth = texture2D(uEarthData, vUv);
    float elev = earth.r;
    float biome = earth.g;
    float cityMask = earth.b;
    float shelf = earth.a;

    // Sub-pixel procedural coastline & mountain micro-relief (ZERO blocky texels from ISS!)
    float coastFbm = fbmCloud(vUv * vec2(58.0, 29.0));
    float microElev = elev + (coastFbm - 0.5) * 0.068;
    float landMask = smoothstep(0.474, 0.489, microElev);
    float coastRim = smoothstep(0.440, 0.480, microElev) * (1.0 - landMask);
    float mountainMask = smoothstep(0.66, 0.88, microElev);

    // Baked elevation gradient + fractal relief for crisp orbital mountain hillshade
    float elevDx = texture2D(uEarthData, vUv + vec2(0.0020, 0.0)).r - elev;
    float elevDy = texture2D(uEarthData, vUv + vec2(0.0, 0.0040)).r - elev;
    float landTex = fbmCloud(vUv * vec2(96.0, 48.0));

    // Rich NASA Blue Marble orbital palette (deep Atlantic navy, North Sea turquoise shelf,
    // forested emerald Europe, Alpine relief, golden Sahara)
    vec3 deepOcean = vec3(0.009, 0.044, 0.128);
    vec3 midOcean = vec3(0.018, 0.092, 0.218);
    vec3 shallowShelf = vec3(0.042, 0.240, 0.335);
    vec3 oceanCol = mix(deepOcean, midOcean, smoothstep(0.10, 0.46, elev));
    oceanCol = mix(oceanCol, shallowShelf, clamp(shelf * 0.55 + coastRim * 0.72, 0.0, 0.88));

    vec3 lushLand = vec3(0.064, 0.155, 0.088);
    vec3 highlandLand = vec3(0.195, 0.185, 0.128);
    vec3 desertLand = vec3(0.45, 0.34, 0.21);
    vec3 polarSnow = vec3(0.76, 0.83, 0.90);
    vec3 landCol = mix(lushLand, highlandLand, smoothstep(0.22, 0.56, biome + (landTex - 0.5) * 0.16));
    landCol = mix(landCol, desertLand, smoothstep(0.55, 0.80, biome));
    landCol = mix(landCol, polarSnow, max(smoothstep(0.84, 0.95, biome), mountainMask * 0.65));
    // Crisp orbital mountain & terrain texture modulation
    float reliefShade = clamp(0.86 + landTex * 0.28 + (elevDx * 6.5 - elevDy * 4.2) * landMask, 0.66, 1.32);
    landCol *= reliefShade;

    vec3 surfaceAlbedo = mix(oceanCol, landCol, landMask);

    // Solar terminator scattering (warm crimson-amber band right along NdotL ~ 0)
    float NdotL = dot(N, L);
    float dayFactor = smoothstep(-0.10, 0.24, NdotL);
    float diffuse = max(NdotL, 0.0);
    float terminatorBand = exp(-pow((NdotL - 0.02) / 0.15, 2.0));
    vec3 sunsetTint = vec3(0.95, 0.42, 0.12);
    vec3 sunTint = mix(vec3(0.96, 0.93, 0.88), vec3(1.0, 0.58, 0.26), terminatorBand * 0.82);

    vec3 litSurface = surfaceAlbedo * (sunTint * (diffuse * 1.05) + vec3(0.022, 0.042, 0.090) * (0.28 + 0.72 * dayFactor));
    litSurface += surfaceAlbedo * sunsetTint * terminatorBand * 0.20;

    // Controlled GGX solar ocean glint (silky specular shimmer, zero whiteout!)
    float oceanMask = 1.0 - landMask;
    float specTight = ggxSpec(N, V, L, 0.14);
    float specBroad = ggxSpec(N, V, L, 0.32);
    vec3 oceanGlint = mix(vec3(0.90, 0.88, 0.82), vec3(1.0, 0.64, 0.28), terminatorBand) *
      (specTight * 0.22 + specBroad * 0.14) * oceanMask * smoothstep(0.0, 0.28, NdotL);
    litSurface += oceanGlint;

    // NASA Black Marble sub-pixel sparkling golden city lights & arterial highway web (ZERO blocky pixels!)
    float nightMask = smoothstep(0.14, -0.10, NdotL);
    if (nightMask > 0.01 && cityMask > 0.02 && landMask > 0.30) {
      vec2 pGrid1 = vUv * vec2(440.0, 220.0);
      vec2 gId1 = floor(pGrid1);
      vec2 gUv1 = fract(pGrid1) - 0.5;
      vec2 jit1 = vec2(hash21(gId1), hash21(gId1 + 17.3)) * 0.62 - 0.31;
      float spark1 = smoothstep(0.24, 0.02, length(gUv1 - jit1)) * step(0.38, hash21(gId1 + 41.7));

      vec2 pGrid2 = vUv * vec2(880.0, 440.0);
      vec2 gId2 = floor(pGrid2);
      vec2 gUv2 = fract(pGrid2) - 0.5;
      vec2 jit2 = vec2(hash21(gId2 + 9.1), hash21(gId2 + 53.2)) * 0.60 - 0.30;
      float spark2 = smoothstep(0.22, 0.02, length(gUv2 - jit2)) * step(0.52, hash21(gId2 + 83.1));

      float web = 1.0 - abs(vnoise(vUv * vec2(150.0, 75.0)) * 2.0 - 1.0);
      float roadFilament = pow(clamp(web, 0.0, 1.0), 11.0) * smoothstep(0.15, 0.70, cityMask);
      float coreHub = pow(cityMask, 3.0) * 0.52;

      float env = smoothstep(0.03, 0.52, cityMask) * landMask;
      float cityIntensity = (spark1 * 1.15 + spark2 * 0.88 + roadFilament * 0.72 + coreHub) * env;
      vec3 cityGold = mix(vec3(1.0, 0.56, 0.14), vec3(1.0, 0.92, 0.68), clamp(spark1 * 0.85 + coreHub, 0.0, 1.0));
      litSurface += cityGold * cityIntensity * nightMask * uCityLightsStrength * 1.55;
    }

    // Global 3-octave wispy weather clouds + rotating Category-3+ Tropical Cyclone spiral eye-wall
    vec2 cloudCoord = vec2(vUv.x * 16.0 + uTime * 0.010, vUv.y * 8.0);
    float globalCloud = fbmCloud(cloudCoord);
    float swirlBands = fbmCloud(cloudCoord * 1.95 - vec2(uTime * 0.014, 0.0));
    float cloudDensity = smoothstep(0.54, 0.84, globalCloud * 0.62 + swirlBands * 0.38) * uCloudOpacity;

    // Geodesic tangent frame centered on uCycloneDir for authentic spherical logarithmic spiral
    vec3 cDir = normalize(uCycloneDir);
    vec3 cUp = abs(cDir.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 cEast = normalize(cross(cUp, cDir));
    vec3 cNorth = cross(cDir, cEast);

    vec3 diffVec = localN - cDir * dot(localN, cDir);
    float angDist = acos(clamp(dot(localN, cDir), -1.0, 1.0));
    float cycR = angDist / max(uCycloneRadius, 0.02);

    float cycloneCloud = 0.0;
    float cycloneEyeRim = 0.0;
    if (cycR < 2.4 && uCycloneIntensity > 0.02) {
      float tx = dot(diffVec, cEast);
      float ty = dot(diffVec, cNorth);
      float theta = atan(ty, tx);
      float spiralPhase = theta * 3.0 + uHemisphereSign * (6.8 * log(max(cycR, 0.06)) - uTime * (1.2 + uCycloneIntensity * 1.4));
      float arms = pow(0.5 + 0.5 * sin(spiralPhase), 1.35);
      float armTex = fbmCloud(vec2(cycR * 4.2, theta * 2.0 + uTime * 0.12));
      float eyeWall = smoothstep(0.11, 0.25, cycR) * (1.0 - smoothstep(0.45, 2.25, cycR));
      float innerRing = exp(-pow((cycR - 0.24) / 0.09, 2.0));
      cycloneCloud = clamp((eyeWall * (0.35 + 0.65 * arms) * (0.55 + 0.50 * armTex) + innerRing * 0.72) * uCycloneIntensity, 0.0, 0.90);
      // Crisp dark calm eye clearing revealing deep Atlantic ocean beneath
      float eyeClear = smoothstep(0.08, 0.19, cycR);
      cycloneCloud *= eyeClear;
      cycloneEyeRim = innerRing * uCycloneIntensity;
    }

    float totalCloud = clamp(max(cloudDensity * 0.72, cycloneCloud * 0.92), 0.0, 0.90);
    vec3 cloudDayCol = mix(vec3(0.86, 0.90, 0.96), vec3(0.96, 0.64, 0.36), terminatorBand * 0.85);
    vec3 cloudLit = cloudDayCol * (0.06 + 0.88 * max(NdotL, 0.0)) + sunsetTint * terminatorBand * 0.24;
    // Crisp high-altitude silver-white convective tops on inner eyewall (ZERO cartoon red blob!)
    cloudLit += vec3(0.28, 0.42, 0.52) * cycloneEyeRim * (0.20 + 0.18 * (1.0 - dayFactor));

    vec3 composed = mix(litSurface * (1.0 - totalCloud * 0.28 * dayFactor), cloudLit, totalCloud);

    // Calibrated Rayleigh atmospheric Fresnel limb uplift along Earth's curved horizon
    float NdotV = max(dot(N, V), 0.001);
    float rim = pow(1.0 - NdotV, 3.4);
    float sunLimb = smoothstep(-0.24, 0.48, NdotL);
    vec3 rayleighDay = vec3(0.18, 0.58, 0.98);
    vec3 rayleighGolden = vec3(0.98, 0.52, 0.16);
    vec3 limbColor = mix(rayleighDay, rayleighGolden, terminatorBand * 0.88);
    composed += limbColor * rim * (0.18 + 0.88 * sunLimb);

    gl_FragColor = vec4(composed, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Qo(s){const e=new ve({vertexShader:qo,fragmentShader:Jo,uniforms:{uEarthData:{value:s},uTime:{value:0},uSunDirection:{value:new O(-.46,.34,.82).normalize()},uCycloneDir:{value:new O(.32,.46,.82).normalize()},uCycloneIntensity:{value:.85},uCycloneRadius:{value:.18},uHemisphereSign:{value:1},uCloudOpacity:{value:.62},uCityLightsStrength:{value:1.25}}});return e.userData.tvtCustomShader="PlanetaryAtmosphereLimbGLSL:surface",e}const es=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ts=`
  uniform vec3 uSunDirection;
  uniform vec3 uDayColor;
  uniform vec3 uTerminatorColor;
  uniform float uIntensity;
  uniform float uPower;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDirection);

    float viewDot = abs(dot(N, V));
    float shellFalloff = pow(clamp(1.0 - viewDot, 0.0, 1.0), uPower);
    float outerFade = smoothstep(0.0, 0.28, viewDot);
    float limbProfile = shellFalloff * outerFade;

    float sunDot = dot(N, L);
    float sunSide = smoothstep(-0.28, 0.42, sunDot);
    float terminator = exp(-pow((sunDot - 0.05) / 0.22, 2.0));

    vec3 col = mix(uDayColor, uTerminatorColor, terminator * 0.86);
    float alpha = limbProfile * (0.12 + 0.88 * sunSide + 0.32 * terminator) * uIntensity;

    gl_FragColor = vec4(col * (1.05 + terminator * 0.45), clamp(alpha, 0.0, 0.88));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function kt(s){const e=new ve({transparent:!0,depthWrite:!1,blending:Et,side:s?.side??$e,vertexShader:es,fragmentShader:ts,uniforms:{uSunDirection:{value:new O(-.46,.34,.82).normalize()},uDayColor:{value:new F(s?.dayColorHex??"#0ea5e9")},uTerminatorColor:{value:new F(s?.terminatorColorHex??"#f59e0b")},uIntensity:{value:s?.intensity??1.05},uPower:{value:s?.power??3.8}}});return e.userData.tvtCustomShader="PlanetaryAtmosphereLimbGLSL:limb",e}const os=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ss=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uHemisphereSign;
  uniform vec3 uCoreColor;
  uniform vec3 uOuterColor;
  uniform float uSelected;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float theta = atan(p.y, p.x);
    float spin = theta * 3.0 + uHemisphereSign * (6.4 * log(max(r, 0.08)) - uTime * (1.4 + uIntensity * 1.4));
    float spiral = pow(0.5 + 0.5 * sin(spin), 2.0);
    float fineArm = pow(0.5 + 0.5 * sin(spin * 2.0 + 1.2), 2.4);

    // Crisp hairline meteorological telemetry rings (RMW amber eyewall + outer cyan isobars)
    float rmwRing = exp(-pow((r - 0.21) / 0.016, 2.0)) * 0.72;
    float isobar1 = exp(-pow((r - 0.52) / 0.012, 2.0)) * 0.42;
    float isobar2 = exp(-pow((r - 0.82) / 0.011, 2.0)) * 0.30;
    float outerFade = (1.0 - smoothstep(0.58, 0.98, r)) * smoothstep(0.14, 0.26, r);
    float spiralCloud = outerFade * (spiral * 0.55 + fineArm * 0.28);

    vec3 cloudCol = mix(vec3(0.76, 0.88, 0.96), vec3(0.95, 0.98, 1.0), spiral);
    vec3 col = mix(cloudCol, uOuterColor, clamp((isobar1 + isobar2) * 1.35, 0.0, 0.9));
    col = mix(col, uCoreColor, clamp(rmwRing * 1.15, 0.0, 0.92));

    float alpha = clamp(
      (spiralCloud * 0.42 + rmwRing * 0.55 + (isobar1 + isobar2) * 0.52) * (0.48 + 0.44 * uIntensity),
      0.0,
      0.66
    );
    gl_FragColor = vec4(col * (0.95 + uSelected * 0.28), alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function is(){const s=new ve({transparent:!0,depthWrite:!1,blending:lt,side:ze,vertexShader:os,fragmentShader:ss,uniforms:{uTime:{value:0},uIntensity:{value:.85},uHemisphereSign:{value:1},uCoreColor:{value:new F("#fbbf24")},uOuterColor:{value:new F("#38bdf8")},uSelected:{value:0}}});return s.userData.tvtCustomShader="CycloneVortexGLSL",s}const as=`
  attribute float aAxial;
  attribute float aDeficit;

  varying vec2 vUv;
  varying float vAxial;
  varying float vDeficit;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    vAxial = aAxial;
    vDeficit = aDeficit;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ns=`
  uniform float uTime;
  uniform float uWindSpeed;
  uniform vec3 uCleanColor;
  uniform vec3 uDeficitColor;
  uniform float uOpacity;
  uniform float uIsGhost;

  varying vec2 vUv;
  varying float vAxial;
  varying float vDeficit;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float edgeSoft = pow(abs(dot(N, V)), 0.85);

    float flowSpeed = 0.65 + uWindSpeed * 0.08;
    float helixA = 0.5 + 0.5 * sin(vAxial * 14.0 - uTime * flowSpeed * 2.2 + vUv.y * 6.28318);
    float helixB = 0.5 + 0.5 * cos(vAxial * 22.0 - uTime * flowSpeed * 2.8 - vUv.y * 12.56637);
    float eddy = 0.72 + 0.28 * (helixA * 0.6 + helixB * 0.4);

    float entryFade = smoothstep(0.0, 0.09, vAxial);
    float tailFade = pow(1.0 - smoothstep(0.15, 1.0, vAxial), 1.45);

    vec3 col = mix(uCleanColor, uDeficitColor, clamp(vDeficit * (1.0 - vAxial * 0.35), 0.0, 1.0));
    col *= (0.85 + eddy * 0.24);

    float ghostDash = uIsGhost > 0.5 ? (0.42 + 0.58 * smoothstep(0.25, 0.75, sin(vAxial * 26.0))) : 1.0;
    float alpha = entryFade * tailFade * edgeSoft * eddy * uOpacity * ghostDash;

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.46));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Pt(s){const e=s?.isGhost??!1,t=new ve({transparent:!0,depthWrite:!1,side:ze,blending:lt,vertexShader:as,fragmentShader:ns,uniforms:{uTime:{value:0},uWindSpeed:{value:9.8},uCleanColor:{value:new F(s?.cleanColorHex??"#0d9488")},uDeficitColor:{value:new F(s?.deficitColorHex??"#0284c7")},uOpacity:{value:s?.opacity??(e?.24:.34)},uIsGhost:{value:e?1:0}}});return t.userData.tvtCustomShader=e?"VolumetricFieldGLSL:wake-ghost":"VolumetricFieldGLSL:wake-plume",t}const Q=30,Ue=new O(-19.5,-25.5,-13),st=-.94,it=54.15,at=2.85,rs={golden:17.25,noon:12.5,night:20.5};function Ge(s,e,t){const o=(e+180)/360*Math.PI*2,i=(90-s)/180*Math.PI;return t.set(-Math.cos(o)*Math.sin(i),Math.cos(i),Math.sin(o)*Math.sin(i)),t.normalize()}function Yt(s,e=.25){const t=s.getAttribute("position"),o=s.getAttribute("uv");if(!(!t||!o)){for(let i=0;i<t.count;i++){const a=t.getX(i),r=t.getY(i),n=t.getZ(i);o.setXY(i,(a+n*.5)*e+.5,r*e+.5)}o.needsUpdate=!0}}function ls(){const s=[new T(.01,-1.6),new T(.54,-1.6),new T(.5,0),new T(.47,1.05),new T(.76,1.12),new T(.76,1.32),new T(.56,1.35),new T(.44,1.88),new T(.49,1.94),new T(.42,2.02),new T(.01,2.02)],e=new Ke(s,18);return e.computeVertexNormals(),e}function cs(){const s=[new T(.41,2),new T(.39,3.6),new T(.405,3.64),new T(.385,3.68),new T(.34,5.4),new T(.352,5.44),new T(.335,5.48),new T(.28,7.15),new T(.3,7.28),new T(.01,7.28)],e=new Ke(s,18);return e.computeVertexNormals(),e}function hs(){const s=new Bt;s.moveTo(-1.15,-.34),s.lineTo(.82,-.34),s.quadraticCurveTo(1.16,-.32,1.2,-.06),s.lineTo(1.2,.28),s.quadraticCurveTo(1.12,.46,.8,.48),s.lineTo(-.88,.48),s.quadraticCurveTo(-1.18,.44,-1.24,.14),s.lineTo(-1.24,-.18),s.quadraticCurveTo(-1.24,-.34,-1.15,-.34);const e=new Vt(s,{depth:.78,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.08,bevelThickness:.08});return e.translate(0,0,-.39),Yt(e,.35),e.computeVertexNormals(),e}function us(){const s=[],e=[],t=[],o=[];let i=0;const a=[new T(.005,.92),new T(.18,.72),new T(.32,.42),new T(.39,.06),new T(.36,-.24),new T(.005,-.24)],r=new Ke(a,14);r.rotateZ(-Math.PI/2),r.computeVertexNormals(),(m=>{const p=m.getAttribute("position"),f=m.getAttribute("normal"),v=m.getAttribute("uv"),w=m.getIndex();for(let g=0;g<p.count;g++)s.push(p.getX(g),p.getY(g),p.getZ(g)),e.push(f.getX(g),f.getY(g),f.getZ(g)),t.push(v?v.getX(g):.5,v?v.getY(g):.5);if(w)for(let g=0;g<w.count;g++)o.push(w.getX(g)+i);else for(let g=0;g<p.count;g++)o.push(i+g);i+=p.count,m.dispose()})(r);const c=4.65,l=9,d=8;for(let m=0;m<3;m++){const p=m*Math.PI*2/3,f=Math.cos(p),v=Math.sin(p),w=i;for(let b=0;b<=l;b++){const S=b/l,x=.34+S*c,R=S<.16?.17+S*1.4:.4*Math.pow(1-(S-.16)/.86,.72)+.04,z=R*(S<.2?.42:.18+.12*(1-S)),D=(1-S)*.28+.04,j=Math.cos(D),_=Math.sin(D);for(let M=0;M<=d;M++){const G=M/d*Math.PI*2,A=Math.cos(G)*R*.5,k=Math.sin(G)*z*.5+S*.12,P=k*j-A*_,L=k*_+A*j,U=x*f-L*v,B=x*v+L*f,J=.28+P;s.push(J,U,B),e.push(0,1,0),t.push(M/d,S)}}const g=d+1;for(let b=0;b<l;b++)for(let S=0;S<d;S++){const x=w+b*g+S,R=x+g,z=R+1,D=x+1;o.push(x,R,D),o.push(R,z,D)}i+=(l+1)*g}const h=new Ne;return h.setAttribute("position",new pe(s,3)),h.setAttribute("normal",new pe(e,3)),h.setAttribute("uv",new pe(t,2)),h.setIndex(o),h.computeVertexNormals(),h}function ds(s,e,t=12,o=28){const i=[],a=[],r=[];for(let l=0;l<=t;l++){const d=l/t,h=d*e,m=Math.sin(h),p=Math.cos(h);for(let f=0;f<=o;f++){const v=f/o*Math.PI*2,w=s*m*Math.cos(v),g=s*m*Math.sin(v),b=s*p;i.push(w,g,b),a.push(.5+.5*d*Math.cos(v),.5+.5*d*Math.sin(v))}}const n=o+1;for(let l=0;l<t;l++)for(let d=0;d<o;d++){const h=l*n+d,m=h+n,p=m+1,f=h+1;r.push(h,m,f),r.push(m,p,f)}const c=new Ne;return c.setAttribute("position",new pe(i,3)),c.setAttribute("uv",new pe(a,2)),c.setIndex(r),c.computeVertexNormals(),c}function Tt(s,e,t){const o=[],i=[],a=[],r=[],n=[],d=s.windDirectionDeg*Math.PI/180,h=Math.cos(d),m=Math.sin(d),p=7.45,f=.0145,v=Math.max(12,s.streamwiseSpacingD*s.rotorDiameterM*.88*f),w=s.rotorDiameterM*.5*.023,g=(s.rows-1)*s.streamwiseSpacingD*s.rotorDiameterM*.5,b=(s.cols-1)*s.crosswindSpacingD*s.rotorDiameterM*.5;let S=0;for(const R of e.turbines){const z=(R.xM-g)*f,D=(R.yM-b)*f,_=(t?0:R.yawDeg)*Math.PI/180,M=.5*Math.pow(Math.cos(_),2)*Math.sin(_)*s.thrustCoeffCt,G=t?.88:Math.min(1,Math.max(.12,(R.wakeDeficitPct+14)/50)),A=S;for(let P=0;P<=12;P++){const L=P/12,U=.4+L*v,B=L*s.streamwiseSpacingD*s.rotorDiameterM*.88,J=1+1.45*s.wakeDecayK*B/s.rotorDiameterM,Z=w*Math.min(J,1.48),V=M*B/(1+s.wakeDecayK*B/s.rotorDiameterM)*f*2.35,W=z+U*h-V*m,ie=D+U*m+V*h;for(let ee=0;ee<=14;ee++){const te=ee/14*Math.PI*2,we=Math.cos(te),he=Math.sin(te),ae=we*Z,ne=he*Z*.82,re=W-ae*m,ke=Math.max(.75,p+ne),Pe=ie+ae*h;o.push(re,ke,Pe),i.push(L,ee/14),a.push(L),r.push(G)}}const k=15;for(let P=0;P<12;P++)for(let L=0;L<14;L++){const U=A+P*k+L,B=U+k,J=B+1,Z=U+1;n.push(U,B,Z),n.push(B,J,Z)}S+=13*k}const x=new Ne;return x.setAttribute("position",new pe(o,3)),x.setAttribute("uv",new pe(i,2)),x.setAttribute("aAxial",new pe(a,1)),x.setAttribute("aDeficit",new pe(r,1)),x.setIndex(n),x.computeVertexNormals(),x}class ms{constructor(e){u(this,"runtime");u(this,"scene");u(this,"camera");u(this,"diurnalPmrem");u(this,"sunLight");u(this,"moonLight");u(this,"hemiLight");u(this,"offshoreFog");u(this,"orbitalGroup",new be);u(this,"offshoreGroup",new be);u(this,"earthPivot",new be);u(this,"earthMat");u(this,"innerLimbMat");u(this,"outerLimbMat");u(this,"rossbyMat");u(this,"hvdcRibbonMat");u(this,"cycloneMat");u(this,"rossbyGroup",new be);u(this,"satelliteGroup",new be);u(this,"cycloneHitMesh");u(this,"northSeaHubHitMesh");u(this,"cycloneCapMesh");u(this,"northSeaHubBeaconMesh");u(this,"offshoreSkyMat");u(this,"waterMat");u(this,"wakePlumeMat");u(this,"wakeGhostMat");u(this,"wakePlumeMesh");u(this,"wakeGhostMesh");u(this,"monopileInst");u(this,"towerInst");u(this,"nacelleInst");u(this,"rotorInst");u(this,"beaconInst");u(this,"turbineHitMesh");u(this,"selectedRingMesh");u(this,"hvdcHitMesh");u(this,"bessSocBarMesh");u(this,"bessSocMat");u(this,"ctvVesselGroup",new be);u(this,"camTargetPos",new O);u(this,"camTargetLook",new O);u(this,"camCurrentLook",new O(-4.5,-4,-6.5));u(this,"orbitYawOffset",0);u(this,"orbitPitchOffset",0);u(this,"orbitZoomFactor",1);u(this,"maxTurbines",64);u(this,"activeTurbineCount",20);u(this,"turbineIds",[]);u(this,"turbineWorldX",new Float32Array(64));u(this,"turbineWorldZ",new Float32Array(64));u(this,"turbineYawRad",new Float32Array(64));u(this,"turbineRotorSpin",new Float32Array(64));u(this,"turbineSpinSpeed",new Float32Array(64));u(this,"turbinePowerMw",new Float32Array(64));u(this,"turbineDeficitPct",new Float32Array(64));u(this,"lastRossbySig","");u(this,"lastWakeSig","");u(this,"lastScaleMode","orbital");u(this,"lastCameraPreset","horizon");u(this,"lastLightingKey","");u(this,"currentState",null);u(this,"dummyObj",new mo);u(this,"tmpVecA",new O);u(this,"tmpVecB",new O);u(this,"tmpVecC",new O);u(this,"tmpQuat",new Ot);u(this,"tmpEuler",new fo(0,0,0,"YXZ"));u(this,"tmpColor",new F);u(this,"spaceBgColor",new F("#020611"));u(this,"calloutManager",new Zo);u(this,"calloutAnchors",[]);u(this,"ctvBoats",[[0,0,0,0]]);u(this,"isDisposed",!1);this.runtime=e,this.scene=e.scene,this.camera=e.camera;const t=e.registry;this.scene.background=new F("#020611"),this.offshoreFog=new Rt("#1c2a48",.0014),this.diurnalPmrem=new So(e.renderer,"vernal"),t.track(this.diurnalPmrem);const o=e.tierProfile.shadowMapSize;this.sunLight=new ut("#ffb464",2.95),this.sunLight.position.set(-48,34,52),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(o,o),this.sunLight.shadow.camera.near=4,this.sunLight.shadow.camera.far=210,this.sunLight.shadow.camera.left=-52,this.sunLight.shadow.camera.right=52,this.sunLight.shadow.camera.top=52,this.sunLight.shadow.camera.bottom=-52,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.moonLight=new ut("#9bb8eb",.25),this.moonLight.position.set(42,36,-32),this.scene.add(this.moonLight),this.hemiLight=new po("#8db4e2","#172338",.85),this.scene.add(this.hemiLight);const i=wt({size:512,preset:"brushed-titanium",normalStrength:.45,registry:t}),a=wt({size:512,preset:"champagne-gold",normalStrength:.5,registry:t}),r=Po({size:512,cols:6,rows:3,normalStrength:.55,includeEmissive:!0,registry:t}),n=ko({size:512,normalStrength:.52,registry:t});this.scene.add(this.orbitalGroup),this.earthPivot.position.copy(Ue),this.earthPivot.rotation.y=st,this.orbitalGroup.add(this.earthPivot);const c=Ko(512,t);this.earthMat=Qo(c),t.track(this.earthMat);const l=new ge(Q,112,72);t.track(l);const d=new I(l,this.earthMat);d.receiveShadow=!0,this.earthPivot.add(d),this.innerLimbMat=kt({dayColorHex:"#38bdf8",terminatorColorHex:"#fb923c",intensity:.72,power:3.8,side:yo}),this.outerLimbMat=kt({dayColorHex:"#22d3ee",terminatorColorHex:"#f59e0b",intensity:1.15,power:3.4,side:$e}),t.trackMany([this.innerLimbMat,this.outerLimbMat]);const h=new ge(Q*1.008,72,48),m=new ge(Q*1.032,72,48);t.trackMany([h,m]),this.earthPivot.add(new I(h,this.innerLimbMat)),this.earthPivot.add(new I(m,this.outerLimbMat)),this.rossbyMat=yt({mode:"streamline-ribbon",primaryColorHex:"#06b6d4",accentColorHex:"#fbbf24",opacity:.6,additive:!1}),t.track(this.rossbyMat),this.earthPivot.add(this.rossbyGroup),this.cycloneMat=is(),t.track(this.cycloneMat);const p=ds(Q+.18,.175,12,28);t.track(p),this.cycloneCapMesh=new I(p,this.cycloneMat),this.earthPivot.add(this.cycloneCapMesh);const f=new ge(4.2,12,10),v=new je({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1});t.trackMany([f,v]),this.cycloneHitMesh=new I(f,v),this.cycloneHitMesh.userData.pickHit={kind:"cyclone",id:"CYCLONE-EYE"},this.earthPivot.add(this.cycloneHitMesh),this.hvdcRibbonMat=yt({mode:"streamline-ribbon",primaryColorHex:"#2dd4bf",accentColorHex:"#99f6e4",opacity:.76,additive:!1}),t.track(this.hvdcRibbonMat);const w=new dt(.28,.44,32);w.rotateX(-Math.PI/2);const g=new je({color:"#2dd4bf",side:ze,transparent:!0,opacity:.92,depthWrite:!1});t.trackMany([w,g]),this.northSeaHubBeaconMesh=new I(w,g),this.positionOnEarthSurface(this.northSeaHubBeaconMesh,it,at,Q+.14),this.earthPivot.add(this.northSeaHubBeaconMesh);const b=new ge(3.2,12,10);t.track(b),this.northSeaHubHitMesh=new I(b,v),this.positionOnEarthSurface(this.northSeaHubHitMesh,it,at,Q+.5),this.northSeaHubHitMesh.userData.pickHit={kind:"north-sea-hub",id:"DOGGER-BANK-HUB"},this.earthPivot.add(this.northSeaHubHitMesh);const S=[[51.5,-.1],[59.9,10.7],[51.9,4.4],[53.5,10],[55.5,8.4]],x=Ge(it,at,new O).multiplyScalar(Q+.1);for(const[te,we]of S){const he=Ge(te,we,new O).multiplyScalar(Q+.1),ae=x.clone().add(he).normalize().multiplyScalar(Q+.22),ne=new mt(x,ae,he),re=new qe(ne,22,.032,6,!1);t.track(re),this.earthPivot.add(new I(re,this.hvdcRibbonMat))}this.buildOrbitalSatellite(i,a,r),this.satelliteGroup.scale.setScalar(.62),this.satelliteGroup.position.set(8.2,7.6,3.6),this.satelliteGroup.rotation.set(.24,-.52,-.16),this.orbitalGroup.add(this.satelliteGroup),this.buildOrbitalStarfield(),this.offshoreGroup.visible=!1,this.scene.add(this.offshoreGroup),this.offshoreSkyMat=zo(.56),t.track(this.offshoreSkyMat);const R=new ge(420,32,20);t.track(R),this.offshoreGroup.add(new I(R,this.offshoreSkyMat));const z=[{x:-24,z:-22,width:5.5,heightWeight:1.25,colorHex:"#2dd4bf"},{x:-16,z:-12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:0,z:-12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:16,z:-12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:-16,z:0,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:0,z:0,width:2.2,heightWeight:.95,colorHex:"#f59e0b"},{x:16,z:0,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:-16,z:12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:0,z:12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:16,z:12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"}];this.waterMat=Ho({waveScale:.16,waveSpeed:1.05,shorelineZ:-380,shorelineWidth:2,reflectors:z}),t.track(this.waterMat);const D=new At(760,760,64,64);D.rotateX(-Math.PI/2),t.track(D);const j=new I(D,this.waterMat);j.receiveShadow=!0,this.offshoreGroup.add(j);const _=ls(),M=cs(),G=hs(),A=us(),k=new ge(.16,10,8),P=new He(2.6,2.2,11.5,10);P.translate(0,5.75,0),t.trackMany([_,M,G,A,k,P]);const L=new q({color:"#eab308",map:a.map,normalMap:a.normalMap,normalScale:new T(.18,.18),roughnessMap:a.roughnessMap,roughness:.44,metalness:.24}),U=new q({color:"#eef4fa",map:i.map,normalMap:i.normalMap,normalScale:new T(.16,.16),roughnessMap:i.roughnessMap,roughness:.36,metalness:.26}),B=new q({color:"#f1f5f9",map:i.map,normalMap:i.normalMap,normalScale:new T(.15,.15),roughnessMap:i.roughnessMap,roughness:.34,metalness:.34}),J=new q({color:"#f8fafc",roughness:.28,metalness:.12}),Z=new q({color:"#ff4d6d",emissive:"#f43f5e",emissiveIntensity:2.2,roughness:.2,metalness:.1});t.trackMany([L,U,B,J,Z]),this.monopileInst=new Se(_,L,this.maxTurbines),this.towerInst=new Se(M,U,this.maxTurbines),this.nacelleInst=new Se(G,B,this.maxTurbines),this.rotorInst=new Se(A,J,this.maxTurbines),this.beaconInst=new Se(k,Z,this.maxTurbines),this.turbineHitMesh=new Se(P,v,this.maxTurbines),this.monopileInst.castShadow=!0,this.monopileInst.receiveShadow=!0,this.towerInst.castShadow=!0,this.towerInst.receiveShadow=!0,this.nacelleInst.castShadow=!0,this.rotorInst.castShadow=!0,this.turbineHitMesh.userData.isTurbineHit=!0,this.offshoreGroup.add(this.monopileInst,this.towerInst,this.nacelleInst,this.rotorInst,this.beaconInst,this.turbineHitMesh);const H=new dt(1.55,2.05,36);H.rotateX(-Math.PI/2);const V=new je({color:"#2dd4bf",side:ze,transparent:!0,opacity:.88,depthWrite:!1});t.trackMany([H,V]),this.selectedRingMesh=new I(H,V),this.selectedRingMesh.position.y=.25,this.selectedRingMesh.visible=!1,this.offshoreGroup.add(this.selectedRingMesh),this.wakePlumeMat=Pt({cleanColorHex:"#2dd4bf",deficitColorHex:"#38bdf8",opacity:.42,isGhost:!1}),this.wakeGhostMat=Pt({cleanColorHex:"#fb7185",deficitColorHex:"#f43f5e",opacity:.34,isGhost:!0}),t.trackMany([this.wakePlumeMat,this.wakeGhostMat]);const W=new Ne;this.wakePlumeMesh=new I(W,this.wakePlumeMat),this.wakeGhostMesh=new I(W,this.wakeGhostMat),this.wakeGhostMesh.visible=!1,this.offshoreGroup.add(this.wakePlumeMesh,this.wakeGhostMesh),this.bessSocMat=new q({color:"#14b8a6",emissive:"#2dd4bf",emissiveIntensity:1.5,roughness:.25,metalness:.4}),t.track(this.bessSocMat);const{hitMesh:ie,socBarMesh:ee}=this.buildHvdcSubstation(L,i,n,v);this.hvdcHitMesh=ie,this.bessSocBarMesh=ee,this.buildCrewTransferVessel(B,L),this.offshoreGroup.add(this.ctvVesselGroup),this.applyCameraTargetImmediate("horizon",!1),this.camera.position.copy(this.camTargetPos),this.camCurrentLook.copy(this.camTargetLook),this.camera.lookAt(this.camCurrentLook)}positionOnEarthSurface(e,t,o,i){const a=Ge(t,o,this.tmpVecA);e.position.copy(a).multiplyScalar(i),this.tmpVecB.set(0,1,0),e.quaternion.setFromUnitVectors(this.tmpVecB,a)}buildOrbitalSatellite(e,t,o){const i=this.runtime.registry,a=new q({color:"#f0cc7e",map:t.map,normalMap:t.normalMap,normalScale:new T(.24,.24),roughnessMap:t.roughnessMap,metalnessMap:t.metalnessMap,emissive:"#8f5e1e",emissiveIntensity:.28,roughness:.32,metalness:.85}),r=new q({color:"#dce6f2",map:e.map,normalMap:e.normalMap,normalScale:new T(.18,.18),roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,emissive:"#334155",emissiveIntensity:.26,roughness:.26,metalness:.82}),n=new q({color:"#1e427d",map:o.map,normalMap:o.normalMap,normalScale:new T(.22,.22),roughnessMap:o.roughnessMap,metalnessMap:o.metalnessMap,emissiveMap:o.emissiveMap,emissive:"#38bdf8",emissiveIntensity:.28,roughness:.22,metalness:.62});i.trackMany([a,r,n]);const c=new He(.55,.62,1.32,6),l=new I(c,a);l.castShadow=!0,l.receiveShadow=!0;const d=[new T(.02,0),new T(.24,.04),new T(.45,.16),new T(.56,.3)],h=new Ke(d,18),m=new I(h,r);m.position.set(0,-.82,.24),m.rotation.x=Math.PI*.72,m.castShadow=!0;const p=new He(.045,.045,4.9,8);p.rotateZ(Math.PI/2);const f=new I(p,r),v=new ye(1.88,.04,.76),w=new I(v,n);w.position.set(-1.58,0,0),w.castShadow=!0,w.receiveShadow=!0;const g=new I(v,n);g.position.set(1.58,0,0),g.castShadow=!0,g.receiveShadow=!0;const b=new He(.18,.22,.56,14),S=new I(b,r);S.position.set(0,-.78,-.22),i.trackMany([c,h,p,v,b]),this.satelliteGroup.add(l,m,f,w,g,S)}buildOrbitalStarfield(){const e=this.runtime.registry,t=1800,o=new Float32Array(t*3),i=new Float32Array(t*3);let a=133791;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967295);for(let l=0;l<t;l++){const d=r(),h=r(),m=d*Math.PI*2,p=Math.acos(2*h-1),f=135+r()*85;o[l*3]=f*Math.sin(p)*Math.cos(m),o[l*3+1]=f*Math.cos(p),o[l*3+2]=f*Math.sin(p)*Math.sin(m);const v=r(),w=.45+Math.pow(r(),2.2)*.55;v<.35?(i[l*3]=.72*w,i[l*3+1]=.86*w,i[l*3+2]=1*w):v<.75?(i[l*3]=.94*w,i[l*3+1]=.96*w,i[l*3+2]=1*w):(i[l*3]=1*w,i[l*3+1]=.86*w,i[l*3+2]=.68*w)}const n=new Ne;n.setAttribute("position",new ft(o,3)),n.setAttribute("color",new ft(i,3));const c=new vo({size:.72,vertexColors:!0,transparent:!0,opacity:.92,sizeAttenuation:!0,depthWrite:!1});e.trackMany([n,c]),this.orbitalGroup.add(new Wt(n,c))}buildHvdcSubstation(e,t,o,i){const a=this.runtime.registry,r=new be;r.position.set(-25.5,0,-21),this.offshoreGroup.add(r);const n=new q({color:"#475569",map:o.map,normalMap:o.normalMap,normalScale:new T(.22,.22),roughnessMap:o.roughnessMap,roughness:.56,metalness:.45}),c=new q({color:"#cbd5e1",map:t.map,normalMap:t.normalMap,normalScale:new T(.18,.18),roughnessMap:t.roughnessMap,roughness:.38,metalness:.64}),l=new q({color:"#15803d",roughness:.62,metalness:.12});a.trackMany([n,c,l]);const d=new He(.42,.52,4.6,12),h=[[-3.1,-2.4],[3.1,-2.4],[-3.1,2.4],[3.1,2.4]];for(const[G,A]of h){const k=new I(d,e);k.position.set(G,1.2,A),k.castShadow=!0,r.add(k)}const m=new ye(8.2,.65,6.4),p=new I(m,n);p.position.set(0,3.6,0),p.castShadow=!0,p.receiveShadow=!0;const f=new ye(5.6,2.5,4.4),v=new I(f,c);v.position.set(-.7,5.15,0),v.castShadow=!0;const w=new He(1.9,1.9,.22,20),g=new I(w,l);g.position.set(3.4,6.5,.8);const b=new ye(.95,2.4,.95),S=new I(b,n);S.position.set(2.9,5.1,-1.5);const x=new ye(.72,2.1,.72);x.translate(0,1.05,0);const R=new I(x,this.bessSocMat);R.position.set(2.9,4.05,-1.5);const z=new mt(new O(-4,3.5,0),new O(-12,2.2,-5),new O(-24,.3,-14)),D=new qe(z,24,.22,8,!1),j=new I(D,this.hvdcRibbonMat),_=new ye(9.5,7.2,7.6),M=new I(_,i);return M.position.set(0,4,0),M.userData.pickHit={kind:"hvdc-substation",id:"HVDC-BESS-HUB-01"},a.trackMany([d,m,f,w,b,x,D,_]),r.add(p,v,g,S,R,j,M),{hitMesh:M,socBarMesh:R}}buildCrewTransferVessel(e,t){const o=this.runtime.registry,i=new q({color:"#0f172a",roughness:.42,metalness:.48});o.track(i);const a=new Bt;a.moveTo(-1.45,-.35),a.lineTo(1.1,-.35),a.lineTo(1.75,0),a.lineTo(1.1,.35),a.lineTo(-1.45,.35),a.closePath();const r=new Vt(a,{depth:.48,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});r.rotateX(Math.PI/2),Yt(r,.4);const n=new I(r,i);n.position.y=.52;const c=new ye(2.3,.14,.72),l=new I(c,t);l.position.set(-.1,.58,0);const d=new ye(1.15,.54,.58),h=new I(d,e);h.position.set(-.25,.88,0),o.trackMany([r,c,d]),this.ctvVesselGroup.add(n,l,h),this.ctvVesselGroup.scale.setScalar(1.35)}rebuildRossbyRibbons(e,t){for(;this.rossbyGroup.children.length>0;){const n=this.rossbyGroup.children[0];n.geometry.dispose(),this.rossbyGroup.remove(n)}const o=e.rossbyWavenumber,i=Math.max(-62,Math.min(62,e.latitudeDeg)),a=9.5*Math.pow(5/o,.58)*(1+.002*t.cyclonePressureDeficitHpa),r=[{latOff:-4.2,altOff:.4,radius:.12},{latOff:0,altOff:.62,radius:.17},{latOff:4.5,altOff:.84,radius:.11}];for(let n=0;n<r.length;n++){const c=r[n],l=[],d=96;for(let f=0;f<=d;f++){const v=-180+f/d*360,w=Math.sin((v*o+n*18)*Math.PI/180),g=Math.max(-75,Math.min(75,i+c.latOff+a*w)),b=Ge(g,v,new O).multiplyScalar(Q+c.altOff);l.push(b)}const h=new wo(l,!0),m=new qe(h,112,c.radius,7,!0),p=new I(m,this.rossbyMat);this.rossbyGroup.add(p)}}rebuildOffshoreArray(e,t){const i=(e.rows-1)*e.streamwiseSpacingD*e.rotorDiameterM*.5,a=(e.cols-1)*e.crosswindSpacingD*e.rotorDiameterM*.5,r=e.windDirectionDeg*Math.PI/180;this.activeTurbineCount=Math.min(this.maxTurbines,t.turbines.length),this.monopileInst.count=this.activeTurbineCount,this.towerInst.count=this.activeTurbineCount,this.nacelleInst.count=this.activeTurbineCount,this.rotorInst.count=this.activeTurbineCount,this.beaconInst.count=this.activeTurbineCount,this.turbineHitMesh.count=this.activeTurbineCount,this.turbineIds.length=this.activeTurbineCount;for(let n=0;n<this.activeTurbineCount;n++){const c=t.turbines[n],l=(c.xM-i)*.0145,d=(c.yM-a)*.0145,h=-r+c.yawDeg*Math.PI/180;this.turbineIds[n]=c.turbineId,this.turbineWorldX[n]=l,this.turbineWorldZ[n]=d,this.turbineYawRad[n]=h,this.turbinePowerMw[n]=c.powerMw,this.turbineDeficitPct[n]=c.wakeDeficitPct,this.turbineSpinSpeed[n]=c.powerMw>.01?.55+c.inflowMs*.17:.04,this.turbineRotorSpin[n]===0&&(this.turbineRotorSpin[n]=n*1.17%(Math.PI*2)),this.dummyObj.position.set(l,0,d),this.dummyObj.rotation.set(0,0,0),this.dummyObj.scale.set(1,1,1),this.dummyObj.updateMatrix(),this.monopileInst.setMatrixAt(n,this.dummyObj.matrix),this.towerInst.setMatrixAt(n,this.dummyObj.matrix),this.turbineHitMesh.setMatrixAt(n,this.dummyObj.matrix),this.dummyObj.position.set(l,7.45,d),this.dummyObj.rotation.set(0,h,0),this.dummyObj.updateMatrix(),this.nacelleInst.setMatrixAt(n,this.dummyObj.matrix);const m=l-Math.cos(h)*.72,p=d+Math.sin(h)*.72;this.dummyObj.position.set(m,8.08,p),this.dummyObj.rotation.set(0,0,0),this.dummyObj.updateMatrix(),this.beaconInst.setMatrixAt(n,this.dummyObj.matrix);const f=Math.min(1,c.powerMw/Math.max(1,e.ratedPowerMw));this.tmpColor.setRGB(1-f*.55,.35+f*.55,.48+f*.32),this.beaconInst.setColorAt(n,this.tmpColor)}this.monopileInst.instanceMatrix.needsUpdate=!0,this.towerInst.instanceMatrix.needsUpdate=!0,this.nacelleInst.instanceMatrix.needsUpdate=!0,this.beaconInst.instanceMatrix.needsUpdate=!0,this.beaconInst.instanceColor&&(this.beaconInst.instanceColor.needsUpdate=!0),this.turbineHitMesh.instanceMatrix.needsUpdate=!0,this.wakePlumeMesh.geometry.dispose(),this.wakePlumeMesh.geometry=Tt(e,t,!1),this.wakeGhostMesh.geometry.dispose(),this.wakeGhostMesh.geometry=Tt(e,t,!0),this.updateRotorMatrices(0),this.runtime.invalidateShadows()}updateRotorMatrices(e){for(let t=0;t<this.activeTurbineCount;t++){this.turbineRotorSpin[t]=(this.turbineRotorSpin[t]+this.turbineSpinSpeed[t]*e)%(Math.PI*2);const o=this.turbineYawRad[t],i=this.turbineWorldX[t]-Math.cos(o)*1.12,a=this.turbineWorldZ[t]+Math.sin(o)*1.12;this.tmpEuler.set(this.turbineRotorSpin[t],o+Math.PI,0,"YXZ"),this.tmpQuat.setFromEuler(this.tmpEuler),this.dummyObj.position.set(i,7.48,a),this.dummyObj.quaternion.copy(this.tmpQuat),this.dummyObj.scale.set(1,1,1),this.dummyObj.updateMatrix(),this.rotorInst.setMatrixAt(t,this.dummyObj.matrix)}this.rotorInst.instanceMatrix.needsUpdate=!0}applyCameraTargetImmediate(e,t){const o=t?2.4:0;if(e==="horizon")this.camTargetPos.set(12.2+o*.45,11.2,23),this.camTargetLook.set(-2.8+o*.35,-3.5,-6.5);else if(e==="cyclone"){const i=this.getCycloneWorldPosition(this.tmpVecC),a=this.tmpVecB.copy(i).sub(Ue).normalize();this.camTargetPos.copy(i).addScaledVector(a,11.4),this.camTargetPos.x+=2.2+o*.25,this.camTargetPos.y+=2,this.camTargetLook.copy(i).addScaledVector(a,-1.2)}else e==="offshore"?(this.camTargetPos.set(-37,20,35.5),this.camTargetLook.set(2.5+o*1.1,4.8,-3.5)):(this.camTargetPos.set(-44,26.5,16),this.camTargetLook.set(-4+o*1.1,4.8,-8.5))}getCycloneWorldPosition(e){const t=this.currentState?Math.max(-42,Math.min(48,this.currentState.atmosphereParams.latitudeDeg*.94)):42.3,i=-22.5+(this.currentState?(this.currentState.forecastDay-1)*1.4:0);return Ge(t,i,e).multiplyScalar(Q+.24),e.applyAxisAngle(this.tmpVecA.set(0,1,0),st),e.add(Ue),e}syncState(e){this.currentState=e;const t=e.cameraPreset==="offshore"||e.cameraPreset==="gridflow"?"offshore":"orbital",o=t!==this.lastScaleMode,i=e.cameraPreset!==this.lastCameraPreset;o&&(this.lastScaleMode=t,this.orbitalGroup.visible=t==="orbital",this.offshoreGroup.visible=t==="offshore",this.scene.fog=t==="offshore"?this.offshoreFog:null,this.scene.background=t==="orbital"?this.spaceBgColor:null,this.orbitYawOffset=0,this.orbitPitchOffset=0,this.orbitZoomFactor=1),i&&(this.lastCameraPreset=e.cameraPreset,this.orbitYawOffset=0,this.orbitPitchOffset=0,this.orbitZoomFactor=1);const a=rs[e.lightingPreset],r=e.cameraPreset==="gridflow"?Math.max(4.5,Math.min(23.5,e.dispatchHour+.25)):a,n=`${e.lightingPreset}|${r.toFixed(2)}|${t}`,c=this.diurnalPmrem.applyToScene(this.scene,this.runtime.renderer,r,"vernal",{sunLight:this.sunLight,moonLight:this.moonLight,hemiLight:this.hemiLight,fog:t==="offshore"?this.offshoreFog:void 0,sunDistance:120});n!==this.lastLightingKey&&(this.lastLightingKey=n,this.runtime.invalidateShadows());const l=this.earthMat.uniforms.uSunDirection.value;if(e.lightingPreset==="noon")l.set(.52,.56,.64).normalize(),this.earthMat.uniforms.uCityLightsStrength.value=.55;else if(e.lightingPreset==="night")l.set(-.78,.14,-.61).normalize(),this.earthMat.uniforms.uCityLightsStrength.value=1.75;else{const b=(e.dispatchHour-17)/24*.55;l.set(-.46+b,.34,.82).normalize(),this.earthMat.uniforms.uCityLightsStrength.value=1.25}this.innerLimbMat.uniforms.uSunDirection.value.copy(l),this.outerLimbMat.uniforms.uSunDirection.value.copy(l);const d=Math.max(-42,Math.min(48,e.atmosphereParams.latitudeDeg*.94)),h=-22.5+(e.forecastDay-1)*1.4,m=Ge(d,h,this.tmpVecA);this.earthMat.uniforms.uCycloneDir.value.copy(m);const p=Math.min(1,Math.max(.18,e.atmosphereResult.cyclonePressureDeficitHpa/95));this.earthMat.uniforms.uCycloneIntensity.value=p,this.earthMat.uniforms.uCycloneRadius.value=.155+e.atmosphereResult.cycloneRmwKm/58*.055;const f=e.atmosphereParams.latitudeDeg>=0?1:-1;this.earthMat.uniforms.uHemisphereSign.value=f,this.tmpVecB.set(0,0,1),this.cycloneCapMesh.quaternion.setFromUnitVectors(this.tmpVecB,m),this.cycloneHitMesh.position.copy(m).multiplyScalar(Q+.5),this.cycloneMat.uniforms.uIntensity.value=p,this.cycloneMat.uniforms.uHemisphereSign.value=f,this.cycloneMat.uniforms.uSelected.value=e.selectedOrbitalTarget==="cyclone"?1:0;const v=`${e.atmosphereParams.rossbyWavenumber}|${e.atmosphereParams.latitudeDeg.toFixed(1)}|${e.atmosphereResult.cyclonePressureDeficitHpa.toFixed(1)}|${e.atmosphereResult.synopticRegime}`;v!==this.lastRossbySig&&(this.lastRossbySig=v,this.rebuildRossbyRibbons(e.atmosphereParams,e.atmosphereResult),e.atmosphereResult.synopticRegime==="RETROGRADING_TROUGH"?(this.rossbyMat.uniforms.uPrimaryColor.value.set("#818cf8"),this.rossbyMat.uniforms.uAccentColor.value.set("#38bdf8")):e.atmosphereResult.synopticRegime==="ZONAL_JET_SURGE"?(this.rossbyMat.uniforms.uPrimaryColor.value.set("#f59e0b"),this.rossbyMat.uniforms.uAccentColor.value.set("#fef08a")):(this.rossbyMat.uniforms.uPrimaryColor.value.set("#06b6d4"),this.rossbyMat.uniforms.uAccentColor.value.set("#fbbf24")));const w=`${e.wakeParams.rows}|${e.wakeParams.cols}|${e.wakeParams.layout}|${e.wakeParams.yawSteeringEnabled}|${e.wakeParams.yawAngleDeg.toFixed(1)}|${e.wakeParams.windDirectionDeg.toFixed(1)}|${e.wakeParams.freestreamWindMs.toFixed(1)}|${e.wakeParams.streamwiseSpacingD.toFixed(1)}|${e.wakeParams.wakeDecayK.toFixed(3)}|${e.wakeResult.totalPowerMw.toFixed(2)}`;w!==this.lastWakeSig&&(this.lastWakeSig=w,this.rebuildOffshoreArray(e.wakeParams,e.wakeResult)),this.wakeGhostMesh.visible=e.showWakeDiff,this.wakePlumeMat.uniforms.uWindSpeed.value=e.wakeParams.freestreamWindMs,this.wakeGhostMat.uniforms.uWindSpeed.value=e.wakeParams.freestreamWindMs,this.waterMat.uniforms.uWaveSpeed.value=.72+e.wakeParams.freestreamWindMs*.048;const g=e.gridResult.hourly[Math.max(0,Math.min(23,e.dispatchHour))];if(g){const b=Math.max(.08,Math.min(1,g.socPct/100));this.bessSocBarMesh.scale.y=b,g.bessDischargeGw>.01?(this.bessSocMat.color.set("#f59e0b"),this.bessSocMat.emissive.set("#fb923c")):g.bessChargeGw>.01?(this.bessSocMat.color.set("#14b8a6"),this.bessSocMat.emissive.set("#2dd4bf")):(this.bessSocMat.color.set("#38bdf8"),this.bessSocMat.emissive.set("#0ea5e9"))}if(e.selectedTurbineId&&t==="offshore"){const b=this.turbineIds.indexOf(e.selectedTurbineId);b>=0?(this.selectedRingMesh.position.set(this.turbineWorldX[b],.28,this.turbineWorldZ[b]),this.selectedRingMesh.visible=!0):this.selectedRingMesh.visible=!1}else this.selectedRingMesh.visible=!1;Lo(this.offshoreSkyMat,c,0),Ao(this.waterMat,c,0,this.ctvBoats),this.waterMat.uniforms.uFogDensity.value=2e-4,e.lightingPreset==="night"?(this.waterMat.uniforms.uWaterDeepColor.value.set("#030d1a"),this.waterMat.uniforms.uWaterShallowColor.value.set("#0b243b")):e.lightingPreset==="noon"?(this.waterMat.uniforms.uWaterDeepColor.value.set("#072442"),this.waterMat.uniforms.uWaterShallowColor.value.set("#124d6e")):(this.waterMat.uniforms.uWaterDeepColor.value.set("#071d34"),this.waterMat.uniforms.uWaterShallowColor.value.set("#10405c")),this.offshoreFog.density=75e-5,this.applyCameraTargetImmediate(e.cameraPreset,e.drawerOpen),o&&(this.camera.position.copy(this.camTargetPos),this.camCurrentLook.copy(this.camTargetLook),this.camera.lookAt(this.camCurrentLook)),this.rebuildCalloutAnchors(e)}rebuildCalloutAnchors(e){if(this.calloutAnchors.length=0,this.lastScaleMode==="orbital"){const t=this.getCycloneWorldPosition(this.tmpVecC);this.calloutAnchors.push({id:"CYCLONE-EYE",worldPos:[t.x,t.y,t.z],title:`${e.atmosphereResult.cycloneCategory.replace(/_/g," ")}`,subtitle:`${e.atmosphereParams.cycloneCentralPressureHpa.toFixed(0)} hPa · Vmax ${e.atmosphereResult.hollandPeakWindMs.toFixed(1)} m/s`,badge:`RMW ${e.atmosphereResult.cycloneRmwKm.toFixed(0)} km`,widthPx:214,heightPx:50});const o=this.tmpVecB.copy(this.northSeaHubBeaconMesh.position).applyAxisAngle(this.tmpVecA.set(0,1,0),st).add(Ue);this.calloutAnchors.push({id:"DOGGER-BANK-HUB",worldPos:[o.x,o.y,o.z],title:"North Sea 20-WTG Park",subtitle:`${e.wakeResult.totalPowerMw.toFixed(1)} MW · Yaw +${e.wakeResult.yawSteeringAepGainPct.toFixed(2)}%`,badge:"CLICK TO ZOOM",widthPx:210,heightPx:50})}else{for(let o=0;o<this.activeTurbineCount;o++){const i=e.wakeResult.turbines[o];i&&this.calloutAnchors.push({id:i.turbineId,worldPos:[this.turbineWorldX[o],9.4,this.turbineWorldZ[o]],title:`${i.turbineId} · ${i.powerMw.toFixed(2)} MW`,subtitle:`Yaw ${i.yawDeg.toFixed(1)} deg · Inflow ${i.inflowMs.toFixed(2)} m/s`,badge:`-${i.wakeDeficitPct.toFixed(1)}% wake`,widthPx:218,heightPx:50})}const t=e.gridResult.hourly[Math.max(0,Math.min(23,e.dispatchHour))];this.calloutAnchors.push({id:"HVDC-BESS-HUB-01",worldPos:[-25.5,8.2,-21],title:"Dogger Bank HVDC & BESS",subtitle:`SoC ${t?t.socPct.toFixed(1):"45.0"}% · ${e.gridResult.renewablePenetrationPct.toFixed(1)}% Clean`,badge:`${t?t.gridFrequencyHz.toFixed(2):"50.00"} Hz`,widthPx:218,heightPx:50})}}applyOrbitDrag(e,t){this.orbitYawOffset=Math.max(-.85,Math.min(.85,this.orbitYawOffset-e*.0055)),this.orbitPitchOffset=Math.max(-.42,Math.min(.45,this.orbitPitchOffset+t*.0045))}applyZoom(e){this.orbitZoomFactor=Math.max(.62,Math.min(1.42,this.orbitZoomFactor+e*7e-4))}resetOrbit(){this.orbitYawOffset=0,this.orbitPitchOffset=0,this.orbitZoomFactor=1}pickAtNdc(e,t,o){if(o.vec2A.set(e,t),o.raycaster.setFromCamera(o.vec2A,this.camera),this.lastScaleMode==="orbital"){const a=o.raycaster.intersectObjects([this.cycloneHitMesh,this.northSeaHubHitMesh],!1);return a.length>0&&a[0].object.userData.pickHit?a[0].object.userData.pickHit:null}const i=o.raycaster.intersectObjects([this.turbineHitMesh,this.hvdcHitMesh],!1);if(i.length>0){const a=i[0];if(a.object===this.turbineHitMesh&&typeof a.instanceId=="number"){const r=this.turbineIds[a.instanceId];if(r)return{kind:"turbine",id:r}}if(a.object.userData.pickHit)return a.object.userData.pickHit}return null}projectCallouts(e,t){if(!this.currentState)return[];const o=this.lastScaleMode==="orbital"?this.currentState.selectedOrbitalTarget==="cyclone"?"CYCLONE-EYE":this.currentState.selectedOrbitalTarget==="north-sea-hub"?"DOGGER-BANK-HUB":null:this.currentState.selectedTurbineId;return this.calloutManager.projectVisiblePins(this.calloutAnchors,{hoveredId:this.currentState.hoveredTargetId,selectedId:o},this.camera,e,t)}updateFrame(e,t,o){if(this.isDisposed)return;const i=this.currentState?this.currentState.isPlaying:!0,a=i?t:t*0,r=i?e:0;o.vec3A.copy(this.camTargetPos).sub(this.camTargetLook);const n=o.vec3A.length()*this.orbitZoomFactor,c=Math.atan2(o.vec3A.x,o.vec3A.z)+this.orbitYawOffset,l=Math.max(-.35,Math.min(1.22,Math.asin(Math.max(-.98,Math.min(.98,o.vec3A.y/Math.max(.01,o.vec3A.length()))))+this.orbitPitchOffset));if(o.vec3B.set(this.camTargetLook.x+Math.cos(l)*Math.sin(c)*n,this.camTargetLook.y+Math.sin(l)*n,this.camTargetLook.z+Math.cos(l)*Math.cos(c)*n),bt(this.camera.position,o.vec3B,7.5,e),bt(this.camCurrentLook,this.camTargetLook,8.5,e),this.camera.lookAt(this.camCurrentLook),this.lastScaleMode==="orbital")this.earthMat.uniforms.uTime.value=a,this.cycloneMat.uniforms.uTime.value=a,et(this.rossbyMat,a),et(this.hvdcRibbonMat,a*1.15),this.satelliteGroup.position.y=7.6+Math.sin(a*.75)*.14,this.satelliteGroup.rotation.z=-.16+Math.sin(a*.45)*.04;else{r>0&&this.updateRotorMatrices(r);const d=a*.16,h=-10+Math.cos(d)*14.5,m=20.5+Math.sin(d)*5.2,p=-Math.sin(d)*14.5,f=Math.cos(d)*5.2,v=Math.atan2(f,p);if(this.ctvVesselGroup.position.set(h,Math.sin(a*2.2)*.08,m),this.ctvVesselGroup.rotation.set(Math.sin(a*1.8)*.04,-v,Math.cos(a*2.1)*.03),this.ctvBoats[0]=[h,m,v,.92],this.waterMat.uniforms.uTime.value=a,this.waterMat.uniforms.uBoatPos.value[0].set(h,m,v,.92),this.offshoreSkyMat.uniforms.uTime.value=a,this.wakePlumeMat.uniforms.uTime.value=a,this.wakeGhostMat.uniforms.uTime.value=a,et(this.hvdcRibbonMat,a*1.25),this.selectedRingMesh.visible){const g=1+Math.sin(t*3.2)*.08;this.selectedRingMesh.scale.set(g,1,g)}}}dispose(){if(!this.isDisposed){for(this.isDisposed=!0;this.rossbyGroup.children.length>0;){const e=this.rossbyGroup.children[0];e.geometry.dispose(),this.rossbyGroup.remove(e)}this.wakePlumeMesh.geometry.dispose(),this.wakeGhostMesh.geometry.dispose()}}}function ws(s){const{cameraPreset:e,lightingPreset:t,dispatchHour:o,forecastDay:i,showWakeDiff:a,isPlaying:r,resetToken:n,selectedTurbineId:c,selectedOrbitalTarget:l,drawerOpen:d,atmosphereParams:h,atmosphereResult:m,wakeParams:p,wakeResult:f,gridResult:v,copy:w,onPickHit:g,onHoverChange:b}=s,S=$.useRef(null),x=$.useRef(null),R=$.useRef(null),z=$.useRef(null),D=$.useRef(null),j=$.useRef(""),_=$.useRef(g),M=$.useRef(b);_.current=g,M.current=b;const[G,A]=$.useState(!1),[k,P]=$.useState([]),L=$.useRef({cameraPreset:e,lightingPreset:t,dispatchHour:o,forecastDay:i,showWakeDiff:a,isPlaying:r,selectedTurbineId:c,hoveredTargetId:null,selectedOrbitalTarget:l,drawerOpen:d,atmosphereParams:h,atmosphereResult:m,wakeParams:p,wakeResult:f,gridResult:v});L.current={cameraPreset:e,lightingPreset:t,dispatchHour:o,forecastDay:i,showWakeDiff:a,isPlaying:r,selectedTurbineId:c,hoveredTargetId:D.current,selectedOrbitalTarget:l,drawerOpen:d,atmosphereParams:h,atmosphereResult:m,wakeParams:p,wakeResult:f,gridResult:v},$.useEffect(()=>{const H=S.current;if(!H)return;let V=null,W=null,ie=0,ee=0;try{const N=new Ht,X=H.getBoundingClientRect(),K=Math.max(.5,(X.width||1180)/Math.max(1,X.height||720)),oe=new Nt(40,K,.25,1100);V=new Yo({container:H,scene:N,camera:oe,hasRaycast:!0,enablePostBloomOnHighGpu:!1,swiftshaderMinFrameIntervalMs:100,swiftshaderMaxDpr:1,antialias:!0}),W=new ms(V),W.syncState(L.current),z.current=V,R.current=W,V.renderSingleFrame(.016),V.start((ue,de,Re)=>{if(!W||!V)return;W.updateFrame(ue,de,Re);const Be=performance.now();if(Be-ie>=450){if(ie=Be,x.current){const me=Math.round(V.getFpsRolling()),Xt=V.getFrameWorkMs().toFixed(1),Zt=V.renderTier==="high-gpu"?"GPU":"SW";x.current.textContent=`${me} FPS | ${Xt} ms | ${Zt}`}const Ve=H.getBoundingClientRect(),Me=W.projectCallouts(Ve.width||960,Ve.height||640),Le=Me.map(me=>`${me.id}:${Math.round(me.cardX)}:${Math.round(me.cardY)}:${me.title}`).join("|");Le!==j.current&&(j.current=Le,P(Me))}})}catch{A(!0);return}let te=!1,we=0,he=0,ae=0,ne=0,re=0;const ke=N=>{const X=H.getBoundingClientRect();if(X.width<4||X.height<4)return null;const K=(N.clientX-X.left)/X.width*2-1,oe=-((N.clientY-X.top)/X.height)*2+1;return[K,oe]},Pe=N=>{N.button===0&&(te=!0,we=N.clientX,he=N.clientY,ae=N.clientX,ne=N.clientY,re=0,H.setPointerCapture?.(N.pointerId))},We=N=>{if(!W||!V)return;if(te){const de=N.clientX-ae,Re=N.clientY-ne;re+=Math.hypot(de,Re),ae=N.clientX,ne=N.clientY,W.applyOrbitDrag(de,Re);return}const X=performance.now();if(X-ee<75)return;ee=X;const K=ke(N);if(!K)return;const oe=W.pickAtNdc(K[0],K[1],V.scratch),ue=oe?oe.id:null;if(ue!==D.current){D.current=ue,H.style.cursor=ue?"pointer":"grab",M.current?.(ue),L.current.hoveredTargetId=ue;const de=H.getBoundingClientRect();P(W.projectCallouts(de.width||960,de.height||640))}},Te=N=>{if(!te)return;if(te=!1,H.releasePointerCapture?.(N.pointerId),Math.max(re,Math.hypot(N.clientX-we,N.clientY-he))<6&&W&&V){const K=ke(N);if(K){const oe=W.pickAtNdc(K[0],K[1],V.scratch);oe&&_.current(oe)}}},Oe=N=>{W&&(N.preventDefault(),W.applyZoom(N.deltaY))};return H.addEventListener("pointerdown",Pe),H.addEventListener("pointermove",We),H.addEventListener("pointerup",Te),H.addEventListener("pointercancel",Te),H.addEventListener("wheel",Oe,{passive:!1}),()=>{H.removeEventListener("pointerdown",Pe),H.removeEventListener("pointermove",We),H.removeEventListener("pointerup",Te),H.removeEventListener("pointercancel",Te),H.removeEventListener("wheel",Oe),W?.dispose(),V?.dispose(),R.current=null,z.current=null}},[]),$.useEffect(()=>{const H=R.current,V=z.current;if(!H||!V)return;H.syncState(L.current),V.renderSingleFrame(.016);const W=S.current?.getBoundingClientRect();W&&P(H.projectCallouts(W.width||960,W.height||640))},[e,t,o,i,a,r,c,l,d,h,m,p,f,v]),$.useEffect(()=>{n>0&&(R.current?.resetOrbit(),z.current?.renderSingleFrame(.016))},[n]);const U=e==="horizon"||e==="cyclone",B=w.camera[e],J=w.lighting[t],Z=v.hourly[Math.max(0,Math.min(23,o))];return C.jsxs("div",{className:"stage-theater-wrap","data-testid":"helios-3d-theater",children:[G?C.jsxs("div",{className:"webgl-fallback-box",children:[C.jsx("h3",{children:w.status.webglFallbackTitle}),C.jsx("p",{children:w.status.webglFallbackDesc})]}):C.jsx("div",{ref:S,className:"stage-canvas-host","aria-label":"Helios 3D Climate & Wind Theater"}),C.jsxs("div",{className:"stage-hud-top-left","data-testid":"stage-context-pill",children:[C.jsx("span",{className:"hud-live-dot","aria-hidden":"true"}),C.jsx("span",{className:"hud-context-camera",children:B}),C.jsx("span",{className:"hud-sep",children:"|"}),C.jsx("span",{className:"hud-context-light",children:J}),a&&!U&&C.jsxs(C.Fragment,{children:[C.jsx("span",{className:"hud-sep",children:"|"}),C.jsx("span",{className:"hud-context-diff",children:w.dock.wakeDiffActive})]})]}),C.jsx("div",{className:"stage-hud-top-right","data-testid":"stage-fps-pill",children:C.jsx("span",{ref:x,className:"hud-mono-readout",children:"60 FPS | 1.8 ms"})}),k.length>0&&C.jsx("div",{className:"stage-callouts-layer","aria-hidden":"true",children:k.map(H=>C.jsxs("div",{className:`stage-callout-card stage-callout-${H.role}`,style:{transform:`translate3d(${Math.round(H.cardX)}px, ${Math.round(H.cardY)}px, 0)`,width:`${H.widthPx}px`},children:[C.jsxs("div",{className:"callout-head",children:[C.jsx("span",{className:"callout-title",children:H.title}),H.badge&&C.jsx("span",{className:"callout-badge",children:H.badge})]}),H.subtitle&&C.jsx("div",{className:"callout-sub",children:H.subtitle})]},H.id))}),C.jsx("div",{className:"stage-hud-bottom-left","data-testid":"stage-telemetry-strip",children:U?C.jsxs(C.Fragment,{children:[C.jsxs("span",{className:"hud-chip",children:[C.jsx("i",{className:"hud-dot hud-dot-cyan"}),w.hud.jetCore,": ",C.jsxs("strong",{children:[m.geostrophicWindMs.toFixed(1)," m/s"]})]}),C.jsxs("span",{className:"hud-chip",children:[C.jsx("i",{className:"hud-dot hud-dot-coral"}),w.hud.cycloneVmax,": ",C.jsxs("strong",{children:[m.hollandPeakWindMs.toFixed(1)," m/s"]})]}),C.jsxs("span",{className:"hud-chip",children:[C.jsx("i",{className:"hud-dot hud-dot-gold"}),w.hud.rossbyPhase,": ",C.jsxs("strong",{children:[m.rossbyPhaseSpeedMs.toFixed(1)," m/s"]})]}),C.jsx("span",{className:"hud-chip hud-hint-chip",children:w.hud.orbitalPickHint})]}):C.jsxs(C.Fragment,{children:[C.jsxs("span",{className:"hud-chip",children:[C.jsx("i",{className:"hud-dot hud-dot-teal"}),w.hud.parkOutput,": ",C.jsxs("strong",{children:[f.totalPowerMw.toFixed(1)," MW"]})]}),C.jsxs("span",{className:"hud-chip",children:[C.jsx("i",{className:"hud-dot hud-dot-gold"}),w.hud.yawGain,": ",C.jsxs("strong",{children:["+",f.yawSteeringAepGainPct.toFixed(2),"%"]})]}),C.jsxs("span",{className:"hud-chip",children:[C.jsx("i",{className:"hud-dot hud-dot-cyan"}),w.hud.bessSoc,": ",C.jsxs("strong",{children:[Z?Z.socPct.toFixed(1):"45.0","%"]})]}),C.jsx("span",{className:"hud-chip hud-hint-chip",children:w.hud.offshorePickHint})]})})]})}export{ws as default};
