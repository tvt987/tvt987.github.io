import{r as _,j as R}from"./react-vendor-CEfoZQ0_.js";import{P as fo,F as so,S as _e,a as oe,b as Tt,C as A,B as no,M as k,c as ye,d as te,D as Ve,T as le,e as He,R as Ee,U as Ie,f as ge,L as Ne,g as Le,h as Be,N as fe,V as U,i as ue,A as io,j as po,k as xt,l as Oe,W as vo,m as wo,n as xo,o as Xe,p as ro,q as Mo,r as yo,s as go,t as bo,u as So,Q as Ue,v as be,E as Co,w as Do,x as Po,O as ko,y as To,I as tt,z as Ce,G as Xt,H as De,J as Pe,K as Wo,X as Ao,Y as Ht,Z as Ot,_ as Zt,$ as st,a0 as lo,a1 as je,a2 as Ro,a3 as Ze,a4 as Fo,a5 as Te,a6 as Ye,a7 as Ke,a8 as zo,a9 as Go}from"./three-vendor-C9KMwLKL.js";const We={dawnToNoon:8.5,noonToGolden:16,goldenToNight:18.75},Ho={dawn:6,noon:12.5,golden:17.25,night:20.5},Eo={vernal:0,summer:21.5,autumnal:-2,winter:-21.5};function v(a){const t=a.replace("#",""),e=parseInt(t,16);return{r:(e>>16&255)/255,g:(e>>8&255)/255,b:(e&255)/255}}function Gt(a){const t=Math.round(Rt(a.r)*255),e=Math.round(Rt(a.g)*255),o=Math.round(Rt(a.b)*255);return`#${t.toString(16).padStart(2,"0")}${e.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function Rt(a){return a<0?0:a>1?1:a}function co(a){const t=Rt(a);return t*t*(3-2*t)}function ie(a,t,e){return a+(t-a)*e}function Ut(a,t,e){return{r:a.r+(t.r-a.r)*e,g:a.g+(t.g-a.g)*e,b:a.b+(t.b-a.b)*e}}function at(a,t,e){return t===a?e<a?0:1:co((e-a)/(t-a))}const qt=[{hour:4.5,zenith:v("#070d1c"),midSky:v("#0f1a33"),horizon:v("#1c2a48"),sun:v("#6c84b8"),ambientSky:v("#1a2a4c"),ambientGround:v("#111622"),cloudTint:v("#243352"),waterDeep:v("#06101f"),waterShallow:v("#112238"),sunIntensity:.12,hemiIntensity:.36,envIntensity:.72,exposure:.94,fogDensity:72e-5},{hour:6,zenith:v("#223868"),midSky:v("#676898"),horizon:v("#f0a173"),sun:v("#ffbe88"),ambientSky:v("#95a3cb"),ambientGround:v("#473b36"),cloudTint:v("#f6c3a4"),waterDeep:v("#11263d"),waterShallow:v("#24475e"),sunIntensity:2.15,hemiIntensity:.78,envIntensity:.92,exposure:1.04,fogDensity:58e-5},{hour:8.5,zenith:v("#1f5aa8"),midSky:v("#5d96d6"),horizon:v("#c8dff2"),sun:v("#fff0d6"),ambientSky:v("#a6c9ee"),ambientGround:v("#59564e"),cloudTint:v("#f6f8fc"),waterDeep:v("#0e3252"),waterShallow:v("#1f5c78"),sunIntensity:3.05,hemiIntensity:.96,envIntensity:1.02,exposure:1.06,fogDensity:44e-5},{hour:12.5,zenith:v("#1450a3"),midSky:v("#4c8fd8"),horizon:v("#c9e4f7"),sun:v("#fff9ee"),ambientSky:v("#b8d7f5"),ambientGround:v("#68645a"),cloudTint:v("#ffffff"),waterDeep:v("#0c385a"),waterShallow:v("#1c6985"),sunIntensity:3.55,hemiIntensity:1.08,envIntensity:1.12,exposure:1.05,fogDensity:38e-5},{hour:15.5,zenith:v("#1558a8"),midSky:v("#4f97db"),horizon:v("#cde2f3"),sun:v("#fff6e5"),ambientSky:v("#b6d4f0"),ambientGround:v("#5d6159"),cloudTint:v("#ffffff"),waterDeep:v("#0b3b5e"),waterShallow:v("#1f7996"),sunIntensity:3.35,hemiIntensity:1.04,envIntensity:1.08,exposure:1.06,fogDensity:4e-4},{hour:17.25,zenith:v("#23345e"),midSky:v("#7d566d"),horizon:v("#f39c55"),sun:v("#ffb464"),ambientSky:v("#c49888"),ambientGround:v("#503d32"),cloudTint:v("#ffc184"),waterDeep:v("#10243b"),waterShallow:v("#2b495f"),sunIntensity:2.95,hemiIntensity:.84,envIntensity:.98,exposure:1.12,fogDensity:54e-5},{hour:18.75,zenith:v("#0d1936"),midSky:v("#21315c"),horizon:v("#6f4f5c"),sun:v("#d87b56"),ambientSky:v("#465a8a"),ambientGround:v("#222129"),cloudTint:v("#7d5e72"),waterDeep:v("#091529"),waterShallow:v("#162c47"),sunIntensity:.68,hemiIntensity:.56,envIntensity:.82,exposure:1.04,fogDensity:66e-5},{hour:20.5,zenith:v("#050a18"),midSky:v("#0c1730"),horizon:v("#202f4d"),sun:v("#7b96cc"),ambientSky:v("#263a66"),ambientGround:v("#141720"),cloudTint:v("#223254"),waterDeep:v("#040c1a"),waterShallow:v("#0d1e36"),sunIntensity:.24,hemiIntensity:.44,envIntensity:.72,exposure:.98,fogDensity:74e-5},{hour:24,zenith:v("#050916"),midSky:v("#0a142a"),horizon:v("#192742"),sun:v("#6d88bf"),ambientSky:v("#1f3159"),ambientGround:v("#10131c"),cloudTint:v("#1d2c4a"),waterDeep:v("#040b17"),waterShallow:v("#0b1b30"),sunIntensity:.18,hemiIntensity:.38,envIntensity:.68,exposure:.95,fogDensity:76e-5}];function Io(a){return a<We.dawnToNoon?a<4.75?"night":"dawn":a<We.noonToGolden?"noon":a<We.goldenToNight?"golden":"night"}function $e(a,t="vernal",e=10.77){const o=(a%24+24)%24;let s=qt[0],n=qt[qt.length-1];for(let ht=0;ht<qt.length-1;ht++){const O=qt[ht],dt=qt[ht+1];if(o>=O.hour&&o<=dt.hour){s=O,n=dt;break}}const i=Math.max(n.hour-s.hour,1e-4),r=o<qt[0].hour?0:co((o-s.hour)/i),l=Eo[t]*Math.PI/180,c=e*Math.PI/180,h=(o-12.15)*15*Math.PI/180,u=Math.sin(c)*Math.sin(l)+Math.cos(c)*Math.cos(l)*Math.cos(h),m=Math.max(-1,Math.min(1,u)),d=Math.asin(m),f=d*180/Math.PI,p=Math.max(Math.cos(d),1e-4),y=Math.max(-1,Math.min(1,(Math.sin(l)-Math.sin(c)*m)/(Math.cos(c)*p)));let x=Math.acos(y)*180/Math.PI;h>0&&(x=360-x);const M=x*Math.PI/180,S=Math.max(d,-12*Math.PI/180),g=Math.cos(S)*Math.sin(M),F=Math.sin(S),D=-Math.cos(S)*Math.cos(M),C=Math.hypot(g,F,D)||1,I=[g/C,F/C,D/C],N=M+Math.PI*.78,w=34*Math.PI/180,G=Math.cos(w)*Math.sin(N),H=Math.sin(w),X=-Math.cos(w)*Math.cos(N),B=Math.hypot(G,H,X)||1,Y=[G/B,H/B,X/B],yt=Rt((f+4)/72),lt=at(5.2,6.1,o)*(1-at(6.8,8.2,o)),ct=at(15.6,17.2,o)*(1-at(17.7,18.8,o)),gt=Rt(Math.max(lt,ct)),bt=at(4.7,5.4,o)*(1-at(5.7,6.4,o)),mt=at(17.9,18.65,o)*(1-at(19.1,20.1,o)),Wt=Rt(Math.max(bt,mt)),ft=Rt(Math.max(1-at(5.1,6.2,o),at(18,19.6,o))),ut=Rt(Math.max(1-at(5.8,7.2,o),.18+.82*at(16.2,18.9,o))),St=Rt(Math.max(1-at(4.8,5.7,o),at(18.6,20.2,o))),pt=Rt(Math.max(1-at(5,6.1,o),at(17.6,19.5,o))),nt=Ut(s.zenith,n.zenith,r),vt=Ut(s.midSky,n.midSky,r),wt=Ut(s.horizon,n.horizon,r),Nt=Ut(s.sun,n.sun,r),Lt=Ut(s.ambientSky,n.ambientSky,r),Bt=Ut(s.ambientGround,n.ambientGround,r),it=Ut(s.cloudTint,n.cloudTint,r),b=Ut(s.waterDeep,n.waterDeep,r),j=Ut(s.waterShallow,n.waterShallow,r),T=t==="summer"?.03:t==="winter"?-.03:0,V=ie(s.envIntensity,n.envIntensity,r)+T,P=Math.max(.65,Math.min(1.15,V)),Ct=ie(s.sunIntensity,n.sunIntensity,r),Ft=ie(.05,.72,ft),_t=ie(s.hemiIntensity,n.hemiIntensity,r),et=ie(s.exposure,n.exposure,r),zt=ie(s.fogDensity,n.fogDensity,r),Dt=.55+.65*gt+.35*ft;return{hours:o,season:t,activeKeyframe:Io(o),sunElevationDeg:f,sunAzimuthDeg:x,sunDirection:I,moonDirection:Y,sunAltitudeFactor:yt,goldenFactor:gt,blueHourFactor:Wt,nightFactor:ft,interiorWarmthFactor:ut,starVisibility:St,cityGlowIntensity:pt,sunIntensity:Ct,moonIntensity:Ft,hemiIntensity:_t,envIntensity:P,exposure:et,fogDensity:zt,specularGlitterStrength:Dt,zenithColorHex:Gt(nt),midSkyColorHex:Gt(vt),horizonColorHex:Gt(wt),fogColorHex:Gt(wt),sunColorHex:Gt(Nt),moonColorHex:"#9bb8eb",ambientSkyHex:Gt(Lt),ambientGroundHex:Gt(Bt),cloudTintHex:Gt(it),cityGlowColorHex:"#ff9d52",waterDeepHex:Gt(b),waterShallowHex:Gt(j)}}function No(a,t,e,o,s,n=.035){const i=new _e,r=[],l=new oe(48,32,20),c=new Tt({side:no,depthWrite:!1,uniforms:{uZenith:{value:new A(t)},uHorizon:{value:new A(e)},uGround:{value:new A(o)}},vertexShader:`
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
    `}),h=new k(l,c);i.add(h),r.push(l,c);const u=new ye(1,1);r.push(u);for(const d of s){const f=new A(d.colorHex).multiplyScalar(d.intensity),p=new te({color:f,side:Ve,toneMapped:!1}),y=new k(u,p);y.position.set(d.position[0],d.position[1],d.position[2]),y.scale.set(d.size[0],d.size[1],1),y.lookAt(d.lookAt[0],d.lookAt[1],d.lookAt[2]),i.add(y),r.push(p)}const m=a.fromScene(i,n);for(const d of r)d.dispose();return m}class Lo{targets;lastKeyframe=null;lastShadowHours=null;lastShadowSeason=null;isDisposed=!1;constructor(t,e="vernal"){const o=new fo(t);o.compileEquirectangularShader(),this.targets={dawn:this.bakeKeyframe(o,"dawn",e),noon:this.bakeKeyframe(o,"noon",e),golden:this.bakeKeyframe(o,"golden",e),night:this.bakeKeyframe(o,"night",e)},o.dispose()}bakeKeyframe(t,e,o){const s=$e(Ho[e],o),[n,i,r]=s.sunDirection,l=[n*24,Math.max(i*24,3.2),r*24],c=[];if(e==="night"){const[h,u,m]=s.moonDirection;c.push({position:[h*24,u*24,m*24],lookAt:[0,0,0],size:[7.5,7.5],colorHex:"#a8c6ff",intensity:3.4},{position:[-18,2.2,-16],lookAt:[0,2,0],size:[26,4.2],colorHex:"#ffab5e",intensity:1.55},{position:[18,2.4,-14],lookAt:[0,2,0],size:[22,3.6],colorHex:"#4f9eff",intensity:1.15},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182b54",intensity:.9})}else e==="golden"?c.push({position:l,lookAt:[0,0,0],size:[11,11],colorHex:"#ffba6b",intensity:5.2},{position:[l[0]*.9,3,l[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f5924d",intensity:1.85},{position:[-l[0],11,-l[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#6a82bd",intensity:1.15}):e==="dawn"?c.push({position:l,lookAt:[0,0,0],size:[10,10],colorHex:"#ffc794",intensity:4.4},{position:[l[0]*.85,3.2,l[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f0a67d",intensity:1.65},{position:[-l[0],12,-l[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#7e97d1",intensity:1.1}):c.push({position:l,lookAt:[0,0,0],size:[10,10],colorHex:"#fff9eb",intensity:4.9},{position:[0,24,0],lookAt:[0,0,0],size:[26,26],colorHex:"#b8dbfa",intensity:1.35},{position:[20,6,12],lookAt:[0,2,0],size:[24,8],colorHex:"#e6f1fa",intensity:1.1});return No(t,s.zenithColorHex,s.horizonColorHex,s.ambientGroundHex,c,.032)}getKeyframeTexture(t){return this.targets[t].texture}applyToScene(t,e,o,s="vernal",n){const i=$e(o,s);if(!this.isDisposed&&this.lastKeyframe!==i.activeKeyframe&&(t.environment=this.targets[i.activeKeyframe].texture,this.lastKeyframe=i.activeKeyframe),t.environmentIntensity=i.envIntensity,e.toneMappingExposure=i.exposure,n){const r=n.sunDistance??180;if(n.sunLight){const[l,c,h]=i.sunDirection;n.sunLight.position.set(l*r,Math.max(c*r,12),h*r),n.sunLight.color.set(i.sunColorHex),n.sunLight.intensity=i.sunIntensity,!e.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-o)>.001||this.lastShadowSeason!==s)&&(e.shadowMap.needsUpdate=!0,this.lastShadowHours=o,this.lastShadowSeason=s)}if(n.moonLight){const[l,c,h]=i.moonDirection;n.moonLight.position.set(l*r,c*r,h*r),n.moonLight.color.set(i.moonColorHex),n.moonLight.intensity=i.moonIntensity}n.hemiLight&&(n.hemiLight.color.set(i.ambientSkyHex),n.hemiLight.groundColor.set(i.ambientGroundHex),n.hemiLight.intensity=i.hemiIntensity),n.fog&&(n.fog.color.set(i.fogColorHex),n.fog instanceof so&&(n.fog.density=i.fogDensity))}return i}dispose(){this.isDisposed||(this.isDisposed=!0,this.targets.dawn.dispose(),this.targets.noon.dispose(),this.targets.golden.dispose(),this.targets.night.dispose())}}class Bo{resources=new Set;trackedTextures=0;track(t){return this.resources.has(t)||(this.resources.add(t),t instanceof le&&(this.trackedTextures+=1)),t}trackMany(t){for(const e of t)this.track(e)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const t of this.resources)t.dispose();this.resources.clear(),this.trackedTextures=0}}function Et(a,t,e,o){const s=(a%e+e)%e,n=(t%e+e)%e;let i=s*374761393+n*668265263+o*1442695041|0;return i=(i^i>>>13)*1274126177|0,i=i^i>>>16,(i>>>0)/4294967295}function Qe(a){return a*a*a*(a*(a*6-15)+10)}function uo(a,t,e,o){const s=Math.max(1,Math.round(e)),n=a*s,i=t*s,r=Math.floor(n),l=Math.floor(i),c=Qe(n-r),h=Qe(i-l),u=Et(r,l,s,o),m=Et(r+1,l,s,o),d=Et(r,l+1,s,o),f=Et(r+1,l+1,s,o),p=u+(m-u)*c,y=d+(f-d)*c;return p+(y-p)*h}function Yt(a,t,e,o,s,n=.5){let i=0,r=.5,l=0,c=e;for(let h=0;h<o;h++)i+=r*uo(a,t,c,s+h*97),l+=r,c*=2,r*=n;return l>0?i/l:0}function _o(a,t,e,o){const s=Math.max(1,Math.round(e)),n=a*s,i=t*s,r=Math.floor(n),l=Math.floor(i);let c=9,h=9,u=0;for(let m=-1;m<=1;m++)for(let d=-1;d<=1;d++){const f=r+d,p=l+m,y=Et(f,p,s,o+17),x=Et(f,p,s,o+53),M=f+y-n,S=p+x-i,g=Math.hypot(M,S);g<c?(h=c,c=g,u=Et(f,p,s,o+131)):g<h&&(h=g)}return{f1:Math.min(1,c),f2MinusF1:Math.min(1,h-c),cellId:u}}function E(a){const t=Math.round(a*255);return t<0?0:t>255?255:t}function It(a){return a<0?0:a>1?1:a}function ce(a,t,e){return a+(t-a)*e}function kt(a){return new Uint8Array(new ArrayBuffer(a*a*4))}function Vo(a,t,e){const o=kt(t),s=t-1,n=(t&s)===0,i=(r,l)=>{const c=n?r&s:(r%t+t)%t,h=n?l&s:(l%t+t)%t;return a[h*t+c]};for(let r=0;r<t;r++)for(let l=0;l<t;l++){const c=i(l-1,r-1),h=i(l,r-1),u=i(l+1,r-1),m=i(l-1,r),d=i(l+1,r),f=i(l-1,r+1),p=i(l,r+1),y=i(l+1,r+1),x=(u+2*d+y-(c+2*m+f))*e,M=(f+2*p+y-(c+2*h+u))*e,S=-x,g=-M,F=1,D=1/Math.hypot(S,g,F),C=(r*t+l)*4;o[C]=E(S*D*.5+.5),o[C+1]=E(g*D*.5+.5),o[C+2]=E(F*D*.5+.5),o[C+3]=255}return o}function he(a,t,e,o,s){const n=new He(a,t,t,Ee,Ie);return n.colorSpace=e,n.wrapS=ge,n.wrapT=ge,n.repeat.set(o,s),n.magFilter=Ne,n.minFilter=Le,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}function ke(a,t,e,o,s,n,i,r,l=!1){const c=n.repeatX??1,h=n.repeatY??1,u=n.normalStrength??2.4,m=Vo(o,t,u),d=he(e,t,Be,c,h),f=he(m,t,fe,c,h),p=he(s,t,fe,c,h),y=i?he(i,t,fe,c,h):void 0,x=r?he(r,t,Be,c,h):void 0,M=[d,f,p];y&&M.push(y),x&&M.push(x),n.registry&&n.registry.trackMany(M);const S={id:a,size:t,map:d,normalMap:f,roughnessMap:p,metalnessMap:y,emissiveMap:x,heightData:l?o:void 0,setRepeat(g,F){for(const D of M)D.repeat.set(g,F);return S},dispose(){for(const g of M)g.dispose()}};return S}function Uo(a={}){const t=a.size??512,e=a.seed??101,o=kt(t),s=kt(t),n=new Float32Array(t*t);for(let i=0;i<t;i++){const r=i/t;for(let l=0;l<t;l++){const c=l/t,h=Yt(c,r,4,4,e,.55)*.18,u=.5+.35*Math.sin((r*14+h*10)*Math.PI*2)+.15*Math.sin((r*34-h*16)*Math.PI*2),m=Yt(c,r,16,4,e+31,.52),d=_o(c*2,r*.65,18,e+73),f=d.f1<.14?(.14-d.f1)/.14:0,p=c*2%1,y=r*4%1,x=p<.008||y<.01?1:0,M=It(u*.65+m*.35),S=ce(.76,.91,M)-f*.16-x*.18,g=ce(.71,.87,M)-f*.15-x*.17,F=ce(.62,.78,M)-f*.13-x*.15,D=It(.58+(M-.5)*.22-f*.42-x*.52),C=It(.42+(1-M)*.18+f*.28+x*.3),I=(i*t+l)*4;o[I]=E(S),o[I+1]=E(g),o[I+2]=E(F),o[I+3]=255;const N=E(C);s[I]=N,s[I+1]=N,s[I+2]=N,s[I+3]=255,n[i*t+l]=D}}return ke("italian-travertine",t,o,n,s,{normalStrength:2.2,...a})}function Oo(a={}){const t=a.size??512,e=a.seed??202,o=kt(t),s=kt(t),n=new Float32Array(t*t),i=8;for(let r=0;r<t;r++){const l=r/t,c=Math.floor(l*i),h=l*i%1,u=Et(c,3,64,e)*.08-.04,m=h<.025||h>.975?1:0;for(let d=0;d<t;d++){const f=d/t,p=Yt(f,l,12,5,e+11,.55),y=Yt(f,l,3,3,e+47,.5),x=Yt(f*.5,l*4,8,3,e+89+c*7,.5),M=(f*2+.25)%1-.5,S=(l*4+.5)%1-.5,g=Math.hypot(M,S*.5),F=g<.032?1-g/.032:0,D=.52+u+(y-.5)*.14+(p-.5)*.12,C=It(D-m*.14-F*.22),I=It(.55+(p-.5)*.24+(x-.5)*.1-m*.35-F*.55),N=It(.68+(1-p)*.2+m*.12),w=(r*t+d)*4;o[w]=E(C*.99),o[w+1]=E(C*.98),o[w+2]=E(C*.95),o[w+3]=255;const G=E(N);s[w]=G,s[w+1]=G,s[w+2]=G,s[w+3]=255,n[r*t+d]=I}}return ke("architectural-concrete",t,o,n,s,{normalStrength:2.6,...a})}function Ae(a={}){const t=a.size??512,e=a.seed??303,o=a.preset??"fluted-bronze",s=a.flutedRibs??(o==="fluted-bronze"?24:0),i={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[o],r=kt(t),l=kt(t),c=kt(t),h=new Float32Array(t*t);for(let u=0;u<t;u++){const m=u/t;for(let d=0;d<t;d++){const f=d/t,p=Yt(f*12,m*.35,8,4,e,.52),y=uo(f*48,m*1.5,4,e+41),x=s>0?.5+.5*Math.cos(f*s*Math.PI*2):.5,M=Yt(f,m,4,3,e+83,.5),S=.86+p*.18+(x-.5)*.14-(1-M)*.06,g=(u*t+d)*4;r[g]=E(i.base[0]*S),r[g+1]=E(i.base[1]*S),r[g+2]=E(i.base[2]*S),r[g+3]=255;const F=It(i.roughBase+(p-.5)*.14+(y-.5)*.08+(1-x)*.08),D=E(F);l[g]=D,l[g+1]=D,l[g+2]=D,l[g+3]=255;const C=E(It(i.metal-(1-M)*.08));c[g]=C,c[g+1]=C,c[g+2]=C,c[g+3]=255,h[u*t+d]=It(.45+x*.42+(p-.5)*.14)}}return ke(`brushed-metal-${o}`,t,r,h,l,{normalStrength:s>0?3.2:1.6,...a},c)}function Xo(a={}){const t=a.size??512,e=a.seed??404,o=a.cols??4,s=a.rows??4,n=a.includeEmissive??!0,i=kt(t),r=kt(t),l=kt(t),c=n?kt(t):void 0,h=new Float32Array(t*t);for(let u=0;u<t;u++){const m=u/t,d=Math.floor(m*s),f=m*s%1;for(let p=0;p<t;p++){const y=p/t,x=Math.floor(y*o),M=y*o%1,S=M<.055||M>.945,g=f<.045||f>.955,F=f<.2,D=S||g,C=Yt(y,m,6,3,e+19,.45),N=Et(x,d,Math.max(o,s),e+61)>.36?1:0,w=(u*t+p)*4;if(D){i[w]=E(.16),i[w+1]=E(.14),i[w+2]=E(.12),i[w+3]=255;const G=E(.32);r[w]=G,r[w+1]=G,r[w+2]=G,r[w+3]=255;const H=E(.88);l[w]=H,l[w+1]=H,l[w+2]=H,l[w+3]=255,h[u*t+p]=.88}else if(F){i[w]=E(.18+C*.05),i[w+1]=E(.22+C*.05),i[w+2]=E(.26+C*.05),i[w+3]=255;const G=E(.24);r[w]=G,r[w+1]=G,r[w+2]=G,r[w+3]=255;const H=E(.45);l[w]=H,l[w+1]=H,l[w+2]=H,l[w+3]=255,h[u*t+p]=.56}else{i[w]=E(.11+C*.04),i[w+1]=E(.18+C*.05),i[w+2]=E(.24+C*.06),i[w+3]=255;const G=E(.06+C*.04);r[w]=G,r[w+1]=G,r[w+2]=G,r[w+3]=255;const H=E(.15);if(l[w]=H,l[w+1]=H,l[w+2]=H,l[w+3]=255,h[u*t+p]=.25+C*.04,c&&N){const X=It(.4+.6*((f-.2)/.75)),B=Et(x+7,d+3,32,e+97);c[w]=E(ce(.95,1,B)*X*.85),c[w+1]=E(ce(.68,.86,B)*X*.85),c[w+2]=E(ce(.38,.65,B)*X*.85),c[w+3]=255}}c&&(D||F||!N)&&(c[w]=0,c[w+1]=0,c[w+2]=0,c[w+3]=255)}}return ke("curtain-wall-mullion",t,i,h,r,{normalStrength:3.4,...a},l,c)}const jo=`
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
`,Zo=`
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
`;function Yo(a={}){const t=[],e=[],o=a.reflectors??[];for(let i=0;i<12;i++){const r=o[i];r?(t.push(new ue(r.x,r.z,r.width,r.heightWeight)),e.push(new A(r.colorHex))):(t.push(new ue(0,0,1,0)),e.push(new A(0)))}const s=[new ue(0,0,0,0),new ue(0,0,0,0),new ue(0,0,0,0)],n=new Tt({vertexShader:jo,fragmentShader:Zo,uniforms:{uTime:{value:0},uWaveScale:{value:a.waveScale??.22},uWaveSpeed:{value:a.waveSpeed??1},uSunDirection:{value:new U(-.85,.24,-.45).normalize()},uSunColor:{value:new A("#ffb464")},uMoonDirection:{value:new U(.55,.56,.62).normalize()},uMoonColor:{value:new A("#9bb8eb")},uNightFactor:{value:0},uHorizonColor:{value:new A("#f39c55")},uZenithColor:{value:new A("#23345e")},uWaterDeepColor:{value:new A("#10243b")},uWaterShallowColor:{value:new A("#2b495f")},uSpecularGlitter:{value:1.1},uFogDensity:{value:54e-5},uShorelineZ:{value:a.shorelineZ??0},uShorelineWidth:{value:a.shorelineWidth??3.5},uReflectorCount:{value:Math.min(o.length,12)},uReflectors:{value:t},uReflectorColors:{value:e},uBoatPos:{value:s}}});return n.userData.tvtCustomShader="WaterFresnelGLSL",n}function qe(a,t,e,o){const s=a.uniforms;if(s.uTime.value=e,s.uSunDirection.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2]),s.uSunColor.value.set(t.sunColorHex),s.uMoonDirection.value.set(t.moonDirection[0],t.moonDirection[1],t.moonDirection[2]),s.uMoonColor.value.set(t.moonColorHex),s.uNightFactor.value=t.nightFactor,s.uHorizonColor.value.set(t.horizonColorHex),s.uZenithColor.value.set(t.zenithColorHex),s.uWaterDeepColor.value.set(t.waterDeepHex),s.uWaterShallowColor.value.set(t.waterShallowHex),s.uSpecularGlitter.value=t.specularGlitterStrength,s.uFogDensity.value=t.fogDensity,o){const n=s.uBoatPos.value;for(let i=0;i<3;i++){const r=o[i];r?n[i].set(r[0],r[1],r[2],r[3]):n[i].set(0,0,0,0)}}}const Ko=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,$o=`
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
`;function Qo(a=.62){const t=new Tt({side:no,depthWrite:!1,vertexShader:Ko,fragmentShader:$o,uniforms:{uTime:{value:0},uSunDirection:{value:new U(-.85,.24,-.45).normalize()},uSunColor:{value:new A("#ffb464")},uMoonDirection:{value:new U(.55,.56,.62).normalize()},uZenithColor:{value:new A("#23345e")},uMidSkyColor:{value:new A("#7d566d")},uHorizonColor:{value:new A("#f39c55")},uCloudTint:{value:new A("#ffc184")},uCityGlowColor:{value:new A("#ff9d52")},uCityGlowIntensity:{value:.15},uStarVisibility:{value:0},uGoldenFactor:{value:.9},uCloudCoverage:{value:a}}});return t.userData.tvtCustomShader="AtmosphericSkyGLSL",t}function Je(a,t,e){const o=a.uniforms;o.uTime.value=e,o.uSunDirection.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2]),o.uSunColor.value.set(t.sunColorHex),o.uMoonDirection.value.set(t.moonDirection[0],t.moonDirection[1],t.moonDirection[2]),o.uZenithColor.value.set(t.zenithColorHex),o.uMidSkyColor.value.set(t.midSkyColorHex),o.uHorizonColor.value.set(t.horizonColorHex),o.uCloudTint.value.set(t.cloudTintHex),o.uCityGlowColor.value.set(t.cityGlowColorHex),o.uCityGlowIntensity.value=t.cityGlowIntensity,o.uStarVisibility.value=t.starVisibility,o.uGoldenFactor.value=t.goldenFactor}const qo=`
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
`,Jo=`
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
`;function Re(a={}){const t=new Tt({vertexShader:qo,fragmentShader:Jo,uniforms:{uGridScale:{value:new xt(a.gridCols??6,a.gridRows??12)},uRoomDepth:{value:a.roomDepth??.68},uSeed:{value:a.seed??42},uOccupancyRatio:{value:a.occupancyRatio??.68},uNightWarmth:{value:.72},uMullionWidth:{value:a.mullionWidth??.045},uTransomWidth:{value:a.transomWidth??.04},uMullionColor:{value:new A(a.mullionColorHex??"#2b241d")},uHorizonColor:{value:new A("#f39c55")},uZenithColor:{value:new A("#23345e")},uSunDirection:{value:new U(-.85,.24,-.45).normalize()},uSunColor:{value:new A("#ffb464")},uOverlayTint:{value:new A("#d4a853")},uOverlayStrength:{value:0}}});return t.userData.tvtCustomShader="InteriorParallaxGLSL",t}function de(a,t,e){const o=a.uniforms;o.uNightWarmth.value=t.interiorWarmthFactor,o.uHorizonColor.value.set(t.horizonColorHex),o.uZenithColor.value.set(t.zenithColorHex),o.uSunDirection.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2]),o.uSunColor.value.set(t.sunColorHex),e&&(e.tintHex&&o.uOverlayTint.value.set(e.tintHex),e.strength!==void 0&&(o.uOverlayStrength.value=e.strength))}const ta={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},ea=`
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
`,oa=`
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
`;function Fe(a={}){const t=a.mode??"fresnel-barrier",e=a.additive??(t==="tokamak-plasma"||t==="streamline-ribbon"),o=new Tt({transparent:!0,depthWrite:t==="von-mises-fea",side:Ve,blending:e?io:po,vertexShader:ea,fragmentShader:oa,uniforms:{uTime:{value:0},uFieldMode:{value:ta[t]},uPrimaryColor:{value:new A(a.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new A(a.accentColorHex??"#f59e0b")},uOpacity:{value:a.opacity??.85},uStressScale:{value:a.stressScale??1},uPulseOrigin:{value:new U(0,0,0)},uPulseRadius:{value:0}}});return o.userData.tvtCustomShader=`VolumetricFieldGLSL:${t}`,o}function ze(a,t,e){const o=a.uniforms;o.uTime.value=t}const aa={wavefield:0,shakemap:1,vs30:2,xray:3},Mt=64,ot=44,Pt=17.5,pe=16.5;function we(a,t,e){let o=a*374761393+t*668265263+e*1442695041|0;return o=(o^o>>>13)*1274126177|0,o=o^o>>>16,(o>>>0)/4294967295}function to(a){return a*a*a*(a*(a*6-15)+10)}function sa(a,t,e){const o=Math.floor(a),s=Math.floor(t),n=to(a-o),i=to(t-s),r=we(o,s,e),l=we(o+1,s,e),c=we(o,s+1,e),h=we(o+1,s+1,e);return r+(l-r)*n+(c-r)*i+(r-l-c+h)*n*i}function ee(a,t,e,o){let s=0,n=.5,i=0,r=1;for(let l=0;l<e;l++)s+=n*sa(a*r,t*r,o+l*79),i+=n,r*=2.02,n*=.5;return i>0?s/i:0}function jt(a,t,e){const o=t-a;if(Math.abs(o)<1e-6)return e>=t?1:0;const s=Math.max(0,Math.min(1,(e-a)/o));return s*s*(3-2*s)}function J(a,t){const e=pe+Math.sin(t*.14+.4)*1.4+Math.cos(t*.08-.9)*.8;if(a>e){const p=a-e,y=jt(0,7.5,p)*2.55,x=(ee(a*.18,t*.18,2,311)-.5)*.25;return .72-y+x}const o=e-a,n=.72+jt(0,1.35,o)*.42,i=jt(-6.5,-24,a),r=ee(a*.075+4.2,t*.075-1.8,4,107),l=1-Math.abs(ee(a*.11-2.1,t*.11+3.4,3,219)*2-1),c=i*(1.2+r*3.6+l*l*2.45),u=jt(-12.5,-21,t)*jt(2,-14,a)*(1.1+r*2.1),m=Math.hypot((a-8.4)*.13,(t-.6)*.095),d=jt(.75,1.55,m),f=(ee(a*.16,t*.16,2,419)-.5)*.22*d;return n+c+u+f}function ho(a,t){const e=pe+Math.sin(t*.14+.4)*1.4+Math.cos(t*.08-.9)*.8,o=jt(-16,-4.5,a),s=1-.25*jt(e,e+10,a),n=.82+.18*Math.exp(-Math.pow((a-6)/14,2)-Math.pow((t+1)/16,2));return Math.max(.05,Math.min(1,o*s*n))}function na(a=512,t){const e=new Uint8Array(new ArrayBuffer(a*a*4)),o=ot*.5,s=.35;for(let l=0;l<a;l++){const h=(.5-l/(a-1))*ot;for(let u=0;u<a;u++){const d=(u/(a-1)-.5)*Mt,f=J(d,h),p=J(d+s,h)-J(d-s,h),y=J(d,h+s)-J(d,h-s),x=Math.min(1,Math.hypot(p,y)/(s*1.45)),M=ho(d,h);let S=0;const g=d>-8.5&&d<pe-.6,F=Math.abs(h)<o-2.2;if(g&&F&&f>.92&&x<.22){const I=Math.abs((d+24)%4.5-2.25),N=Math.abs((h+24)%4.5-2.25),w=I>1.92||N>1.92;S=d>pe-2.4?.95:w?.72:.42}const D=Math.max(0,Math.min(1,(f+2.2)/9.2)),C=(l*a+u)*4;e[C]=Math.round(D*255),e[C+1]=Math.round(x*255),e[C+2]=Math.round(M*255),e[C+3]=Math.round(S*255)}}const n=new He(e,a,a,Ee,Ie);n.colorSpace=fe,n.wrapS=Oe,n.wrapT=Oe,n.magFilter=Ne,n.minFilter=Le,n.generateMipmaps=!0,n.needsUpdate=!0;const i=new Uint8Array(new ArrayBuffer(a*a*4));for(let l=0;l<a;l++){const c=l/(a-1);for(let h=0;h<a;h++){const u=h/(a-1),m=ee(u*6+1.3,c*6-2.7,4,701),d=1-Math.abs(ee(u*11,c*11,3,733)*2-1),f=Math.max(0,Math.min(1,m*.62+d*d*.38)),p=Math.abs(ee(u*12+.08,c*12,2,761)-m)*2.6,y=Math.max(0,Math.min(1,p)),x=(l*a+h)*4;i[x]=Math.round(f*255),i[x+1]=Math.round(y*255),i[x+2]=Math.round(Math.max(0,Math.min(1,(f-.58)*2.5))*255),i[x+3]=255}}const r=new He(i,a,a,Ee,Ie);return r.colorSpace=fe,r.wrapS=ge,r.wrapT=ge,r.magFilter=Ne,r.minFilter=Le,r.generateMipmaps=!0,r.needsUpdate=!0,t&&t.trackMany([n,r]),{terrainDataTex:n,headlandDataTex:r}}const ia=`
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
`,ra=`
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

    // 3. Crisp Ground-Hugging Radial P-Wave (Indigo), S-Wave (Crimson-Amber) & Rayleigh Surface Wave Rings
    float pRadius = max(0.01, uElapsed * uVpWorld);
    float sRadius = max(0.01, uElapsed * uVsWorld);
    float rRadius = max(0.01, uElapsed * uVsWorld * 0.90);
    float pRing = exp(-pow((vDistHyp - pRadius) / 0.62, 2.0)) * step(0.15, uElapsed);
    float sRing = exp(-pow((vDistHyp - sRadius) / 0.92, 2.0)) * step(0.15, uElapsed);
    float rRing = exp(-pow((vDistHyp - rRadius) / 0.72, 2.0)) * step(0.25, uElapsed) * softness;

    vec3 pWaveCol = vec3(0.12, 0.34, 1.0) * (pRing * 1.25 + vPWave * 0.08);
    vec3 sWaveCol = mix(vec3(0.95, 0.09, 0.24), vec3(1.0, 0.44, 0.04), clamp(softness * 0.65, 0.0, 1.0));
    vec3 sWaveGlow = sWaveCol * (sRing * 1.15 + vSWave * (0.05 + 0.09 * softness));
    vec3 rayleighGlow = vec3(1.0, 0.58, 0.10) * (rRing * 0.55);

    // Crisp concentric alluvial basin ringing ripples confined to soft coastal plain
    float basinRinging =
      softness * (1.0 - smoothstep(sRadius - 4.5, sRadius + 0.8, vDistHyp)) *
      (0.5 + 0.5 * sin(vDistHyp * 2.1 - uElapsed * 5.2)) *
      exp(-max(0.0, sRadius - vDistHyp) * 0.14) *
      clamp(uVs30Amp - 0.85, 0.0, 1.1);
    sWaveGlow += vec3(0.96, 0.20, 0.14) * basinRinging * 0.18;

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
`;function la(a){const t=new Tt({vertexShader:ia,fragmentShader:ra,uniforms:{uTerrainData:{value:a},uElapsed:{value:11.5},uHypocenter:{value:new U(-12,-5,2)},uStationXZ:{value:new xt(7.5,-1.8)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uWaveAmp:{value:.65},uVs30Amp:{value:1.49},uMmiPeak:{value:7.8},uFaultStrikeRad:{value:.18},uFaultHalfLen:{value:11},uBlockHalfSize:{value:new xt(Mt*.5,ot*.5)},uOverlayMode:{value:0},uSunDirection:{value:new U(-.6,.55,.45).normalize()},uSunColor:{value:new A("#ffe2b5")},uAmbientSky:{value:new A("#b6c8de")},uAmbientGround:{value:new A("#63584b")},uHorizonColor:{value:new A("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return t.userData.tvtCustomShader="SeismicWavefieldGLSL",t}const ca=`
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
`,ua=`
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

    col += vec3(1.0, 0.46, 0.10) * (faultSeam * 0.95 + faultHalo * 0.28) * faultVis * (0.55 + hypFocus * 1.45);
    col += vec3(1.0, 0.88, 0.52) * hypCore * isCrossSection * 1.65;
    col += vec3(0.32, 0.48, 1.0) * pArc * 1.15;
    col += vec3(1.0, 0.20, 0.34) * sArc * 1.18;

    // Horizon-matched atmospheric haze
    float distCam = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(distCam * uFogDensity, 1.45));
    col = mix(col, uHorizonColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ha(){const a=new Tt({vertexShader:ca,fragmentShader:ua,uniforms:{uElapsed:{value:11.5},uHypocenter:{value:new U(-12,-5,2)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uFaultDipRad:{value:78*Math.PI/180},uFaultThrow:{value:.65},uFaultHalfLen:{value:12},uSunDirection:{value:new U(-.6,.55,.45).normalize()},uSunColor:{value:new A("#ffe2b5")},uAmbientSky:{value:new A("#b6c8de")},uAmbientGround:{value:new A("#63584b")},uHorizonColor:{value:new A("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return a.userData.tvtCustomShader="TerrainSplatFogGLSL",a}const da=`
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
`,ma=`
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
`;function fa(a){const t=new Tt({vertexShader:da,fragmentShader:ma,uniforms:{uHeadlandData:{value:a},uSunDirection:{value:new U(-.6,.55,.45).normalize()},uSunColor:{value:new A("#fff6e5")},uAmbientSky:{value:new A("#b6d4f0")},uAmbientGround:{value:new A("#5d6159")},uHorizonColor:{value:new A("#cde2f3")},uFogDensity:{value:4e-4},uNightFactor:{value:0}}});return t.userData.tvtCustomShader="TerrainSplatFogGLSL:Headland",t}const pa=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,va=`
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
`;function wa(){const a=new Tt({vertexShader:pa,fragmentShader:va,transparent:!0,depthWrite:!1,side:Ve,uniforms:{uTime:{value:0},uWaterShallowColor:{value:new A("#1f7996")},uWaterDeepColor:{value:new A("#0b3b5e")},uSunColor:{value:new A("#fff6e5")},uHorizonColor:{value:new A("#cde2f3")},uNightFactor:{value:0}}});return a.userData.tvtCustomShader="BayWaterCutawayGLSL",a}function xa(a,t){for(const e of a){const o=e.uniforms;o.uSunDirection&&o.uSunDirection.value.set(t.sunDirection[0],t.sunDirection[1],t.sunDirection[2]),o.uSunColor&&o.uSunColor.value.set(t.sunColorHex),o.uAmbientSky&&o.uAmbientSky.value.set(t.ambientSkyHex),o.uAmbientGround&&o.uAmbientGround.value.set(t.ambientGroundHex),o.uHorizonColor&&o.uHorizonColor.value.set(t.horizonColorHex),o.uWaterShallowColor&&o.uWaterShallowColor.value.set(t.waterShallowHex),o.uWaterDeepColor&&o.uWaterDeepColor.value.set(t.waterDeepHex),o.uFogDensity&&(o.uFogDensity.value=t.fogDensity),o.uNightFactor&&(o.uNightFactor.value=t.nightFactor)}}const eo=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function Ma(a){let t="unknown",e="unknown";if(a)try{const s=a.getExtension("WEBGL_debug_renderer_info");if(s){const n=a.getParameter(s.UNMASKED_RENDERER_WEBGL),i=a.getParameter(s.UNMASKED_VENDOR_WEBGL);typeof n=="string"&&(t=n),typeof i=="string"&&(e=i)}else{const n=a.getParameter(a.RENDERER),i=a.getParameter(a.VENDOR);typeof n=="string"&&(t=n),typeof i=="string"&&(e=i)}}catch{}return!a||eo.test(t)||eo.test(e)?{tier:"balanced-swiftshader",rendererString:t,vendorString:e,maxDpr:1,shadowMapSize:512,enableBloom:!1,minFrameIntervalMs:110,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:t,vendorString:e,maxDpr:2,shadowMapSize:2048,enableBloom:!0,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function ya(){return{vec3A:new U,vec3B:new U,vec3C:new U,vec3D:new U,vec2A:new xt,vec2B:new xt,mat4A:new be,mat4B:new be,quatA:new Ue,colorA:new A,colorB:new A,raycaster:new So,box3A:new bo,frustumA:new go}}function oo(a,t=.05){return!Number.isFinite(a)||a<=0?0:a>t?t:a}function ga(a,t,e,o={}){const s=o.resolutionScale??.5,n=a.getSize(new xt),i=new Co(a),r=new Do(t,e),l=new Po(new xt(Math.max(1,Math.floor(n.x*s)),Math.max(1,Math.floor(n.y*s))),o.strength??.24,o.radius??.42,o.threshold??1.08),c=new ko;return i.addPass(r),i.addPass(l),i.addPass(c),{render(h){i.render(h)},setSize(h,u){i.setSize(h,u),l.resolution.set(Math.max(1,Math.floor(h*s)),Math.max(1,Math.floor(u*s)))},dispose(){l.dispose(),c.dispose(),i.dispose()}}}const mo=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"];function ba(a){const t=a.getIndex();if(t)return Math.floor(t.count/3);const e=a.getAttribute("position");return e?Math.floor(e.count/3):0}function Sa(a,t,e){const o=new Set,s=new Set;let n=0,i=!1;a.environment instanceof le&&s.add(a.environment.uuid),a.traverse(c=>{if(c.visible&&(c instanceof To&&c.castShadow&&(i=!0),c instanceof k)){(c.castShadow||c.receiveShadow)&&(i=!0);const h=ba(c.geometry);c instanceof tt?n+=h*c.count:n+=h;const u=Array.isArray(c.material)?c.material:[c.material];for(const m of u){if(!m)continue;if(m instanceof Tt||m.userData?.tvtCustomShader){const f=typeof m.userData?.tvtCustomShader=="string"?m.userData.tvtCustomShader:m.uuid;if(o.add(f),m instanceof Tt)for(const p of Object.values(m.uniforms))p&&p.value instanceof le&&s.add(p.value.uuid)}const d=m;for(const f of mo){const p=d[f];p instanceof le&&s.add(p.uuid)}}}});const r=t.info.render.triangles,l=t.info.render.calls;return{mode:e.mode??"threejs",sceneHasEnvironment:a.environment!==null&&a.environment!==void 0,totalTriangles:r>0?r:n,drawCalls:l,activeCustomShaders:o.size,pbrTextureCount:s.size,hasShadows:t.shadowMap.enabled&&i,hasRaycast:e.hasRaycast,renderTier:e.renderTier,fpsRolling:Math.round(e.fpsRolling*10)/10,cpuFrameMs:Math.round(e.cpuFrameMs*10)/10,disposed:e.disposed}}function Ca(a){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=a)}class Da{container;scene;camera;renderer;tierProfile;registry=new Bo;scratch=ya();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;onTelemetryCallback;postProcessor=null;activeTier;hasRaycast;rafId=null;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;fpsEma=60;cpuFrameMsEma=2.4;frameIntervalMsEma=16.6;slowFrameStreak=0;isDocumentHidden=!1;isInViewport=!0;isDisposed=!1;resizeObserver=null;intersectionObserver=null;swTimerId=null;gl2=null;pendingFence=null;fenceDeferCount=0;constructor(t){this.container=t.container,this.scene=t.scene,this.camera=t.camera,this.hasRaycast=t.hasRaycast??!0,this.mode=t.mode??"threejs",this.swiftshaderMinFrameIntervalMs=t.swiftshaderMinFrameIntervalMs??110,this.swiftshaderMaxDpr=t.swiftshaderMaxDpr??1,this.onResizeCallback=t.onResize,this.onTelemetryCallback=t.onTelemetry,t.renderer?(this.renderer=t.renderer,this.ownsRenderer=!1):(this.renderer=new vo({antialias:t.antialias??!0,alpha:t.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:t.preserveDrawingBuffer??!1}),this.ownsRenderer=!0);const e=this.renderer.getContext();this.tierProfile=Ma(e),this.activeTier=this.tierProfile.tier,typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&typeof e.fenceSync=="function"&&(this.gl2=e),this.renderer.outputColorSpace=Be,this.renderer.toneMapping=wo,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?xo:Xe,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.style.display="block",o.style.width="100%",o.style.height="100%",o.parentElement||this.container.replaceChildren(o),this.activeTier==="high-gpu"&&t.enablePostBloomOnHighGpu===!0&&(this.postProcessor=ga(this.renderer,this.scene,this.camera,t.bloomOptions)),this.resize(),this.attachLifecycleObservers()}setHasRaycast(t){this.hasRaycast=t}get renderTier(){return this.activeTier}getCpuFrameMs(){return this.cpuFrameMsEma}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const t=this.container.getBoundingClientRect(),e=Math.max(1,Math.floor(t.width||this.container.clientWidth||1280)),o=Math.max(1,Math.floor(t.height||this.container.clientHeight||720)),s=typeof window<"u"&&window.devicePixelRatio||1,n=this.activeTier==="high-gpu"?Math.min(s,this.tierProfile.maxDpr):Math.min(s,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(n),this.renderer.setSize(e,o,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.invalidateShadows(),this.camera instanceof ro&&(this.camera.aspect=e/o,this.camera.updateProjectionMatrix()),this.postProcessor&&this.postProcessor.setSize(e,o),this.onResizeCallback?.(e,o,n)}start(t){this.isDisposed||(this.frameCallback=t,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(t=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const e=oo(t);this.elapsedSec+=e;const o=performance.now();this.frameCallback?.(e,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(e):this.renderer.render(this.scene,this.camera);const s=Math.max(.1,performance.now()-o);return this.cpuFrameMsEma=this.cpuFrameMsEma*.8+s*.2,this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const t=Sa(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsEma,cpuFrameMs:this.cpuFrameMsEma,disposed:this.isDisposed,mode:this.mode});return Ca(t),this.onTelemetryCallback?.(t),t}handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(t=>{const e=t[0];e&&(this.isInViewport=e.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(t){if(!(this.isDisposed||this.rafId!==null||this.swTimerId!==null)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2){const e=t??this.swiftshaderMinFrameIntervalMs;this.swTimerId=window.setTimeout(()=>{this.swTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e);return}this.rafId=requestAnimationFrame(this.tick)}}pollSwiftShaderFenceReady(){const t=this.gl2;if(!t||!this.pendingFence)return!0;const e=t.clientWaitSync(this.pendingFence,0,0);return e===t.ALREADY_SIGNALED||e===t.CONDITION_SATISFIED?(t.deleteSync(this.pendingFence),this.pendingFence=null,this.fenceDeferCount=0,!0):e===t.WAIT_FAILED||this.fenceDeferCount>=8?(t.deleteSync(this.pendingFence),this.pendingFence=null,this.fenceDeferCount=0,!0):(this.fenceDeferCount+=1,!1)}tick=t=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.activeTier==="balanced-swiftshader"){if(!this.pollSwiftShaderFenceReady()){this.scheduleNextFrame(60);return}if(this.frameCounter>0&&t-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}}const e=t-this.lastTimestampMs;this.lastTimestampMs=t,this.lastRenderMs=t;const o=e*.001,s=oo(o,.05);this.elapsedSec+=s;const n=performance.now();this.frameCallback?.(s,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(s):this.renderer.render(this.scene,this.camera),this.activeTier==="balanced-swiftshader"&&this.gl2&&(this.pendingFence&&this.gl2.deleteSync(this.pendingFence),this.pendingFence=this.gl2.fenceSync(this.gl2.SYNC_GPU_COMMANDS_COMPLETE,0),this.gl2.flush());const i=Math.max(.1,performance.now()-n);if(this.frameCounter>=1&&(this.cpuFrameMsEma=this.frameCounter===1?i:this.cpuFrameMsEma*.85+i*.15),this.activeTier==="balanced-swiftshader"){const r=Math.min(60,1e3/Math.max(this.cpuFrameMsEma,16.6));this.fpsEma=this.frameCounter<=1?r:this.fpsEma*.8+r*.2}else if(e>.5&&e<1e3){this.frameIntervalMsEma=this.frameIntervalMsEma*.9+e*.1;const r=Math.min(60,1e3/Math.max(this.frameIntervalMsEma,1));this.fpsEma=this.fpsEma*.85+r*.15,this.frameIntervalMsEma>45?(this.slowFrameStreak+=1,this.slowFrameStreak>=24&&(this.activeTier="balanced-swiftshader",this.renderer.shadowMap.type=Xe,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.postProcessor&&(this.postProcessor.dispose(),this.postProcessor=null),this.resize())):this.slowFrameStreak=0}this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%12===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.gl2&&this.pendingFence&&(this.gl2.deleteSync(this.pendingFence),this.pendingFence=null),this.gl2=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(t=>{if(t instanceof k||t instanceof Mo||t instanceof yo){t.geometry?.dispose();const e=Array.isArray(t.material)?t.material:[t.material];for(const o of e){if(!o)continue;const s=o;for(const n of mo){const i=s[n];i instanceof le&&i.dispose()}if(o instanceof Tt)for(const n of Object.values(o.uniforms))n&&n.value instanceof le&&n.value.dispose();o.dispose()}}}),this.ownsRenderer){this.renderer.dispose();const t=this.renderer.domElement;t.parentElement===this.container&&this.container.removeChild(t)}this.publishTelemetrySnapshot()}}}function Pa(a,t,e,o,s,n=24){s.set(a[0],a[1],a[2]);const i=t.position.distanceTo(s);s.project(t);const r=s.z>1||s.z<-1,l=(s.x*.5+.5)*e,c=(-s.y*.5+.5)*o,h=!r&&l>=-n&&l<=e+n&&c>=-n&&c<=o+n;return{x:l,y:c,ndcX:s.x,ndcY:s.y,visible:h,behindCamera:r,distanceM:i}}class ka{scratch=new U;projectVisiblePins(t,e,o,s,n,i=14){const r=e.maxCompared??3,l=new Set((e.comparedIds??[]).slice(0,r)),c=[];for(const u of t){let m=null;if(e.hoveredId===u.id?m="hovered":e.selectedId===u.id?m="selected":l.has(u.id)&&(m="compared"),!m)continue;const d=Pa(u.worldPos,o,s,n,this.scratch);if(!d.visible)continue;const f=u.widthPx??176,p=u.heightPx??48,y=Math.min(Math.max(d.x+18,i),Math.max(i,s-f-i)),x=Math.min(Math.max(d.y-p-14,i),Math.max(i,n-p-i));c.push({anchor:u,role:m,proj:d,w:f,h:p,cx:y,cy:x})}const h=8;for(let u=0;u<4;u++)for(let m=0;m<c.length;m++)for(let d=m+1;d<c.length;d++){const f=c[m],p=c[d],y=Math.min(f.cx+f.w,p.cx+p.w)-Math.max(f.cx,p.cx)+h,x=Math.min(f.cy+f.h,p.cy+p.h)-Math.max(f.cy,p.cy)+h;if(y>0&&x>0){const M=x*.55;f.cy<=p.cy?(f.cy=Math.max(i,f.cy-M),p.cy=Math.min(Math.max(i,n-p.h-i),p.cy+M)):(p.cy=Math.max(i,p.cy-M),f.cy=Math.min(Math.max(i,n-f.h-i),f.cy+M))}}return c.map(u=>({id:u.anchor.id,anchorX:u.proj.x,anchorY:u.proj.y,cardX:u.cx,cardY:u.cy,widthPx:u.w,heightPx:u.h,role:u.role,title:u.anchor.title,subtitle:u.anchor.subtitle,badge:u.anchor.badge}))}}function ve(a,t=.28){const e=a.getAttribute("position"),o=a.getAttribute("normal");if(!e||!o)return a;const s=new Float32Array(e.count*2);for(let n=0;n<e.count;n++){const i=e.getX(n),r=e.getY(n),l=e.getZ(n),c=Math.abs(o.getX(n)),h=Math.abs(o.getY(n)),u=Math.abs(o.getZ(n));h>=c&&h>=u?(s[n*2]=i*t+.5,s[n*2+1]=l*t+.5):c>=h&&c>=u?(s[n*2]=l*t+.5,s[n*2+1]=r*t+.5):(s[n*2]=i*t+.5,s[n*2+1]=r*t+.5)}return a.setAttribute("uv",new Wo(s,2)),a}function rt(a,t,e,o=.24,s=.05){const n=a*.5,i=t*.5,r=Math.min(o,n*.35,i*.35),l=new De;l.moveTo(-n+r,-i),l.lineTo(n-r,-i),l.lineTo(n,-i+r),l.lineTo(n,i-r),l.lineTo(n-r,i),l.lineTo(-n+r,i),l.lineTo(-n,i-r),l.lineTo(-n,-i+r),l.closePath();const c=new Pe(l,{depth:e,bevelEnabled:s>0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:4});return c.rotateX(-Math.PI/2),c.computeVertexNormals(),ve(c,.34)}function Ta(a=96,t=68){const e=new ye(Mt,ot,a,t);e.rotateX(-Math.PI/2);const o=e.getAttribute("position");for(let s=0;s<o.count;s++){const n=o.getX(s),i=o.getZ(s);o.setY(s,J(n,i))}return o.needsUpdate=!0,e.computeVertexNormals(),e}function Wa(a=96,t=68){const e=Mt*.5,o=ot*.5,s=-Pt,n=[],i=[],r=[],l=[],c=(m,d,f)=>{const p=n.length/3,y=4;for(let M=0;M<=y;M++){const S=M/y;for(let g=0;g<=m;g++){const F=g/m,[D,C]=d(F),I=J(D,C),N=I+(s-I)*S;n.push(D,N,C),i.push(f[0],f[1],f[2]),r.push(F,1-S)}}const x=m+1;for(let M=0;M<y;M++)for(let S=0;S<m;S++){const g=p+M*x+S,F=g+1,D=g+x,C=D+1;l.push(g,D,F,F,D,C)}};c(a,m=>[-e+m*Mt,o],[0,0,1]),c(t,m=>[e,o-m*ot],[1,0,0]),c(a,m=>[e-m*Mt,-o],[0,0,-1]),c(t,m=>[-e,-o+m*ot],[-1,0,0]);const h=n.length/3;n.push(-e,s,-o,e,s,-o,e,s,o,-e,s,o);for(let m=0;m<4;m++)i.push(0,-1,0);r.push(0,0,1,0,1,1,0,1),l.push(h,h+1,h+2,h,h+2,h+3);const u=new Ce;return u.setAttribute("position",new Xt(n,3)),u.setAttribute("normal",new Xt(i,3)),u.setAttribute("uv",new Xt(r,2)),u.setIndex(l),u}function Aa(){const e=[],o=[],s=[];for(let r=0;r<=20;r++){const l=r/20,c=58+l*124;for(let h=0;h<=84;h++){const u=h/84,m=-Math.PI*.36+u*Math.PI*1.56,d=-Math.cos(m)*c-10,f=-Math.sin(m)*c-12,p=Math.sin(l*Math.PI),y=Math.sin(u*Math.PI),x=Math.pow(Math.sin(u*16+.6)*.5+.5,1.35),M=Math.cos(u*31-l*4.5)*.5+.5,S=Math.sin(u*9-.4)*.5+.5,g=-2.6+p*y*(5.2+x*7.8+M*3.6+S*2.8);e.push(d,g,f),o.push(u*4,l*2)}}const n=85;for(let r=0;r<20;r++)for(let l=0;l<84;l++){const c=r*n+l,h=c+1,u=c+n,m=u+1;s.push(c,u,h,h,u,m)}const i=new Ce;return i.setAttribute("position",new Xt(e,3)),i.setAttribute("uv",new Xt(o,2)),i.setIndex(s),i.computeVertexNormals(),i}function Ra(a=.02,t=36){const e=Mt*.5,o=ot*.5+.03,s=14.5,n=e,i=[],r=[],l=[],c=[];for(let u=0;u<=t;u++){const m=u/t,d=s+m*(n-s),f=Math.min(a-.01,J(d,o-.03)),p=Math.max(f,a);i.push(d,f,o),r.push(0,0,1),l.push(m,0),i.push(d,p,o),r.push(0,0,1),l.push(m,1)}for(let u=0;u<t;u++){const m=u*2,d=m+1,f=m+2,p=m+3;c.push(m,f,d,d,f,p)}const h=new Ce;return h.setAttribute("position",new Xt(i,3)),h.setAttribute("normal",new Xt(r,3)),h.setAttribute("uv",new Xt(l,2)),h.setIndex(c),h}function Fa(){const a=[{y:.65,r:.64,h:.92},{y:1.18,r:.52,h:.86},{y:1.66,r:.39,h:.78},{y:2.08,r:.24,h:.62}],t=9,e=[],o=[];for(const n of a){const i=e.length/3;e.push(0,n.y+n.h,0);const r=i+1;for(let l=0;l<t;l++){const c=l/t*Math.PI*2+n.y*.75,h=.86+l*37%11*.024;e.push(Math.cos(c)*n.r*h,n.y,Math.sin(c)*n.r*h)}for(let l=0;l<t;l++){const c=r+l,h=r+(l+1)%t;o.push(i,h,c)}}const s=new Ce;return s.setAttribute("position",new Xt(e,3)),s.setIndex(o),s.computeVertexNormals(),s}function za(){const a=new Ao(1,2),t=a.getAttribute("position");for(let e=0;e<t.count;e++){const o=t.getX(e),s=t.getY(e),n=t.getZ(e),i=1+.14*Math.sin(o*3.1+n*2.4)+.09*Math.cos(s*4.2-o*2.7);t.setXYZ(e,o*i*1.15,s*i*.68,n*i*.96)}return t.needsUpdate=!0,a.computeVertexNormals(),ve(a,.42)}function Ga(){const a=new De;a.moveTo(-.18,-.95),a.lineTo(.18,-.95),a.lineTo(.18,.25),a.lineTo(.46,.25),a.lineTo(0,1),a.lineTo(-.46,.25),a.lineTo(-.18,.25),a.closePath();const t=new Pe(a,{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});return t.computeVertexNormals(),ve(t,.5)}function Ha(){const a=new De;a.moveTo(-1.35,-.36),a.lineTo(.85,-.36),a.lineTo(1.55,0),a.lineTo(.85,.36),a.lineTo(-1.35,.36),a.closePath();const t=new Pe(a,{depth:.42,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:2});return t.rotateX(-Math.PI/2),t.computeVertexNormals(),ve(t,.5)}function ao(a,t,e,o){const s=new Ht,n=a.track(rt(4.45,4.45,.34,.32,.03));s.add(new k(n,t));const i=a.track(rt(2.65,2.65,.78,.24,.03)),r=new k(i,e);r.position.y=.34,r.castShadow=!0,s.add(r);const l=a.track(rt(3.25,3.25,.14,.28,.02)),c=new k(l,t);c.position.y=1.12,s.add(c);const h=a.track(new Ot(.045,.1,2.2,10)),u=new k(h,e);u.position.set(.58,2.2,-.45),s.add(u);const m=a.track(new oe(.16,12,10)),d=a.track(new te({color:o,toneMapped:!1})),f=new k(m,d);return f.position.set(.58,3.35,-.45),s.add(f),s}function Ea(a,t,e,o){const s=new be,n=new U,i=new Ue,r=new U,l=new lo,c=[[-2.4,-14.8,3.4,2.6,4.4],[2.4,-15.4,3.8,2.8,5.2],[7.6,-15.6,3.2,2.6,4],[12.2,-14.2,3,2.4,3],[-6.6,-10.4,3.2,2.5,3],[-1.8,-9.2,3.6,2.8,4.6],[-6.8,-4.6,3,2.4,2.8],[-2,-3.4,3.4,2.6,3.8],[-6.6,1.4,3,2.6,2.6],[-1.6,2.6,3.2,2.6,3.5],[-5.8,7.6,3.2,2.4,2.5],[-1.4,8.8,3,2.4,3],[-5.2,-16.8,3.2,2.4,2.9],[.4,-18.2,3.4,2.4,3.2],[5.8,-18.8,3.6,2.4,3.4],[10.8,-18.2,3,2.2,2.5],[-9,-11.4,2.6,2.4,2.2],[-8.8,-1.8,2.6,2.2,2.2]],h=t.track(new Zt(1,1,1)),u=t.track(rt(1,1,.24,.14,.02)),m=new tt(h,o.cityGlassMat,c.length),d=new tt(h,o.travertineMat,c.length),f=new tt(u,o.titaniumMat,c.length);m.castShadow=!0,m.receiveShadow=!0,d.receiveShadow=!0;for(let z=0;z<c.length;z++){const[L,K,W,Z,$]=c[z],Q=J(L,K);n.set(L,Q+.34,K),i.identity(),r.set(W*1.08,.72,Z*1.08),s.compose(n,i,r),d.setMatrixAt(z,s),n.set(L,Q+.7+$*.5,K),r.set(W,$,Z),s.compose(n,i,r),m.setMatrixAt(z,s),n.set(L,Q+.7+$,K),r.set(W*.94,1,Z*.94),s.compose(n,i,r),f.setMatrixAt(z,s)}d.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,a.add(d,m,f);const p=-2.2,y=13.8,x=J(p,y),M=new Ht;M.position.set(p,x,y);const S=new k(t.track(rt(4.2,3.2,.55,.35,.04)),o.travertineMat);S.receiveShadow=!0,M.add(S);const g=new k(t.track(new Ot(1.05,1.18,.95,20)),o.concreteMat);g.position.set(-.4,.98,0),g.castShadow=!0,M.add(g);const F=new k(t.track(new oe(1.02,20,12,0,Math.PI*2,0,Math.PI*.52)),o.titaniumMat);F.position.set(-.4,1.44,0),F.castShadow=!0,M.add(F);const D=new k(t.track(new Ot(.05,.09,2.2,10)),o.titaniumMat);D.position.set(1.2,1.55,-.35),M.add(D);const C=new k(t.track(new oe(.14,10,8)),t.track(new te({color:"#38bdf8",toneMapped:!1})));C.position.set(1.2,2.7,-.35),M.add(C),a.add(M);const I=36,N=new De,w=-ot*.5,G=ot*.5,H=z=>pe+Math.sin(z*.14+.4)*1.4+Math.cos(z*.08-.9)*.8;for(let z=0;z<=I;z++){const L=w+z/I*(G-w),K=H(L)+.15;z===0?N.moveTo(K,-L):N.lineTo(K,-L)}for(let z=I;z>=0;z--){const L=w+z/I*(G-w),K=H(L)-1.35;N.lineTo(K,-L)}N.closePath();const X=t.track(ve(new Pe(N,{depth:1.42,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1}).rotateX(-Math.PI/2),.24)),B=new k(X,o.concreteMat);B.position.y=-.18,B.receiveShadow=!0,a.add(B);const Y=new Ht;Y.position.set(0,0,-15.6),a.add(Y);const yt=t.track(new Zt(34,.48,2.35)),lt=new k(yt,o.bridgeDeckMat);lt.position.set(27.5,3.1,0),lt.castShadow=!0,lt.receiveShadow=!0,Y.add(lt);const ct=new tt(h,o.concreteMat,12),gt=[21.5,33.5];let bt=0;for(const z of gt){n.set(z,.35,0),i.identity(),r.set(1.6,1.4,3.8),s.compose(n,i,r),ct.setMatrixAt(bt++,s);for(const L of[-1.25,1.25])n.set(z,5.4,L),r.set(.62,10.6,.56),s.compose(n,i,r),ct.setMatrixAt(bt++,s);for(const L of[3.1,8.2,10.2])n.set(z,L,0),r.set(.55,.46,2.8),s.compose(n,i,r),ct.setMatrixAt(bt++,s)}ct.instanceMatrix.needsUpdate=!0,ct.castShadow=!0,Y.add(ct);const mt=t.track(new Ot(.032,.032,1,5)),Wt=new tt(mt,o.titaniumMat,32),ft=new U(0,1,0),ut=new U,St=new U,pt=new U,nt=new U;let vt=0;for(const z of gt)for(const L of[-1.18,1.18])for(const K of[-1,1])for(let W=1;W<=4;W++){ut.set(z,5.8+W*1.12,L),St.set(z+K*(1.6+W*1.45),3.3,L),pt.subVectors(St,ut);const Z=pt.length();nt.addVectors(ut,St).multiplyScalar(.5),i.setFromUnitVectors(ft,pt.normalize()),r.set(1,Z,1),s.compose(nt,i,r),Wt.setMatrixAt(vt++,s)}Wt.instanceMatrix.needsUpdate=!0,Y.add(Wt);const wt=74,Nt=t.track(new Ot(.06,.11,.85,6)),Lt=t.track(new st({color:"#5b4634",roughness:.9,metalness:.02})),Bt=t.track(Fa()),it=t.track(new st({color:"#4d7a4f",roughness:.78,metalness:.04})),b=new tt(Nt,Lt,wt),j=new tt(Bt,it,wt);j.castShadow=!e;let T=0,V=1337;const P=()=>(V=V*1664525+1013904223>>>0,V/4294967296),Ct=new A;let Ft=0;for(;T<wt&&Ft<900;){Ft++;const z=-Mt*.45+P()*21,L=(P()-.5)*(ot*.86);if(Math.hypot(z+12,L-2)<3.6)continue;const K=J(z,L);if(K<1.38)continue;const W=.68+P()*.56;l.set(0,P()*Math.PI*2,0),i.setFromEuler(l),r.set(W,W,W),n.set(z,K+.3*W,L),s.compose(n,i,r),b.setMatrixAt(T,s),n.set(z,K-.04,L),s.compose(n,i,r),j.setMatrixAt(T,s),Ct.setHSL(.32+(P()-.5)*.05,.32,.34+P()*.12),j.setColorAt(T,Ct),T++}b.count=T,j.count=T,b.instanceMatrix.needsUpdate=!0,j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),a.add(b,j);const _t=22,et=t.track(za()),zt=t.track(new st({color:"#8f8b80",roughness:.86,metalness:.05})),Dt=new tt(et,zt,_t);let ht=0,O=0;for(;ht<_t&&O<300;){O++;const z=-Mt*.44+P()*19.5,L=(P()-.5)*(ot*.84),K=J(z,L);if(K<1.65)continue;const W=.48+P()*.65;l.set((P()-.5)*.35,P()*Math.PI*2,(P()-.5)*.35),i.setFromEuler(l),r.set(W*(.9+P()*.35),W*.72,W*(.85+P()*.35)),n.set(z,K-.14*W,L),s.compose(n,i,r),Dt.setMatrixAt(ht++,s)}Dt.count=ht,Dt.instanceMatrix.needsUpdate=!0,a.add(Dt);const dt=t.track(Ha()),ae=t.track(new st({color:"#e2e8f0",roughness:.35,metalness:.2})),se=t.track(new st({color:"#0f766e",roughness:.32,metalness:.45})),Kt=()=>{const z=new Ht,L=new k(dt,ae);L.position.y=-.06,z.add(L);const K=new k(t.track(new Zt(.92,.44,.52)),se);return K.position.set(-.22,.54,0),z.add(K),z},$t=Kt(),Qt=Kt();return a.add($t,Qt),{boatGroupA:$t,boatGroupB:Qt}}const Se={dawn:6.2,coastal:15.5,golden:17.25,night:20.5},me={basin:{pos:[28.5,11.4,41.2],target:[-.2,2,-1.5]},fault:{pos:[-14,2.8,52],target:[-12,-6.2,16]},lrb:{pos:[20.2,4.4,3],target:[8.4,2.2,-3.5]},aerial:{pos:[2,48,32],target:[.5,.5,-1]}},At=8.4,xe=5.4,Me=-4.2,re=(xe+Me)*.5,Jt=24,Ge=2;class Ia{scene;skyPmrem;calloutManager=new ka;renderer;sunLight;moonLight;hemiLight;fog;skyMat;waterMat;bayCutMat;wavefieldMat;strataMat;headlandMat;fixedGlassMat;lrbGlassMat;cityGlassMat;faultSlipMat;fixedShearSheathMat;lrbStatusSheathMat;crustPickMeshes=[];faultPickMeshes=[];fixedTowerPickMeshes=[];lrbTowerPickMeshes=[];faultGroup;faultPlaneMesh;hypocenterHalo;epicenterBeaconGroup;slipChevronA;slipChevronB;pRayTube=null;sRayTube=null;rayPathGroup;fixedFloorSlabs;fixedGlassShafts;fixedCornerMullions;fixedCrownGroup;fixedShearSheath;lrbSuperRoot;lrbFloorSlabs;lrbGlassShafts;lrbCornerMullions;lrbCrownGroup;lrbStatusSheath;lrbElastomerStacks;lrbLeadCollars;lrbTopFlanges;boatGroupA;boatGroupB;lastAtmosphere;lastSyncSignature="";activeStories=10;storyStepH=.56;epiWorldX=-11.4;epiWorldZ=1.6;hypDepthWorld=5.4;stationWorldX=At;stationWorldZ=re;vpWorld=2.35;vsWorld=1.38;pArrivalS=6.64;sArrivalS=11.39;fixedPeakDriftPct=1.44;isolatedPeakDriftPct=.4;isolatorDispCm=24;currentElapsedS=13.8;currentOverlay="wavefield";lastTimeHours=Se.coastal;hoveredId=null;selectedId=null;tmpMat4=new be;tmpPos=new U;tmpQuat=new Ue;tmpScale=new U;tmpEuler=new lo;boatTuples=[[25.5,4,-Math.PI*.5,.72],[29.5,-10.5,Math.PI*.42,.65]];calloutAnchors=[];isDisposed=!1;constructor(t,e,o){this.renderer=t,this.scene=new _e,this.fog=new so("#dde4e8",46e-5),this.scene.fog=this.fog,this.skyPmrem=new Lo(t,"vernal"),e.track(this.skyPmrem),this.sunLight=new je("#ffebd2",3.2),this.sunLight.castShadow=!0;const s=o?512:2048;this.sunLight.shadow.mapSize.set(s,s),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=220;const n=38;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.moonLight=new je("#9bb8eb",.15),this.moonLight.castShadow=!1,this.scene.add(this.moonLight),this.hemiLight=new Ro("#b6c8de","#63584b",.96),this.scene.add(this.hemiLight);const i=o?1:4,r=Oo({size:512,seed:207,repeatX:2,repeatY:2,normalStrength:.56,registry:e}),l=Uo({size:512,seed:109,repeatX:2,repeatY:2,normalStrength:.52,registry:e}),c=Ae({size:512,seed:311,preset:"brushed-titanium",repeatX:2,repeatY:2,normalStrength:.48,registry:e}),h=Ae({size:512,seed:319,preset:"fluted-bronze",flutedRibs:0,repeatX:2,repeatY:2,normalStrength:.52,registry:e}),u=Ae({size:512,seed:327,preset:"anodized-obsidian",repeatX:2,repeatY:2,normalStrength:.45,registry:e}),m=Xo({size:512,seed:411,cols:4,rows:4,normalStrength:.58,registry:e});for(const O of[r,l,c,h,u,m])for(const dt of[O.map,O.normalMap,O.roughnessMap,O.metalnessMap])dt&&(dt.anisotropy=i);const d=e.track(new st({map:r.map,normalMap:r.normalMap,normalScale:new xt(.22,.22),roughnessMap:r.roughnessMap,roughness:.82,metalness:.06})),f=e.track(new st({map:l.map,normalMap:l.normalMap,normalScale:new xt(.2,.2),roughnessMap:l.roughnessMap,roughness:.68,metalness:.04})),p=e.track(new st({map:c.map,normalMap:c.normalMap,normalScale:new xt(.16,.16),roughnessMap:c.roughnessMap,metalnessMap:c.metalnessMap,roughness:.34,metalness:.86})),y=e.track(new st({map:h.map,normalMap:h.normalMap,normalScale:new xt(.18,.18),roughnessMap:h.roughnessMap,metalnessMap:h.metalnessMap,roughness:.36,metalness:.82})),x=e.track(new st({map:u.map,normalMap:u.normalMap,normalScale:new xt(.22,.22),roughnessMap:u.roughnessMap,roughness:.62,metalness:.24,color:"#20262f"})),M=e.track(new st({color:"#10b981",emissive:"#059669",emissiveIntensity:.55,roughness:.28,metalness:.78})),S=e.track(new st({map:m.map,normalMap:m.normalMap,normalScale:new xt(.18,.18),roughnessMap:m.roughnessMap,color:"#c9d2d8",roughness:.62,metalness:.18})),{terrainDataTex:g,headlandDataTex:F}=na(512,e);this.skyMat=e.track(Qo(.52)),this.scene.add(new k(e.track(new oe(340,32,20)),this.skyMat));const D=e.track(new ye(420,420,40,40));D.rotateX(-Math.PI/2),this.waterMat=e.track(Yo({waveScale:.22,waveSpeed:.85,shorelineZ:-9999,shorelineWidth:1,reflectors:[{x:At,z:xe,width:3.8,heightWeight:1.9,colorHex:"#ffd79a"},{x:At,z:Me,width:3.8,heightWeight:1.9,colorHex:"#8cece0"},{x:21.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:33.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:1.5,z:-11,width:4.5,heightWeight:1.1,colorHex:"#ffc57a"},{x:2,z:7.5,width:4.5,heightWeight:1,colorHex:"#ffbe70"}]}));const C=new k(D,this.waterMat);C.position.set(224,.02,-188),this.scene.add(C),this.bayCutMat=e.track(wa());const I=new k(e.track(Ra(.02,36)),this.bayCutMat);this.scene.add(I);const N=new k(e.track(rt(Mt+1.4,ot+1.4,.85,.45,.06)),x);N.position.set(0,-Pt-.88,0),this.scene.add(N),this.headlandMat=e.track(fa(F)),this.scene.add(new k(e.track(Aa()),this.headlandMat)),this.wavefieldMat=e.track(la(g));const w=new k(e.track(Ta(96,68)),this.wavefieldMat);w.receiveShadow=!0,this.scene.add(w),this.crustPickMeshes.push(w),this.strataMat=e.track(ha());const G=new k(e.track(Wa(96,68)),this.strataMat);this.scene.add(G),this.faultPickMeshes.push(G);const H=e.track(new Zt(1,1,1)),X=new tt(H,y,8),B=Mt*.5+.14,Y=ot*.5+.14,yt=-Pt-.12,lt=[[0,yt,Y,Mt+.56,.34,.32],[0,yt,-Y,Mt+.56,.34,.32],[B,yt,0,.32,.34,ot+.56],[-B,yt,0,.32,.34,ot+.56],[-B,-Pt*.45,Y,.34,Pt*1.04,.34],[B,-Pt*.45,Y,.34,Pt*1.04,.34],[-B,-Pt*.45,-Y,.34,Pt*1.04,.34],[B,-Pt*.45,-Y,.34,Pt*1.04,.34]];for(let O=0;O<lt.length;O++){const[dt,ae,se,Kt,$t,Qt]=lt[O];this.tmpPos.set(dt,ae,se),this.tmpQuat.identity(),this.tmpScale.set(Kt,$t,Qt),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),X.setMatrixAt(O,this.tmpMat4)}X.instanceMatrix.needsUpdate=!0,this.scene.add(X),this.faultGroup=new Ht,this.scene.add(this.faultGroup),this.faultSlipMat=e.track(Fe({mode:"von-mises-fea",primaryColorHex:"#f97316",accentColorHex:"#ef4444",opacity:.72,stressScale:1,additive:!1})),this.faultPlaneMesh=new k(e.track(new ye(14,14,16,12)),this.faultSlipMat),this.faultGroup.add(this.faultPlaneMesh),this.faultPickMeshes.push(this.faultPlaneMesh);const ct=new k(e.track(new oe(.85,20,14)),e.track(new te({color:"#ffedd5",toneMapped:!1})));this.faultGroup.add(ct),this.hypocenterHalo=new k(e.track(new oe(1.75,20,14)),e.track(new te({color:"#f97316",transparent:!0,opacity:.38,depthWrite:!1,blending:io}))),this.faultGroup.add(this.hypocenterHalo);const gt=e.track(Ga()),bt=e.track(new st({color:"#f59e0b",emissive:"#ea580c",emissiveIntensity:.65,roughness:.28,metalness:.72}));this.slipChevronA=new k(gt,bt),this.slipChevronB=new k(gt,bt),this.scene.add(this.slipChevronA,this.slipChevronB),this.epicenterBeaconGroup=new Ht;const mt=e.track(new Ze(.95,.1,10,28));mt.rotateX(Math.PI/2);const Wt=e.track(new st({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.72,roughness:.25,metalness:.7})),ft=new k(mt,Wt);ft.position.y=.12,this.epicenterBeaconGroup.add(ft);const ut=new k(e.track(new Ot(.11,.18,1.35,10)),p);ut.position.y=.68,ut.castShadow=!0,this.epicenterBeaconGroup.add(ut);const St=new k(e.track(new Fo(.28,0)),Wt);St.position.y=1.48,this.epicenterBeaconGroup.add(St),this.scene.add(this.epicenterBeaconGroup),this.rayPathGroup=new Ht,this.scene.add(this.rayPathGroup);const pt=J(At,re),nt=new k(e.track(rt(11.4,19.2,.92,.65,.06)),f);nt.position.set(At,pt-.62,re),nt.receiveShadow=!0,this.scene.add(nt);const vt=new k(e.track(rt(2.2,1.8,.9,.2,.04)),d);vt.position.set(At+3.6,pt+.3,re),vt.castShadow=!0,vt.receiveShadow=!0,this.scene.add(vt),this.fixedGlassMat=e.track(Re({gridCols:4,gridRows:1,roomDepth:.65,seed:73,occupancyRatio:.72,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#596978"})),this.lrbGlassMat=e.track(Re({gridCols:4,gridRows:1,roomDepth:.65,seed:137,occupancyRatio:.74,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#2f605a"})),this.cityGlassMat=e.track(Re({gridCols:3,gridRows:3,roomDepth:.62,seed:211,occupancyRatio:.58,mullionWidth:.065,transomWidth:.065,mullionColorHex:"#6c7e90"}));const wt=e.track(rt(4.56,4.56,.14,.34,.025)),Nt=e.track(new Zt(4.14,.56,4.14)),Lt=e.track(new Zt(.15,.68,.15)),Bt=e.track(new Zt(4.74,1,4.74)),it=new Ht;it.position.set(At,pt+.3,xe),this.scene.add(it);const b=new k(e.track(rt(5.1,5.1,.62,.34,.05)),d);b.castShadow=!0,b.receiveShadow=!0,it.add(b);const j=new k(e.track(rt(4.7,4.7,.11,.3,.02)),e.track(new st({color:"#e11d48",emissive:"#be123c",emissiveIntensity:.48,roughness:.32,metalness:.6})));j.position.y=.62,it.add(j),this.fixedFloorSlabs=new tt(wt,d,Jt),this.fixedFloorSlabs.castShadow=!0,this.fixedFloorSlabs.receiveShadow=!0,it.add(this.fixedFloorSlabs),this.fixedGlassShafts=new tt(Nt,this.fixedGlassMat,Jt),this.fixedGlassShafts.castShadow=!0,it.add(this.fixedGlassShafts),this.fixedTowerPickMeshes.push(this.fixedGlassShafts),this.fixedCornerMullions=new tt(Lt,y,Jt*4),it.add(this.fixedCornerMullions),this.fixedCrownGroup=ao(e,d,p,"#e11d48"),it.add(this.fixedCrownGroup),this.fixedShearSheathMat=e.track(Fe({mode:"von-mises-fea",primaryColorHex:"#f59e0b",accentColorHex:"#e11d48",opacity:0,stressScale:1,additive:!1})),this.fixedShearSheath=new k(Bt,this.fixedShearSheathMat),this.fixedShearSheath.visible=!1,it.add(this.fixedShearSheath);const T=new Ht;T.position.set(At,pt+.3,Me),this.scene.add(T);const V=new k(e.track(rt(5.85,5.85,.24,.36,.04)),d);V.receiveShadow=!0,T.add(V);const P=new k(e.track(new Zt(5.15,.14,5.15)),e.track(new st({color:"#141d26",roughness:.9,metalness:.1})));P.position.y=.22,T.add(P);const Ct=new k(e.track(rt(5.6,5.6,.08,.34,.02)),p);Ct.position.y=.24,T.add(Ct);const Ft=new tt(e.track(new Ot(.46,.5,.14,16)),p,9);this.lrbElastomerStacks=new tt(e.track(new Ot(.38,.38,.84,16)),x,9),this.lrbElastomerStacks.castShadow=!0;const _t=e.track(new Ze(.4,.06,10,20));_t.rotateX(Math.PI/2),this.lrbLeadCollars=new tt(_t,M,9),this.lrbTopFlanges=new tt(e.track(new Ot(.48,.46,.14,16)),p,9);let et=0;for(const O of[-1.7,0,1.7])for(const dt of[-1.7,0,1.7])this.tmpPos.set(O,.34,dt),this.tmpQuat.identity(),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),Ft.setMatrixAt(et++,this.tmpMat4);Ft.instanceMatrix.needsUpdate=!0,T.add(Ft,this.lrbElastomerStacks,this.lrbLeadCollars,this.lrbTopFlanges),this.lrbSuperRoot=new Ht,this.lrbSuperRoot.position.y=1.24,T.add(this.lrbSuperRoot);const zt=new k(e.track(rt(4.85,4.85,.26,.34,.04)),d);zt.castShadow=!0,zt.receiveShadow=!0,this.lrbSuperRoot.add(zt);const Dt=new k(e.track(rt(4.74,4.74,.11,.32,.02)),M);Dt.position.y=.26,this.lrbSuperRoot.add(Dt),this.lrbFloorSlabs=new tt(wt,d,Jt),this.lrbFloorSlabs.castShadow=!0,this.lrbFloorSlabs.receiveShadow=!0,this.lrbSuperRoot.add(this.lrbFloorSlabs),this.lrbGlassShafts=new tt(Nt,this.lrbGlassMat,Jt),this.lrbGlassShafts.castShadow=!0,this.lrbSuperRoot.add(this.lrbGlassShafts),this.lrbTowerPickMeshes.push(this.lrbGlassShafts),this.lrbCornerMullions=new tt(Lt,p,Jt*4),this.lrbSuperRoot.add(this.lrbCornerMullions),this.lrbCrownGroup=ao(e,d,p,"#10b981"),this.lrbSuperRoot.add(this.lrbCrownGroup),this.lrbStatusSheathMat=e.track(Fe({mode:"fresnel-barrier",primaryColorHex:"#0f766e",accentColorHex:"#34d399",opacity:0,additive:!1})),this.lrbStatusSheath=new k(Bt,this.lrbStatusSheathMat),this.lrbStatusSheath.visible=!1,this.lrbSuperRoot.add(this.lrbStatusSheath);const ht=Ea(this.scene,e,o,{concreteMat:d,travertineMat:f,titaniumMat:p,bridgeDeckMat:S,cityGlassMat:this.cityGlassMat});this.boatGroupA=ht.boatGroupA,this.boatGroupB=ht.boatGroupB,this.lastAtmosphere=this.applyAtmosphere(Se.coastal),this.updateTowerDeformation(0,0)}rebuildSeismicRayPaths(){for(;this.rayPathGroup.children.length>0;){const i=this.rayPathGroup.children[0];this.rayPathGroup.remove(i),i instanceof k&&(i.geometry.dispose(),i.material instanceof Te&&i.material.dispose())}const t=new U(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),e=J(this.stationWorldX,this.stationWorldZ)+.35,o=new U(this.stationWorldX,e,this.stationWorldZ),s=t.clone().lerp(o,.52);s.y-=1.35,this.pRayTube=new k(new Ye(new Ke(t,s,o),24,.085,6,!1),new te({color:"#6366f1",transparent:!0,opacity:.78})),this.rayPathGroup.add(this.pRayTube);const n=t.clone().lerp(o,.48);n.y+=1.45,this.sRayTube=new k(new Ye(new Ke(t,n,o),24,.095,6,!1),new te({color:"#f43f5e",transparent:!0,opacity:.82})),this.rayPathGroup.add(this.sRayTube)}applyAtmosphere(t){const e=this.skyPmrem.applyToScene(this.scene,this.renderer,t,"vernal",{sunLight:this.sunLight,moonLight:this.moonLight,hemiLight:this.hemiLight,fog:this.fog,sunDistance:120});return this.lastAtmosphere=e,this.lastTimeHours=t,Je(this.skyMat,e,this.currentElapsedS),qe(this.waterMat,e,this.currentElapsedS,this.boatTuples),de(this.fixedGlassMat,e),de(this.lrbGlassMat,e),de(this.cityGlassMat,e),xa([this.wavefieldMat,this.strataMat,this.headlandMat,this.bayCutMat],e),e}setRuptureClock(t){this.isDisposed||(this.currentElapsedS=t,this.wavefieldMat.uniforms.uElapsed.value=t,this.strataMat.uniforms.uElapsed.value=t)}syncStateToScene(t){if(this.isDisposed)return;this.currentElapsedS=t.elapsedS,this.currentOverlay=t.overlayMode,this.hoveredId=t.hoveredTargetId,this.selectedId=t.selectedTargetId,Math.abs(t.timeOfDayHours-this.lastTimeHours)>.01&&this.applyAtmosphere(t.timeOfDayHours);const{input:e,rupture:o,eew:s,isolation:n}=t,i=[e.faultType,e.faultLengthKm,e.faultWidthKm,e.averageSlipM,e.focalDepthKm,e.epicentralDistanceKm,e.vs30Ms,e.stories,e.isolatorPeriodS,e.isolatorDampingRatio,t.overlayMode,o.momentMagnitude,o.pgaG,n.driftReductionPct].join("|");if(i!==this.lastSyncSignature){this.lastSyncSignature=i,this.activeStories=Math.max(3,Math.min(Jt,e.stories)),this.storyStepH=this.activeStories>16?.5:.68,this.pArrivalS=s.pArrivalS,this.sArrivalS=s.sArrivalS,this.fixedPeakDriftPct=n.fixedPeakDriftPct,this.isolatedPeakDriftPct=n.isolatedPeakDriftPct,this.isolatorDispCm=n.isolatorDisplacementCm;const r=Math.max(6.5,Math.min(34,e.epicentralDistanceKm/Ge));this.epiWorldX=Math.max(-27,Math.min(2.5,this.stationWorldX-r*.96)),this.epiWorldZ=Math.max(-14,Math.min(16,re+r*.24)),this.hypDepthWorld=Math.max(2.6,Math.min(14.2,1.8+e.focalDepthKm*.24));const l=J(this.stationWorldX,this.stationWorldZ),c=Math.hypot(this.stationWorldX-this.epiWorldX,l+this.hypDepthWorld,this.stationWorldZ-this.epiWorldZ);this.vpWorld=c/Math.max(s.pArrivalS,.5),this.vsWorld=c/Math.max(s.sArrivalS,.8);const u=(e.faultType==="reverse"?38:e.faultType==="normal"?56:74)*Math.PI/180,m=e.faultType==="reverse"?1.65:e.faultType==="normal"?-1.55:.52,d=Math.max(6.5,Math.min(18.5,e.faultLengthKm*.14)),f=Math.max(7,Math.min(14.5,e.faultWidthKm*.36));this.faultGroup.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ);const p=Math.min(f,Math.max(4.5,this.hypDepthWorld*1.4));this.faultPlaneMesh.scale.set(d/7,p/14,1),this.faultPlaneMesh.rotation.set(0,Math.PI*.5,Math.PI*.5-u),this.faultPlaneMesh.visible=t.overlayMode==="xray";const y=ot*.5+.06,x=Math.sin(u),M=Math.cos(u),S=-M,g=x,F=e.faultType==="normal"?-1:1,D=Math.atan2(g*F,S*F)-Math.PI*.5,C=D+Math.PI,I=Math.max(-Pt+3.2,Math.min(-3.2,-this.hypDepthWorld));this.slipChevronA.position.set(this.epiWorldX+x*1.45,I+M*1.45,y),this.slipChevronA.rotation.set(0,0,D),this.slipChevronB.position.set(this.epiWorldX-x*1.45,I-M*1.45,y),this.slipChevronB.rotation.set(0,0,C);const N=J(this.epiWorldX,this.epiWorldZ),w=J(this.epiWorldX+.4,this.epiWorldZ)-J(this.epiWorldX-.4,this.epiWorldZ),G=J(this.epiWorldX,this.epiWorldZ+.4)-J(this.epiWorldX,this.epiWorldZ-.4);this.epicenterBeaconGroup.position.set(this.epiWorldX,N,this.epiWorldZ),this.tmpPos.set(-w,.8,-G).normalize(),this.epicenterBeaconGroup.quaternion.setFromUnitVectors(zo.DEFAULT_UP,this.tmpPos);const H=this.wavefieldMat.uniforms;H.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),H.uStationXZ.value.set(this.stationWorldX,this.stationWorldZ),H.uVpWorld.value=this.vpWorld,H.uVsWorld.value=this.vsWorld,H.uWaveAmp.value=Math.min(1.15,Math.max(.28,o.pgaG*2.1)),H.uVs30Amp.value=o.siteAmplificationFactor,H.uMmiPeak.value=o.mmi,H.uFaultHalfLen.value=d,H.uOverlayMode.value=aa[t.overlayMode];const X=this.strataMat.uniforms;X.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),X.uVpWorld.value=this.vpWorld,X.uVsWorld.value=this.vsWorld,X.uFaultDipRad.value=u,X.uFaultThrow.value=m*Math.min(1.4,.55+e.averageSlipM*.14),X.uFaultHalfLen.value=d;const B=t.overlayMode==="xray";this.fixedShearSheath.visible=B,this.lrbStatusSheath.visible=B,this.rayPathGroup.visible=B,this.fixedShearSheathMat.uniforms.uStressScale.value=Math.min(1.2,n.fixedPeakDriftPct/1.8),this.fixedShearSheathMat.uniforms.uOpacity.value=B?.58:0,this.lrbStatusSheathMat.uniforms.uOpacity.value=B?.36:0,de(this.fixedGlassMat,this.lastAtmosphere,{tintHex:"#f43f5e",strength:B?.42:0}),de(this.lrbGlassMat,this.lastAtmosphere,{tintHex:"#10b981",strength:B?.32:0}),this.rebuildSeismicRayPaths();const Y=J(At,re)+1.3+this.activeStories*this.storyStepH+1.8;this.calloutAnchors=[{id:"epicenter",worldPos:[this.epiWorldX,N+1.9,this.epiWorldZ],title:`Mw ${o.momentMagnitude.toFixed(2)} | ${e.faultType.replace("_","-").toUpperCase()}`,subtitle:`h=${e.focalDepthKm}km | R=${e.epicentralDistanceKm}km | ${o.stressDropMpa.toFixed(1)} MPa`,badge:`MMI ${o.mmiRoman}`,widthPx:232,heightPx:50},{id:"tower-fixed",worldPos:[At,Y,xe],title:`Tower A: Fixed-Base (${this.activeStories}F)`,subtitle:`Drift ${n.fixedPeakDriftPct.toFixed(2)}% | ${n.fixedDamageState.replace("_"," ")}`,badge:`${n.fixedPeakRoofAccelG.toFixed(2)}g`,widthPx:232,heightPx:50},{id:"tower-lrb",worldPos:[At,Y,Me],title:`Tower B: LRB Isolated (${this.activeStories}F)`,subtitle:`Drift ${n.isolatedPeakDriftPct.toFixed(2)}% (-${n.driftReductionPct.toFixed(1)}%) | Tb ${e.isolatorPeriodS.toFixed(2)}s`,badge:`-${n.driftReductionPct.toFixed(0)}%`,widthPx:244,heightPx:50}]}this.wavefieldMat.uniforms.uElapsed.value=t.elapsedS,this.strataMat.uniforms.uElapsed.value=t.elapsedS}updateFrame(t,e){if(this.isDisposed)return;this.currentElapsedS=e,this.wavefieldMat.uniforms.uElapsed.value=e,this.strataMat.uniforms.uElapsed.value=e;const o=t*.22,s=25.5+Math.sin(o)*2.4,n=4+Math.cos(o*.7)*5.2,i=Math.atan2(Math.cos(o)*2.4*.22,-Math.sin(o*.7)*5.2*.154);this.boatGroupA.position.set(s,.08+Math.sin(t*2.4)*.05,n),this.boatGroupA.rotation.set(Math.sin(t*1.9)*.03,i,0),this.boatTuples[0][0]=s,this.boatTuples[0][1]=n,this.boatTuples[0][2]=i;const r=t*.18+2.1,l=30+Math.cos(r)*2.8,c=-9+Math.sin(r*.8)*4.5,h=Math.atan2(-Math.sin(r)*2.8*.18,Math.cos(r*.8)*4.5*.144);this.boatGroupB.position.set(l,.08+Math.cos(t*2.1)*.05,c),this.boatGroupB.rotation.set(Math.cos(t*1.7)*.03,h,0),this.boatTuples[1][0]=l,this.boatTuples[1][1]=c,this.boatTuples[1][2]=h,Je(this.skyMat,this.lastAtmosphere,t),qe(this.waterMat,this.lastAtmosphere,t,this.boatTuples),this.bayCutMat.uniforms.uTime.value=t,ze(this.faultSlipMat,t),ze(this.fixedShearSheathMat,t),ze(this.lrbStatusSheathMat,t);const u=1+.18*Math.sin(t*5.4);this.hypocenterHalo.scale.set(u,u,u);let m=0,d=0,f=0;if(e>=this.pArrivalS){const p=e-this.pArrivalS,y=(1-Math.exp(-p*3.2))*Math.exp(-p*.26);m+=.12*y*Math.sin(p*14),f+=.04*y*Math.sin(p*8.5)}if(e>=this.sArrivalS){const p=e-this.sArrivalS,y=(1-Math.exp(-p*2.2))*Math.exp(-p*.09),x=Math.min(1.55,.28+this.fixedPeakDriftPct*.62),M=Math.min(.45,.06+this.isolatedPeakDriftPct*.42),S=Math.min(.42,.12+this.isolatorDispCm*.0085);m+=x*y*Math.sin(p*5.4),d+=S*y*Math.sin(p*2.35-.65),f+=M*y*Math.sin(p*2.35-.3)}this.updateTowerDeformation(m,d,f)}updateTowerDeformation(t,e,o=0){const s=this.activeStories,n=this.storyStepH,i=.74,r=.38,l=2.08,c=n/.68;this.fixedFloorSlabs.count=s,this.fixedGlassShafts.count=s,this.fixedCornerMullions.count=s*4,this.lrbFloorSlabs.count=s,this.lrbGlassShafts.count=s,this.lrbCornerMullions.count=s*4;let h=0;for(let f=0;f<s;f++){const p=(f+1)/s,y=Math.sin(.5*Math.PI*p),x=i+f*n,M=x+n*.5,S=t*y,g=t*.22*Math.sin(p*Math.PI),F=-S*.045;this.tmpEuler.set(0,0,F),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(S,x,g),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedFloorSlabs.setMatrixAt(f,this.tmpMat4),this.tmpPos.set(S,M,g),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedGlassShafts.setMatrixAt(f,this.tmpMat4);const D=o*y,C=r+f*n,I=C+n*.5;this.tmpEuler.set(0,0,-D*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(D,C,0),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbFloorSlabs.setMatrixAt(f,this.tmpMat4),this.tmpPos.set(D,I,0),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbGlassShafts.setMatrixAt(f,this.tmpMat4);const N=[[-l,-l],[l,-l],[l,l],[-l,l]];for(let w=0;w<4;w++){const[G,H]=N[w];this.tmpEuler.set(0,0,F),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(S+G,M,g+H),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedCornerMullions.setMatrixAt(h,this.tmpMat4),this.tmpEuler.set(0,0,-D*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(D+G,I,H),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbCornerMullions.setMatrixAt(h,this.tmpMat4),h++}}this.fixedFloorSlabs.instanceMatrix.needsUpdate=!0,this.fixedGlassShafts.instanceMatrix.needsUpdate=!0,this.fixedCornerMullions.instanceMatrix.needsUpdate=!0,this.lrbFloorSlabs.instanceMatrix.needsUpdate=!0,this.lrbGlassShafts.instanceMatrix.needsUpdate=!0,this.lrbCornerMullions.instanceMatrix.needsUpdate=!0;const u=s*n;this.fixedCrownGroup.position.set(t,i+u,t*.14),this.fixedCrownGroup.rotation.set(0,0,-t*.045),this.lrbCrownGroup.position.set(o,r+u,0),this.lrbCrownGroup.rotation.set(0,0,-o*.02),this.fixedShearSheath.position.set(t*.5,i+u*.5,0),this.fixedShearSheath.scale.set(1,u+.2,1),this.fixedShearSheath.rotation.set(0,0,-t*.035),this.lrbStatusSheath.position.set(o*.5,r+u*.5,0),this.lrbStatusSheath.scale.set(1,u+.2,1),this.lrbSuperRoot.position.set(e,1.24,e*.2);const m=-Math.atan2(e,.84);let d=0;for(const f of[-1.7,0,1.7])for(const p of[-1.7,0,1.7])this.tmpPos.set(f+e*.5,.78,p+e*.1),this.tmpEuler.set(0,0,m),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbElastomerStacks.setMatrixAt(d,this.tmpMat4),this.tmpPos.set(f+e*.5,.78,p+e*.1),this.tmpQuat.identity(),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbLeadCollars.setMatrixAt(d,this.tmpMat4),this.tmpPos.set(f+e,1.2,p+e*.2),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbTopFlanges.setMatrixAt(d,this.tmpMat4),d++;this.lrbElastomerStacks.instanceMatrix.needsUpdate=!0,this.lrbLeadCollars.instanceMatrix.needsUpdate=!0,this.lrbTopFlanges.instanceMatrix.needsUpdate=!0}pickSceneAtNdc(t,e,o,s){s.vec2A.set(t,e),s.raycaster.setFromCamera(s.vec2A,o);const n=s.raycaster.intersectObjects(this.fixedTowerPickMeshes,!1);if(n.length>0){const c=n[0].point;return{kind:"tower-fixed",worldX:c.x,worldY:c.y,worldZ:c.z}}const i=s.raycaster.intersectObjects(this.lrbTowerPickMeshes,!1);if(i.length>0){const c=i[0].point;return{kind:"tower-lrb",worldX:c.x,worldY:c.y,worldZ:c.z}}const r=s.raycaster.intersectObjects(this.crustPickMeshes,!1);if(r.length>0){const c=r[0].point,h=Math.hypot(c.x-this.stationWorldX,c.z-this.stationWorldZ),u=Math.round(Math.max(5,Math.min(180,h*Ge))),m=ho(c.x,c.z),d=Math.round((960-m*740)/10)*10;return{kind:"crust",worldX:c.x,worldY:c.y,worldZ:c.z,epicentralDistanceKm:u,vs30Ms:d}}const l=s.raycaster.intersectObjects(this.faultPickMeshes,!1);if(l.length>0){const c=l[0].point,h=Math.round(Math.max(4,Math.min(60,Math.abs(c.y)*3.8))),u=Math.hypot(c.x-this.stationWorldX,c.z-this.stationWorldZ),m=Math.round(Math.max(6,Math.min(180,u*Ge)));return{kind:"fault",worldX:c.x,worldY:c.y,worldZ:c.z,focalDepthKm:h,epicentralDistanceKm:m}}return{kind:"none",worldX:0,worldY:0,worldZ:0}}projectCalloutPins(t,e,o){return this.calloutManager.projectVisiblePins(this.calloutAnchors,{hoveredId:this.hoveredId,selectedId:this.selectedId},t,e,o)}getOverlayMode(){return this.currentOverlay}dispose(){this.isDisposed||(this.isDisposed=!0,this.pRayTube&&(this.pRayTube.geometry.dispose(),this.pRayTube.material instanceof Te&&this.pRayTube.material.dispose()),this.sRayTube&&(this.sRayTube.geometry.dispose(),this.sRayTube.material instanceof Te&&this.sRayTube.material.dispose()))}}const Ba=({input:a,rupture:t,eew:e,isolation:o,overlayMode:s,probeMode:n,cameraPreset:i,diurnalPreset:r,ruptureClockS:l,liveClockRef:c,dockClockRef:h,dockScrubberRef:u,paused:m,resetCameraToken:d,activeDrawer:f,onCrustInject:p,onOpenDrawer:y,t:x})=>{const M=_.useRef(null),S=_.useRef(null),g=_.useRef(null),F=_.useRef(null),D=_.useRef(null),[C,I]=_.useState(!1),[N,w]=_.useState([]),[G,H]=_.useState(null),[X,B]=_.useState(null),Y=_.useRef(null),yt=_.useRef(null),lt=_.useRef(null),ct=_.useRef(null),gt=_.useRef(new U().fromArray(me.basin.pos)),bt=_.useRef(new U().fromArray(me.basin.target)),mt=_.useRef(!1),Wt=_.useRef(m),ft=_.useRef(n),ut=_.useRef(G),St=_.useRef(X),pt=_.useRef(e),nt=_.useRef(x.viewport),vt=_.useRef(p),wt=_.useRef(y);Wt.current=m,ft.current=n,ut.current=G,St.current=X,pt.current=e,nt.current=x.viewport,vt.current=p,wt.current=y;const Nt=_.useCallback(()=>{const b=Y.current,j=lt.current,T=M.current;if(!b||!j||!T)return;if(ut.current===null&&St.current===null){w(Ct=>Ct.length===0?Ct:[]);return}const V=T.clientWidth||1e3,P=T.clientHeight||640;w(b.projectCalloutPins(j,V,P))},[]),Lt=_.useCallback(b=>{const j=lt.current,T=ct.current;if(!j||!T)return;mt.current=!1;const V=j.position.clone().sub(T.target),P=Math.max(T.minDistance,Math.min(T.maxDistance,V.length()*b));V.setLength(P),j.position.copy(T.target).add(V),T.update()},[]);_.useEffect(()=>{const b=me[i];gt.current.fromArray(b.pos),bt.current.fromArray(b.target),mt.current=!0},[i,d]),_.useEffect(()=>{c.current=l,Y.current?.setRuptureClock(l);const b=`${nt.current.waveClock}${l.toFixed(1)}s`;g.current&&(g.current.textContent=b),h.current&&(h.current.textContent=b),u.current&&(u.current.value=l.toFixed(1))},[l,c,h,u]),_.useEffect(()=>{const b=M.current;if(!b)return;const j=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;let T,V,P;try{const Ct=new _e,Ft=Math.max(b.clientWidth||1e3,300),_t=Math.max(b.clientHeight||640,300),et=new ro(42,Ft/_t,.4,700);for(et.position.fromArray(me.basin.pos),lt.current=et,T=new Da({container:b,scene:Ct,camera:et,hasRaycast:!0,preserveDrawingBuffer:!1,swiftshaderMaxDpr:1,swiftshaderMinFrameIntervalMs:145,enablePostBloomOnHighGpu:!1,onTelemetry:W=>{const Z=S.current;if(!Z)return;const $=W.renderTier==="high-gpu"?"GPU":"SW",Q=Math.min(60,Math.round(W.fpsRolling)),q=W.cpuFrameMs!==void 0?W.cpuFrameMs.toFixed(1):"1.4";Z.textContent=`${Q} FPS | ${q}ms | ${$}`}}),V=new Ia(T.renderer,T.registry,T.renderTier==="balanced-swiftshader"),T.scene.fog=V.scene.fog;V.scene.children.length>0;)T.scene.add(V.scene.children[0]);T.scene.environment=V.scene.environment,T.scene.environmentIntensity=V.scene.environmentIntensity,Object.defineProperty(V,"scene",{value:T.scene,writable:!1}),V.applyAtmosphere(Se.coastal),P=new Go(et,T.renderer.domElement),ct.current=P,P.target.fromArray(me.basin.target),P.enableDamping=!0,P.dampingFactor=.065,P.enableZoom=!1,P.maxPolarAngle=Math.PI*.49,P.minDistance=8.5,P.maxDistance=115,P.update();let zt=0;const Dt=()=>{mt.current=!1},ht=()=>{if(ut.current===null&&St.current===null)return;const W=performance.now();if(W-zt<180)return;zt=W;const Z=b.clientWidth||1e3,$=b.clientHeight||640;w(V.projectCalloutPins(et,Z,$))};P.addEventListener("start",Dt),P.addEventListener("change",ht);const O=T.renderer.domElement;let dt=0,ae=0,se=0;const Kt=W=>{dt=W.clientX,ae=W.clientY},$t=W=>{const Z=performance.now();if(Z-se<75)return;se=Z;const $=O.getBoundingClientRect();if($.width<=0||$.height<=0)return;const Q=(W.clientX-$.left)/$.width*2-1,q=-((W.clientY-$.top)/$.height)*2+1,ne=V.pickSceneAtNdc(Q,q,et,T.scratch),Vt=ne.kind==="tower-fixed"?"tower-fixed":ne.kind==="tower-lrb"?"tower-lrb":ne.kind==="fault"?"epicenter":null;Vt!==ut.current&&H(Vt)},Qt=W=>{if(Math.hypot(W.clientX-dt,W.clientY-ae)>6)return;const Z=O.getBoundingClientRect();if(Z.width<=0||Z.height<=0)return;const $=(W.clientX-Z.left)/Z.width*2-1,Q=-((W.clientY-Z.top)/Z.height)*2+1,q=V.pickSceneAtNdc($,Q,et,T.scratch);if(q.kind==="tower-fixed"){B("tower-fixed"),ft.current==="inspect"&&wt.current("lrb");return}if(q.kind==="tower-lrb"){B("tower-lrb"),ft.current==="inspect"&&wt.current("lrb");return}if(q.kind==="fault"&&q.focalDepthKm!==void 0){B("epicenter"),vt.current({focalDepthKm:q.focalDepthKm,...q.epicentralDistanceKm!==void 0?{epicentralDistanceKm:q.epicentralDistanceKm}:{}},!0);return}q.kind==="crust"&&q.epicentralDistanceKm!==void 0&&(B("epicenter"),ft.current==="station"&&q.vs30Ms!==void 0?vt.current({epicentralDistanceKm:q.epicentralDistanceKm,vs30Ms:q.vs30Ms},!1):vt.current({epicentralDistanceKm:q.epicentralDistanceKm,...q.vs30Ms!==void 0?{vs30Ms:q.vs30Ms}:{}},!0))},z=W=>{if(!(W.ctrlKey||W.metaKey||W.altKey))return;W.preventDefault(),mt.current=!1;const Z=W.deltaY>0?1.09:.92,$=T.scratch.vec3A.copy(et.position).sub(P.target),Q=Math.max(P.minDistance,Math.min(P.maxDistance,$.length()*Z));$.setLength(Q),et.position.copy(P.target).add($),P.update()};O.addEventListener("pointerdown",Kt),O.addEventListener("pointermove",$t),O.addEventListener("pointerup",Qt),O.addEventListener("wheel",z,{passive:!1}),Y.current=V,yt.current=T;let L=-1;const K=j?.25:1;return T.start((W,Z)=>{const $=Math.min(W,.05);if(!Wt.current){let Q=c.current+$*1.15*K;Q>45&&(Q=0),c.current=Q;const q=`${nt.current.waveClock}${Q.toFixed(1)}s`;g.current&&(g.current.textContent=q),h.current&&(h.current.textContent=q),u.current&&(u.current.value=Q.toFixed(1));const ne=pt.current,Vt=Q>=ne.sArrivalS?2:Q>=ne.pArrivalS?1:0;Vt!==L&&(L=Vt,F.current&&(F.current.className=Vt===2?"obs-frosted-pill status-s":Vt===1?"obs-frosted-pill status-p":"obs-frosted-pill status-waiting"),D.current&&(D.current.textContent=Vt===2?nt.current.stationStatusS:Vt===1?nt.current.stationStatusP:nt.current.stationStatusWaiting))}if(mt.current){const Q=1-Math.exp(-6.5*$);et.position.lerp(gt.current,Q),P.target.lerp(bt.current,Q),et.position.distanceTo(gt.current)<.08&&P.target.distanceTo(bt.current)<.08&&(mt.current=!1)}P.update(),V.updateFrame(Z,c.current)}),()=>{P.removeEventListener("start",Dt),P.removeEventListener("change",ht),O.removeEventListener("pointerdown",Kt),O.removeEventListener("pointermove",$t),O.removeEventListener("pointerup",Qt),O.removeEventListener("wheel",z),P.dispose(),V.dispose(),T.dispose(),Y.current=null,yt.current=null,lt.current=null,ct.current=null}}catch{I(!0);return}},[c,h,u]),_.useEffect(()=>{const b=Y.current,j=yt.current;b&&(b.syncStateToScene({input:a,rupture:t,eew:e,isolation:o,overlayMode:s,timeOfDayHours:Se[r],elapsedS:c.current,hoveredTargetId:G,selectedTargetId:X}),j?.invalidateShadows(),Nt())},[a,t,e,o,s,r,G,X,c,Nt]);const Bt=l>=e.sArrivalS?{cls:"status-s",label:x.viewport.stationStatusS}:l>=e.pArrivalS?{cls:"status-p",label:x.viewport.stationStatusP}:{cls:"status-waiting",label:x.viewport.stationStatusWaiting},it=["eew","lrb","compare","export"];return R.jsxs("section",{className:"obs-stage-viewport","aria-label":"3D Stratified Coastal Seismic Basin",children:[R.jsx("div",{className:"obs-canvas-mount",ref:M}),C&&R.jsxs("div",{className:"obs-fallback-box",children:[R.jsx("strong",{children:x.viewport.fallbackBanner}),R.jsxs("span",{children:["Mw ",t.momentMagnitude.toFixed(2)," | PGA ",t.pgaG.toFixed(3),"g | MMI"," ",t.mmiRoman," | LRB -",o.driftReductionPct.toFixed(1),"%"]})]}),R.jsxs("div",{className:"obs-hud-tl",children:[R.jsxs("div",{ref:F,className:`obs-frosted-pill ${Bt.cls}`,children:[R.jsx("span",{className:"obs-status-dot"}),R.jsx("span",{ref:D,children:Bt.label}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsxs("span",{ref:g,children:[x.viewport.waveClock,l.toFixed(1),"s"]}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{"data-testid":"hud-sky-mood",children:x.viewport.skyMoodLabels[r]})]}),R.jsxs("div",{className:"obs-frosted-pill muted",children:[R.jsx("span",{ref:S,children:"60 FPS | 1.8ms | SW"}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{children:x.viewport.probeHint[n]})]})]}),R.jsx("div",{className:"obs-hud-tr",role:"toolbar","aria-label":"Analytical Workbenches",children:it.map(b=>R.jsx("button",{type:"button","data-testid":`hud-drawer-${b}`,className:`obs-hud-drawer-btn ${f===b?"active":""}`,onClick:()=>y(b),children:x.drawerTabs[b]},b))}),N.length>0&&R.jsxs("div",{className:"obs-callout-layer","aria-hidden":"true",children:[R.jsx("svg",{className:"obs-callout-svg",children:N.map(b=>R.jsxs("g",{children:[R.jsx("line",{x1:b.anchorX,y1:b.anchorY,x2:b.cardX+12,y2:b.cardY+b.heightPx,stroke:"#38bdf8",strokeWidth:"1.5"}),R.jsx("circle",{cx:b.anchorX,cy:b.anchorY,r:"4",fill:"#f59e0b",stroke:"#0b1628",strokeWidth:"1.5"})]},b.id))}),N.map(b=>R.jsxs("div",{className:"obs-callout-card",style:{left:b.cardX,top:b.cardY,minWidth:b.widthPx},children:[R.jsxs("div",{className:"obs-callout-head",children:[R.jsx("strong",{children:b.title}),b.badge&&R.jsx("span",{className:"obs-callout-badge",children:b.badge})]}),b.subtitle&&R.jsx("div",{className:"obs-callout-sub",children:b.subtitle})]},b.id))]}),R.jsx("div",{className:"obs-hud-bl",children:R.jsxs("div",{className:"obs-frosted-legend",children:[R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#6366f1"}}),x.viewport.pWaveShort," (",e.pArrivalS.toFixed(1),"s)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#f43f5e"}}),x.viewport.sWaveShort," (",e.sArrivalS.toFixed(1),"s)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#e11d48"}}),x.viewport.fixedTower," (",o.fixedPeakDriftPct.toFixed(2),"%)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#10b981"}}),x.viewport.isolatedTower," (-",o.driftReductionPct.toFixed(0),"%)"]})]})}),R.jsxs("div",{className:"obs-hud-br",role:"group","aria-label":"3D Camera Zoom",children:[R.jsx("button",{type:"button","data-testid":"btn-zoom-in",className:"obs-hud-zoom-btn",onClick:()=>Lt(.84),title:"Zoom In (Ctrl + Scroll)","aria-label":"Zoom In",children:"+"}),R.jsx("button",{type:"button","data-testid":"btn-zoom-out",className:"obs-hud-zoom-btn",onClick:()=>Lt(1.18),title:"Zoom Out (Ctrl + Scroll)","aria-label":"Zoom Out",children:"-"})]})]})};export{Ba as Seismic3DViewport,Ba as default};
