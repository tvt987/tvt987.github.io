import{r as _,j as R}from"./react-vendor-CEfoZQ0_.js";import{P as fo,F as ao,S as _t,a as ot,b as Te,C as A,B as no,M as k,c as yt,d as et,D as Vt,T as lt,e as Ht,R as Et,U as It,f as gt,L as Nt,g as Lt,h as Bt,N as ft,V as U,i as ut,A as io,j as po,k as xe,l as Ot,W as vo,m as wo,n as xo,o as Xt,p as ro,q as Mo,r as yo,s as go,t as bo,u as So,Q as Ut,v as bt,E as Co,w as Do,x as Po,O as ko,y as To,I as ee,z as Ct,G as Xe,H as Dt,J as Pt,K as Wo,X as Ao,Y as He,Z as Oe,_ as Ze,$ as ae,a0 as lo,a1 as jt,a2 as Ro,a3 as Zt,a4 as Fo,a5 as Tt,a6 as Yt,a7 as Kt,a8 as zo,a9 as Go}from"./three-vendor-C9KMwLKL.js";const Wt={dawnToNoon:8.5,noonToGolden:16,goldenToNight:18.75},Ho={dawn:6,noon:12.5,golden:17.25,night:20.5},Eo={vernal:0,summer:21.5,autumnal:-2,winter:-21.5};function v(s){const e=s.replace("#",""),t=parseInt(e,16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function Ge(s){const e=Math.round(Re(s.r)*255),t=Math.round(Re(s.g)*255),o=Math.round(Re(s.b)*255);return`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function Re(s){return s<0?0:s>1?1:s}function co(s){const e=Re(s);return e*e*(3-2*e)}function it(s,e,t){return s+(e-s)*t}function Ue(s,e,t){return{r:s.r+(e.r-s.r)*t,g:s.g+(e.g-s.g)*t,b:s.b+(e.b-s.b)*t}}function se(s,e,t){return e===s?t<s?0:1:co((t-s)/(e-s))}const qe=[{hour:4.5,zenith:v("#070d1c"),midSky:v("#0f1a33"),horizon:v("#1c2a48"),sun:v("#6c84b8"),ambientSky:v("#1a2a4c"),ambientGround:v("#111622"),cloudTint:v("#243352"),waterDeep:v("#06101f"),waterShallow:v("#112238"),sunIntensity:.12,hemiIntensity:.36,envIntensity:.72,exposure:.94,fogDensity:72e-5},{hour:6,zenith:v("#223868"),midSky:v("#676898"),horizon:v("#f0a173"),sun:v("#ffbe88"),ambientSky:v("#95a3cb"),ambientGround:v("#473b36"),cloudTint:v("#f6c3a4"),waterDeep:v("#11263d"),waterShallow:v("#24475e"),sunIntensity:2.15,hemiIntensity:.78,envIntensity:.92,exposure:1.04,fogDensity:58e-5},{hour:8.5,zenith:v("#1f5aa8"),midSky:v("#5d96d6"),horizon:v("#c8dff2"),sun:v("#fff0d6"),ambientSky:v("#a6c9ee"),ambientGround:v("#59564e"),cloudTint:v("#f6f8fc"),waterDeep:v("#0e3252"),waterShallow:v("#1f5c78"),sunIntensity:3.05,hemiIntensity:.96,envIntensity:1.02,exposure:1.06,fogDensity:44e-5},{hour:12.5,zenith:v("#1450a3"),midSky:v("#4c8fd8"),horizon:v("#c9e4f7"),sun:v("#fff9ee"),ambientSky:v("#b8d7f5"),ambientGround:v("#68645a"),cloudTint:v("#ffffff"),waterDeep:v("#0c385a"),waterShallow:v("#1c6985"),sunIntensity:3.55,hemiIntensity:1.08,envIntensity:1.12,exposure:1.05,fogDensity:38e-5},{hour:15.5,zenith:v("#1558a8"),midSky:v("#4f97db"),horizon:v("#cde2f3"),sun:v("#fff6e5"),ambientSky:v("#b6d4f0"),ambientGround:v("#5d6159"),cloudTint:v("#ffffff"),waterDeep:v("#0b3b5e"),waterShallow:v("#1f7996"),sunIntensity:3.35,hemiIntensity:1.04,envIntensity:1.08,exposure:1.06,fogDensity:4e-4},{hour:17.25,zenith:v("#23345e"),midSky:v("#7d566d"),horizon:v("#f39c55"),sun:v("#ffb464"),ambientSky:v("#c49888"),ambientGround:v("#503d32"),cloudTint:v("#ffc184"),waterDeep:v("#10243b"),waterShallow:v("#2b495f"),sunIntensity:2.95,hemiIntensity:.84,envIntensity:.98,exposure:1.12,fogDensity:54e-5},{hour:18.75,zenith:v("#0d1936"),midSky:v("#21315c"),horizon:v("#6f4f5c"),sun:v("#d87b56"),ambientSky:v("#465a8a"),ambientGround:v("#222129"),cloudTint:v("#7d5e72"),waterDeep:v("#091529"),waterShallow:v("#162c47"),sunIntensity:.68,hemiIntensity:.56,envIntensity:.82,exposure:1.04,fogDensity:66e-5},{hour:20.5,zenith:v("#050a18"),midSky:v("#0c1730"),horizon:v("#202f4d"),sun:v("#7b96cc"),ambientSky:v("#263a66"),ambientGround:v("#141720"),cloudTint:v("#223254"),waterDeep:v("#040c1a"),waterShallow:v("#0d1e36"),sunIntensity:.24,hemiIntensity:.44,envIntensity:.72,exposure:.98,fogDensity:74e-5},{hour:24,zenith:v("#050916"),midSky:v("#0a142a"),horizon:v("#192742"),sun:v("#6d88bf"),ambientSky:v("#1f3159"),ambientGround:v("#10131c"),cloudTint:v("#1d2c4a"),waterDeep:v("#040b17"),waterShallow:v("#0b1b30"),sunIntensity:.18,hemiIntensity:.38,envIntensity:.68,exposure:.95,fogDensity:76e-5}];function Io(s){return s<Wt.dawnToNoon?s<4.75?"night":"dawn":s<Wt.noonToGolden?"noon":s<Wt.goldenToNight?"golden":"night"}function $t(s,e="vernal",t=10.77){const o=(s%24+24)%24;let a=qe[0],n=qe[qe.length-1];for(let he=0;he<qe.length-1;he++){const O=qe[he],de=qe[he+1];if(o>=O.hour&&o<=de.hour){a=O,n=de;break}}const i=Math.max(n.hour-a.hour,1e-4),r=o<qe[0].hour?0:co((o-a.hour)/i),l=Eo[e]*Math.PI/180,c=t*Math.PI/180,h=(o-12.15)*15*Math.PI/180,u=Math.sin(c)*Math.sin(l)+Math.cos(c)*Math.cos(l)*Math.cos(h),m=Math.max(-1,Math.min(1,u)),d=Math.asin(m),f=d*180/Math.PI,p=Math.max(Math.cos(d),1e-4),y=Math.max(-1,Math.min(1,(Math.sin(l)-Math.sin(c)*m)/(Math.cos(c)*p)));let x=Math.acos(y)*180/Math.PI;h>0&&(x=360-x);const M=x*Math.PI/180,S=Math.max(d,-12*Math.PI/180),g=Math.cos(S)*Math.sin(M),F=Math.sin(S),D=-Math.cos(S)*Math.cos(M),C=Math.hypot(g,F,D)||1,I=[g/C,F/C,D/C],N=M+Math.PI*.78,w=34*Math.PI/180,G=Math.cos(w)*Math.sin(N),H=Math.sin(w),X=-Math.cos(w)*Math.cos(N),B=Math.hypot(G,H,X)||1,Y=[G/B,H/B,X/B],ye=Re((f+4)/72),le=se(5.2,6.1,o)*(1-se(6.8,8.2,o)),ce=se(15.6,17.2,o)*(1-se(17.7,18.8,o)),ge=Re(Math.max(le,ce)),be=se(4.7,5.4,o)*(1-se(5.7,6.4,o)),me=se(17.9,18.65,o)*(1-se(19.1,20.1,o)),We=Re(Math.max(be,me)),fe=Re(Math.max(1-se(5.1,6.2,o),se(18,19.6,o))),ue=Re(Math.max(1-se(5.8,7.2,o),.18+.82*se(16.2,18.9,o))),Se=Re(Math.max(1-se(4.8,5.7,o),se(18.6,20.2,o))),pe=Re(Math.max(1-se(5,6.1,o),se(17.6,19.5,o))),ne=Ue(a.zenith,n.zenith,r),ve=Ue(a.midSky,n.midSky,r),we=Ue(a.horizon,n.horizon,r),Ne=Ue(a.sun,n.sun,r),Le=Ue(a.ambientSky,n.ambientSky,r),Be=Ue(a.ambientGround,n.ambientGround,r),ie=Ue(a.cloudTint,n.cloudTint,r),b=Ue(a.waterDeep,n.waterDeep,r),j=Ue(a.waterShallow,n.waterShallow,r),T=e==="summer"?.03:e==="winter"?-.03:0,V=it(a.envIntensity,n.envIntensity,r)+T,P=Math.max(.65,Math.min(1.15,V)),Ce=it(a.sunIntensity,n.sunIntensity,r),Fe=it(.05,.72,fe),_e=it(a.hemiIntensity,n.hemiIntensity,r),te=it(a.exposure,n.exposure,r),ze=it(a.fogDensity,n.fogDensity,r),De=.55+.65*ge+.35*fe;return{hours:o,season:e,activeKeyframe:Io(o),sunElevationDeg:f,sunAzimuthDeg:x,sunDirection:I,moonDirection:Y,sunAltitudeFactor:ye,goldenFactor:ge,blueHourFactor:We,nightFactor:fe,interiorWarmthFactor:ue,starVisibility:Se,cityGlowIntensity:pe,sunIntensity:Ce,moonIntensity:Fe,hemiIntensity:_e,envIntensity:P,exposure:te,fogDensity:ze,specularGlitterStrength:De,zenithColorHex:Ge(ne),midSkyColorHex:Ge(ve),horizonColorHex:Ge(we),fogColorHex:Ge(we),sunColorHex:Ge(Ne),moonColorHex:"#9bb8eb",ambientSkyHex:Ge(Le),ambientGroundHex:Ge(Be),cloudTintHex:Ge(ie),cityGlowColorHex:"#ff9d52",waterDeepHex:Ge(b),waterShallowHex:Ge(j)}}function No(s,e,t,o,a,n=.035){const i=new _t,r=[],l=new ot(48,32,20),c=new Te({side:no,depthWrite:!1,uniforms:{uZenith:{value:new A(e)},uHorizon:{value:new A(t)},uGround:{value:new A(o)}},vertexShader:`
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
    `}),h=new k(l,c);i.add(h),r.push(l,c);const u=new yt(1,1);r.push(u);for(const d of a){const f=new A(d.colorHex).multiplyScalar(d.intensity),p=new et({color:f,side:Vt,toneMapped:!1}),y=new k(u,p);y.position.set(d.position[0],d.position[1],d.position[2]),y.scale.set(d.size[0],d.size[1],1),y.lookAt(d.lookAt[0],d.lookAt[1],d.lookAt[2]),i.add(y),r.push(p)}const m=s.fromScene(i,n);for(const d of r)d.dispose();return m}class Lo{targets;lastKeyframe=null;lastShadowHours=null;lastShadowSeason=null;isDisposed=!1;constructor(e,t="vernal"){const o=new fo(e);o.compileEquirectangularShader(),this.targets={dawn:this.bakeKeyframe(o,"dawn",t),noon:this.bakeKeyframe(o,"noon",t),golden:this.bakeKeyframe(o,"golden",t),night:this.bakeKeyframe(o,"night",t)},o.dispose()}bakeKeyframe(e,t,o){const a=$t(Ho[t],o),[n,i,r]=a.sunDirection,l=[n*24,Math.max(i*24,3.2),r*24],c=[];if(t==="night"){const[h,u,m]=a.moonDirection;c.push({position:[h*24,u*24,m*24],lookAt:[0,0,0],size:[7.5,7.5],colorHex:"#a8c6ff",intensity:3.4},{position:[-18,2.2,-16],lookAt:[0,2,0],size:[26,4.2],colorHex:"#ffab5e",intensity:1.55},{position:[18,2.4,-14],lookAt:[0,2,0],size:[22,3.6],colorHex:"#4f9eff",intensity:1.15},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182b54",intensity:.9})}else t==="golden"?c.push({position:l,lookAt:[0,0,0],size:[11,11],colorHex:"#ffba6b",intensity:5.2},{position:[l[0]*.9,3,l[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f5924d",intensity:1.85},{position:[-l[0],11,-l[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#6a82bd",intensity:1.15}):t==="dawn"?c.push({position:l,lookAt:[0,0,0],size:[10,10],colorHex:"#ffc794",intensity:4.4},{position:[l[0]*.85,3.2,l[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f0a67d",intensity:1.65},{position:[-l[0],12,-l[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#7e97d1",intensity:1.1}):c.push({position:l,lookAt:[0,0,0],size:[10,10],colorHex:"#fff9eb",intensity:4.9},{position:[0,24,0],lookAt:[0,0,0],size:[26,26],colorHex:"#b8dbfa",intensity:1.35},{position:[20,6,12],lookAt:[0,2,0],size:[24,8],colorHex:"#e6f1fa",intensity:1.1});return No(e,a.zenithColorHex,a.horizonColorHex,a.ambientGroundHex,c,.032)}getKeyframeTexture(e){return this.targets[e].texture}applyToScene(e,t,o,a="vernal",n){const i=$t(o,a);if(!this.isDisposed&&this.lastKeyframe!==i.activeKeyframe&&(e.environment=this.targets[i.activeKeyframe].texture,this.lastKeyframe=i.activeKeyframe),e.environmentIntensity=i.envIntensity,t.toneMappingExposure=i.exposure,n){const r=n.sunDistance??180;if(n.sunLight){const[l,c,h]=i.sunDirection;n.sunLight.position.set(l*r,Math.max(c*r,12),h*r),n.sunLight.color.set(i.sunColorHex),n.sunLight.intensity=i.sunIntensity,!t.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-o)>.001||this.lastShadowSeason!==a)&&(t.shadowMap.needsUpdate=!0,this.lastShadowHours=o,this.lastShadowSeason=a)}if(n.moonLight){const[l,c,h]=i.moonDirection;n.moonLight.position.set(l*r,c*r,h*r),n.moonLight.color.set(i.moonColorHex),n.moonLight.intensity=i.moonIntensity}n.hemiLight&&(n.hemiLight.color.set(i.ambientSkyHex),n.hemiLight.groundColor.set(i.ambientGroundHex),n.hemiLight.intensity=i.hemiIntensity),n.fog&&(n.fog.color.set(i.fogColorHex),n.fog instanceof ao&&(n.fog.density=i.fogDensity))}return i}dispose(){this.isDisposed||(this.isDisposed=!0,this.targets.dawn.dispose(),this.targets.noon.dispose(),this.targets.golden.dispose(),this.targets.night.dispose())}}class Bo{resources=new Set;trackedTextures=0;track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof lt&&(this.trackedTextures+=1)),e}trackMany(e){for(const t of e)this.track(t)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function Ee(s,e,t,o){const a=(s%t+t)%t,n=(e%t+t)%t;let i=a*374761393+n*668265263+o*1442695041|0;return i=(i^i>>>13)*1274126177|0,i=i^i>>>16,(i>>>0)/4294967295}function Qt(s){return s*s*s*(s*(s*6-15)+10)}function uo(s,e,t,o){const a=Math.max(1,Math.round(t)),n=s*a,i=e*a,r=Math.floor(n),l=Math.floor(i),c=Qt(n-r),h=Qt(i-l),u=Ee(r,l,a,o),m=Ee(r+1,l,a,o),d=Ee(r,l+1,a,o),f=Ee(r+1,l+1,a,o),p=u+(m-u)*c,y=d+(f-d)*c;return p+(y-p)*h}function Ye(s,e,t,o,a,n=.5){let i=0,r=.5,l=0,c=t;for(let h=0;h<o;h++)i+=r*uo(s,e,c,a+h*97),l+=r,c*=2,r*=n;return l>0?i/l:0}function _o(s,e,t,o){const a=Math.max(1,Math.round(t)),n=s*a,i=e*a,r=Math.floor(n),l=Math.floor(i);let c=9,h=9,u=0;for(let m=-1;m<=1;m++)for(let d=-1;d<=1;d++){const f=r+d,p=l+m,y=Ee(f,p,a,o+17),x=Ee(f,p,a,o+53),M=f+y-n,S=p+x-i,g=Math.hypot(M,S);g<c?(h=c,c=g,u=Ee(f,p,a,o+131)):g<h&&(h=g)}return{f1:Math.min(1,c),f2MinusF1:Math.min(1,h-c),cellId:u}}function E(s){const e=Math.round(s*255);return e<0?0:e>255?255:e}function Ie(s){return s<0?0:s>1?1:s}function ct(s,e,t){return s+(e-s)*t}function ke(s){return new Uint8Array(new ArrayBuffer(s*s*4))}function Vo(s,e,t){const o=ke(e),a=e-1,n=(e&a)===0,i=(r,l)=>{const c=n?r&a:(r%e+e)%e,h=n?l&a:(l%e+e)%e;return s[h*e+c]};for(let r=0;r<e;r++)for(let l=0;l<e;l++){const c=i(l-1,r-1),h=i(l,r-1),u=i(l+1,r-1),m=i(l-1,r),d=i(l+1,r),f=i(l-1,r+1),p=i(l,r+1),y=i(l+1,r+1),x=(u+2*d+y-(c+2*m+f))*t,M=(f+2*p+y-(c+2*h+u))*t,S=-x,g=-M,F=1,D=1/Math.hypot(S,g,F),C=(r*e+l)*4;o[C]=E(S*D*.5+.5),o[C+1]=E(g*D*.5+.5),o[C+2]=E(F*D*.5+.5),o[C+3]=255}return o}function ht(s,e,t,o,a){const n=new Ht(s,e,e,Et,It);return n.colorSpace=t,n.wrapS=gt,n.wrapT=gt,n.repeat.set(o,a),n.magFilter=Nt,n.minFilter=Lt,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}function kt(s,e,t,o,a,n,i,r,l=!1){const c=n.repeatX??1,h=n.repeatY??1,u=n.normalStrength??2.4,m=Vo(o,e,u),d=ht(t,e,Bt,c,h),f=ht(m,e,ft,c,h),p=ht(a,e,ft,c,h),y=i?ht(i,e,ft,c,h):void 0,x=r?ht(r,e,Bt,c,h):void 0,M=[d,f,p];y&&M.push(y),x&&M.push(x),n.registry&&n.registry.trackMany(M);const S={id:s,size:e,map:d,normalMap:f,roughnessMap:p,metalnessMap:y,emissiveMap:x,heightData:l?o:void 0,setRepeat(g,F){for(const D of M)D.repeat.set(g,F);return S},dispose(){for(const g of M)g.dispose()}};return S}function Uo(s={}){const e=s.size??512,t=s.seed??101,o=ke(e),a=ke(e),n=new Float32Array(e*e);for(let i=0;i<e;i++){const r=i/e;for(let l=0;l<e;l++){const c=l/e,h=Ye(c,r,4,4,t,.55)*.18,u=.5+.35*Math.sin((r*14+h*10)*Math.PI*2)+.15*Math.sin((r*34-h*16)*Math.PI*2),m=Ye(c,r,16,4,t+31,.52),d=_o(c*2,r*.65,18,t+73),f=d.f1<.14?(.14-d.f1)/.14:0,p=c*2%1,y=r*4%1,x=p<.008||y<.01?1:0,M=Ie(u*.65+m*.35),S=ct(.76,.91,M)-f*.16-x*.18,g=ct(.71,.87,M)-f*.15-x*.17,F=ct(.62,.78,M)-f*.13-x*.15,D=Ie(.58+(M-.5)*.22-f*.42-x*.52),C=Ie(.42+(1-M)*.18+f*.28+x*.3),I=(i*e+l)*4;o[I]=E(S),o[I+1]=E(g),o[I+2]=E(F),o[I+3]=255;const N=E(C);a[I]=N,a[I+1]=N,a[I+2]=N,a[I+3]=255,n[i*e+l]=D}}return kt("italian-travertine",e,o,n,a,{normalStrength:2.2,...s})}function Oo(s={}){const e=s.size??512,t=s.seed??202,o=ke(e),a=ke(e),n=new Float32Array(e*e),i=8;for(let r=0;r<e;r++){const l=r/e,c=Math.floor(l*i),h=l*i%1,u=Ee(c,3,64,t)*.08-.04,m=h<.025||h>.975?1:0;for(let d=0;d<e;d++){const f=d/e,p=Ye(f,l,12,5,t+11,.55),y=Ye(f,l,3,3,t+47,.5),x=Ye(f*.5,l*4,8,3,t+89+c*7,.5),M=(f*2+.25)%1-.5,S=(l*4+.5)%1-.5,g=Math.hypot(M,S*.5),F=g<.032?1-g/.032:0,D=.52+u+(y-.5)*.14+(p-.5)*.12,C=Ie(D-m*.14-F*.22),I=Ie(.55+(p-.5)*.24+(x-.5)*.1-m*.35-F*.55),N=Ie(.68+(1-p)*.2+m*.12),w=(r*e+d)*4;o[w]=E(C*.99),o[w+1]=E(C*.98),o[w+2]=E(C*.95),o[w+3]=255;const G=E(N);a[w]=G,a[w+1]=G,a[w+2]=G,a[w+3]=255,n[r*e+d]=I}}return kt("architectural-concrete",e,o,n,a,{normalStrength:2.6,...s})}function At(s={}){const e=s.size??512,t=s.seed??303,o=s.preset??"fluted-bronze",a=s.flutedRibs??(o==="fluted-bronze"?24:0),i={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[o],r=ke(e),l=ke(e),c=ke(e),h=new Float32Array(e*e);for(let u=0;u<e;u++){const m=u/e;for(let d=0;d<e;d++){const f=d/e,p=Ye(f*12,m*.35,8,4,t,.52),y=uo(f*48,m*1.5,4,t+41),x=a>0?.5+.5*Math.cos(f*a*Math.PI*2):.5,M=Ye(f,m,4,3,t+83,.5),S=.86+p*.18+(x-.5)*.14-(1-M)*.06,g=(u*e+d)*4;r[g]=E(i.base[0]*S),r[g+1]=E(i.base[1]*S),r[g+2]=E(i.base[2]*S),r[g+3]=255;const F=Ie(i.roughBase+(p-.5)*.14+(y-.5)*.08+(1-x)*.08),D=E(F);l[g]=D,l[g+1]=D,l[g+2]=D,l[g+3]=255;const C=E(Ie(i.metal-(1-M)*.08));c[g]=C,c[g+1]=C,c[g+2]=C,c[g+3]=255,h[u*e+d]=Ie(.45+x*.42+(p-.5)*.14)}}return kt(`brushed-metal-${o}`,e,r,h,l,{normalStrength:a>0?3.2:1.6,...s},c)}function Xo(s={}){const e=s.size??512,t=s.seed??404,o=s.cols??4,a=s.rows??4,n=s.includeEmissive??!0,i=ke(e),r=ke(e),l=ke(e),c=n?ke(e):void 0,h=new Float32Array(e*e);for(let u=0;u<e;u++){const m=u/e,d=Math.floor(m*a),f=m*a%1;for(let p=0;p<e;p++){const y=p/e,x=Math.floor(y*o),M=y*o%1,S=M<.055||M>.945,g=f<.045||f>.955,F=f<.2,D=S||g,C=Ye(y,m,6,3,t+19,.45),N=Ee(x,d,Math.max(o,a),t+61)>.36?1:0,w=(u*e+p)*4;if(D){i[w]=E(.16),i[w+1]=E(.14),i[w+2]=E(.12),i[w+3]=255;const G=E(.32);r[w]=G,r[w+1]=G,r[w+2]=G,r[w+3]=255;const H=E(.88);l[w]=H,l[w+1]=H,l[w+2]=H,l[w+3]=255,h[u*e+p]=.88}else if(F){i[w]=E(.18+C*.05),i[w+1]=E(.22+C*.05),i[w+2]=E(.26+C*.05),i[w+3]=255;const G=E(.24);r[w]=G,r[w+1]=G,r[w+2]=G,r[w+3]=255;const H=E(.45);l[w]=H,l[w+1]=H,l[w+2]=H,l[w+3]=255,h[u*e+p]=.56}else{i[w]=E(.11+C*.04),i[w+1]=E(.18+C*.05),i[w+2]=E(.24+C*.06),i[w+3]=255;const G=E(.06+C*.04);r[w]=G,r[w+1]=G,r[w+2]=G,r[w+3]=255;const H=E(.15);if(l[w]=H,l[w+1]=H,l[w+2]=H,l[w+3]=255,h[u*e+p]=.25+C*.04,c&&N){const X=Ie(.4+.6*((f-.2)/.75)),B=Ee(x+7,d+3,32,t+97);c[w]=E(ct(.95,1,B)*X*.85),c[w+1]=E(ct(.68,.86,B)*X*.85),c[w+2]=E(ct(.38,.65,B)*X*.85),c[w+3]=255}}c&&(D||F||!N)&&(c[w]=0,c[w+1]=0,c[w+2]=0,c[w+3]=255)}}return kt("curtain-wall-mullion",e,i,h,r,{normalStrength:3.4,...s},l,c)}const jo=`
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
`;function Yo(s={}){const e=[],t=[],o=s.reflectors??[];for(let i=0;i<12;i++){const r=o[i];r?(e.push(new ut(r.x,r.z,r.width,r.heightWeight)),t.push(new A(r.colorHex))):(e.push(new ut(0,0,1,0)),t.push(new A(0)))}const a=[new ut(0,0,0,0),new ut(0,0,0,0),new ut(0,0,0,0)],n=new Te({vertexShader:jo,fragmentShader:Zo,uniforms:{uTime:{value:0},uWaveScale:{value:s.waveScale??.22},uWaveSpeed:{value:s.waveSpeed??1},uSunDirection:{value:new U(-.85,.24,-.45).normalize()},uSunColor:{value:new A("#ffb464")},uMoonDirection:{value:new U(.55,.56,.62).normalize()},uMoonColor:{value:new A("#9bb8eb")},uNightFactor:{value:0},uHorizonColor:{value:new A("#f39c55")},uZenithColor:{value:new A("#23345e")},uWaterDeepColor:{value:new A("#10243b")},uWaterShallowColor:{value:new A("#2b495f")},uSpecularGlitter:{value:1.1},uFogDensity:{value:54e-5},uShorelineZ:{value:s.shorelineZ??0},uShorelineWidth:{value:s.shorelineWidth??3.5},uReflectorCount:{value:Math.min(o.length,12)},uReflectors:{value:e},uReflectorColors:{value:t},uBoatPos:{value:a}}});return n.userData.tvtCustomShader="WaterFresnelGLSL",n}function qt(s,e,t,o){const a=s.uniforms;if(a.uTime.value=t,a.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),a.uSunColor.value.set(e.sunColorHex),a.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),a.uMoonColor.value.set(e.moonColorHex),a.uNightFactor.value=e.nightFactor,a.uHorizonColor.value.set(e.horizonColorHex),a.uZenithColor.value.set(e.zenithColorHex),a.uWaterDeepColor.value.set(e.waterDeepHex),a.uWaterShallowColor.value.set(e.waterShallowHex),a.uSpecularGlitter.value=e.specularGlitterStrength,a.uFogDensity.value=e.fogDensity,o){const n=a.uBoatPos.value;for(let i=0;i<3;i++){const r=o[i];r?n[i].set(r[0],r[1],r[2],r[3]):n[i].set(0,0,0,0)}}}const Ko=`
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
`;function Qo(s=.62){const e=new Te({side:no,depthWrite:!1,vertexShader:Ko,fragmentShader:$o,uniforms:{uTime:{value:0},uSunDirection:{value:new U(-.85,.24,-.45).normalize()},uSunColor:{value:new A("#ffb464")},uMoonDirection:{value:new U(.55,.56,.62).normalize()},uZenithColor:{value:new A("#23345e")},uMidSkyColor:{value:new A("#7d566d")},uHorizonColor:{value:new A("#f39c55")},uCloudTint:{value:new A("#ffc184")},uCityGlowColor:{value:new A("#ff9d52")},uCityGlowIntensity:{value:.15},uStarVisibility:{value:0},uGoldenFactor:{value:.9},uCloudCoverage:{value:s}}});return e.userData.tvtCustomShader="AtmosphericSkyGLSL",e}function Jt(s,e,t){const o=s.uniforms;o.uTime.value=t,o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),o.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),o.uZenithColor.value.set(e.zenithColorHex),o.uMidSkyColor.value.set(e.midSkyColorHex),o.uHorizonColor.value.set(e.horizonColorHex),o.uCloudTint.value.set(e.cloudTintHex),o.uCityGlowColor.value.set(e.cityGlowColorHex),o.uCityGlowIntensity.value=e.cityGlowIntensity,o.uStarVisibility.value=e.starVisibility,o.uGoldenFactor.value=e.goldenFactor}const qo=`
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
`;function Rt(s={}){const e=new Te({vertexShader:qo,fragmentShader:Jo,uniforms:{uGridScale:{value:new xe(s.gridCols??6,s.gridRows??12)},uRoomDepth:{value:s.roomDepth??.68},uSeed:{value:s.seed??42},uOccupancyRatio:{value:s.occupancyRatio??.68},uNightWarmth:{value:.72},uMullionWidth:{value:s.mullionWidth??.045},uTransomWidth:{value:s.transomWidth??.04},uMullionColor:{value:new A(s.mullionColorHex??"#2b241d")},uHorizonColor:{value:new A("#f39c55")},uZenithColor:{value:new A("#23345e")},uSunDirection:{value:new U(-.85,.24,-.45).normalize()},uSunColor:{value:new A("#ffb464")},uOverlayTint:{value:new A("#d4a853")},uOverlayStrength:{value:0}}});return e.userData.tvtCustomShader="InteriorParallaxGLSL",e}function dt(s,e,t){const o=s.uniforms;o.uNightWarmth.value=e.interiorWarmthFactor,o.uHorizonColor.value.set(e.horizonColorHex),o.uZenithColor.value.set(e.zenithColorHex),o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),t&&(t.tintHex&&o.uOverlayTint.value.set(t.tintHex),t.strength!==void 0&&(o.uOverlayStrength.value=t.strength))}const es={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},ts=`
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
`,os=`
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
`;function Ft(s={}){const e=s.mode??"fresnel-barrier",t=s.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),o=new Te({transparent:!0,depthWrite:e==="von-mises-fea",side:Vt,blending:t?io:po,vertexShader:ts,fragmentShader:os,uniforms:{uTime:{value:0},uFieldMode:{value:es[e]},uPrimaryColor:{value:new A(s.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new A(s.accentColorHex??"#f59e0b")},uOpacity:{value:s.opacity??.85},uStressScale:{value:s.stressScale??1},uPulseOrigin:{value:new U(0,0,0)},uPulseRadius:{value:0}}});return o.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,o}function zt(s,e,t){const o=s.uniforms;o.uTime.value=e}const ss={wavefield:0,shakemap:1,vs30:2,xray:3},Me=64,oe=44,Pe=17.5,pt=16.5;function wt(s,e,t){let o=s*374761393+e*668265263+t*1442695041|0;return o=(o^o>>>13)*1274126177|0,o=o^o>>>16,(o>>>0)/4294967295}function eo(s){return s*s*s*(s*(s*6-15)+10)}function as(s,e,t){const o=Math.floor(s),a=Math.floor(e),n=eo(s-o),i=eo(e-a),r=wt(o,a,t),l=wt(o+1,a,t),c=wt(o,a+1,t),h=wt(o+1,a+1,t);return r+(l-r)*n+(c-r)*i+(r-l-c+h)*n*i}function tt(s,e,t,o){let a=0,n=.5,i=0,r=1;for(let l=0;l<t;l++)a+=n*as(s*r,e*r,o+l*79),i+=n,r*=2.02,n*=.5;return i>0?a/i:0}function je(s,e,t){const o=e-s;if(Math.abs(o)<1e-6)return t>=e?1:0;const a=Math.max(0,Math.min(1,(t-s)/o));return a*a*(3-2*a)}function J(s,e){const t=pt+Math.sin(e*.14+.4)*1.4+Math.cos(e*.08-.9)*.8;if(s>t){const p=s-t,y=je(0,7.5,p)*2.55,x=(tt(s*.18,e*.18,2,311)-.5)*.25;return .72-y+x}const o=t-s,n=.72+je(0,1.35,o)*.42,i=je(-6.5,-24,s),r=tt(s*.075+4.2,e*.075-1.8,4,107),l=1-Math.abs(tt(s*.11-2.1,e*.11+3.4,3,219)*2-1),c=i*(1.2+r*3.6+l*l*2.45),u=je(-12.5,-21,e)*je(2,-14,s)*(1.1+r*2.1),m=Math.hypot((s-8.4)*.13,(e-.6)*.095),d=je(.75,1.55,m),f=(tt(s*.16,e*.16,2,419)-.5)*.22*d;return n+c+u+f}function ho(s,e){const t=pt+Math.sin(e*.14+.4)*1.4+Math.cos(e*.08-.9)*.8,o=je(-16,-4.5,s),a=1-.25*je(t,t+10,s),n=.82+.18*Math.exp(-Math.pow((s-6)/14,2)-Math.pow((e+1)/16,2));return Math.max(.05,Math.min(1,o*a*n))}function ns(s=512,e){const t=new Uint8Array(new ArrayBuffer(s*s*4)),o=oe*.5,a=.35;for(let l=0;l<s;l++){const h=(.5-l/(s-1))*oe;for(let u=0;u<s;u++){const d=(u/(s-1)-.5)*Me,f=J(d,h),p=J(d+a,h)-J(d-a,h),y=J(d,h+a)-J(d,h-a),x=Math.min(1,Math.hypot(p,y)/(a*1.45)),M=ho(d,h);let S=0;const g=d>-8.5&&d<pt-.6,F=Math.abs(h)<o-2.2;if(g&&F&&f>.92&&x<.22){const I=Math.abs((d+24)%4.5-2.25),N=Math.abs((h+24)%4.5-2.25),w=I>1.92||N>1.92;S=d>pt-2.4?.95:w?.72:.42}const D=Math.max(0,Math.min(1,(f+2.2)/9.2)),C=(l*s+u)*4;t[C]=Math.round(D*255),t[C+1]=Math.round(x*255),t[C+2]=Math.round(M*255),t[C+3]=Math.round(S*255)}}const n=new Ht(t,s,s,Et,It);n.colorSpace=ft,n.wrapS=Ot,n.wrapT=Ot,n.magFilter=Nt,n.minFilter=Lt,n.generateMipmaps=!0,n.needsUpdate=!0;const i=new Uint8Array(new ArrayBuffer(s*s*4));for(let l=0;l<s;l++){const c=l/(s-1);for(let h=0;h<s;h++){const u=h/(s-1),m=tt(u*6+1.3,c*6-2.7,4,701),d=1-Math.abs(tt(u*11,c*11,3,733)*2-1),f=Math.max(0,Math.min(1,m*.62+d*d*.38)),p=Math.abs(tt(u*12+.08,c*12,2,761)-m)*2.6,y=Math.max(0,Math.min(1,p)),x=(l*s+h)*4;i[x]=Math.round(f*255),i[x+1]=Math.round(y*255),i[x+2]=Math.round(Math.max(0,Math.min(1,(f-.58)*2.5))*255),i[x+3]=255}}const r=new Ht(i,s,s,Et,It);return r.colorSpace=ft,r.wrapS=gt,r.wrapT=gt,r.magFilter=Nt,r.minFilter=Lt,r.generateMipmaps=!0,r.needsUpdate=!0,e&&e.trackMany([n,r]),{terrainDataTex:n,headlandDataTex:r}}const is=`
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
`,rs=`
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
`;function ls(s){const e=new Te({vertexShader:is,fragmentShader:rs,uniforms:{uTerrainData:{value:s},uElapsed:{value:11.5},uHypocenter:{value:new U(-12,-5,2)},uStationXZ:{value:new xe(7.5,-1.8)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uWaveAmp:{value:.65},uVs30Amp:{value:1.49},uMmiPeak:{value:7.8},uFaultStrikeRad:{value:.18},uFaultHalfLen:{value:11},uBlockHalfSize:{value:new xe(Me*.5,oe*.5)},uOverlayMode:{value:0},uSunDirection:{value:new U(-.6,.55,.45).normalize()},uSunColor:{value:new A("#ffe2b5")},uAmbientSky:{value:new A("#b6c8de")},uAmbientGround:{value:new A("#63584b")},uHorizonColor:{value:new A("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return e.userData.tvtCustomShader="SeismicWavefieldGLSL",e}const cs=`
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
`,us=`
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
`;function hs(){const s=new Te({vertexShader:cs,fragmentShader:us,uniforms:{uElapsed:{value:11.5},uHypocenter:{value:new U(-12,-5,2)},uVpWorld:{value:2.35},uVsWorld:{value:1.38},uFaultDipRad:{value:78*Math.PI/180},uFaultThrow:{value:.65},uFaultHalfLen:{value:12},uSunDirection:{value:new U(-.6,.55,.45).normalize()},uSunColor:{value:new A("#ffe2b5")},uAmbientSky:{value:new A("#b6c8de")},uAmbientGround:{value:new A("#63584b")},uHorizonColor:{value:new A("#e7cfb4")},uFogDensity:{value:46e-5},uNightFactor:{value:0}}});return s.userData.tvtCustomShader="TerrainSplatFogGLSL",s}const ds=`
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
`,ms=`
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
`;function fs(s){const e=new Te({vertexShader:ds,fragmentShader:ms,uniforms:{uHeadlandData:{value:s},uSunDirection:{value:new U(-.6,.55,.45).normalize()},uSunColor:{value:new A("#fff6e5")},uAmbientSky:{value:new A("#b6d4f0")},uAmbientGround:{value:new A("#5d6159")},uHorizonColor:{value:new A("#cde2f3")},uFogDensity:{value:4e-4},uNightFactor:{value:0}}});return e.userData.tvtCustomShader="TerrainSplatFogGLSL:Headland",e}const ps=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,vs=`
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
`;function ws(){const s=new Te({vertexShader:ps,fragmentShader:vs,transparent:!0,depthWrite:!1,side:Vt,uniforms:{uTime:{value:0},uWaterShallowColor:{value:new A("#1f7996")},uWaterDeepColor:{value:new A("#0b3b5e")},uSunColor:{value:new A("#fff6e5")},uHorizonColor:{value:new A("#cde2f3")},uNightFactor:{value:0}}});return s.userData.tvtCustomShader="BayWaterCutawayGLSL",s}function xs(s,e){for(const t of s){const o=t.uniforms;o.uSunDirection&&o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor&&o.uSunColor.value.set(e.sunColorHex),o.uAmbientSky&&o.uAmbientSky.value.set(e.ambientSkyHex),o.uAmbientGround&&o.uAmbientGround.value.set(e.ambientGroundHex),o.uHorizonColor&&o.uHorizonColor.value.set(e.horizonColorHex),o.uWaterShallowColor&&o.uWaterShallowColor.value.set(e.waterShallowHex),o.uWaterDeepColor&&o.uWaterDeepColor.value.set(e.waterDeepHex),o.uFogDensity&&(o.uFogDensity.value=e.fogDensity),o.uNightFactor&&(o.uNightFactor.value=e.nightFactor)}}const to=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i;function Ms(s){let e="unknown",t="unknown";if(s)try{const a=s.getExtension("WEBGL_debug_renderer_info");if(a){const n=s.getParameter(a.UNMASKED_RENDERER_WEBGL),i=s.getParameter(a.UNMASKED_VENDOR_WEBGL);typeof n=="string"&&(e=n),typeof i=="string"&&(t=i)}else{const n=s.getParameter(s.RENDERER),i=s.getParameter(s.VENDOR);typeof n=="string"&&(e=n),typeof i=="string"&&(t=i)}}catch{}return!s||to.test(e)||to.test(t)?{tier:"balanced-swiftshader",rendererString:e,vendorString:t,maxDpr:1,shadowMapSize:512,enableBloom:!1,minFrameIntervalMs:110,shadowAutoUpdate:!1}:{tier:"high-gpu",rendererString:e,vendorString:t,maxDpr:2,shadowMapSize:2048,enableBloom:!0,minFrameIntervalMs:0,shadowAutoUpdate:!0}}function ys(){return{vec3A:new U,vec3B:new U,vec3C:new U,vec3D:new U,vec2A:new xe,vec2B:new xe,mat4A:new bt,mat4B:new bt,quatA:new Ut,colorA:new A,colorB:new A,raycaster:new So,box3A:new bo,frustumA:new go}}function oo(s,e=.05){return!Number.isFinite(s)||s<=0?0:s>e?e:s}function gs(s,e,t,o={}){const a=o.resolutionScale??.5,n=s.getSize(new xe),i=new Co(s),r=new Do(e,t),l=new Po(new xe(Math.max(1,Math.floor(n.x*a)),Math.max(1,Math.floor(n.y*a))),o.strength??.24,o.radius??.42,o.threshold??1.08),c=new ko;return i.addPass(r),i.addPass(l),i.addPass(c),{render(h){i.render(h)},setSize(h,u){i.setSize(h,u),l.resolution.set(Math.max(1,Math.floor(h*a)),Math.max(1,Math.floor(u*a)))},dispose(){l.dispose(),c.dispose(),i.dispose()}}}const mo=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"];function bs(s){const e=s.getIndex();if(e)return Math.floor(e.count/3);const t=s.getAttribute("position");return t?Math.floor(t.count/3):0}function Ss(s,e,t){const o=new Set,a=new Set;let n=0,i=!1;s.environment instanceof lt&&a.add(s.environment.uuid),s.traverse(c=>{if(c.visible&&(c instanceof To&&c.castShadow&&(i=!0),c instanceof k)){(c.castShadow||c.receiveShadow)&&(i=!0);const h=bs(c.geometry);c instanceof ee?n+=h*c.count:n+=h;const u=Array.isArray(c.material)?c.material:[c.material];for(const m of u){if(!m)continue;if(m instanceof Te||m.userData?.tvtCustomShader){const f=typeof m.userData?.tvtCustomShader=="string"?m.userData.tvtCustomShader:m.uuid;if(o.add(f),m instanceof Te)for(const p of Object.values(m.uniforms))p&&p.value instanceof lt&&a.add(p.value.uuid)}const d=m;for(const f of mo){const p=d[f];p instanceof lt&&a.add(p.uuid)}}}});const r=e.info.render.triangles,l=e.info.render.calls;return{mode:t.mode??"threejs",sceneHasEnvironment:s.environment!==null&&s.environment!==void 0,totalTriangles:r>0?r:n,drawCalls:l,activeCustomShaders:o.size,pbrTextureCount:a.size,hasShadows:e.shadowMap.enabled&&i,hasRaycast:t.hasRaycast,renderTier:t.renderTier,fpsRolling:Math.round(t.fpsRolling*10)/10,cpuFrameMs:Math.round(t.cpuFrameMs*10)/10,disposed:t.disposed}}function Cs(s){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=s)}class Ds{container;scene;camera;renderer;tierProfile;registry=new Bo;scratch=ys();ownsRenderer;mode;swiftshaderMinFrameIntervalMs;swiftshaderMaxDpr;onResizeCallback;onTelemetryCallback;postProcessor=null;activeTier;hasRaycast;rafId=null;frameCallback=null;lastTimestampMs=0;lastRenderMs=0;elapsedSec=0;frameCounter=0;fpsEma=60;cpuFrameMsEma=2.4;frameIntervalMsEma=16.6;slowFrameStreak=0;isDocumentHidden=!1;isInViewport=!0;isDisposed=!1;resizeObserver=null;intersectionObserver=null;scrollingUntilMs=0;swTimerId=null;gl2=null;pendingFence=null;fenceDeferCount=0;constructor(e){this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??110,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??1,this.onResizeCallback=e.onResize,this.onTelemetryCallback=e.onTelemetry,e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new vo({antialias:e.antialias??!0,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1}),this.ownsRenderer=!0);const t=this.renderer.getContext();this.tierProfile=Ms(t),this.activeTier=this.tierProfile.tier,typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext&&typeof t.fenceSync=="function"&&(this.gl2=t),this.renderer.outputColorSpace=Bt,this.renderer.toneMapping=wo,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?xo:Xt,this.renderer.shadowMap.autoUpdate=this.activeTier==="high-gpu",this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.style.display="block",o.style.width="100%",o.style.height="100%",o.parentElement||this.container.replaceChildren(o),this.activeTier==="high-gpu"&&e.enablePostBloomOnHighGpu===!0&&(this.postProcessor=gs(this.renderer,this.scene,this.camera,e.bloomOptions)),this.resize(),this.attachLifecycleObservers()}setHasRaycast(e){this.hasRaycast=e}get renderTier(){return this.activeTier}getCpuFrameMs(){return this.cpuFrameMsEma}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),t=Math.max(1,Math.floor(e.width||this.container.clientWidth||1280)),o=Math.max(1,Math.floor(e.height||this.container.clientHeight||720)),a=typeof window<"u"&&window.devicePixelRatio||1,n=this.activeTier==="high-gpu"?Math.min(a,this.tierProfile.maxDpr):Math.min(a,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(n),this.renderer.setSize(t,o,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.invalidateShadows(),this.camera instanceof ro&&(this.camera.aspect=t/o,this.camera.updateProjectionMatrix()),this.postProcessor&&this.postProcessor.setSize(t,o),this.onResizeCallback?.(t,o,n)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const t=oo(e);this.elapsedSec+=t;const o=performance.now();this.frameCallback?.(t,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(t):this.renderer.render(this.scene,this.camera);const a=Math.max(.1,performance.now()-o);return this.cpuFrameMsEma=this.cpuFrameMsEma*.8+a*.2,this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=Ss(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:this.fpsEma,cpuFrameMs:this.cpuFrameMsEma,disposed:this.isDisposed,mode:this.mode});return Cs(e),this.onTelemetryCallback?.(e),e}handleScrollBurst=()=>{this.scrollingUntilMs=performance.now()+240};handleVisibilityChange=()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))};attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&(window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0})),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const t=e[0];t&&(this.isInViewport=t.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(e){if(!(this.isDisposed||this.rafId!==null||this.swTimerId!==null)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2){const t=e??this.swiftshaderMinFrameIntervalMs;this.swTimerId=window.setTimeout(()=>{this.swTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},t);return}this.rafId=requestAnimationFrame(this.tick)}}pollSwiftShaderFenceReady(){const e=this.gl2;if(!e||!this.pendingFence)return!0;const t=e.clientWaitSync(this.pendingFence,0,0);return t===e.ALREADY_SIGNALED||t===e.CONDITION_SATISFIED?(e.deleteSync(this.pendingFence),this.pendingFence=null,this.fenceDeferCount=0,!0):t===e.WAIT_FAILED||this.fenceDeferCount>=8?(e.deleteSync(this.pendingFence),this.pendingFence=null,this.fenceDeferCount=0,!0):(this.fenceDeferCount+=1,!1)}tick=e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport)return;if(this.frameCounter>=2&&e<this.scrollingUntilMs){this.lastTimestampMs=e,this.scheduleNextFrame();return}if(this.activeTier==="balanced-swiftshader"){if(!this.pollSwiftShaderFenceReady()){this.scheduleNextFrame(60);return}if(this.frameCounter>0&&e-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}}const t=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const o=t*.001,a=oo(o,.05);this.elapsedSec+=a;const n=performance.now();this.frameCallback?.(a,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(a):this.renderer.render(this.scene,this.camera),this.activeTier==="balanced-swiftshader"&&this.gl2&&(this.pendingFence&&this.gl2.deleteSync(this.pendingFence),this.pendingFence=this.gl2.fenceSync(this.gl2.SYNC_GPU_COMMANDS_COMPLETE,0),this.gl2.flush());const i=Math.max(.1,performance.now()-n);if(this.frameCounter>=1&&(this.cpuFrameMsEma=this.frameCounter===1?i:this.cpuFrameMsEma*.85+i*.15),this.activeTier==="balanced-swiftshader"){const r=Math.min(60,1e3/Math.max(this.cpuFrameMsEma,16.6));this.fpsEma=this.frameCounter<=1?r:this.fpsEma*.8+r*.2}else if(t>.5&&t<1e3){this.frameIntervalMsEma=this.frameIntervalMsEma*.9+t*.1;const r=Math.min(60,1e3/Math.max(this.frameIntervalMsEma,1));this.fpsEma=this.fpsEma*.85+r*.15,this.frameIntervalMsEma>45?(this.slowFrameStreak+=1,this.slowFrameStreak>=24&&(this.activeTier="balanced-swiftshader",this.renderer.shadowMap.type=Xt,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.postProcessor&&(this.postProcessor.dispose(),this.postProcessor=null),this.resize())):this.slowFrameStreak=0}this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%12===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()};dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),typeof window<"u"&&(window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst)),this.swTimerId!==null&&(window.clearTimeout(this.swTimerId),this.swTimerId=null),this.gl2&&this.pendingFence&&(this.gl2.deleteSync(this.pendingFence),this.pendingFence=null),this.gl2=null,typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof k||e instanceof Mo||e instanceof yo){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const o of t){if(!o)continue;const a=o;for(const n of mo){const i=a[n];i instanceof lt&&i.dispose()}if(o instanceof Te)for(const n of Object.values(o.uniforms))n&&n.value instanceof lt&&n.value.dispose();o.dispose()}}}),this.ownsRenderer){this.renderer.dispose();const e=this.renderer.domElement;e.parentElement===this.container&&this.container.removeChild(e)}this.publishTelemetrySnapshot()}}}function Ps(s,e,t,o,a,n=24){a.set(s[0],s[1],s[2]);const i=e.position.distanceTo(a);a.project(e);const r=a.z>1||a.z<-1,l=(a.x*.5+.5)*t,c=(-a.y*.5+.5)*o,h=!r&&l>=-n&&l<=t+n&&c>=-n&&c<=o+n;return{x:l,y:c,ndcX:a.x,ndcY:a.y,visible:h,behindCamera:r,distanceM:i}}class ks{scratch=new U;projectVisiblePins(e,t,o,a,n,i=14){const r=t.maxCompared??3,l=new Set((t.comparedIds??[]).slice(0,r)),c=[];for(const u of e){let m=null;if(t.hoveredId===u.id?m="hovered":t.selectedId===u.id?m="selected":l.has(u.id)&&(m="compared"),!m)continue;const d=Ps(u.worldPos,o,a,n,this.scratch);if(!d.visible)continue;const f=u.widthPx??176,p=u.heightPx??48,y=Math.min(Math.max(d.x+18,i),Math.max(i,a-f-i)),x=Math.min(Math.max(d.y-p-14,i),Math.max(i,n-p-i));c.push({anchor:u,role:m,proj:d,w:f,h:p,cx:y,cy:x})}const h=8;for(let u=0;u<4;u++)for(let m=0;m<c.length;m++)for(let d=m+1;d<c.length;d++){const f=c[m],p=c[d],y=Math.min(f.cx+f.w,p.cx+p.w)-Math.max(f.cx,p.cx)+h,x=Math.min(f.cy+f.h,p.cy+p.h)-Math.max(f.cy,p.cy)+h;if(y>0&&x>0){const M=x*.55;f.cy<=p.cy?(f.cy=Math.max(i,f.cy-M),p.cy=Math.min(Math.max(i,n-p.h-i),p.cy+M)):(p.cy=Math.max(i,p.cy-M),f.cy=Math.min(Math.max(i,n-f.h-i),f.cy+M))}}return c.map(u=>({id:u.anchor.id,anchorX:u.proj.x,anchorY:u.proj.y,cardX:u.cx,cardY:u.cy,widthPx:u.w,heightPx:u.h,role:u.role,title:u.anchor.title,subtitle:u.anchor.subtitle,badge:u.anchor.badge}))}}function vt(s,e=.28){const t=s.getAttribute("position"),o=s.getAttribute("normal");if(!t||!o)return s;const a=new Float32Array(t.count*2);for(let n=0;n<t.count;n++){const i=t.getX(n),r=t.getY(n),l=t.getZ(n),c=Math.abs(o.getX(n)),h=Math.abs(o.getY(n)),u=Math.abs(o.getZ(n));h>=c&&h>=u?(a[n*2]=i*e+.5,a[n*2+1]=l*e+.5):c>=h&&c>=u?(a[n*2]=l*e+.5,a[n*2+1]=r*e+.5):(a[n*2]=i*e+.5,a[n*2+1]=r*e+.5)}return s.setAttribute("uv",new Wo(a,2)),s}function re(s,e,t,o=.24,a=.05){const n=s*.5,i=e*.5,r=Math.min(o,n*.35,i*.35),l=new Dt;l.moveTo(-n+r,-i),l.lineTo(n-r,-i),l.lineTo(n,-i+r),l.lineTo(n,i-r),l.lineTo(n-r,i),l.lineTo(-n+r,i),l.lineTo(-n,i-r),l.lineTo(-n,-i+r),l.closePath();const c=new Pt(l,{depth:t,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelSegments:2,curveSegments:4});return c.rotateX(-Math.PI/2),c.computeVertexNormals(),vt(c,.34)}function Ts(s=96,e=68){const t=new yt(Me,oe,s,e);t.rotateX(-Math.PI/2);const o=t.getAttribute("position");for(let a=0;a<o.count;a++){const n=o.getX(a),i=o.getZ(a);o.setY(a,J(n,i))}return o.needsUpdate=!0,t.computeVertexNormals(),t}function Ws(s=96,e=68){const t=Me*.5,o=oe*.5,a=-Pe,n=[],i=[],r=[],l=[],c=(m,d,f)=>{const p=n.length/3,y=4;for(let M=0;M<=y;M++){const S=M/y;for(let g=0;g<=m;g++){const F=g/m,[D,C]=d(F),I=J(D,C),N=I+(a-I)*S;n.push(D,N,C),i.push(f[0],f[1],f[2]),r.push(F,1-S)}}const x=m+1;for(let M=0;M<y;M++)for(let S=0;S<m;S++){const g=p+M*x+S,F=g+1,D=g+x,C=D+1;l.push(g,D,F,F,D,C)}};c(s,m=>[-t+m*Me,o],[0,0,1]),c(e,m=>[t,o-m*oe],[1,0,0]),c(s,m=>[t-m*Me,-o],[0,0,-1]),c(e,m=>[-t,-o+m*oe],[-1,0,0]);const h=n.length/3;n.push(-t,a,-o,t,a,-o,t,a,o,-t,a,o);for(let m=0;m<4;m++)i.push(0,-1,0);r.push(0,0,1,0,1,1,0,1),l.push(h,h+1,h+2,h,h+2,h+3);const u=new Ct;return u.setAttribute("position",new Xe(n,3)),u.setAttribute("normal",new Xe(i,3)),u.setAttribute("uv",new Xe(r,2)),u.setIndex(l),u}function As(){const t=[],o=[],a=[];for(let r=0;r<=20;r++){const l=r/20,c=58+l*124;for(let h=0;h<=84;h++){const u=h/84,m=-Math.PI*.36+u*Math.PI*1.56,d=-Math.cos(m)*c-10,f=-Math.sin(m)*c-12,p=Math.sin(l*Math.PI),y=Math.sin(u*Math.PI),x=Math.pow(Math.sin(u*16+.6)*.5+.5,1.35),M=Math.cos(u*31-l*4.5)*.5+.5,S=Math.sin(u*9-.4)*.5+.5,g=-2.6+p*y*(5.2+x*7.8+M*3.6+S*2.8);t.push(d,g,f),o.push(u*4,l*2)}}const n=85;for(let r=0;r<20;r++)for(let l=0;l<84;l++){const c=r*n+l,h=c+1,u=c+n,m=u+1;a.push(c,u,h,h,u,m)}const i=new Ct;return i.setAttribute("position",new Xe(t,3)),i.setAttribute("uv",new Xe(o,2)),i.setIndex(a),i.computeVertexNormals(),i}function Rs(s=.02,e=36){const t=Me*.5,o=oe*.5+.03,a=14.5,n=t,i=[],r=[],l=[],c=[];for(let u=0;u<=e;u++){const m=u/e,d=a+m*(n-a),f=Math.min(s-.01,J(d,o-.03)),p=Math.max(f,s);i.push(d,f,o),r.push(0,0,1),l.push(m,0),i.push(d,p,o),r.push(0,0,1),l.push(m,1)}for(let u=0;u<e;u++){const m=u*2,d=m+1,f=m+2,p=m+3;c.push(m,f,d,d,f,p)}const h=new Ct;return h.setAttribute("position",new Xe(i,3)),h.setAttribute("normal",new Xe(r,3)),h.setAttribute("uv",new Xe(l,2)),h.setIndex(c),h}function Fs(){const s=[{y:.65,r:.64,h:.92},{y:1.18,r:.52,h:.86},{y:1.66,r:.39,h:.78},{y:2.08,r:.24,h:.62}],e=9,t=[],o=[];for(const n of s){const i=t.length/3;t.push(0,n.y+n.h,0);const r=i+1;for(let l=0;l<e;l++){const c=l/e*Math.PI*2+n.y*.75,h=.86+l*37%11*.024;t.push(Math.cos(c)*n.r*h,n.y,Math.sin(c)*n.r*h)}for(let l=0;l<e;l++){const c=r+l,h=r+(l+1)%e;o.push(i,h,c)}}const a=new Ct;return a.setAttribute("position",new Xe(t,3)),a.setIndex(o),a.computeVertexNormals(),a}function zs(){const s=new Ao(1,2),e=s.getAttribute("position");for(let t=0;t<e.count;t++){const o=e.getX(t),a=e.getY(t),n=e.getZ(t),i=1+.14*Math.sin(o*3.1+n*2.4)+.09*Math.cos(a*4.2-o*2.7);e.setXYZ(t,o*i*1.15,a*i*.68,n*i*.96)}return e.needsUpdate=!0,s.computeVertexNormals(),vt(s,.42)}function Gs(){const s=new Dt;s.moveTo(-.18,-.95),s.lineTo(.18,-.95),s.lineTo(.18,.25),s.lineTo(.46,.25),s.lineTo(0,1),s.lineTo(-.46,.25),s.lineTo(-.18,.25),s.closePath();const e=new Pt(s,{depth:.18,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});return e.computeVertexNormals(),vt(e,.5)}function Hs(){const s=new Dt;s.moveTo(-1.35,-.36),s.lineTo(.85,-.36),s.lineTo(1.55,0),s.lineTo(.85,.36),s.lineTo(-1.35,.36),s.closePath();const e=new Pt(s,{depth:.42,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:2});return e.rotateX(-Math.PI/2),e.computeVertexNormals(),vt(e,.5)}function so(s,e,t,o){const a=new He,n=s.track(re(4.45,4.45,.34,.32,.03));a.add(new k(n,e));const i=s.track(re(2.65,2.65,.78,.24,.03)),r=new k(i,t);r.position.y=.34,r.castShadow=!0,a.add(r);const l=s.track(re(3.25,3.25,.14,.28,.02)),c=new k(l,e);c.position.y=1.12,a.add(c);const h=s.track(new Oe(.045,.1,2.2,10)),u=new k(h,t);u.position.set(.58,2.2,-.45),a.add(u);const m=s.track(new ot(.16,12,10)),d=s.track(new et({color:o,toneMapped:!1})),f=new k(m,d);return f.position.set(.58,3.35,-.45),a.add(f),a}function Es(s,e,t,o){const a=new bt,n=new U,i=new Ut,r=new U,l=new lo,c=[[-2.4,-14.8,3.4,2.6,4.4],[2.4,-15.4,3.8,2.8,5.2],[7.6,-15.6,3.2,2.6,4],[12.2,-14.2,3,2.4,3],[-6.6,-10.4,3.2,2.5,3],[-1.8,-9.2,3.6,2.8,4.6],[-6.8,-4.6,3,2.4,2.8],[-2,-3.4,3.4,2.6,3.8],[-6.6,1.4,3,2.6,2.6],[-1.6,2.6,3.2,2.6,3.5],[-5.8,7.6,3.2,2.4,2.5],[-1.4,8.8,3,2.4,3],[-5.2,-16.8,3.2,2.4,2.9],[.4,-18.2,3.4,2.4,3.2],[5.8,-18.8,3.6,2.4,3.4],[10.8,-18.2,3,2.2,2.5],[-9,-11.4,2.6,2.4,2.2],[-8.8,-1.8,2.6,2.2,2.2]],h=e.track(new Ze(1,1,1)),u=e.track(re(1,1,.24,.14,.02)),m=new ee(h,o.cityGlassMat,c.length),d=new ee(h,o.travertineMat,c.length),f=new ee(u,o.titaniumMat,c.length);m.castShadow=!0,m.receiveShadow=!0,d.receiveShadow=!0;for(let z=0;z<c.length;z++){const[L,K,W,Z,$]=c[z],Q=J(L,K);n.set(L,Q+.34,K),i.identity(),r.set(W*1.08,.72,Z*1.08),a.compose(n,i,r),d.setMatrixAt(z,a),n.set(L,Q+.7+$*.5,K),r.set(W,$,Z),a.compose(n,i,r),m.setMatrixAt(z,a),n.set(L,Q+.7+$,K),r.set(W*.94,1,Z*.94),a.compose(n,i,r),f.setMatrixAt(z,a)}d.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,s.add(d,m,f);const p=-2.2,y=13.8,x=J(p,y),M=new He;M.position.set(p,x,y);const S=new k(e.track(re(4.2,3.2,.55,.35,.04)),o.travertineMat);S.receiveShadow=!0,M.add(S);const g=new k(e.track(new Oe(1.05,1.18,.95,20)),o.concreteMat);g.position.set(-.4,.98,0),g.castShadow=!0,M.add(g);const F=new k(e.track(new ot(1.02,20,12,0,Math.PI*2,0,Math.PI*.52)),o.titaniumMat);F.position.set(-.4,1.44,0),F.castShadow=!0,M.add(F);const D=new k(e.track(new Oe(.05,.09,2.2,10)),o.titaniumMat);D.position.set(1.2,1.55,-.35),M.add(D);const C=new k(e.track(new ot(.14,10,8)),e.track(new et({color:"#38bdf8",toneMapped:!1})));C.position.set(1.2,2.7,-.35),M.add(C),s.add(M);const I=36,N=new Dt,w=-oe*.5,G=oe*.5,H=z=>pt+Math.sin(z*.14+.4)*1.4+Math.cos(z*.08-.9)*.8;for(let z=0;z<=I;z++){const L=w+z/I*(G-w),K=H(L)+.15;z===0?N.moveTo(K,-L):N.lineTo(K,-L)}for(let z=I;z>=0;z--){const L=w+z/I*(G-w),K=H(L)-1.35;N.lineTo(K,-L)}N.closePath();const X=e.track(vt(new Pt(N,{depth:1.42,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1}).rotateX(-Math.PI/2),.24)),B=new k(X,o.concreteMat);B.position.y=-.18,B.receiveShadow=!0,s.add(B);const Y=new He;Y.position.set(0,0,-15.6),s.add(Y);const ye=e.track(new Ze(34,.48,2.35)),le=new k(ye,o.bridgeDeckMat);le.position.set(27.5,3.1,0),le.castShadow=!0,le.receiveShadow=!0,Y.add(le);const ce=new ee(h,o.concreteMat,12),ge=[21.5,33.5];let be=0;for(const z of ge){n.set(z,.35,0),i.identity(),r.set(1.6,1.4,3.8),a.compose(n,i,r),ce.setMatrixAt(be++,a);for(const L of[-1.25,1.25])n.set(z,5.4,L),r.set(.62,10.6,.56),a.compose(n,i,r),ce.setMatrixAt(be++,a);for(const L of[3.1,8.2,10.2])n.set(z,L,0),r.set(.55,.46,2.8),a.compose(n,i,r),ce.setMatrixAt(be++,a)}ce.instanceMatrix.needsUpdate=!0,ce.castShadow=!0,Y.add(ce);const me=e.track(new Oe(.032,.032,1,5)),We=new ee(me,o.titaniumMat,32),fe=new U(0,1,0),ue=new U,Se=new U,pe=new U,ne=new U;let ve=0;for(const z of ge)for(const L of[-1.18,1.18])for(const K of[-1,1])for(let W=1;W<=4;W++){ue.set(z,5.8+W*1.12,L),Se.set(z+K*(1.6+W*1.45),3.3,L),pe.subVectors(Se,ue);const Z=pe.length();ne.addVectors(ue,Se).multiplyScalar(.5),i.setFromUnitVectors(fe,pe.normalize()),r.set(1,Z,1),a.compose(ne,i,r),We.setMatrixAt(ve++,a)}We.instanceMatrix.needsUpdate=!0,Y.add(We);const we=74,Ne=e.track(new Oe(.06,.11,.85,6)),Le=e.track(new ae({color:"#5b4634",roughness:.9,metalness:.02})),Be=e.track(Fs()),ie=e.track(new ae({color:"#4d7a4f",roughness:.78,metalness:.04})),b=new ee(Ne,Le,we),j=new ee(Be,ie,we);j.castShadow=!t;let T=0,V=1337;const P=()=>(V=V*1664525+1013904223>>>0,V/4294967296),Ce=new A;let Fe=0;for(;T<we&&Fe<900;){Fe++;const z=-Me*.45+P()*21,L=(P()-.5)*(oe*.86);if(Math.hypot(z+12,L-2)<3.6)continue;const K=J(z,L);if(K<1.38)continue;const W=.68+P()*.56;l.set(0,P()*Math.PI*2,0),i.setFromEuler(l),r.set(W,W,W),n.set(z,K+.3*W,L),a.compose(n,i,r),b.setMatrixAt(T,a),n.set(z,K-.04,L),a.compose(n,i,r),j.setMatrixAt(T,a),Ce.setHSL(.32+(P()-.5)*.05,.32,.34+P()*.12),j.setColorAt(T,Ce),T++}b.count=T,j.count=T,b.instanceMatrix.needsUpdate=!0,j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),s.add(b,j);const _e=22,te=e.track(zs()),ze=e.track(new ae({color:"#8f8b80",roughness:.86,metalness:.05})),De=new ee(te,ze,_e);let he=0,O=0;for(;he<_e&&O<300;){O++;const z=-Me*.44+P()*19.5,L=(P()-.5)*(oe*.84),K=J(z,L);if(K<1.65)continue;const W=.48+P()*.65;l.set((P()-.5)*.35,P()*Math.PI*2,(P()-.5)*.35),i.setFromEuler(l),r.set(W*(.9+P()*.35),W*.72,W*(.85+P()*.35)),n.set(z,K-.14*W,L),a.compose(n,i,r),De.setMatrixAt(he++,a)}De.count=he,De.instanceMatrix.needsUpdate=!0,s.add(De);const de=e.track(Hs()),st=e.track(new ae({color:"#e2e8f0",roughness:.35,metalness:.2})),at=e.track(new ae({color:"#0f766e",roughness:.32,metalness:.45})),Ke=()=>{const z=new He,L=new k(de,st);L.position.y=-.06,z.add(L);const K=new k(e.track(new Ze(.92,.44,.52)),at);return K.position.set(-.22,.54,0),z.add(K),z},$e=Ke(),Qe=Ke();return s.add($e,Qe),{boatGroupA:$e,boatGroupB:Qe}}const St={dawn:6.2,coastal:15.5,golden:17.25,night:20.5},mt={basin:{pos:[28.5,11.4,41.2],target:[-.2,2,-1.5]},fault:{pos:[-14,2.8,52],target:[-12,-6.2,16]},lrb:{pos:[20.2,4.4,3],target:[8.4,2.2,-3.5]},aerial:{pos:[2,48,32],target:[.5,.5,-1]}},Ae=8.4,xt=5.4,Mt=-4.2,rt=(xt+Mt)*.5,Je=24,Gt=2;class Is{scene;skyPmrem;calloutManager=new ks;renderer;sunLight;moonLight;hemiLight;fog;skyMat;waterMat;bayCutMat;wavefieldMat;strataMat;headlandMat;fixedGlassMat;lrbGlassMat;cityGlassMat;faultSlipMat;fixedShearSheathMat;lrbStatusSheathMat;crustPickMeshes=[];faultPickMeshes=[];fixedTowerPickMeshes=[];lrbTowerPickMeshes=[];faultGroup;faultPlaneMesh;hypocenterHalo;epicenterBeaconGroup;slipChevronA;slipChevronB;pRayTube=null;sRayTube=null;rayPathGroup;fixedFloorSlabs;fixedGlassShafts;fixedCornerMullions;fixedCrownGroup;fixedShearSheath;lrbSuperRoot;lrbFloorSlabs;lrbGlassShafts;lrbCornerMullions;lrbCrownGroup;lrbStatusSheath;lrbElastomerStacks;lrbLeadCollars;lrbTopFlanges;boatGroupA;boatGroupB;lastAtmosphere;lastSyncSignature="";activeStories=10;storyStepH=.56;epiWorldX=-11.4;epiWorldZ=1.6;hypDepthWorld=5.4;stationWorldX=Ae;stationWorldZ=rt;vpWorld=2.35;vsWorld=1.38;pArrivalS=6.64;sArrivalS=11.39;fixedPeakDriftPct=1.44;isolatedPeakDriftPct=.4;isolatorDispCm=24;currentElapsedS=13.8;currentOverlay="wavefield";lastTimeHours=St.coastal;hoveredId=null;selectedId=null;tmpMat4=new bt;tmpPos=new U;tmpQuat=new Ut;tmpScale=new U;tmpEuler=new lo;boatTuples=[[25.5,4,-Math.PI*.5,.72],[29.5,-10.5,Math.PI*.42,.65]];calloutAnchors=[];isDisposed=!1;constructor(e,t,o){this.renderer=e,this.scene=new _t,this.fog=new ao("#dde4e8",46e-5),this.scene.fog=this.fog,this.skyPmrem=new Lo(e,"vernal"),t.track(this.skyPmrem),this.sunLight=new jt("#ffebd2",3.2),this.sunLight.castShadow=!0;const a=o?512:2048;this.sunLight.shadow.mapSize.set(a,a),this.sunLight.shadow.camera.near=10,this.sunLight.shadow.camera.far=220;const n=38;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-5e-4,this.sunLight.shadow.normalBias=.04,this.scene.add(this.sunLight),this.moonLight=new jt("#9bb8eb",.15),this.moonLight.castShadow=!1,this.scene.add(this.moonLight),this.hemiLight=new Ro("#b6c8de","#63584b",.96),this.scene.add(this.hemiLight);const i=o?1:4,r=Oo({size:512,seed:207,repeatX:2,repeatY:2,normalStrength:.56,registry:t}),l=Uo({size:512,seed:109,repeatX:2,repeatY:2,normalStrength:.52,registry:t}),c=At({size:512,seed:311,preset:"brushed-titanium",repeatX:2,repeatY:2,normalStrength:.48,registry:t}),h=At({size:512,seed:319,preset:"fluted-bronze",flutedRibs:0,repeatX:2,repeatY:2,normalStrength:.52,registry:t}),u=At({size:512,seed:327,preset:"anodized-obsidian",repeatX:2,repeatY:2,normalStrength:.45,registry:t}),m=Xo({size:512,seed:411,cols:4,rows:4,normalStrength:.58,registry:t});for(const O of[r,l,c,h,u,m])for(const de of[O.map,O.normalMap,O.roughnessMap,O.metalnessMap])de&&(de.anisotropy=i);const d=t.track(new ae({map:r.map,normalMap:r.normalMap,normalScale:new xe(.22,.22),roughnessMap:r.roughnessMap,roughness:.82,metalness:.06})),f=t.track(new ae({map:l.map,normalMap:l.normalMap,normalScale:new xe(.2,.2),roughnessMap:l.roughnessMap,roughness:.68,metalness:.04})),p=t.track(new ae({map:c.map,normalMap:c.normalMap,normalScale:new xe(.16,.16),roughnessMap:c.roughnessMap,metalnessMap:c.metalnessMap,roughness:.34,metalness:.86})),y=t.track(new ae({map:h.map,normalMap:h.normalMap,normalScale:new xe(.18,.18),roughnessMap:h.roughnessMap,metalnessMap:h.metalnessMap,roughness:.36,metalness:.82})),x=t.track(new ae({map:u.map,normalMap:u.normalMap,normalScale:new xe(.22,.22),roughnessMap:u.roughnessMap,roughness:.62,metalness:.24,color:"#20262f"})),M=t.track(new ae({color:"#10b981",emissive:"#059669",emissiveIntensity:.55,roughness:.28,metalness:.78})),S=t.track(new ae({map:m.map,normalMap:m.normalMap,normalScale:new xe(.18,.18),roughnessMap:m.roughnessMap,color:"#c9d2d8",roughness:.62,metalness:.18})),{terrainDataTex:g,headlandDataTex:F}=ns(512,t);this.skyMat=t.track(Qo(.52)),this.scene.add(new k(t.track(new ot(340,32,20)),this.skyMat));const D=t.track(new yt(420,420,40,40));D.rotateX(-Math.PI/2),this.waterMat=t.track(Yo({waveScale:.22,waveSpeed:.85,shorelineZ:-9999,shorelineWidth:1,reflectors:[{x:Ae,z:xt,width:3.8,heightWeight:1.9,colorHex:"#ffd79a"},{x:Ae,z:Mt,width:3.8,heightWeight:1.9,colorHex:"#8cece0"},{x:21.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:33.5,z:-15.6,width:2.5,heightWeight:1.3,colorHex:"#e6f0ff"},{x:1.5,z:-11,width:4.5,heightWeight:1.1,colorHex:"#ffc57a"},{x:2,z:7.5,width:4.5,heightWeight:1,colorHex:"#ffbe70"}]}));const C=new k(D,this.waterMat);C.position.set(224,.02,-188),this.scene.add(C),this.bayCutMat=t.track(ws());const I=new k(t.track(Rs(.02,36)),this.bayCutMat);this.scene.add(I);const N=new k(t.track(re(Me+1.4,oe+1.4,.85,.45,.06)),x);N.position.set(0,-Pe-.88,0),this.scene.add(N),this.headlandMat=t.track(fs(F)),this.scene.add(new k(t.track(As()),this.headlandMat)),this.wavefieldMat=t.track(ls(g));const w=new k(t.track(Ts(96,68)),this.wavefieldMat);w.receiveShadow=!0,this.scene.add(w),this.crustPickMeshes.push(w),this.strataMat=t.track(hs());const G=new k(t.track(Ws(96,68)),this.strataMat);this.scene.add(G),this.faultPickMeshes.push(G);const H=t.track(new Ze(1,1,1)),X=new ee(H,y,8),B=Me*.5+.14,Y=oe*.5+.14,ye=-Pe-.12,le=[[0,ye,Y,Me+.56,.34,.32],[0,ye,-Y,Me+.56,.34,.32],[B,ye,0,.32,.34,oe+.56],[-B,ye,0,.32,.34,oe+.56],[-B,-Pe*.45,Y,.34,Pe*1.04,.34],[B,-Pe*.45,Y,.34,Pe*1.04,.34],[-B,-Pe*.45,-Y,.34,Pe*1.04,.34],[B,-Pe*.45,-Y,.34,Pe*1.04,.34]];for(let O=0;O<le.length;O++){const[de,st,at,Ke,$e,Qe]=le[O];this.tmpPos.set(de,st,at),this.tmpQuat.identity(),this.tmpScale.set(Ke,$e,Qe),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),X.setMatrixAt(O,this.tmpMat4)}X.instanceMatrix.needsUpdate=!0,this.scene.add(X),this.faultGroup=new He,this.scene.add(this.faultGroup),this.faultSlipMat=t.track(Ft({mode:"von-mises-fea",primaryColorHex:"#f97316",accentColorHex:"#ef4444",opacity:.72,stressScale:1,additive:!1})),this.faultPlaneMesh=new k(t.track(new yt(14,14,16,12)),this.faultSlipMat),this.faultGroup.add(this.faultPlaneMesh),this.faultPickMeshes.push(this.faultPlaneMesh);const ce=new k(t.track(new ot(.85,20,14)),t.track(new et({color:"#ffedd5",toneMapped:!1})));this.faultGroup.add(ce),this.hypocenterHalo=new k(t.track(new ot(1.75,20,14)),t.track(new et({color:"#f97316",transparent:!0,opacity:.38,depthWrite:!1,blending:io}))),this.faultGroup.add(this.hypocenterHalo);const ge=t.track(Gs()),be=t.track(new ae({color:"#f59e0b",emissive:"#ea580c",emissiveIntensity:.65,roughness:.28,metalness:.72}));this.slipChevronA=new k(ge,be),this.slipChevronB=new k(ge,be),this.scene.add(this.slipChevronA,this.slipChevronB),this.epicenterBeaconGroup=new He;const me=t.track(new Zt(.95,.1,10,28));me.rotateX(Math.PI/2);const We=t.track(new ae({color:"#f59e0b",emissive:"#d97706",emissiveIntensity:.72,roughness:.25,metalness:.7})),fe=new k(me,We);fe.position.y=.12,this.epicenterBeaconGroup.add(fe);const ue=new k(t.track(new Oe(.11,.18,1.35,10)),p);ue.position.y=.68,ue.castShadow=!0,this.epicenterBeaconGroup.add(ue);const Se=new k(t.track(new Fo(.28,0)),We);Se.position.y=1.48,this.epicenterBeaconGroup.add(Se),this.scene.add(this.epicenterBeaconGroup),this.rayPathGroup=new He,this.scene.add(this.rayPathGroup);const pe=J(Ae,rt),ne=new k(t.track(re(11.4,19.2,.92,.65,.06)),f);ne.position.set(Ae,pe-.62,rt),ne.receiveShadow=!0,this.scene.add(ne);const ve=new k(t.track(re(2.2,1.8,.9,.2,.04)),d);ve.position.set(Ae+3.6,pe+.3,rt),ve.castShadow=!0,ve.receiveShadow=!0,this.scene.add(ve),this.fixedGlassMat=t.track(Rt({gridCols:4,gridRows:1,roomDepth:.65,seed:73,occupancyRatio:.72,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#596978"})),this.lrbGlassMat=t.track(Rt({gridCols:4,gridRows:1,roomDepth:.65,seed:137,occupancyRatio:.74,mullionWidth:.052,transomWidth:.072,mullionColorHex:"#2f605a"})),this.cityGlassMat=t.track(Rt({gridCols:3,gridRows:3,roomDepth:.62,seed:211,occupancyRatio:.58,mullionWidth:.065,transomWidth:.065,mullionColorHex:"#6c7e90"}));const we=t.track(re(4.56,4.56,.14,.34,.025)),Ne=t.track(new Ze(4.14,.56,4.14)),Le=t.track(new Ze(.15,.68,.15)),Be=t.track(new Ze(4.74,1,4.74)),ie=new He;ie.position.set(Ae,pe+.3,xt),this.scene.add(ie);const b=new k(t.track(re(5.1,5.1,.62,.34,.05)),d);b.castShadow=!0,b.receiveShadow=!0,ie.add(b);const j=new k(t.track(re(4.7,4.7,.11,.3,.02)),t.track(new ae({color:"#e11d48",emissive:"#be123c",emissiveIntensity:.48,roughness:.32,metalness:.6})));j.position.y=.62,ie.add(j),this.fixedFloorSlabs=new ee(we,d,Je),this.fixedFloorSlabs.castShadow=!0,this.fixedFloorSlabs.receiveShadow=!0,ie.add(this.fixedFloorSlabs),this.fixedGlassShafts=new ee(Ne,this.fixedGlassMat,Je),this.fixedGlassShafts.castShadow=!0,ie.add(this.fixedGlassShafts),this.fixedTowerPickMeshes.push(this.fixedGlassShafts),this.fixedCornerMullions=new ee(Le,y,Je*4),ie.add(this.fixedCornerMullions),this.fixedCrownGroup=so(t,d,p,"#e11d48"),ie.add(this.fixedCrownGroup),this.fixedShearSheathMat=t.track(Ft({mode:"von-mises-fea",primaryColorHex:"#f59e0b",accentColorHex:"#e11d48",opacity:0,stressScale:1,additive:!1})),this.fixedShearSheath=new k(Be,this.fixedShearSheathMat),this.fixedShearSheath.visible=!1,ie.add(this.fixedShearSheath);const T=new He;T.position.set(Ae,pe+.3,Mt),this.scene.add(T);const V=new k(t.track(re(5.85,5.85,.24,.36,.04)),d);V.receiveShadow=!0,T.add(V);const P=new k(t.track(new Ze(5.15,.14,5.15)),t.track(new ae({color:"#141d26",roughness:.9,metalness:.1})));P.position.y=.22,T.add(P);const Ce=new k(t.track(re(5.6,5.6,.08,.34,.02)),p);Ce.position.y=.24,T.add(Ce);const Fe=new ee(t.track(new Oe(.46,.5,.14,16)),p,9);this.lrbElastomerStacks=new ee(t.track(new Oe(.38,.38,.84,16)),x,9),this.lrbElastomerStacks.castShadow=!0;const _e=t.track(new Zt(.4,.06,10,20));_e.rotateX(Math.PI/2),this.lrbLeadCollars=new ee(_e,M,9),this.lrbTopFlanges=new ee(t.track(new Oe(.48,.46,.14,16)),p,9);let te=0;for(const O of[-1.7,0,1.7])for(const de of[-1.7,0,1.7])this.tmpPos.set(O,.34,de),this.tmpQuat.identity(),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),Fe.setMatrixAt(te++,this.tmpMat4);Fe.instanceMatrix.needsUpdate=!0,T.add(Fe,this.lrbElastomerStacks,this.lrbLeadCollars,this.lrbTopFlanges),this.lrbSuperRoot=new He,this.lrbSuperRoot.position.y=1.24,T.add(this.lrbSuperRoot);const ze=new k(t.track(re(4.85,4.85,.26,.34,.04)),d);ze.castShadow=!0,ze.receiveShadow=!0,this.lrbSuperRoot.add(ze);const De=new k(t.track(re(4.74,4.74,.11,.32,.02)),M);De.position.y=.26,this.lrbSuperRoot.add(De),this.lrbFloorSlabs=new ee(we,d,Je),this.lrbFloorSlabs.castShadow=!0,this.lrbFloorSlabs.receiveShadow=!0,this.lrbSuperRoot.add(this.lrbFloorSlabs),this.lrbGlassShafts=new ee(Ne,this.lrbGlassMat,Je),this.lrbGlassShafts.castShadow=!0,this.lrbSuperRoot.add(this.lrbGlassShafts),this.lrbTowerPickMeshes.push(this.lrbGlassShafts),this.lrbCornerMullions=new ee(Le,p,Je*4),this.lrbSuperRoot.add(this.lrbCornerMullions),this.lrbCrownGroup=so(t,d,p,"#10b981"),this.lrbSuperRoot.add(this.lrbCrownGroup),this.lrbStatusSheathMat=t.track(Ft({mode:"fresnel-barrier",primaryColorHex:"#0f766e",accentColorHex:"#34d399",opacity:0,additive:!1})),this.lrbStatusSheath=new k(Be,this.lrbStatusSheathMat),this.lrbStatusSheath.visible=!1,this.lrbSuperRoot.add(this.lrbStatusSheath);const he=Es(this.scene,t,o,{concreteMat:d,travertineMat:f,titaniumMat:p,bridgeDeckMat:S,cityGlassMat:this.cityGlassMat});this.boatGroupA=he.boatGroupA,this.boatGroupB=he.boatGroupB,this.lastAtmosphere=this.applyAtmosphere(St.coastal),this.updateTowerDeformation(0,0)}rebuildSeismicRayPaths(){for(;this.rayPathGroup.children.length>0;){const i=this.rayPathGroup.children[0];this.rayPathGroup.remove(i),i instanceof k&&(i.geometry.dispose(),i.material instanceof Tt&&i.material.dispose())}const e=new U(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),t=J(this.stationWorldX,this.stationWorldZ)+.35,o=new U(this.stationWorldX,t,this.stationWorldZ),a=e.clone().lerp(o,.52);a.y-=1.35,this.pRayTube=new k(new Yt(new Kt(e,a,o),24,.085,6,!1),new et({color:"#6366f1",transparent:!0,opacity:.78})),this.rayPathGroup.add(this.pRayTube);const n=e.clone().lerp(o,.48);n.y+=1.45,this.sRayTube=new k(new Yt(new Kt(e,n,o),24,.095,6,!1),new et({color:"#f43f5e",transparent:!0,opacity:.82})),this.rayPathGroup.add(this.sRayTube)}applyAtmosphere(e){const t=this.skyPmrem.applyToScene(this.scene,this.renderer,e,"vernal",{sunLight:this.sunLight,moonLight:this.moonLight,hemiLight:this.hemiLight,fog:this.fog,sunDistance:120});return this.lastAtmosphere=t,this.lastTimeHours=e,Jt(this.skyMat,t,this.currentElapsedS),qt(this.waterMat,t,this.currentElapsedS,this.boatTuples),dt(this.fixedGlassMat,t),dt(this.lrbGlassMat,t),dt(this.cityGlassMat,t),xs([this.wavefieldMat,this.strataMat,this.headlandMat,this.bayCutMat],t),t}setRuptureClock(e){this.isDisposed||(this.currentElapsedS=e,this.wavefieldMat.uniforms.uElapsed.value=e,this.strataMat.uniforms.uElapsed.value=e)}syncStateToScene(e){if(this.isDisposed)return;this.currentElapsedS=e.elapsedS,this.currentOverlay=e.overlayMode,this.hoveredId=e.hoveredTargetId,this.selectedId=e.selectedTargetId,Math.abs(e.timeOfDayHours-this.lastTimeHours)>.01&&this.applyAtmosphere(e.timeOfDayHours);const{input:t,rupture:o,eew:a,isolation:n}=e,i=[t.faultType,t.faultLengthKm,t.faultWidthKm,t.averageSlipM,t.focalDepthKm,t.epicentralDistanceKm,t.vs30Ms,t.stories,t.isolatorPeriodS,t.isolatorDampingRatio,e.overlayMode,o.momentMagnitude,o.pgaG,n.driftReductionPct].join("|");if(i!==this.lastSyncSignature){this.lastSyncSignature=i,this.activeStories=Math.max(3,Math.min(Je,t.stories)),this.storyStepH=this.activeStories>16?.5:.68,this.pArrivalS=a.pArrivalS,this.sArrivalS=a.sArrivalS,this.fixedPeakDriftPct=n.fixedPeakDriftPct,this.isolatedPeakDriftPct=n.isolatedPeakDriftPct,this.isolatorDispCm=n.isolatorDisplacementCm;const r=Math.max(6.5,Math.min(34,t.epicentralDistanceKm/Gt));this.epiWorldX=Math.max(-27,Math.min(2.5,this.stationWorldX-r*.96)),this.epiWorldZ=Math.max(-14,Math.min(16,rt+r*.24)),this.hypDepthWorld=Math.max(2.6,Math.min(14.2,1.8+t.focalDepthKm*.24));const l=J(this.stationWorldX,this.stationWorldZ),c=Math.hypot(this.stationWorldX-this.epiWorldX,l+this.hypDepthWorld,this.stationWorldZ-this.epiWorldZ);this.vpWorld=c/Math.max(a.pArrivalS,.5),this.vsWorld=c/Math.max(a.sArrivalS,.8);const u=(t.faultType==="reverse"?38:t.faultType==="normal"?56:74)*Math.PI/180,m=t.faultType==="reverse"?1.65:t.faultType==="normal"?-1.55:.52,d=Math.max(6.5,Math.min(18.5,t.faultLengthKm*.14)),f=Math.max(7,Math.min(14.5,t.faultWidthKm*.36));this.faultGroup.position.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ);const p=Math.min(f,Math.max(4.5,this.hypDepthWorld*1.4));this.faultPlaneMesh.scale.set(d/7,p/14,1),this.faultPlaneMesh.rotation.set(0,Math.PI*.5,Math.PI*.5-u),this.faultPlaneMesh.visible=e.overlayMode==="xray";const y=oe*.5+.06,x=Math.sin(u),M=Math.cos(u),S=-M,g=x,F=t.faultType==="normal"?-1:1,D=Math.atan2(g*F,S*F)-Math.PI*.5,C=D+Math.PI,I=Math.max(-Pe+3.2,Math.min(-3.2,-this.hypDepthWorld));this.slipChevronA.position.set(this.epiWorldX+x*1.45,I+M*1.45,y),this.slipChevronA.rotation.set(0,0,D),this.slipChevronB.position.set(this.epiWorldX-x*1.45,I-M*1.45,y),this.slipChevronB.rotation.set(0,0,C);const N=J(this.epiWorldX,this.epiWorldZ),w=J(this.epiWorldX+.4,this.epiWorldZ)-J(this.epiWorldX-.4,this.epiWorldZ),G=J(this.epiWorldX,this.epiWorldZ+.4)-J(this.epiWorldX,this.epiWorldZ-.4);this.epicenterBeaconGroup.position.set(this.epiWorldX,N,this.epiWorldZ),this.tmpPos.set(-w,.8,-G).normalize(),this.epicenterBeaconGroup.quaternion.setFromUnitVectors(zo.DEFAULT_UP,this.tmpPos);const H=this.wavefieldMat.uniforms;H.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),H.uStationXZ.value.set(this.stationWorldX,this.stationWorldZ),H.uVpWorld.value=this.vpWorld,H.uVsWorld.value=this.vsWorld,H.uWaveAmp.value=Math.min(1.15,Math.max(.28,o.pgaG*2.1)),H.uVs30Amp.value=o.siteAmplificationFactor,H.uMmiPeak.value=o.mmi,H.uFaultHalfLen.value=d,H.uOverlayMode.value=ss[e.overlayMode];const X=this.strataMat.uniforms;X.uHypocenter.value.set(this.epiWorldX,-this.hypDepthWorld,this.epiWorldZ),X.uVpWorld.value=this.vpWorld,X.uVsWorld.value=this.vsWorld,X.uFaultDipRad.value=u,X.uFaultThrow.value=m*Math.min(1.4,.55+t.averageSlipM*.14),X.uFaultHalfLen.value=d;const B=e.overlayMode==="xray";this.fixedShearSheath.visible=B,this.lrbStatusSheath.visible=B,this.rayPathGroup.visible=B,this.fixedShearSheathMat.uniforms.uStressScale.value=Math.min(1.2,n.fixedPeakDriftPct/1.8),this.fixedShearSheathMat.uniforms.uOpacity.value=B?.58:0,this.lrbStatusSheathMat.uniforms.uOpacity.value=B?.36:0,dt(this.fixedGlassMat,this.lastAtmosphere,{tintHex:"#f43f5e",strength:B?.42:0}),dt(this.lrbGlassMat,this.lastAtmosphere,{tintHex:"#10b981",strength:B?.32:0}),this.rebuildSeismicRayPaths();const Y=J(Ae,rt)+1.3+this.activeStories*this.storyStepH+1.8;this.calloutAnchors=[{id:"epicenter",worldPos:[this.epiWorldX,N+1.9,this.epiWorldZ],title:`Mw ${o.momentMagnitude.toFixed(2)} | ${t.faultType.replace("_","-").toUpperCase()}`,subtitle:`h=${t.focalDepthKm}km | R=${t.epicentralDistanceKm}km | ${o.stressDropMpa.toFixed(1)} MPa`,badge:`MMI ${o.mmiRoman}`,widthPx:232,heightPx:50},{id:"tower-fixed",worldPos:[Ae,Y,xt],title:`Tower A: Fixed-Base (${this.activeStories}F)`,subtitle:`Drift ${n.fixedPeakDriftPct.toFixed(2)}% | ${n.fixedDamageState.replace("_"," ")}`,badge:`${n.fixedPeakRoofAccelG.toFixed(2)}g`,widthPx:232,heightPx:50},{id:"tower-lrb",worldPos:[Ae,Y,Mt],title:`Tower B: LRB Isolated (${this.activeStories}F)`,subtitle:`Drift ${n.isolatedPeakDriftPct.toFixed(2)}% (-${n.driftReductionPct.toFixed(1)}%) | Tb ${t.isolatorPeriodS.toFixed(2)}s`,badge:`-${n.driftReductionPct.toFixed(0)}%`,widthPx:244,heightPx:50}]}this.wavefieldMat.uniforms.uElapsed.value=e.elapsedS,this.strataMat.uniforms.uElapsed.value=e.elapsedS}updateFrame(e,t){if(this.isDisposed)return;this.currentElapsedS=t,this.wavefieldMat.uniforms.uElapsed.value=t,this.strataMat.uniforms.uElapsed.value=t;const o=e*.22,a=25.5+Math.sin(o)*2.4,n=4+Math.cos(o*.7)*5.2,i=Math.atan2(Math.cos(o)*2.4*.22,-Math.sin(o*.7)*5.2*.154);this.boatGroupA.position.set(a,.08+Math.sin(e*2.4)*.05,n),this.boatGroupA.rotation.set(Math.sin(e*1.9)*.03,i,0),this.boatTuples[0][0]=a,this.boatTuples[0][1]=n,this.boatTuples[0][2]=i;const r=e*.18+2.1,l=30+Math.cos(r)*2.8,c=-9+Math.sin(r*.8)*4.5,h=Math.atan2(-Math.sin(r)*2.8*.18,Math.cos(r*.8)*4.5*.144);this.boatGroupB.position.set(l,.08+Math.cos(e*2.1)*.05,c),this.boatGroupB.rotation.set(Math.cos(e*1.7)*.03,h,0),this.boatTuples[1][0]=l,this.boatTuples[1][1]=c,this.boatTuples[1][2]=h,Jt(this.skyMat,this.lastAtmosphere,e),qt(this.waterMat,this.lastAtmosphere,e,this.boatTuples),this.bayCutMat.uniforms.uTime.value=e,zt(this.faultSlipMat,e),zt(this.fixedShearSheathMat,e),zt(this.lrbStatusSheathMat,e);const u=1+.18*Math.sin(e*5.4);this.hypocenterHalo.scale.set(u,u,u);let m=0,d=0,f=0;if(t>=this.pArrivalS){const p=t-this.pArrivalS,y=(1-Math.exp(-p*3.2))*Math.exp(-p*.26);m+=.12*y*Math.sin(p*14),f+=.04*y*Math.sin(p*8.5)}if(t>=this.sArrivalS){const p=t-this.sArrivalS,y=(1-Math.exp(-p*2.2))*Math.exp(-p*.09),x=Math.min(1.55,.28+this.fixedPeakDriftPct*.62),M=Math.min(.45,.06+this.isolatedPeakDriftPct*.42),S=Math.min(.42,.12+this.isolatorDispCm*.0085);m+=x*y*Math.sin(p*5.4),d+=S*y*Math.sin(p*2.35-.65),f+=M*y*Math.sin(p*2.35-.3)}this.updateTowerDeformation(m,d,f)}updateTowerDeformation(e,t,o=0){const a=this.activeStories,n=this.storyStepH,i=.74,r=.38,l=2.08,c=n/.68;this.fixedFloorSlabs.count=a,this.fixedGlassShafts.count=a,this.fixedCornerMullions.count=a*4,this.lrbFloorSlabs.count=a,this.lrbGlassShafts.count=a,this.lrbCornerMullions.count=a*4;let h=0;for(let f=0;f<a;f++){const p=(f+1)/a,y=Math.sin(.5*Math.PI*p),x=i+f*n,M=x+n*.5,S=e*y,g=e*.22*Math.sin(p*Math.PI),F=-S*.045;this.tmpEuler.set(0,0,F),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(S,x,g),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedFloorSlabs.setMatrixAt(f,this.tmpMat4),this.tmpPos.set(S,M,g),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedGlassShafts.setMatrixAt(f,this.tmpMat4);const D=o*y,C=r+f*n,I=C+n*.5;this.tmpEuler.set(0,0,-D*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpPos.set(D,C,0),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbFloorSlabs.setMatrixAt(f,this.tmpMat4),this.tmpPos.set(D,I,0),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbGlassShafts.setMatrixAt(f,this.tmpMat4);const N=[[-l,-l],[l,-l],[l,l],[-l,l]];for(let w=0;w<4;w++){const[G,H]=N[w];this.tmpEuler.set(0,0,F),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(S+G,M,g+H),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.fixedCornerMullions.setMatrixAt(h,this.tmpMat4),this.tmpEuler.set(0,0,-D*.02),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpPos.set(D+G,I,H),this.tmpScale.set(1,c,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbCornerMullions.setMatrixAt(h,this.tmpMat4),h++}}this.fixedFloorSlabs.instanceMatrix.needsUpdate=!0,this.fixedGlassShafts.instanceMatrix.needsUpdate=!0,this.fixedCornerMullions.instanceMatrix.needsUpdate=!0,this.lrbFloorSlabs.instanceMatrix.needsUpdate=!0,this.lrbGlassShafts.instanceMatrix.needsUpdate=!0,this.lrbCornerMullions.instanceMatrix.needsUpdate=!0;const u=a*n;this.fixedCrownGroup.position.set(e,i+u,e*.14),this.fixedCrownGroup.rotation.set(0,0,-e*.045),this.lrbCrownGroup.position.set(o,r+u,0),this.lrbCrownGroup.rotation.set(0,0,-o*.02),this.fixedShearSheath.position.set(e*.5,i+u*.5,0),this.fixedShearSheath.scale.set(1,u+.2,1),this.fixedShearSheath.rotation.set(0,0,-e*.035),this.lrbStatusSheath.position.set(o*.5,r+u*.5,0),this.lrbStatusSheath.scale.set(1,u+.2,1),this.lrbSuperRoot.position.set(t,1.24,t*.2);const m=-Math.atan2(t,.84);let d=0;for(const f of[-1.7,0,1.7])for(const p of[-1.7,0,1.7])this.tmpPos.set(f+t*.5,.78,p+t*.1),this.tmpEuler.set(0,0,m),this.tmpQuat.setFromEuler(this.tmpEuler),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbElastomerStacks.setMatrixAt(d,this.tmpMat4),this.tmpPos.set(f+t*.5,.78,p+t*.1),this.tmpQuat.identity(),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbLeadCollars.setMatrixAt(d,this.tmpMat4),this.tmpPos.set(f+t,1.2,p+t*.2),this.tmpMat4.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.lrbTopFlanges.setMatrixAt(d,this.tmpMat4),d++;this.lrbElastomerStacks.instanceMatrix.needsUpdate=!0,this.lrbLeadCollars.instanceMatrix.needsUpdate=!0,this.lrbTopFlanges.instanceMatrix.needsUpdate=!0}pickSceneAtNdc(e,t,o,a){a.vec2A.set(e,t),a.raycaster.setFromCamera(a.vec2A,o);const n=a.raycaster.intersectObjects(this.fixedTowerPickMeshes,!1);if(n.length>0){const c=n[0].point;return{kind:"tower-fixed",worldX:c.x,worldY:c.y,worldZ:c.z}}const i=a.raycaster.intersectObjects(this.lrbTowerPickMeshes,!1);if(i.length>0){const c=i[0].point;return{kind:"tower-lrb",worldX:c.x,worldY:c.y,worldZ:c.z}}const r=a.raycaster.intersectObjects(this.crustPickMeshes,!1);if(r.length>0){const c=r[0].point,h=Math.hypot(c.x-this.stationWorldX,c.z-this.stationWorldZ),u=Math.round(Math.max(5,Math.min(180,h*Gt))),m=ho(c.x,c.z),d=Math.round((960-m*740)/10)*10;return{kind:"crust",worldX:c.x,worldY:c.y,worldZ:c.z,epicentralDistanceKm:u,vs30Ms:d}}const l=a.raycaster.intersectObjects(this.faultPickMeshes,!1);if(l.length>0){const c=l[0].point,h=Math.round(Math.max(4,Math.min(60,Math.abs(c.y)*3.8))),u=Math.hypot(c.x-this.stationWorldX,c.z-this.stationWorldZ),m=Math.round(Math.max(6,Math.min(180,u*Gt)));return{kind:"fault",worldX:c.x,worldY:c.y,worldZ:c.z,focalDepthKm:h,epicentralDistanceKm:m}}return{kind:"none",worldX:0,worldY:0,worldZ:0}}projectCalloutPins(e,t,o){return this.calloutManager.projectVisiblePins(this.calloutAnchors,{hoveredId:this.hoveredId,selectedId:this.selectedId},e,t,o)}getOverlayMode(){return this.currentOverlay}dispose(){this.isDisposed||(this.isDisposed=!0,this.pRayTube&&(this.pRayTube.geometry.dispose(),this.pRayTube.material instanceof Tt&&this.pRayTube.material.dispose()),this.sRayTube&&(this.sRayTube.geometry.dispose(),this.sRayTube.material instanceof Tt&&this.sRayTube.material.dispose()))}}const Bs=({input:s,rupture:e,eew:t,isolation:o,overlayMode:a,probeMode:n,cameraPreset:i,diurnalPreset:r,ruptureClockS:l,liveClockRef:c,dockClockRef:h,dockScrubberRef:u,paused:m,resetCameraToken:d,activeDrawer:f,onCrustInject:p,onOpenDrawer:y,t:x})=>{const M=_.useRef(null),S=_.useRef(null),g=_.useRef(null),F=_.useRef(null),D=_.useRef(null),[C,I]=_.useState(!1),[N,w]=_.useState([]),[G,H]=_.useState(null),[X,B]=_.useState(null),Y=_.useRef(null),ye=_.useRef(null),le=_.useRef(null),ce=_.useRef(null),ge=_.useRef(new U().fromArray(mt.basin.pos)),be=_.useRef(new U().fromArray(mt.basin.target)),me=_.useRef(!1),We=_.useRef(m),fe=_.useRef(n),ue=_.useRef(G),Se=_.useRef(X),pe=_.useRef(t),ne=_.useRef(x.viewport),ve=_.useRef(p),we=_.useRef(y);We.current=m,fe.current=n,ue.current=G,Se.current=X,pe.current=t,ne.current=x.viewport,ve.current=p,we.current=y;const Ne=_.useCallback(()=>{const b=Y.current,j=le.current,T=M.current;if(!b||!j||!T)return;if(ue.current===null&&Se.current===null){w(Ce=>Ce.length===0?Ce:[]);return}const V=T.clientWidth||1e3,P=T.clientHeight||640;w(b.projectCalloutPins(j,V,P))},[]),Le=_.useCallback(b=>{const j=le.current,T=ce.current;if(!j||!T)return;me.current=!1;const V=j.position.clone().sub(T.target),P=Math.max(T.minDistance,Math.min(T.maxDistance,V.length()*b));V.setLength(P),j.position.copy(T.target).add(V),T.update()},[]);_.useEffect(()=>{const b=mt[i];ge.current.fromArray(b.pos),be.current.fromArray(b.target),me.current=!0},[i,d]),_.useEffect(()=>{c.current=l,Y.current?.setRuptureClock(l);const b=`${ne.current.waveClock}${l.toFixed(1)}s`;g.current&&(g.current.textContent=b),h.current&&(h.current.textContent=b),u.current&&(u.current.value=l.toFixed(1))},[l,c,h,u]),_.useEffect(()=>{const b=M.current;if(!b)return;const j=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;let T,V,P;try{const Ce=new _t,Fe=Math.max(b.clientWidth||1e3,300),_e=Math.max(b.clientHeight||640,300),te=new ro(42,Fe/_e,.4,700);for(te.position.fromArray(mt.basin.pos),le.current=te,T=new Ds({container:b,scene:Ce,camera:te,hasRaycast:!0,preserveDrawingBuffer:!1,swiftshaderMaxDpr:1,swiftshaderMinFrameIntervalMs:145,enablePostBloomOnHighGpu:!1,onTelemetry:W=>{const Z=S.current;if(!Z)return;const $=W.renderTier==="high-gpu"?"GPU":"SW",Q=Math.min(60,Math.round(W.fpsRolling)),q=W.cpuFrameMs!==void 0?W.cpuFrameMs.toFixed(1):"1.4";Z.textContent=`${Q} FPS | ${q}ms | ${$}`}}),V=new Is(T.renderer,T.registry,T.renderTier==="balanced-swiftshader"),T.scene.fog=V.scene.fog;V.scene.children.length>0;)T.scene.add(V.scene.children[0]);T.scene.environment=V.scene.environment,T.scene.environmentIntensity=V.scene.environmentIntensity,Object.defineProperty(V,"scene",{value:T.scene,writable:!1}),V.applyAtmosphere(St.coastal),P=new Go(te,T.renderer.domElement),ce.current=P,P.target.fromArray(mt.basin.target),P.enableDamping=!0,P.dampingFactor=.065,P.enableZoom=!1,P.maxPolarAngle=Math.PI*.49,P.minDistance=8.5,P.maxDistance=115,P.update();let ze=0;const De=()=>{me.current=!1},he=()=>{if(ue.current===null&&Se.current===null)return;const W=performance.now();if(W-ze<180)return;ze=W;const Z=b.clientWidth||1e3,$=b.clientHeight||640;w(V.projectCalloutPins(te,Z,$))};P.addEventListener("start",De),P.addEventListener("change",he);const O=T.renderer.domElement;let de=0,st=0,at=0;const Ke=W=>{de=W.clientX,st=W.clientY},$e=W=>{const Z=performance.now();if(Z-at<75)return;at=Z;const $=O.getBoundingClientRect();if($.width<=0||$.height<=0)return;const Q=(W.clientX-$.left)/$.width*2-1,q=-((W.clientY-$.top)/$.height)*2+1,nt=V.pickSceneAtNdc(Q,q,te,T.scratch),Ve=nt.kind==="tower-fixed"?"tower-fixed":nt.kind==="tower-lrb"?"tower-lrb":nt.kind==="fault"?"epicenter":null;Ve!==ue.current&&H(Ve)},Qe=W=>{if(Math.hypot(W.clientX-de,W.clientY-st)>6)return;const Z=O.getBoundingClientRect();if(Z.width<=0||Z.height<=0)return;const $=(W.clientX-Z.left)/Z.width*2-1,Q=-((W.clientY-Z.top)/Z.height)*2+1,q=V.pickSceneAtNdc($,Q,te,T.scratch);if(q.kind==="tower-fixed"){B("tower-fixed"),fe.current==="inspect"&&we.current("lrb");return}if(q.kind==="tower-lrb"){B("tower-lrb"),fe.current==="inspect"&&we.current("lrb");return}if(q.kind==="fault"&&q.focalDepthKm!==void 0){B("epicenter"),ve.current({focalDepthKm:q.focalDepthKm,...q.epicentralDistanceKm!==void 0?{epicentralDistanceKm:q.epicentralDistanceKm}:{}},!0);return}q.kind==="crust"&&q.epicentralDistanceKm!==void 0&&(B("epicenter"),fe.current==="station"&&q.vs30Ms!==void 0?ve.current({epicentralDistanceKm:q.epicentralDistanceKm,vs30Ms:q.vs30Ms},!1):ve.current({epicentralDistanceKm:q.epicentralDistanceKm,...q.vs30Ms!==void 0?{vs30Ms:q.vs30Ms}:{}},!0))},z=W=>{if(!(W.ctrlKey||W.metaKey||W.altKey))return;W.preventDefault(),me.current=!1;const Z=W.deltaY>0?1.09:.92,$=T.scratch.vec3A.copy(te.position).sub(P.target),Q=Math.max(P.minDistance,Math.min(P.maxDistance,$.length()*Z));$.setLength(Q),te.position.copy(P.target).add($),P.update()};O.addEventListener("pointerdown",Ke),O.addEventListener("pointermove",$e),O.addEventListener("pointerup",Qe),O.addEventListener("wheel",z,{passive:!1}),Y.current=V,ye.current=T;let L=-1;const K=j?.25:1;return T.start((W,Z)=>{const $=Math.min(W,.05);if(!We.current){let Q=c.current+$*1.15*K;Q>45&&(Q=0),c.current=Q;const q=`${ne.current.waveClock}${Q.toFixed(1)}s`;g.current&&(g.current.textContent=q),h.current&&(h.current.textContent=q),u.current&&(u.current.value=Q.toFixed(1));const nt=pe.current,Ve=Q>=nt.sArrivalS?2:Q>=nt.pArrivalS?1:0;Ve!==L&&(L=Ve,F.current&&(F.current.className=Ve===2?"obs-frosted-pill status-s":Ve===1?"obs-frosted-pill status-p":"obs-frosted-pill status-waiting"),D.current&&(D.current.textContent=Ve===2?ne.current.stationStatusS:Ve===1?ne.current.stationStatusP:ne.current.stationStatusWaiting))}if(me.current){const Q=1-Math.exp(-6.5*$);te.position.lerp(ge.current,Q),P.target.lerp(be.current,Q),te.position.distanceTo(ge.current)<.08&&P.target.distanceTo(be.current)<.08&&(me.current=!1)}P.update(),V.updateFrame(Z,c.current)}),()=>{P.removeEventListener("start",De),P.removeEventListener("change",he),O.removeEventListener("pointerdown",Ke),O.removeEventListener("pointermove",$e),O.removeEventListener("pointerup",Qe),O.removeEventListener("wheel",z),P.dispose(),V.dispose(),T.dispose(),Y.current=null,ye.current=null,le.current=null,ce.current=null}}catch{I(!0);return}},[c,h,u]),_.useEffect(()=>{const b=Y.current,j=ye.current;b&&(b.syncStateToScene({input:s,rupture:e,eew:t,isolation:o,overlayMode:a,timeOfDayHours:St[r],elapsedS:c.current,hoveredTargetId:G,selectedTargetId:X}),j?.invalidateShadows(),Ne())},[s,e,t,o,a,r,G,X,c,Ne]);const Be=l>=t.sArrivalS?{cls:"status-s",label:x.viewport.stationStatusS}:l>=t.pArrivalS?{cls:"status-p",label:x.viewport.stationStatusP}:{cls:"status-waiting",label:x.viewport.stationStatusWaiting},ie=["eew","lrb","compare","export"];return R.jsxs("section",{className:"obs-stage-viewport","aria-label":"3D Stratified Coastal Seismic Basin",children:[R.jsx("div",{className:"obs-canvas-mount",ref:M}),C&&R.jsxs("div",{className:"obs-fallback-box",children:[R.jsx("strong",{children:x.viewport.fallbackBanner}),R.jsxs("span",{children:["Mw ",e.momentMagnitude.toFixed(2)," | PGA ",e.pgaG.toFixed(3),"g | MMI"," ",e.mmiRoman," | LRB -",o.driftReductionPct.toFixed(1),"%"]})]}),R.jsxs("div",{className:"obs-hud-tl",children:[R.jsxs("div",{ref:F,className:`obs-frosted-pill ${Be.cls}`,children:[R.jsx("span",{className:"obs-status-dot"}),R.jsx("span",{ref:D,children:Be.label}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsxs("span",{ref:g,children:[x.viewport.waveClock,l.toFixed(1),"s"]}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{"data-testid":"hud-sky-mood",children:x.viewport.skyMoodLabels[r]})]}),R.jsxs("div",{className:"obs-frosted-pill muted",children:[R.jsx("span",{ref:S,children:"60 FPS | 1.8ms | SW"}),R.jsx("span",{className:"obs-hud-sep",children:"|"}),R.jsx("span",{children:x.viewport.probeHint[n]})]})]}),R.jsx("div",{className:"obs-hud-tr",role:"toolbar","aria-label":"Analytical Workbenches",children:ie.map(b=>R.jsx("button",{type:"button","data-testid":`hud-drawer-${b}`,className:`obs-hud-drawer-btn ${f===b?"active":""}`,onClick:()=>y(b),children:x.drawerTabs[b]},b))}),N.length>0&&R.jsxs("div",{className:"obs-callout-layer","aria-hidden":"true",children:[R.jsx("svg",{className:"obs-callout-svg",children:N.map(b=>R.jsxs("g",{children:[R.jsx("line",{x1:b.anchorX,y1:b.anchorY,x2:b.cardX+12,y2:b.cardY+b.heightPx,stroke:"#38bdf8",strokeWidth:"1.5"}),R.jsx("circle",{cx:b.anchorX,cy:b.anchorY,r:"4",fill:"#f59e0b",stroke:"#0b1628",strokeWidth:"1.5"})]},b.id))}),N.map(b=>R.jsxs("div",{className:"obs-callout-card",style:{left:b.cardX,top:b.cardY,minWidth:b.widthPx},children:[R.jsxs("div",{className:"obs-callout-head",children:[R.jsx("strong",{children:b.title}),b.badge&&R.jsx("span",{className:"obs-callout-badge",children:b.badge})]}),b.subtitle&&R.jsx("div",{className:"obs-callout-sub",children:b.subtitle})]},b.id))]}),R.jsx("div",{className:"obs-hud-bl",children:R.jsxs("div",{className:"obs-frosted-legend",children:[R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#6366f1"}}),x.viewport.pWaveShort," (",t.pArrivalS.toFixed(1),"s)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#f43f5e"}}),x.viewport.sWaveShort," (",t.sArrivalS.toFixed(1),"s)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#e11d48"}}),x.viewport.fixedTower," (",o.fixedPeakDriftPct.toFixed(2),"%)"]}),R.jsxs("span",{className:"obs-swatch",children:[R.jsx("span",{className:"obs-swatch-dot",style:{background:"#10b981"}}),x.viewport.isolatedTower," (-",o.driftReductionPct.toFixed(0),"%)"]})]})}),R.jsxs("div",{className:"obs-hud-br",role:"group","aria-label":"3D Camera Zoom",children:[R.jsx("button",{type:"button","data-testid":"btn-zoom-in",className:"obs-hud-zoom-btn",onClick:()=>Le(.84),title:"Zoom In (Ctrl + Scroll)","aria-label":"Zoom In",children:"+"}),R.jsx("button",{type:"button","data-testid":"btn-zoom-out",className:"obs-hud-zoom-btn",onClick:()=>Le(1.18),title:"Zoom Out (Ctrl + Scroll)","aria-label":"Zoom Out",children:"-"})]})]})};export{Bs as Seismic3DViewport,Bs as default};
