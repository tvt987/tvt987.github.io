var co=Object.defineProperty;var ho=(s,e,t)=>e in s?co(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var d=(s,e,t)=>ho(s,typeof e!="symbol"?e+"":e,t);import{r as ie,j as P}from"./vendor-react-CEfoZQ0_.js";import{P as uo,F as Vt,S as Bt,a as be,b as re,C as W,B as Xe,M as R,c as _t,d as rt,D as Fe,T as $e,e as Ut,R as jt,U as $t,f as wt,L as Yt,g as Xt,h as gt,N as lt,V as O,A as yt,i as Ze,j as We,W as mo,k as fo,l as po,m as vo,n as Zt,o as wo,p as Kt,q as go,r as yo,s as qt,Q as Jt,t as St,u as I,E as Mo,v as bo,w as xo,O as So,x as Co,I as Te,y as Do,z as Qt,G as ye,H as To,J as Po,K as Ct,X as ko,Y as he,Z as oe,_ as Ro,$ as Ye,a0 as fe,a1 as ht,a2 as Dt,a3 as Ao,a4 as Io,a5 as ut,a6 as eo,a7 as to,a8 as Ho,a9 as Go,aa as xe}from"./vendor-three-3yg4rdOH.js";const dt={dawnToNoon:8.5,noonToGolden:15.25,goldenToNight:18.75},Lo={dawn:6,noon:12.5,golden:17.25,night:20.5},Fo={vernal:0,summer:21.5,autumnal:-2,winter:-21.5};function y(s){const e=s.replace("#",""),t=parseInt(e,16);return{r:(t>>16&255)/255,g:(t>>8&255)/255,b:(t&255)/255}}function pe(s){const e=Math.round(ue(s.r)*255),t=Math.round(ue(s.g)*255),o=Math.round(ue(s.b)*255);return`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${o.toString(16).padStart(2,"0")}`}function ue(s){return s<0?0:s>1?1:s}function oo(s){const e=ue(s);return e*e*(3-2*e)}function He(s,e,t){return s+(e-s)*t}function Me(s,e,t){return{r:s.r+(e.r-s.r)*t,g:s.g+(e.g-s.g)*t,b:s.b+(e.b-s.b)*t}}function ee(s,e,t){return e===s?t<s?0:1:oo((t-s)/(e-s))}const Ce=[{hour:4.5,zenith:y("#070d1c"),midSky:y("#0f1a33"),horizon:y("#1c2a48"),sun:y("#6c84b8"),ambientSky:y("#1a2a4c"),ambientGround:y("#111622"),cloudTint:y("#243352"),waterDeep:y("#06101f"),waterShallow:y("#112238"),sunIntensity:.12,hemiIntensity:.36,envIntensity:.72,exposure:.94,fogDensity:72e-5},{hour:6,zenith:y("#223868"),midSky:y("#676898"),horizon:y("#f0a173"),sun:y("#ffbe88"),ambientSky:y("#95a3cb"),ambientGround:y("#473b36"),cloudTint:y("#f6c3a4"),waterDeep:y("#11263d"),waterShallow:y("#24475e"),sunIntensity:2.15,hemiIntensity:.78,envIntensity:.92,exposure:1.04,fogDensity:58e-5},{hour:8.5,zenith:y("#1f5aa8"),midSky:y("#5d96d6"),horizon:y("#c8dff2"),sun:y("#fff0d6"),ambientSky:y("#a6c9ee"),ambientGround:y("#59564e"),cloudTint:y("#f6f8fc"),waterDeep:y("#0e3252"),waterShallow:y("#1f5c78"),sunIntensity:3.05,hemiIntensity:.96,envIntensity:1.02,exposure:1.06,fogDensity:44e-5},{hour:12.5,zenith:y("#1450a3"),midSky:y("#4c8fd8"),horizon:y("#c9e4f7"),sun:y("#fff9ee"),ambientSky:y("#b8d7f5"),ambientGround:y("#68645a"),cloudTint:y("#ffffff"),waterDeep:y("#0c385a"),waterShallow:y("#1c6985"),sunIntensity:3.55,hemiIntensity:1.08,envIntensity:1.12,exposure:1.05,fogDensity:38e-5},{hour:15.25,zenith:y("#1d5299"),midSky:y("#6491c4"),horizon:y("#e7cfb4"),sun:y("#ffe2b5"),ambientSky:y("#b6c8de"),ambientGround:y("#63584b"),cloudTint:y("#fff0dc"),waterDeep:y("#0e314d"),waterShallow:y("#245a73"),sunIntensity:3.15,hemiIntensity:.96,envIntensity:1.04,exposure:1.08,fogDensity:46e-5},{hour:17.25,zenith:y("#23345e"),midSky:y("#7d566d"),horizon:y("#f39c55"),sun:y("#ffb464"),ambientSky:y("#c49888"),ambientGround:y("#503d32"),cloudTint:y("#ffc184"),waterDeep:y("#10243b"),waterShallow:y("#2b495f"),sunIntensity:2.95,hemiIntensity:.84,envIntensity:.98,exposure:1.12,fogDensity:54e-5},{hour:18.75,zenith:y("#0d1936"),midSky:y("#21315c"),horizon:y("#6f4f5c"),sun:y("#d87b56"),ambientSky:y("#465a8a"),ambientGround:y("#222129"),cloudTint:y("#7d5e72"),waterDeep:y("#091529"),waterShallow:y("#162c47"),sunIntensity:.68,hemiIntensity:.56,envIntensity:.82,exposure:1.04,fogDensity:66e-5},{hour:20.5,zenith:y("#050a18"),midSky:y("#0c1730"),horizon:y("#202f4d"),sun:y("#7b96cc"),ambientSky:y("#263a66"),ambientGround:y("#141720"),cloudTint:y("#223254"),waterDeep:y("#040c1a"),waterShallow:y("#0d1e36"),sunIntensity:.24,hemiIntensity:.44,envIntensity:.72,exposure:.98,fogDensity:74e-5},{hour:24,zenith:y("#050916"),midSky:y("#0a142a"),horizon:y("#192742"),sun:y("#6d88bf"),ambientSky:y("#1f3159"),ambientGround:y("#10131c"),cloudTint:y("#1d2c4a"),waterDeep:y("#040b17"),waterShallow:y("#0b1b30"),sunIntensity:.18,hemiIntensity:.38,envIntensity:.68,exposure:.95,fogDensity:76e-5}];function zo(s){return s<dt.dawnToNoon?s<4.75?"night":"dawn":s<dt.noonToGolden?"noon":s<dt.goldenToNight?"golden":"night"}function Tt(s,e="vernal",t=10.77){const o=(s%24+24)%24;let i=Ce[0],a=Ce[Ce.length-1];for(let se=0;se<Ce.length-1;se++){const de=Ce[se],Se=Ce[se+1];if(o>=de.hour&&o<=Se.hour){i=de,a=Se;break}}const r=Math.max(a.hour-i.hour,1e-4),n=o<Ce[0].hour?0:oo((o-i.hour)/r),l=Fo[e]*Math.PI/180,c=t*Math.PI/180,u=(o-12.15)*15*Math.PI/180,h=Math.sin(c)*Math.sin(l)+Math.cos(c)*Math.cos(l)*Math.cos(u),v=Math.max(-1,Math.min(1,h)),m=Math.asin(v),f=m*180/Math.PI,p=Math.max(Math.cos(m),1e-4),w=Math.max(-1,Math.min(1,(Math.sin(l)-Math.sin(c)*v)/(Math.cos(c)*p)));let b=Math.acos(w)*180/Math.PI;u>0&&(b=360-b);const S=b*Math.PI/180,M=Math.max(m,-12*Math.PI/180),x=Math.cos(M)*Math.sin(S),C=Math.sin(M),H=-Math.cos(M)*Math.cos(S),D=Math.hypot(x,C,H)||1,$=[x/D,C/D,H/D],U=S+Math.PI*.78,g=34*Math.PI/180,F=Math.cos(g)*Math.sin(U),E=Math.sin(g),V=-Math.cos(g)*Math.cos(U),B=Math.hypot(F,E,V)||1,Y=[F/B,E/B,V/B],K=ue((f+4)/72),J=ee(5.2,6.1,o)*(1-ee(6.8,8.2,o)),Q=ee(15.6,17.2,o)*(1-ee(17.7,18.8,o)),j=ue(Math.max(J,Q)),T=ee(4.7,5.4,o)*(1-ee(5.7,6.4,o)),L=ee(17.9,18.65,o)*(1-ee(19.1,20.1,o)),k=ue(Math.max(T,L)),G=ue(Math.max(1-ee(5.1,6.2,o),ee(18,19.6,o))),A=ue(Math.max(1-ee(5.8,7.2,o),.18+.82*ee(16.2,18.9,o))),N=ue(Math.max(1-ee(4.8,5.7,o),ee(18.6,20.2,o))),Z=ue(Math.max(1-ee(5,6.1,o),ee(17.6,19.5,o))),q=Me(i.zenith,a.zenith,n),X=Me(i.midSky,a.midSky,n),le=Me(i.horizon,a.horizon,n),ce=Me(i.sun,a.sun,n),Re=Me(i.ambientSky,a.ambientSky,n),Ae=Me(i.ambientGround,a.ambientGround,n),ze=Me(i.cloudTint,a.cloudTint,n),Ee=Me(i.waterDeep,a.waterDeep,n),Ne=Me(i.waterShallow,a.waterShallow,n),Ke=e==="summer"?.03:e==="winter"?-.03:0,qe=He(i.envIntensity,a.envIntensity,n)+Ke,Je=Math.max(.65,Math.min(1.15,qe)),Ie=He(i.sunIntensity,a.sunIntensity,n),Qe=He(.05,.72,G),z=He(i.hemiIntensity,a.hemiIntensity,n),ge=He(i.exposure,a.exposure,n),ae=He(i.fogDensity,a.fogDensity,n),te=.55+.65*j+.35*G;return{hours:o,season:e,activeKeyframe:zo(o),sunElevationDeg:f,sunAzimuthDeg:b,sunDirection:$,moonDirection:Y,sunAltitudeFactor:K,goldenFactor:j,blueHourFactor:k,nightFactor:G,interiorWarmthFactor:A,starVisibility:N,cityGlowIntensity:Z,sunIntensity:Ie,moonIntensity:Qe,hemiIntensity:z,envIntensity:Je,exposure:ge,fogDensity:ae,specularGlitterStrength:te,zenithColorHex:pe(q),midSkyColorHex:pe(X),horizonColorHex:pe(le),fogColorHex:pe(le),sunColorHex:pe(ce),moonColorHex:"#9bb8eb",ambientSkyHex:pe(Re),ambientGroundHex:pe(Ae),cloudTintHex:pe(ze),cityGlowColorHex:"#ff9d52",waterDeepHex:pe(Ee),waterShallowHex:pe(Ne)}}function Eo(s,e,t,o,i,a=.035){const r=new Bt,n=[],l=new be(48,16,10),c=new re({side:Xe,depthWrite:!1,uniforms:{uZenith:{value:new W(e)},uHorizon:{value:new W(t)},uGround:{value:new W(o)}},vertexShader:`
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
    `}),u=new R(l,c);r.add(u),n.push(l,c);const h=new _t(1,1);n.push(h);for(const m of i){const f=new W(m.colorHex).multiplyScalar(m.intensity),p=new rt({color:f,side:Fe,toneMapped:!1}),w=new R(h,p);w.position.set(m.position[0],m.position[1],m.position[2]),w.scale.set(m.size[0],m.size[1],1),w.lookAt(m.lookAt[0],m.lookAt[1],m.lookAt[2]),r.add(w),n.push(p)}const v=s.fromScene(r,a);for(const m of n)m.dispose();return v}class No{constructor(e,t="vernal"){d(this,"renderer");d(this,"season");d(this,"targets",{});d(this,"lastKeyframe",null);d(this,"lastShadowHours",null);d(this,"lastShadowSeason",null);d(this,"isDisposed",!1);this.renderer=e,this.season=t}ensureKeyframe(e){const t=this.targets[e];if(t)return t;const o=new uo(this.renderer);o.compileEquirectangularShader();const i=this.bakeKeyframe(o,e,this.season);return o.dispose(),this.targets[e]=i,i}bakeKeyframe(e,t,o){const i=Tt(Lo[t],o),[a,r,n]=i.sunDirection,l=[a*24,Math.max(r*24,3.2),n*24],c=[];if(t==="night"){const[u,h,v]=i.moonDirection;c.push({position:[u*24,h*24,v*24],lookAt:[0,0,0],size:[7.5,7.5],colorHex:"#a8c6ff",intensity:3.4},{position:[-18,2.2,-16],lookAt:[0,2,0],size:[26,4.2],colorHex:"#ffab5e",intensity:1.55},{position:[18,2.4,-14],lookAt:[0,2,0],size:[22,3.6],colorHex:"#4f9eff",intensity:1.15},{position:[0,22,0],lookAt:[0,0,0],size:[18,18],colorHex:"#182b54",intensity:.9})}else t==="golden"?c.push({position:l,lookAt:[0,0,0],size:[11,11],colorHex:"#ffba6b",intensity:5.2},{position:[l[0]*.9,3,l[2]*.9],lookAt:[0,2,0],size:[30,8],colorHex:"#f5924d",intensity:1.85},{position:[-l[0],11,-l[2]],lookAt:[0,0,0],size:[22,12],colorHex:"#6a82bd",intensity:1.15}):t==="dawn"?c.push({position:l,lookAt:[0,0,0],size:[10,10],colorHex:"#ffc794",intensity:4.4},{position:[l[0]*.85,3.2,l[2]*.85],lookAt:[0,2,0],size:[28,7.5],colorHex:"#f0a67d",intensity:1.65},{position:[-l[0],12,-l[2]],lookAt:[0,0,0],size:[20,12],colorHex:"#7e97d1",intensity:1.1}):c.push({position:l,lookAt:[0,0,0],size:[10,10],colorHex:"#fff9eb",intensity:4.9},{position:[0,24,0],lookAt:[0,0,0],size:[26,26],colorHex:"#b8dbfa",intensity:1.35},{position:[20,6,12],lookAt:[0,2,0],size:[24,8],colorHex:"#e6f1fa",intensity:1.1});return Eo(e,i.zenithColorHex,i.horizonColorHex,i.ambientGroundHex,c,.032)}getKeyframeTexture(e){return this.ensureKeyframe(e).texture}applyToScene(e,t,o,i="vernal",a){const r=Tt(o,i);if(!this.isDisposed&&this.lastKeyframe!==r.activeKeyframe&&(e.environment=this.ensureKeyframe(r.activeKeyframe).texture,this.lastKeyframe=r.activeKeyframe),e.environmentIntensity=r.envIntensity,t.toneMappingExposure=r.exposure,a){const n=a.sunDistance??180;if(a.sunLight){const[l,c,u]=r.sunDirection;a.sunLight.position.set(l*n,Math.max(c*n,12),u*n),a.sunLight.color.set(r.sunColorHex),a.sunLight.intensity=r.sunIntensity,!t.shadowMap.autoUpdate&&(this.lastShadowHours===null||Math.abs(this.lastShadowHours-o)>.001||this.lastShadowSeason!==i)&&(t.shadowMap.needsUpdate=!0,this.lastShadowHours=o,this.lastShadowSeason=i)}if(a.moonLight){const[l,c,u]=r.moonDirection;a.moonLight.position.set(l*n,c*n,u*n),a.moonLight.color.set(r.moonColorHex),a.moonLight.intensity=r.moonIntensity}a.hemiLight&&(a.hemiLight.color.set(r.ambientSkyHex),a.hemiLight.groundColor.set(r.ambientGroundHex),a.hemiLight.intensity=r.hemiIntensity),a.fog&&(a.fog.color.set(r.fogColorHex),a.fog instanceof Vt&&(a.fog.density=r.fogDensity))}return r}dispose(){this.isDisposed||(this.isDisposed=!0,this.targets.dawn?.dispose(),this.targets.noon?.dispose(),this.targets.golden?.dispose(),this.targets.night?.dispose())}}class Wo{constructor(){d(this,"resources",new Set);d(this,"trackedTextures",0)}track(e){return this.resources.has(e)||(this.resources.add(e),e instanceof $e&&(this.trackedTextures+=1)),e}trackMany(e){for(const t of e)this.track(t)}get count(){return this.resources.size}get textureCount(){return this.trackedTextures}disposeAll(){for(const e of this.resources)e.dispose();this.resources.clear(),this.trackedTextures=0}}function Pe(s,e,t,o){const i=(s%t+t)%t,a=(e%t+t)%t;let r=i*374761393+a*668265263+o*1442695041|0;return r=(r^r>>>13)*1274126177|0,r=r^r>>>16,(r>>>0)/4294967295}function Pt(s){return s*s*s*(s*(s*6-15)+10)}function so(s,e,t,o){const i=Math.max(1,Math.round(t)),a=s*i,r=e*i,n=Math.floor(a),l=Math.floor(r),c=Pt(a-n),u=Pt(r-l),h=Pe(n,l,i,o),v=Pe(n+1,l,i,o),m=Pe(n,l+1,i,o),f=Pe(n+1,l+1,i,o),p=h+(v-h)*c,w=m+(f-m)*c;return p+(w-p)*u}function Le(s,e,t,o,i,a=.5){let r=0,n=.5,l=0,c=t;for(let u=0;u<o;u++)r+=n*so(s,e,c,i+u*97),l+=n,c*=2,n*=a;return l>0?r/l:0}function _(s){const e=Math.round(s*255);return e<0?0:e>255?255:e}function ke(s){return s<0?0:s>1?1:s}function mt(s,e,t){return s+(e-s)*t}function we(s){return new Uint8Array(new ArrayBuffer(s*s*4))}function Oo(s,e,t){const o=we(e),i=e-1,a=(e&i)===0,r=(n,l)=>{const c=a?n&i:(n%e+e)%e,u=a?l&i:(l%e+e)%e;return s[u*e+c]};for(let n=0;n<e;n++)for(let l=0;l<e;l++){const c=r(l-1,n-1),u=r(l,n-1),h=r(l+1,n-1),v=r(l-1,n),m=r(l+1,n),f=r(l-1,n+1),p=r(l,n+1),w=r(l+1,n+1),b=(h+2*m+w-(c+2*v+f))*t,S=(f+2*p+w-(c+2*u+h))*t,M=-b,x=-S,C=1,H=1/Math.hypot(M,x,C),D=(n*e+l)*4;o[D]=_(M*H*.5+.5),o[D+1]=_(x*H*.5+.5),o[D+2]=_(C*H*.5+.5),o[D+3]=255}return o}function Oe(s,e,t,o,i){const a=new Ut(s,e,e,jt,$t);return a.colorSpace=t,a.wrapS=wt,a.wrapT=wt,a.repeat.set(o,i),a.magFilter=Yt,a.minFilter=Xt,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function Mt(s,e,t,o,i,a,r,n,l=!1){const c=a.repeatX??1,u=a.repeatY??1,h=a.normalStrength??2.4,v=Oo(o,e,h),m=Oe(t,e,gt,c,u),f=Oe(v,e,lt,c,u),p=Oe(i,e,lt,c,u),w=r?Oe(r,e,lt,c,u):void 0,b=n?Oe(n,e,gt,c,u):void 0,S=[m,f,p];w&&S.push(w),b&&S.push(b),a.registry&&a.registry.trackMany(S);const M={id:s,size:e,map:m,normalMap:f,roughnessMap:p,metalnessMap:w,emissiveMap:b,heightData:l?o:void 0,setRepeat(x,C){for(const H of S)H.repeat.set(x,C);return M},dispose(){for(const x of S)x.dispose()}};return M}function Vo(s={}){const e=s.size??512,t=s.seed??202,o=we(e),i=we(e),a=new Float32Array(e*e),r=8;for(let n=0;n<e;n++){const l=n/e,c=Math.floor(l*r),u=l*r%1,h=Pe(c,3,64,t)*.08-.04,v=u<.025||u>.975?1:0;for(let m=0;m<e;m++){const f=m/e,p=Le(f,l,12,5,t+11,.55),w=Le(f,l,3,3,t+47,.5),b=Le(f*.5,l*4,8,3,t+89+c*7,.5),S=(f*2+.25)%1-.5,M=(l*4+.5)%1-.5,x=Math.hypot(S,M*.5),C=x<.032?1-x/.032:0,H=.52+h+(w-.5)*.14+(p-.5)*.12,D=ke(H-v*.14-C*.22),$=ke(.55+(p-.5)*.24+(b-.5)*.1-v*.35-C*.55),U=ke(.68+(1-p)*.2+v*.12),g=(n*e+m)*4;o[g]=_(D*.99),o[g+1]=_(D*.98),o[g+2]=_(D*.95),o[g+3]=255;const F=_(U);i[g]=F,i[g+1]=F,i[g+2]=F,i[g+3]=255,a[n*e+m]=$}}return Mt("architectural-concrete",e,o,a,i,{normalStrength:2.6,...s})}function kt(s={}){const e=s.size??512,t=s.seed??303,o=s.preset??"fluted-bronze",i=s.flutedRibs??(o==="fluted-bronze"?24:0),r={"fluted-bronze":{base:[.62,.47,.31],metal:.92,roughBase:.28},"champagne-gold":{base:[.84,.72,.52],metal:.95,roughBase:.22},"brushed-titanium":{base:[.68,.71,.74],metal:.94,roughBase:.24},"anodized-obsidian":{base:[.16,.18,.22],metal:.86,roughBase:.31}}[o],n=we(e),l=we(e),c=we(e),u=new Float32Array(e*e);for(let h=0;h<e;h++){const v=h/e;for(let m=0;m<e;m++){const f=m/e,p=Le(f*12,v*.35,8,4,t,.52),w=so(f*48,v*1.5,4,t+41),b=i>0?.5+.5*Math.cos(f*i*Math.PI*2):.5,S=Le(f,v,4,3,t+83,.5),M=.86+p*.18+(b-.5)*.14-(1-S)*.06,x=(h*e+m)*4;n[x]=_(r.base[0]*M),n[x+1]=_(r.base[1]*M),n[x+2]=_(r.base[2]*M),n[x+3]=255;const C=ke(r.roughBase+(p-.5)*.14+(w-.5)*.08+(1-b)*.08),H=_(C);l[x]=H,l[x+1]=H,l[x+2]=H,l[x+3]=255;const D=_(ke(r.metal-(1-S)*.08));c[x]=D,c[x+1]=D,c[x+2]=D,c[x+3]=255,u[h*e+m]=ke(.45+b*.42+(p-.5)*.14)}}return Mt(`brushed-metal-${o}`,e,n,u,l,{normalStrength:i>0?3.2:1.6,...s},c)}function Bo(s={}){const e=s.size??512,t=s.seed??404,o=s.cols??4,i=s.rows??4,a=s.includeEmissive??!0,r=we(e),n=we(e),l=we(e),c=a?we(e):void 0,u=new Float32Array(e*e);for(let h=0;h<e;h++){const v=h/e,m=Math.floor(v*i),f=v*i%1;for(let p=0;p<e;p++){const w=p/e,b=Math.floor(w*o),S=w*o%1,M=S<.055||S>.945,x=f<.045||f>.955,C=f<.2,H=M||x,D=Le(w,v,6,3,t+19,.45),U=Pe(b,m,Math.max(o,i),t+61)>.36?1:0,g=(h*e+p)*4;if(H){r[g]=_(.16),r[g+1]=_(.14),r[g+2]=_(.12),r[g+3]=255;const F=_(.32);n[g]=F,n[g+1]=F,n[g+2]=F,n[g+3]=255;const E=_(.88);l[g]=E,l[g+1]=E,l[g+2]=E,l[g+3]=255,u[h*e+p]=.88}else if(C){r[g]=_(.18+D*.05),r[g+1]=_(.22+D*.05),r[g+2]=_(.26+D*.05),r[g+3]=255;const F=_(.24);n[g]=F,n[g+1]=F,n[g+2]=F,n[g+3]=255;const E=_(.45);l[g]=E,l[g+1]=E,l[g+2]=E,l[g+3]=255,u[h*e+p]=.56}else{r[g]=_(.11+D*.04),r[g+1]=_(.18+D*.05),r[g+2]=_(.24+D*.06),r[g+3]=255;const F=_(.06+D*.04);n[g]=F,n[g+1]=F,n[g+2]=F,n[g+3]=255;const E=_(.15);if(l[g]=E,l[g+1]=E,l[g+2]=E,l[g+3]=255,u[h*e+p]=.25+D*.04,c&&U){const V=ke(.4+.6*((f-.2)/.75)),B=Pe(b+7,m+3,32,t+97);c[g]=_(mt(.95,1,B)*V*.85),c[g+1]=_(mt(.68,.86,B)*V*.85),c[g+2]=_(mt(.38,.65,B)*V*.85),c[g+3]=255}}c&&(H||C||!U)&&(c[g]=0,c[g+1]=0,c[g+2]=0,c[g+3]=255)}}return Mt("curtain-wall-mullion",e,r,u,n,{normalStrength:3.4,...s},l,c)}const _o=`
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
`,Uo=`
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
`;function jo(s={}){const e=[],t=[],o=s.reflectors??[];for(let r=0;r<12;r++){const n=o[r];n?(e.push(new We(n.x,n.z,n.width,n.heightWeight)),t.push(new W(n.colorHex))):(e.push(new We(0,0,1,0)),t.push(new W(0)))}const i=[new We(0,0,0,0),new We(0,0,0,0),new We(0,0,0,0)],a=new re({vertexShader:_o,fragmentShader:Uo,uniforms:{uTime:{value:0},uWaveScale:{value:s.waveScale??.22},uWaveSpeed:{value:s.waveSpeed??1},uSunDirection:{value:new O(-.85,.24,-.45).normalize()},uSunColor:{value:new W("#ffb464")},uMoonDirection:{value:new O(.55,.56,.62).normalize()},uMoonColor:{value:new W("#9bb8eb")},uNightFactor:{value:0},uHorizonColor:{value:new W("#f39c55")},uZenithColor:{value:new W("#23345e")},uWaterDeepColor:{value:new W("#10243b")},uWaterShallowColor:{value:new W("#2b495f")},uSpecularGlitter:{value:1.1},uFogDensity:{value:54e-5},uShorelineZ:{value:s.shorelineZ??0},uShorelineWidth:{value:s.shorelineWidth??3.5},uReflectorCount:{value:Math.min(o.length,12)},uReflectors:{value:e},uReflectorColors:{value:t},uBoatPos:{value:i}}});return a.userData.tvtCustomShader="WaterFresnelGLSL",a}function $o(s,e,t,o){const i=s.uniforms;if(i.uTime.value=t,i.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),i.uSunColor.value.set(e.sunColorHex),i.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),i.uMoonColor.value.set(e.moonColorHex),i.uNightFactor.value=e.nightFactor,i.uHorizonColor.value.set(e.horizonColorHex),i.uZenithColor.value.set(e.zenithColorHex),i.uWaterDeepColor.value.set(e.waterDeepHex),i.uWaterShallowColor.value.set(e.waterShallowHex),i.uSpecularGlitter.value=e.specularGlitterStrength,i.uFogDensity.value=e.fogDensity,o){const a=i.uBoatPos.value;for(let r=0;r<3;r++){const n=o[r];n?a[r].set(n[0],n[1],n[2],n[3]):a[r].set(0,0,0,0)}}}const Yo=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Xo=`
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
`;function Zo(s=.62){const e=new re({side:Xe,depthWrite:!1,vertexShader:Yo,fragmentShader:Xo,uniforms:{uTime:{value:0},uSunDirection:{value:new O(-.85,.24,-.45).normalize()},uSunColor:{value:new W("#ffb464")},uMoonDirection:{value:new O(.55,.56,.62).normalize()},uZenithColor:{value:new W("#23345e")},uMidSkyColor:{value:new W("#7d566d")},uHorizonColor:{value:new W("#f39c55")},uCloudTint:{value:new W("#ffc184")},uCityGlowColor:{value:new W("#ff9d52")},uCityGlowIntensity:{value:.15},uStarVisibility:{value:0},uGoldenFactor:{value:.9},uCloudCoverage:{value:s}}});return e.userData.tvtCustomShader="AtmosphericSkyGLSL",e}function Ko(s,e,t){const o=s.uniforms;o.uTime.value=t,o.uSunDirection.value.set(e.sunDirection[0],e.sunDirection[1],e.sunDirection[2]),o.uSunColor.value.set(e.sunColorHex),o.uMoonDirection.value.set(e.moonDirection[0],e.moonDirection[1],e.moonDirection[2]),o.uZenithColor.value.set(e.zenithColorHex),o.uMidSkyColor.value.set(e.midSkyColorHex),o.uHorizonColor.value.set(e.horizonColorHex),o.uCloudTint.value.set(e.cloudTintHex),o.uCityGlowColor.value.set(e.cityGlowColorHex),o.uCityGlowIntensity.value=e.cityGlowIntensity,o.uStarVisibility.value=e.starVisibility,o.uGoldenFactor.value=e.goldenFactor}const qo={"fresnel-barrier":0,"von-mises-fea":1,"streamline-ribbon":2,"tokamak-plasma":3},Jo=`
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
`,Qo=`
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
`;function Rt(s={}){const e=s.mode??"fresnel-barrier",t=s.additive??(e==="tokamak-plasma"||e==="streamline-ribbon"),o=new re({transparent:!0,depthWrite:e==="von-mises-fea",side:Fe,blending:t?yt:Ze,vertexShader:Jo,fragmentShader:Qo,uniforms:{uTime:{value:0},uFieldMode:{value:qo[e]},uPrimaryColor:{value:new W(s.primaryColorHex??"#2dd4bf")},uAccentColor:{value:new W(s.accentColorHex??"#f59e0b")},uOpacity:{value:s.opacity??.85},uStressScale:{value:s.stressScale??1},uPulseOrigin:{value:new O(0,0,0)},uPulseRadius:{value:0}}});return o.userData.tvtCustomShader=`VolumetricFieldGLSL:${e}`,o}function ft(s,e,t){const o=s.uniforms;o.uTime.value=e}const At=/swiftshader|llvmpipe|softpipe|mesa\s+offscreen|microsoft\s+basic\s+render|virtualbox|vmware|swrast/i,It=/intel|iris|uhd|hd\s*graphics|adreno|mali|apple\s+gpu|radeon\(tm\)\s+graphics|vega\s*[0-9]/i;function es(s){let e="unknown",t="unknown";if(s)try{const a=s.getExtension("WEBGL_debug_renderer_info");if(a){const r=s.getParameter(a.UNMASKED_RENDERER_WEBGL),n=s.getParameter(a.UNMASKED_VENDOR_WEBGL);typeof r=="string"&&(e=r),typeof n=="string"&&(t=n)}else{const r=s.getParameter(s.RENDERER),n=s.getParameter(s.VENDOR);typeof r=="string"&&(e=r),typeof n=="string"&&(t=n)}}catch{}if(!s||At.test(e)||At.test(t))return{tier:"balanced-swiftshader",rendererString:e,vendorString:t,maxDpr:1,shadowMapSize:512,enableBloom:!1,minFrameIntervalMs:100,shadowAutoUpdate:!1};const i=It.test(e)||It.test(t);return{tier:"high-gpu",rendererString:e,vendorString:t,maxDpr:i?1.25:1.5,shadowMapSize:1024,enableBloom:!1,minFrameIntervalMs:0,shadowAutoUpdate:!1}}function ts(){return{vec3A:new O,vec3B:new O,vec3C:new O,vec3D:new O,vec2A:new I,vec2B:new I,mat4A:new St,mat4B:new St,quatA:new Jt,colorA:new W,colorB:new W,raycaster:new qt,box3A:new yo,frustumA:new go}}function Ht(s,e=.05){return!Number.isFinite(s)||s<=0?0:Math.min(s,e)}function os(s,e){return 1-Math.exp(-Math.max(0,s)*Math.max(0,e))}function Gt(s,e,t,o){const i=os(t,o);return s.x+=(e.x-s.x)*i,s.y+=(e.y-s.y)*i,s.z+=(e.z-s.z)*i,s}function ss(s,e,t,o={}){const i=o.resolutionScale??.5,a=s.getSize(new I),r=new Mo(s),n=new bo(e,t),l=new xo(new I(Math.max(1,Math.floor(a.x*i)),Math.max(1,Math.floor(a.y*i))),o.strength??.28,o.radius??.45,o.threshold??1.05),c=new So;return r.addPass(n),r.addPass(l),r.addPass(c),{render(u){r.render(u)},setSize(u,h){r.setSize(u,h),l.resolution.set(Math.max(1,Math.floor(u*i)),Math.max(1,Math.floor(h*i)))},dispose(){l.dispose(),c.dispose(),r.dispose()}}}const io=["map","normalMap","roughnessMap","metalnessMap","bumpMap","emissiveMap","aoMap","clearcoatNormalMap","clearcoatRoughnessMap","sheenColorMap","transmissionMap"];function is(s){const e=s.getIndex();if(e)return Math.floor(e.count/3);const t=s.getAttribute("position");return t?Math.floor(t.count/3):0}const et=new qt,tt=new O,Lt=new O,ve=new O,pt=new O,Ge=new O;function as(s,e,t,o=3){s.updateMatrixWorld(),e.updateMatrixWorld(),tt.setFromMatrixPosition(e.matrixWorld),ve.copy(t).sub(tt);const i=ve.length();if(i<.05)return{ratio:1,clear:!0};ve.divideScalar(i),Ge.set(0,1,0),Math.abs(ve.dot(Ge))>.94&&Ge.set(1,0,0),pt.crossVectors(ve,Ge).normalize(),Ge.crossVectors(pt,ve).normalize();const a=.35*Math.max(.25,o),r=[[0,0],[a,0],[-a,0],[0,a],[0,-a]],n=[];if(s.traverseVisible(u=>{if(!(u instanceof R))return;const h=Array.isArray(u.material)?u.material[0]:u.material;!h||!h.visible||h.colorWrite!==!1&&(h.transparent&&(typeof h.opacity!="number"||h.opacity<.5)||h.blending!==yt&&h.side!==Xe&&n.push(u))}),n.length===0)return{ratio:1,clear:!0};let l=0;for(let u=0;u<r.length;u++){const[h,v]=r[u];Lt.copy(t).addScaledVector(pt,h).addScaledVector(Ge,v),ve.copy(Lt).sub(tt);const m=ve.length();if(m<.05){l+=1;continue}ve.divideScalar(m),et.set(tt,ve),et.near=.1,et.far=Math.max(.2,m-o*1.15),et.intersectObjects(n,!1).some(w=>!!w.object.userData?.isEnclosureWall)||(l+=1)}return{ratio:l/5,clear:l>=4}}function ns(s,e,t){const o=new Set,i=new Set;let a=0,r=!1;s.environment instanceof $e&&i.add(s.environment.uuid),s.traverse(u=>{if(u.visible&&(u instanceof Co&&u.castShadow&&(r=!0),u instanceof R)){(u.castShadow||u.receiveShadow)&&(r=!0);const h=is(u.geometry);u instanceof Te?a+=h*u.count:a+=h;const v=Array.isArray(u.material)?u.material:[u.material];for(const m of v){if(!m)continue;if(m instanceof re||m.userData?.tvtCustomShader){const p=typeof m.userData?.tvtCustomShader=="string"?m.userData.tvtCustomShader:m.uuid;if(o.add(p),m instanceof re&&m.uniforms)for(const w of Object.values(m.uniforms))w&&w.value instanceof $e&&i.add(w.value.uuid)}const f=m;for(const p of io){const w=f[p];w instanceof $e&&i.add(w.uuid)}}}});const n=e.info.render.triangles,l=e.info.render.calls,c=t.camera&&t.heroAnchor?as(s,t.camera,t.heroAnchor,t.heroRadius??3):{ratio:1,clear:!0};return{mode:t.mode??"threejs",sceneHasEnvironment:s.environment!==null&&s.environment!==void 0,totalTriangles:n>0?n:a,drawCalls:l,activeCustomShaders:o.size,pbrTextureCount:i.size,hasShadows:e.shadowMap.enabled&&r,hasRaycast:t.hasRaycast,renderTier:t.renderTier,fpsRolling:Math.min(60,Math.max(0,Math.round(t.fpsRolling*10)/10)),frameMsAvg:t.frameMsAvg!==void 0?Math.round(t.frameMsAvg*10)/10:void 0,heroLineOfSightRatio:c.ratio,heroLineOfSightClear:c.clear,paused:t.paused??!1,disposed:t.disposed}}function rs(s){typeof window<"u"&&(window.__TVT_STAGE_METRICS__=s)}const Ft=[1,.85,.72];class ls{constructor(e){d(this,"container");d(this,"scene");d(this,"camera");d(this,"renderer");d(this,"tierProfile");d(this,"registry",new Wo);d(this,"scratch",ts());d(this,"ownsRenderer");d(this,"mode");d(this,"swiftshaderMinFrameIntervalMs");d(this,"swiftshaderMaxDpr");d(this,"onResizeCallback");d(this,"postProcessor",null);d(this,"activeTier");d(this,"adaptiveDprIndex",0);d(this,"hasRaycast");d(this,"heroAnchor",new O(0,0,0));d(this,"heroRadius",4);d(this,"rafId",null);d(this,"resizeRafId",null);d(this,"frameCallback",null);d(this,"lastTimestampMs",0);d(this,"lastRenderMs",0);d(this,"elapsedSec",0);d(this,"frameCounter",0);d(this,"workMsEma",2.2);d(this,"slowFrameStreak",0);d(this,"isDocumentHidden",!1);d(this,"isInViewport",!0);d(this,"isExternalPaused",!1);d(this,"isDisposed",!1);d(this,"resizeObserver",null);d(this,"intersectionObserver",null);d(this,"activeFence",null);d(this,"fenceIssuedAtMs",0);d(this,"scrollingUntilMs",0);d(this,"paceTimerId",null);d(this,"cachedWidth",1280);d(this,"cachedHeight",720);d(this,"handleScrollBurst",()=>{this.scrollingUntilMs=performance.now()+220});d(this,"handlePauseBgWebgl",e=>{const o=!!e.detail?.paused;this.isExternalPaused!==o&&(this.isExternalPaused=o,o?(this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),this.publishTelemetrySnapshot()):!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&this.frameCallback&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))});d(this,"handleVisibilityChange",()=>{typeof document>"u"||(this.isDocumentHidden=document.hidden,!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))});d(this,"tick",e=>{if(this.rafId=null,this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused)return;if(this.frameCounter>=2&&e<this.scrollingUntilMs){this.lastTimestampMs=e,this.scheduleNextFrame();return}if(this.activeFence!==null){const n=this.renderer.getContext();if(typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext){const l=n.clientWaitSync(this.activeFence,0,0),c=e-this.fenceIssuedAtMs>160;if(l===n.TIMEOUT_EXPIRED&&!c){this.scheduleNextFrame();return}n.deleteSync(this.activeFence)}this.activeFence=null}if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>0&&e-this.lastRenderMs<this.swiftshaderMinFrameIntervalMs){this.scheduleNextFrame();return}const t=e-this.lastTimestampMs;this.lastTimestampMs=e,this.lastRenderMs=e;const o=Ht(t*.001,.05);this.elapsedSec+=o;const i=performance.now();this.frameCallback?.(o,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(o):this.renderer.render(this.scene,this.camera);const a=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&a instanceof WebGL2RenderingContext&&(this.activeFence=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0),this.fenceIssuedAtMs=e);const r=Math.max(.2,performance.now()-i);this.frameCounter>=1&&(this.workMsEma=this.workMsEma*.85+Math.min(r,33.3)*.15),this.activeTier==="high-gpu"&&this.frameCounter>3&&t>22&&t<500?(this.slowFrameStreak+=1,this.slowFrameStreak>=6&&(this.slowFrameStreak=0,this.postProcessor?(this.postProcessor.dispose(),this.postProcessor=null):this.adaptiveDprIndex<Ft.length-1&&(this.adaptiveDprIndex+=1,this.resize()))):this.slowFrameStreak=0,this.frameCounter+=1,(this.frameCounter===1||this.frameCounter===3||this.frameCounter===5||this.frameCounter%90===0)&&this.publishTelemetrySnapshot(),this.scheduleNextFrame()});this.container=e.container,this.scene=e.scene,this.camera=e.camera,this.hasRaycast=e.hasRaycast??!0,this.mode=e.mode??"threejs",this.swiftshaderMinFrameIntervalMs=e.swiftshaderMinFrameIntervalMs??100,this.swiftshaderMaxDpr=e.swiftshaderMaxDpr??1,this.onResizeCallback=e.onResize,e.heroAnchor&&this.heroAnchor.copy(e.heroAnchor),e.heroRadius!==void 0&&(this.heroRadius=e.heroRadius),e.renderer?(this.renderer=e.renderer,this.ownsRenderer=!1):(this.renderer=new mo({antialias:e.antialias??!0,alpha:e.alpha??!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.ownsRenderer=!0);const t=this.renderer.getContext();this.tierProfile=es(t),this.activeTier=this.tierProfile.tier,this.renderer.outputColorSpace=gt,this.renderer.toneMapping=fo,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.activeTier==="high-gpu"?po:vo,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0;const o=this.renderer.domElement;o.style.display="block",o.style.width="100%",o.style.height="100%",o.parentElement!==this.container&&this.container.replaceChildren(o),this.activeTier==="high-gpu"&&this.tierProfile.enableBloom&&e.enablePostBloomOnHighGpu===!0&&(this.postProcessor=ss(this.renderer,this.scene,this.camera,e.bloomOptions)),this.resize(),this.attachLifecycleObservers()}setHeroTarget(e,t=4){this.heroAnchor.copy(e),this.heroRadius=t}setHasRaycast(e){this.hasRaycast=e}get renderTier(){return this.activeTier}getContainerSize(){return{width:this.cachedWidth,height:this.cachedHeight}}getUnifiedHudTelemetry(){const t=Math.max(1,Math.round(this.workMsEma*10))/10,o=1e3/t;return{displayedFps:this.isExternalPaused?0:Math.max(1,Math.min(Math.min(60,Math.ceil(o)),Math.round(o))),displayedMs:t,tierLabel:this.activeTier==="high-gpu"?"GPU":"SW",paused:this.isExternalPaused}}getFrameWorkMs(){return this.getUnifiedHudTelemetry().displayedMs}getFpsRolling(){return this.getUnifiedHudTelemetry().displayedFps}invalidateShadows(){this.isDisposed||(this.renderer.shadowMap.needsUpdate=!0)}requestImmediateFrame(){this.isDisposed||this.isDocumentHidden||!this.isInViewport||this.isExternalPaused||(this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),this.lastRenderMs=0,this.rafId===null&&typeof requestAnimationFrame=="function"&&(this.rafId=requestAnimationFrame(this.tick)))}resize(){if(this.isDisposed)return;const e=this.container.getBoundingClientRect(),t=Math.max(1,Math.floor(e.width||this.container.clientWidth||1280)),o=Math.max(1,Math.floor(e.height||this.container.clientHeight||720));this.cachedWidth=t,this.cachedHeight=o;const i=typeof window<"u"&&window.devicePixelRatio||1,a=Ft[this.adaptiveDprIndex]??1,r=this.activeTier==="high-gpu"?Math.max(.65,Math.min(i,this.tierProfile.maxDpr)*a):Math.min(i,this.swiftshaderMaxDpr);this.renderer.setPixelRatio(r),this.renderer.setSize(t,o,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.invalidateShadows(),this.camera instanceof Zt&&(this.camera.aspect=t/o,this.camera.updateProjectionMatrix()),this.postProcessor&&this.postProcessor.setSize(t,o),this.onResizeCallback?.(t,o,r)}start(e){this.isDisposed||(this.frameCallback=e,this.lastTimestampMs=performance.now(),this.scheduleNextFrame())}renderSingleFrame(e=.016){if(this.isDisposed)return this.publishTelemetrySnapshot();const t=Ht(e);this.elapsedSec+=t;const o=performance.now();this.frameCallback?.(t,this.elapsedSec,this.scratch),this.postProcessor?this.postProcessor.render(t):this.renderer.render(this.scene,this.camera);const i=Math.max(.2,performance.now()-o);return this.frameCounter>0&&(this.workMsEma=this.workMsEma*.85+Math.min(i,25)*.15),this.publishTelemetrySnapshot()}publishTelemetrySnapshot(){const e=this.getUnifiedHudTelemetry(),t=ns(this.scene,this.renderer,{hasRaycast:this.hasRaycast,renderTier:this.activeTier,fpsRolling:e.displayedFps,frameMsAvg:e.displayedMs,paused:this.isExternalPaused,disposed:this.isDisposed,mode:this.mode,camera:this.camera,heroAnchor:this.heroAnchor,heroRadius:this.heroRadius});return rs(t),t}attachLifecycleObservers(){typeof document<"u"&&(this.isDocumentHidden=document.hidden,document.addEventListener("visibilitychange",this.handleVisibilityChange)),typeof window<"u"&&(window.addEventListener("wheel",this.handleScrollBurst,{passive:!0}),window.addEventListener("scroll",this.handleScrollBurst,{passive:!0}),window.addEventListener("tvt:pause-bg-webgl",this.handlePauseBgWebgl)),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>{this.isDisposed||this.resizeRafId!==null||(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container)),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(e=>{const t=e[0];t&&(this.isInViewport=t.isIntersecting,this.isInViewport&&!this.isDocumentHidden&&!this.isExternalPaused&&this.frameCallback&&this.rafId===null&&(this.lastTimestampMs=performance.now(),this.scheduleNextFrame()))},{threshold:.05}),this.intersectionObserver.observe(this.container))}scheduleNextFrame(){if(!(this.isDisposed||this.rafId!==null||this.paceTimerId!==null||this.isExternalPaused)){if(this.activeTier==="balanced-swiftshader"&&this.frameCounter>=2&&typeof window<"u"){const e=Math.max(95,this.swiftshaderMinFrameIntervalMs);this.paceTimerId=window.setTimeout(()=>{this.paceTimerId=null,!this.isDisposed&&!this.isDocumentHidden&&this.isInViewport&&!this.isExternalPaused&&this.rafId===null&&(this.rafId=requestAnimationFrame(this.tick))},e);return}this.rafId=requestAnimationFrame(this.tick)}}dispose(){if(!this.isDisposed){if(this.isDisposed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null),this.paceTimerId!==null&&typeof window<"u"&&(window.clearTimeout(this.paceTimerId),this.paceTimerId=null),typeof window<"u"&&(window.removeEventListener("wheel",this.handleScrollBurst),window.removeEventListener("scroll",this.handleScrollBurst),window.removeEventListener("tvt:pause-bg-webgl",this.handlePauseBgWebgl)),this.activeFence!==null){const e=this.renderer.getContext();typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext&&e.deleteSync(this.activeFence),this.activeFence=null}typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.intersectionObserver?.disconnect(),this.intersectionObserver=null,this.postProcessor?.dispose(),this.postProcessor=null,this.registry.disposeAll(),this.scene.traverse(e=>{if(e instanceof R||e instanceof wo||e instanceof Kt){e.geometry?.dispose();const t=Array.isArray(e.material)?e.material:[e.material];for(const o of t){if(!o)continue;const i=o;for(const a of io){const r=i[a];r instanceof $e&&r.dispose()}o.dispose()}}}),this.ownsRenderer&&(this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.replaceChildren()),this.publishTelemetrySnapshot()}}}function cs(s,e,t,o,i,a=24){i.set(s[0],s[1],s[2]);const r=e.position.distanceTo(i);i.project(e);const n=i.z>1||i.z<-1,l=(i.x*.5+.5)*t,c=(-i.y*.5+.5)*o,u=!n&&l>=-a&&l<=t+a&&c>=-a&&c<=o+a;return{x:l,y:c,ndcX:i.x,ndcY:i.y,visible:u,behindCamera:n,distanceM:r}}class hs{constructor(){d(this,"scratch",new O)}projectVisiblePins(e,t,o,i,a,r=14){const n=t.maxCompared??3,l=new Set((t.comparedIds??[]).slice(0,n)),c=[];for(const h of e){let v=null;if(t.hoveredId===h.id?v="hovered":t.selectedId===h.id?v="selected":l.has(h.id)&&(v="compared"),!v)continue;const m=cs(h.worldPos,o,i,a,this.scratch);if(!m.visible)continue;const f=h.widthPx??176,p=h.heightPx??48,w=Math.min(Math.max(m.x+18,r),Math.max(r,i-f-r)),b=Math.min(Math.max(m.y-p-14,r),Math.max(r,a-p-r));c.push({anchor:h,role:v,proj:m,w:f,h:p,cx:w,cy:b})}const u=8;for(let h=0;h<4;h++)for(let v=0;v<c.length;v++)for(let m=v+1;m<c.length;m++){const f=c[v],p=c[m],w=Math.min(f.cx+f.w,p.cx+p.w)-Math.max(f.cx,p.cx)+u,b=Math.min(f.cy+f.h,p.cy+p.h)-Math.max(f.cy,p.cy)+u;if(w>0&&b>0){const S=b*.55;f.cy<=p.cy?(f.cy=Math.max(r,f.cy-S),p.cy=Math.min(Math.max(r,a-p.h-r),p.cy+S)):(p.cy=Math.max(r,p.cy-S),f.cy=Math.min(Math.max(r,a-f.h-r),f.cy+S))}}return c.map(h=>({id:h.anchor.id,anchorX:h.proj.x,anchorY:h.proj.y,cardX:h.cx,cardY:h.cy,widthPx:h.w,heightPx:h.h,role:h.role,title:h.anchor.title,subtitle:h.anchor.subtitle,badge:h.anchor.badge}))}}const ot=255,st=(()=>{const s=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let o=t*374761393+e*668265263+1442695041|0;o=(o^o>>>13)*1274126177|0,o=o^o>>>16,s[e<<8|t]=(o>>>0)/4294967295}return s})();function ao(s,e,t,o,i){const a=s*t,r=e*o,n=Math.floor(a),l=Math.floor(r),c=a-n,u=r-l,h=c*c*(3-2*c),v=u*u*(3-2*u),m=(n%t+t)%t+i&ot,f=((n+1)%t+t)%t+i&ot,p=((l%o+o)%o+i*3&ot)<<8,w=(((l+1)%o+o)%o+i*3&ot)<<8,b=st[p|m],S=st[p|f],M=st[w|m],x=st[w|f],C=b+(S-b)*h,H=M+(x-M)*h;return C+(H-C)*v}function zt(s,e,t,o,i,a){let r=0,n=.5,l=0,c=t,u=o;for(let h=0;h<i;h++)r+=n*ao(s,e,c,u,a+h*37),l+=n,c*=2,u*=2,n*=.5;return l>0?r/l:0}function ct(s){return s<0?0:s>1?1:s}function vt(s,e,t){const o=ct((t-s)/Math.max(1e-6,e-s));return o*o*(3-2*o)}const Ve=[{lon:2.2,lat:46.8,rx:6.4,ry:4.6,weight:.72},{lon:10.5,lat:49.8,rx:7.5,ry:4.8,weight:.76},{lon:20.5,lat:51.8,rx:10.5,ry:6.2,weight:.78},{lon:22,lat:43.2,rx:6.8,ry:4.4,weight:.68},{lon:-4.6,lat:40.2,rx:5.4,ry:3.9,weight:.72},{lon:12.6,lat:42.6,rx:2.5,ry:4.6,weight:.64},{lon:9.3,lat:55.8,rx:1.7,ry:2.2,weight:.58},{lon:-1.9,lat:53.6,rx:2.6,ry:3.8,weight:.68},{lon:-4.2,lat:57.2,rx:2.1,ry:2.2,weight:.62},{lon:-8,lat:53.3,rx:1.9,ry:2,weight:.6},{lon:9.8,lat:61.2,rx:4.4,ry:4.8,weight:.74},{lon:16.5,lat:64.8,rx:5.8,ry:6.4,weight:.76},{lon:26.8,lat:64.2,rx:6.8,ry:5.4,weight:.72},{lon:-42,lat:72,rx:14.5,ry:9.8,weight:.82},{lon:-18.8,lat:64.9,rx:3.1,ry:1.8,weight:.62},{lon:8.5,lat:25,rx:22,ry:11.5,weight:.86},{lon:24,lat:5,rx:17.5,ry:20.5,weight:.8},{lon:45.5,lat:24.5,rx:11.5,ry:8.5,weight:.76},{lon:52,lat:56,rx:28,ry:14.5,weight:.86},{lon:96,lat:48,rx:34,ry:17,weight:.88},{lon:108,lat:26.5,rx:20,ry:13,weight:.78},{lon:78,lat:21,rx:10,ry:10.5,weight:.74},{lon:-100,lat:48,rx:28,ry:17,weight:.86},{lon:-82,lat:34,rx:15,ry:10.5,weight:.74},{lon:-60,lat:-15,rx:17,ry:23,weight:.82},{lon:134,lat:-25,rx:17,ry:10.5,weight:.78}],Be=[{lon:9.8,lat:46.4,rx:5.2,ry:1.7,weight:.34},{lon:.5,lat:42.7,rx:3.2,ry:1.1,weight:.24},{lon:8.8,lat:62.5,rx:3.4,ry:5.5,weight:.28},{lon:25,lat:45.8,rx:4,ry:2,weight:.22},{lon:-4,lat:32,rx:6.5,ry:2,weight:.24},{lon:84,lat:31,rx:16,ry:5,weight:.38}],_e=[{lon:3.1,lat:55.4,rx:4.8,ry:4.4,weight:.62},{lon:-1.8,lat:50.1,rx:3.6,ry:1.2,weight:.44},{lon:-5.2,lat:53.6,rx:1.5,ry:1.9,weight:.42},{lon:14.5,lat:36.4,rx:17.5,ry:3.9,weight:.66},{lon:15.5,lat:43.2,rx:2.4,ry:2.8,weight:.42},{lon:19.8,lat:58.2,rx:3.8,ry:4.2,weight:.52},{lon:34,lat:43.2,rx:6.2,ry:2.4,weight:.52},{lon:-4.6,lat:45.6,rx:4.2,ry:2.8,weight:.48}],Ue=[{lon:-.1,lat:51.5,radius:1.4,power:1},{lon:-2.2,lat:53.5,radius:1.1,power:.85},{lon:4.5,lat:51.9,radius:1.5,power:.96},{lon:2.3,lat:48.8,radius:1.4,power:1},{lon:7.4,lat:51.4,radius:1.6,power:.94},{lon:8.7,lat:50.1,radius:1.2,power:.88},{lon:11.6,lat:48.1,radius:1.1,power:.84},{lon:13.4,lat:52.5,radius:1.3,power:.88},{lon:9.2,lat:45.4,radius:1.5,power:.96},{lon:12.5,lat:41.9,radius:1.2,power:.86},{lon:-3.7,lat:40.4,radius:1.2,power:.9},{lon:2.1,lat:41.4,radius:1.1,power:.84},{lon:12.5,lat:55.7,radius:1,power:.82},{lon:10.7,lat:59.9,radius:.9,power:.78},{lon:18,lat:59.3,radius:1,power:.8},{lon:21,lat:52.2,radius:1.3,power:.84},{lon:16.4,lat:48.2,radius:1.1,power:.82},{lon:29,lat:41,radius:1.5,power:.92},{lon:31.2,lat:30,radius:1.6,power:.95},{lon:37.6,lat:55.7,radius:1.8,power:.92},{lon:-74,lat:40.7,radius:2.2,power:1},{lon:116.4,lat:39.9,radius:2.4,power:.96},{lon:121.5,lat:31.2,radius:2.2,power:.98},{lon:139.7,lat:35.7,radius:1.8,power:.98}];function us(s=512,e){const t=s*2,o=new Uint8Array(new ArrayBuffer(t*s*4)),i=new Int32Array(Ve.length),a=new Int32Array(_e.length),r=new Int32Array(Be.length),n=new Int32Array(Ue.length);for(let c=0;c<s;c++){const u=c/s,h=(u-.5)*180,v=Math.abs(h);let m=0;for(let M=0;M<Ve.length;M++)Math.abs(h-Ve[M].lat)<Ve[M].ry*1.95&&(i[m++]=M);let f=0;for(let M=0;M<_e.length;M++)Math.abs(h-_e[M].lat)<_e[M].ry*1.85&&(a[f++]=M);let p=0;for(let M=0;M<Be.length;M++)Math.abs(h-Be[M].lat)<Be[M].ry*1.85&&(r[p++]=M);let w=0;for(let M=0;M<Ue.length;M++)Math.abs(h-Ue[M].lat)*1.25<Ue[M].radius*2.8&&(n[w++]=M);const b=Math.max(0,1-(v-23)*(v-23)/150),S=b*b;for(let M=0;M<t;M++){const x=M/t,C=x*360-180;let H=0;for(let k=0;k<m;k++){const G=Ve[i[k]];let A=C-G.lon;A>180?A-=360:A<-180&&(A+=360);const N=A/G.rx;if(N>-1.95&&N<1.95){const Z=(h-G.lat)/G.ry,q=N*N+Z*Z;if(q<3.6){const X=1-q*.2777;H+=G.weight*X*X*(.65+.35*X)}}}for(let k=0;k<f;k++){const G=_e[a[k]];let A=C-G.lon;A>180?A-=360:A<-180&&(A+=360);const N=A/G.rx;if(N>-1.85&&N<1.85){const Z=(h-G.lat)/G.ry,q=N*N+Z*Z;if(q<3.2){const X=1-q*.3125;H-=G.weight*X*X}}}const D=zt(x,u,14,7,3,19),$=zt(x,u,36,18,2,73),U=1-Math.abs(ao(x,u,28,14,131)*2-1);let g=0;for(let k=0;k<p;k++){const G=Be[r[k]];let A=C-G.lon;A>180?A-=360:A<-180&&(A+=360);const N=A/G.rx;if(N>-1.85&&N<1.85){const Z=(h-G.lat)/G.ry,q=N*N+Z*Z;if(q<3.2){const X=1-q*.3125;g+=G.weight*X*X*U}}}const F=H+(D-.5)*.34+($-.5)*.13+g,E=.455,V=F>E,B=F-E,Y=ct(.48+B*.74+(V?U*U*.12+g*.45:0)),K=S*vt(-18,52,C),J=vt(66.5,79.5,v+(D-.5)*7.5),Q=ct(.16+K*.65+J*.85+g*.65+($-.5)*.2);let j=0;if(V&&w>0)for(let k=0;k<w;k++){const G=Ue[n[k]];let A=C-G.lon;A>180?A-=360:A<-180&&(A+=360);const N=G.radius*2.6;if(A>-N&&A<N){const Z=(h-G.lat)*1.25,q=A*A+Z*Z,X=N*N;if(q<X){const le=1-q/X,ce=le*le*(.45+.75*le)*G.power;ce>j&&(j=ce)}}}const T=V?0:vt(.24,E,F),L=(c*t+M)*4;o[L]=Math.round(Y*255),o[L+1]=Math.round(Q*255),o[L+2]=Math.round(ct(j)*255),o[L+3]=Math.round(T*255)}}const l=new Ut(o,t,s,jt,$t);return l.colorSpace=lt,l.wrapS=wt,l.wrapT=Do,l.magFilter=Yt,l.minFilter=Xt,l.generateMipmaps=!0,l.needsUpdate=!0,e?.track(l),l}const no=`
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
`,ds=`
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
    vec3 geomN = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDirection);
    vec3 localN = normalize(vLocalDir);

    vec4 earth = texture2D(uEarthData, vUv);
    float elev = earth.r;
    float biome = earth.g;
    float cityMask = earth.b;
    float shelf = earth.a;

    // Razor-sharp sub-pixel coastal archipelago & mountain ridge detail (ZERO blurry blobs!)
    float coastFbm = fbmCloud(vUv * vec2(84.0, 42.0));
    float ridgeMicro = 1.0 - abs(vnoise(vUv * vec2(168.0, 84.0)) * 2.0 - 1.0);
    float microElev = elev + (coastFbm - 0.5) * 0.044 + (ridgeMicro - 0.5) * 0.018;
    float landMask = smoothstep(0.478, 0.485, microElev);
    float coastLine = smoothstep(0.473, 0.480, microElev) * (1.0 - smoothstep(0.483, 0.491, microElev));
    float shallowShoal = smoothstep(0.440, 0.480, microElev) * (1.0 - landMask);
    float mountainMask = smoothstep(0.62, 0.84, microElev);

    // Analytic tangent-space normal relief perturbation for crisp Alpine & Norwegian hillshade
    float dU = (texture2D(uEarthData, vUv + vec2(0.0016, 0.0)).r - elev) + (ridgeMicro - 0.5) * 0.015;
    float dV = (texture2D(uEarthData, vUv + vec2(0.0, 0.0032)).r - elev) + (coastFbm - 0.5) * 0.015;
    vec3 upRef = abs(geomN.y) > 0.94 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 tang = normalize(cross(upRef, geomN));
    vec3 bitang = cross(geomN, tang);
    vec3 N = normalize(geomN - (tang * dU + bitang * dV) * 4.4 * landMask);

    // Synoptic North Sea & Blue Marble palette (deep sapphire Atlantic, turquoise Dogger Bank,
    // crisp emerald European lowlands, ochre uplands, snow-crowned Alps)
    vec3 deepOcean = vec3(0.008, 0.052, 0.145);
    vec3 midOcean = vec3(0.018, 0.112, 0.245);
    vec3 shallowShelf = vec3(0.055, 0.305, 0.415);
    vec3 oceanCol = mix(deepOcean, midOcean, smoothstep(0.12, 0.46, elev));
    oceanCol = mix(oceanCol, shallowShelf, clamp(shelf * 0.62 + shallowShoal * 0.82, 0.0, 0.92));

    vec3 lushLowland = vec3(0.072, 0.195, 0.105);
    vec3 borealForest = vec3(0.052, 0.142, 0.092);
    vec3 uplandSteppe = vec3(0.245, 0.225, 0.155);
    vec3 desertSand = vec3(0.52, 0.41, 0.26);
    vec3 alpineSnow = vec3(0.84, 0.89, 0.95);

    vec3 landCol = mix(lushLowland, borealForest, smoothstep(0.45, 0.80, abs(vUv.y - 0.5) * 2.0));
    landCol = mix(landCol, uplandSteppe, smoothstep(0.52, 0.68, microElev));
    landCol = mix(landCol, desertSand, smoothstep(0.54, 0.80, biome));
    landCol = mix(landCol, alpineSnow, max(smoothstep(0.84, 0.95, biome), mountainMask * 0.78));
    landCol *= clamp(0.88 + ridgeMicro * 0.24, 0.74, 1.24);

    vec3 surfaceAlbedo = mix(oceanCol, landCol, landMask);
    // Crisp sunlit coastal surf edge
    surfaceAlbedo += vec3(0.14, 0.24, 0.28) * coastLine * 0.55;

    float NdotL = dot(N, L);
    float geomNdotL = dot(geomN, L);
    float dayFactor = smoothstep(-0.10, 0.24, geomNdotL);
    float diffuse = max(NdotL, 0.0);
    float terminatorBand = exp(-pow((geomNdotL - 0.02) / 0.13, 2.0));
    vec3 sunTint = mix(vec3(0.98, 0.98, 1.0), vec3(1.0, 0.66, 0.34), terminatorBand * 0.68);

    // Soft drop-shadow cast by the elevated synoptic cloud deck onto ocean & continents
    vec2 shadowUv = vUv - vec2(0.0035, 0.0020);
    float shadowCloud = fbmCloud(vec2(shadowUv.x * 18.0 + uTime * 0.009, shadowUv.y * 9.0));
    float cloudShadow = smoothstep(0.56, 0.84, shadowCloud) * uCloudOpacity * 0.34 * dayFactor;

    vec3 litSurface =
      surfaceAlbedo *
      (sunTint * (diffuse * 1.12 * (1.0 - cloudShadow)) + vec3(0.028, 0.058, 0.115) * (0.30 + 0.70 * dayFactor));

    // Crisp GGX North Atlantic & North Sea Fresnel sun glint
    float oceanMask = 1.0 - landMask;
    float specTight = ggxSpec(geomN, V, L, 0.13);
    float specBroad = ggxSpec(geomN, V, L, 0.30);
    vec3 oceanGlint =
      mix(vec3(0.88, 0.94, 1.0), vec3(1.0, 0.72, 0.38), terminatorBand * 0.75) *
      (specTight * 0.24 + specBroad * 0.15) *
      oceanMask *
      (1.0 - cloudShadow) *
      smoothstep(0.0, 0.28, geomNdotL);
    litSurface += oceanGlint;

    // Night-side pinpoint metropolitan constellations
    float nightMask = smoothstep(0.12, -0.10, geomNdotL);
    if (nightMask > 0.01 && cityMask > 0.02 && landMask > 0.30) {
      vec2 pGrid1 = vUv * vec2(460.0, 230.0);
      vec2 gId1 = floor(pGrid1);
      vec2 gUv1 = fract(pGrid1) - 0.5;
      vec2 jit1 = vec2(hash21(gId1), hash21(gId1 + 17.3)) * 0.62 - 0.31;
      float spark1 = smoothstep(0.22, 0.02, length(gUv1 - jit1)) * step(0.38, hash21(gId1 + 41.7));

      float web = 1.0 - abs(vnoise(vUv * vec2(156.0, 78.0)) * 2.0 - 1.0);
      float roadFilament = pow(clamp(web, 0.0, 1.0), 11.0) * smoothstep(0.15, 0.70, cityMask);
      float coreHub = pow(cityMask, 3.0) * 0.52;

      float env = smoothstep(0.03, 0.52, cityMask) * landMask;
      float cityIntensity = (spark1 * 1.25 + roadFilament * 0.72 + coreHub) * env;
      vec3 cityGold = mix(vec3(1.0, 0.58, 0.16), vec3(1.0, 0.93, 0.72), clamp(spark1 * 0.85 + coreHub, 0.0, 1.0));
      litSurface += cityGold * cityIntensity * nightMask * uCityLightsStrength * 1.5;
    }

    // Geodesic Cyclone lower cloud shield on ocean surface
    vec3 cDir = normalize(uCycloneDir);
    vec3 cUp = abs(cDir.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    vec3 cEast = normalize(cross(cUp, cDir));
    vec3 cNorth = cross(cDir, cEast);
    vec3 diffVec = localN - cDir * dot(localN, cDir);
    float angDist = acos(clamp(dot(localN, cDir), -1.0, 1.0));
    float cycR = angDist / max(uCycloneRadius, 0.02);

    if (cycR < 2.3 && uCycloneIntensity > 0.02) {
      float tx = dot(diffVec, cEast);
      float ty = dot(diffVec, cNorth);
      float theta = atan(ty, tx);
      float spiralPhase = theta * 3.0 + uHemisphereSign * (6.8 * log(max(cycR, 0.06)) - uTime * (1.2 + uCycloneIntensity * 1.4));
      float arms = pow(0.5 + 0.5 * sin(spiralPhase), 1.45);
      float eyeWall = smoothstep(0.11, 0.24, cycR) * (1.0 - smoothstep(0.45, 2.2, cycR));
      float cycCloud = clamp(eyeWall * (0.32 + 0.68 * arms) * uCycloneIntensity * smoothstep(0.08, 0.19, cycR), 0.0, 0.88);
      vec3 cycLit = vec3(0.92, 0.96, 1.0) * (0.12 + 0.88 * max(geomNdotL, 0.0));
      litSurface = mix(litSurface, cycLit, cycCloud);
    }

    // Crisp Rayleigh atmospheric horizon scatter (pure sapphire-cyan clarity in daylight!)
    float NdotV = max(dot(geomN, V), 0.001);
    float rim = pow(1.0 - NdotV, 3.6);
    float sunLimb = smoothstep(-0.22, 0.50, geomNdotL);
    vec3 rayleighDay = vec3(0.16, 0.62, 1.0);
    vec3 rayleighTerm = vec3(0.96, 0.56, 0.20);
    vec3 limbColor = mix(rayleighDay, rayleighTerm, terminatorBand * 0.72);
    vec3 composed = litSurface + limbColor * rim * (0.16 + 0.82 * sunLimb);

    gl_FragColor = vec4(composed, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ms(s){const e=new re({vertexShader:no,fragmentShader:ds,uniforms:{uEarthData:{value:s},uTime:{value:0},uSunDirection:{value:new O(.32,.56,.76).normalize()},uCycloneDir:{value:new O(.32,.46,.82).normalize()},uCycloneIntensity:{value:.85},uCycloneRadius:{value:.18},uHemisphereSign:{value:1},uCloudOpacity:{value:.58},uCityLightsStrength:{value:.55}}});return e.userData.tvtCustomShader="PlanetaryAtmosphereLimbGLSL:surface",e}const fs=`
  uniform float uTime;
  uniform vec3 uSunDirection;
  uniform float uOpacity;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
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

  float fbmDeck(vec2 p) {
    float s = 0.0;
    float a = 0.55;
    mat2 r = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      s += a * vnoise(p);
      p = r * p * 2.15;
      a *= 0.48;
    }
    return s;
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDirection);

    // Mid-latitude baroclinic frontal bands + wispy cirrus streaks (keeps Europe clearly legible!)
    vec2 uvA = vec2(vUv.x * 18.0 + uTime * 0.009, vUv.y * 9.0);
    float warp = fbmDeck(uvA * 0.75);
    float cloud = fbmDeck(uvA + vec2(warp * 1.15, -warp * 0.65));
    float fineWisps = vnoise(uvA * 3.6 - vec2(uTime * 0.015, 0.0));

    // Carve clean visibility window over Dogger Bank / Western Europe so crisp coastlines shine through
    float euroLon = (vUv.x - 0.515) * 6.283;
    float euroLat = (vUv.y - 0.79) * 3.1415;
    float clearWindow = 1.0 - 0.52 * exp(-(euroLon * euroLon * 9.0 + euroLat * euroLat * 18.0));

    float density = smoothstep(0.57, 0.85, cloud * 0.76 + fineWisps * 0.24) * clearWindow;
    if (density < 0.015) discard;

    float NdotL = dot(N, L);
    float lit = 0.12 + 0.92 * smoothstep(-0.08, 0.65, NdotL);
    float rimFade = smoothstep(0.02, 0.22, abs(dot(N, V)));
    float terminator = exp(-pow((NdotL - 0.02) / 0.14, 2.0));
    vec3 cloudCol = mix(vec3(0.95, 0.98, 1.0), vec3(1.0, 0.74, 0.46), terminator * 0.65) * lit;

    gl_FragColor = vec4(cloudCol, clamp(density * uOpacity * rimFade, 0.0, 0.72));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ps(s=.54){const e=new re({transparent:!0,depthWrite:!1,side:Qt,blending:Ze,vertexShader:no,fragmentShader:fs,uniforms:{uTime:{value:0},uSunDirection:{value:new O(.32,.56,.76).normalize()},uOpacity:{value:s}}});return e.userData.tvtCustomShader="PlanetaryCloudDeckGLSL",e}const vs=`
  uniform float uTime;
  uniform float uSelected;
  uniform vec3 uPrimaryColor;
  uniform vec3 uAccentColor;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float theta = atan(p.y, p.x);
    // Crisp concentric telemetry rings (outer azimuth ring + inner collector ring + center hub dot)
    float outerRing = exp(-pow((r - 0.86) / 0.032, 2.0));
    float midRing = exp(-pow((r - 0.54) / 0.024, 2.0)) * 0.72;
    float coreDot = smoothstep(0.16, 0.07, r);

    // 24 precision compass azimuth ticks along outer ring (zero protruding spikes!)
    float tickWave = pow(max(0.0, cos(theta * 24.0)), 18.0);
    float tickBand = smoothstep(0.74, 0.78, r) * (1.0 - smoothstep(0.86, 0.90, r));
    float ticks = tickWave * tickBand * 0.85;

    // Subtle rotating radar sweep arc inside ring
    float sweepAngle = mod(theta - uTime * 1.35 + 6.28318, 6.28318);
    float sweep = exp(-sweepAngle * 1.8) * smoothstep(0.15, 0.84, r) * (1.0 - smoothstep(0.84, 0.89, r)) * 0.28;

    float alpha = clamp(outerRing * 0.90 + midRing + ticks + coreDot * 0.88 + sweep, 0.0, 0.92);
    vec3 col = mix(uPrimaryColor, uAccentColor, clamp(coreDot + ticks * 0.7 + uSelected * 0.35, 0.0, 1.0));

    gl_FragColor = vec4(col * (1.0 + uSelected * 0.25), alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ws(){const s=new re({transparent:!0,depthWrite:!1,side:Fe,blending:Ze,vertexShader:ro,fragmentShader:vs,uniforms:{uTime:{value:0},uSelected:{value:0},uPrimaryColor:{value:new W("#2dd4bf")},uAccentColor:{value:new W("#bae6fd")}}});return s.userData.tvtCustomShader="NorthSeaHubRingGLSL",s}const gs=`
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ys=`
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
    float terminator = exp(-pow((sunDot - 0.05) / 0.20, 2.0));

    vec3 col = mix(uDayColor, uTerminatorColor, terminator * 0.72);
    float alpha = limbProfile * (0.14 + 0.86 * sunSide + 0.24 * terminator) * uIntensity;

    gl_FragColor = vec4(col * (1.02 + terminator * 0.35), clamp(alpha, 0.0, 0.86));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Et(s){const e=new re({transparent:!0,depthWrite:!1,blending:yt,side:s?.side??Xe,vertexShader:gs,fragmentShader:ys,uniforms:{uSunDirection:{value:new O(.32,.56,.76).normalize()},uDayColor:{value:new W(s?.dayColorHex??"#0ea5e9")},uTerminatorColor:{value:new W(s?.terminatorColorHex??"#f59e0b")},uIntensity:{value:s?.intensity??.98},uPower:{value:s?.power??3.8}}});return e.userData.tvtCustomShader="PlanetaryAtmosphereLimbGLSL:limb",e}const ro=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ms=`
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

    float rmwRing = exp(-pow((r - 0.21) / 0.016, 2.0)) * 0.72;
    float isobar1 = exp(-pow((r - 0.52) / 0.012, 2.0)) * 0.42;
    float isobar2 = exp(-pow((r - 0.82) / 0.011, 2.0)) * 0.30;
    float outerFade = (1.0 - smoothstep(0.58, 0.98, r)) * smoothstep(0.14, 0.26, r);
    float spiralCloud = outerFade * (spiral * 0.55 + fineArm * 0.28);

    vec3 cloudCol = mix(vec3(0.78, 0.90, 0.98), vec3(0.96, 0.99, 1.0), spiral);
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
`;function bs(){const s=new re({transparent:!0,depthWrite:!1,blending:Ze,side:Fe,vertexShader:ro,fragmentShader:Ms,uniforms:{uTime:{value:0},uIntensity:{value:.85},uHemisphereSign:{value:1},uCoreColor:{value:new W("#fbbf24")},uOuterColor:{value:new W("#38bdf8")},uSelected:{value:0}}});return s.userData.tvtCustomShader="CycloneVortexGLSL",s}const xs=`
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
`,Ss=`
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
`;function Nt(s){const e=s?.isGhost??!1,t=new re({transparent:!0,depthWrite:!1,side:Fe,blending:Ze,vertexShader:xs,fragmentShader:Ss,uniforms:{uTime:{value:0},uWindSpeed:{value:9.8},uCleanColor:{value:new W(s?.cleanColorHex??"#0d9488")},uDeficitColor:{value:new W(s?.deficitColorHex??"#0284c7")},uOpacity:{value:s?.opacity??(e?.24:.34)},uIsGhost:{value:e?1:0}}});return t.userData.tvtCustomShader=e?"VolumetricFieldGLSL:wake-ghost":"VolumetricFieldGLSL:wake-plume",t}const ne=30,je=new O(-19.5,-25.5,-13),it=-.94,at=54.15,nt=2.85,Cs={golden:17.25,noon:12.5,night:20.5};function De(s,e,t){const o=(e+180)/360*Math.PI*2,i=(90-s)/180*Math.PI;return t.set(-Math.cos(o)*Math.sin(i),Math.cos(i),Math.sin(o)*Math.sin(i)),t.normalize()}function lo(s,e=.25){const t=s.getAttribute("position"),o=s.getAttribute("uv");if(!(!t||!o)){for(let i=0;i<t.count;i++){const a=t.getX(i),r=t.getY(i),n=t.getZ(i);o.setXY(i,(a+n*.5)*e+.5,r*e+.5)}o.needsUpdate=!0}}function Ds(){const s=[new I(.01,-1.6),new I(.54,-1.6),new I(.5,0),new I(.47,1.05),new I(.76,1.12),new I(.76,1.32),new I(.56,1.35),new I(.44,1.88),new I(.49,1.94),new I(.42,2.02),new I(.01,2.02)],e=new ht(s,18);return e.computeVertexNormals(),e}function Ts(){const s=[new I(.41,2),new I(.39,3.6),new I(.405,3.64),new I(.385,3.68),new I(.34,5.4),new I(.352,5.44),new I(.335,5.48),new I(.28,7.15),new I(.3,7.28),new I(.01,7.28)],e=new ht(s,18);return e.computeVertexNormals(),e}function Ps(){const s=new eo;s.moveTo(-1.15,-.34),s.lineTo(.82,-.34),s.quadraticCurveTo(1.16,-.32,1.2,-.06),s.lineTo(1.2,.28),s.quadraticCurveTo(1.12,.46,.8,.48),s.lineTo(-.88,.48),s.quadraticCurveTo(-1.18,.44,-1.24,.14),s.lineTo(-1.24,-.18),s.quadraticCurveTo(-1.24,-.34,-1.15,-.34);const e=new to(s,{depth:.78,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.08,bevelThickness:.08});return e.translate(0,0,-.39),lo(e,.35),e.computeVertexNormals(),e}function ks(){const s=[],e=[],t=[],o=[];let i=0;const a=[new I(.005,.92),new I(.18,.72),new I(.32,.42),new I(.39,.06),new I(.36,-.24),new I(.005,-.24)],r=new ht(a,14);r.rotateZ(-Math.PI/2),r.computeVertexNormals(),(v=>{const m=v.getAttribute("position"),f=v.getAttribute("normal"),p=v.getAttribute("uv"),w=v.getIndex();for(let b=0;b<m.count;b++)s.push(m.getX(b),m.getY(b),m.getZ(b)),e.push(f.getX(b),f.getY(b),f.getZ(b)),t.push(p?p.getX(b):.5,p?p.getY(b):.5);if(w)for(let b=0;b<w.count;b++)o.push(w.getX(b)+i);else for(let b=0;b<m.count;b++)o.push(i+b);i+=m.count,v.dispose()})(r);const l=4.65,c=9,u=8;for(let v=0;v<3;v++){const m=v*Math.PI*2/3,f=Math.cos(m),p=Math.sin(m),w=i;for(let S=0;S<=c;S++){const M=S/c,x=.34+M*l,C=M<.16?.17+M*1.4:.4*Math.pow(1-(M-.16)/.86,.72)+.04,H=C*(M<.2?.42:.18+.12*(1-M)),D=(1-M)*.28+.04,$=Math.cos(D),U=Math.sin(D);for(let g=0;g<=u;g++){const F=g/u*Math.PI*2,E=Math.cos(F)*C*.5,V=Math.sin(F)*H*.5+M*.12,B=V*$-E*U,Y=V*U+E*$,K=x*f-Y*p,J=x*p+Y*f,Q=.28+B;s.push(Q,K,J),e.push(0,1,0),t.push(g/u,M)}}const b=u+1;for(let S=0;S<c;S++)for(let M=0;M<u;M++){const x=w+S*b+M,C=x+b,H=C+1,D=x+1;o.push(x,C,D),o.push(C,H,D)}i+=(c+1)*b}const h=new Ye;return h.setAttribute("position",new xe(s,3)),h.setAttribute("normal",new xe(e,3)),h.setAttribute("uv",new xe(t,2)),h.setIndex(o),h.computeVertexNormals(),h}function Wt(s,e,t=12,o=28){const i=[],a=[],r=[];for(let c=0;c<=t;c++){const u=c/t,h=u*e,v=Math.sin(h),m=Math.cos(h);for(let f=0;f<=o;f++){const p=f/o*Math.PI*2,w=s*v*Math.cos(p),b=s*v*Math.sin(p),S=s*m;i.push(w,b,S),a.push(.5+.5*u*Math.cos(p),.5+.5*u*Math.sin(p))}}const n=o+1;for(let c=0;c<t;c++)for(let u=0;u<o;u++){const h=c*n+u,v=h+n,m=v+1,f=h+1;r.push(h,v,f),r.push(v,m,f)}const l=new Ye;return l.setAttribute("position",new xe(i,3)),l.setAttribute("uv",new xe(a,2)),l.setIndex(r),l.computeVertexNormals(),l}function Ot(s,e,t){const o=[],i=[],a=[],r=[],n=[],u=s.windDirectionDeg*Math.PI/180,h=Math.cos(u),v=Math.sin(u),m=7.45,f=.0145,p=Math.max(12,s.streamwiseSpacingD*s.rotorDiameterM*.88*f),w=s.rotorDiameterM*.5*.023,b=(s.rows-1)*s.streamwiseSpacingD*s.rotorDiameterM*.5,S=(s.cols-1)*s.crosswindSpacingD*s.rotorDiameterM*.5;let M=0;for(const C of e.turbines){const H=(C.xM-b)*f,D=(C.yM-S)*f,U=(t?0:C.yawDeg)*Math.PI/180,g=.5*Math.pow(Math.cos(U),2)*Math.sin(U)*s.thrustCoeffCt,F=t?.88:Math.min(1,Math.max(.12,(C.wakeDeficitPct+14)/50)),E=M;for(let B=0;B<=12;B++){const Y=B/12,K=.4+Y*p,J=Y*s.streamwiseSpacingD*s.rotorDiameterM*.88,Q=1+1.45*s.wakeDecayK*J/s.rotorDiameterM,j=w*Math.min(Q,1.48),L=g*J/(1+s.wakeDecayK*J/s.rotorDiameterM)*f*2.35,k=H+K*h-L*v,G=D+K*v+L*h;for(let A=0;A<=14;A++){const N=A/14*Math.PI*2,Z=Math.cos(N),q=Math.sin(N),X=Z*j,le=q*j*.82,ce=k-X*v,Re=Math.max(.75,m+le),Ae=G+X*h;o.push(ce,Re,Ae),i.push(Y,A/14),a.push(Y),r.push(F)}}const V=15;for(let B=0;B<12;B++)for(let Y=0;Y<14;Y++){const K=E+B*V+Y,J=K+V,Q=J+1,j=K+1;n.push(K,J,j),n.push(J,Q,j)}M+=13*V}const x=new Ye;return x.setAttribute("position",new xe(o,3)),x.setAttribute("uv",new xe(i,2)),x.setAttribute("aAxial",new xe(a,1)),x.setAttribute("aDeficit",new xe(r,1)),x.setIndex(n),x.computeVertexNormals(),x}class Rs{constructor(e){d(this,"runtime");d(this,"scene");d(this,"camera");d(this,"diurnalPmrem");d(this,"sunLight");d(this,"moonLight");d(this,"hemiLight");d(this,"offshoreFog");d(this,"orbitalGroup",new ye);d(this,"offshoreGroup",new ye);d(this,"earthPivot",new ye);d(this,"earthMat");d(this,"cloudDeckMat");d(this,"hubRingMat");d(this,"innerLimbMat");d(this,"outerLimbMat");d(this,"rossbyMat");d(this,"hvdcRibbonMat");d(this,"cycloneMat");d(this,"rossbyGroup",new ye);d(this,"rossbyPillarMat");d(this,"satelliteGroup",new ye);d(this,"cycloneHitMesh");d(this,"northSeaHubHitMesh");d(this,"cycloneCapMesh");d(this,"northSeaHubBeaconMesh");d(this,"offshoreSkyMat");d(this,"waterMat");d(this,"wakePlumeMat");d(this,"wakeGhostMat");d(this,"wakePlumeMesh");d(this,"wakeGhostMesh");d(this,"monopileInst");d(this,"towerInst");d(this,"nacelleInst");d(this,"rotorInst");d(this,"beaconInst");d(this,"turbineHitMesh");d(this,"selectedRingMesh");d(this,"hvdcHitMesh");d(this,"bessSocBarMesh");d(this,"bessSocMat");d(this,"ctvVesselGroup",new ye);d(this,"camTargetPos",new O);d(this,"camTargetLook",new O);d(this,"camCurrentLook",new O(-4.5,-4,-6.5));d(this,"orbitYawOffset",0);d(this,"orbitPitchOffset",0);d(this,"orbitZoomFactor",1);d(this,"maxTurbines",64);d(this,"activeTurbineCount",20);d(this,"turbineIds",[]);d(this,"turbineWorldX",new Float32Array(64));d(this,"turbineWorldZ",new Float32Array(64));d(this,"turbineYawRad",new Float32Array(64));d(this,"turbineRotorSpin",new Float32Array(64));d(this,"turbineSpinSpeed",new Float32Array(64));d(this,"turbinePowerMw",new Float32Array(64));d(this,"turbineDeficitPct",new Float32Array(64));d(this,"lastRossbySig","");d(this,"lastWakeSig","");d(this,"lastScaleMode","orbital");d(this,"lastCameraPreset","horizon");d(this,"lastLightingKey","");d(this,"currentState",null);d(this,"dummyObj",new To);d(this,"tmpVecA",new O);d(this,"tmpVecB",new O);d(this,"tmpVecC",new O);d(this,"tmpQuat",new Jt);d(this,"tmpEuler",new Po(0,0,0,"YXZ"));d(this,"tmpColor",new W);d(this,"spaceBgColor",new W("#020611"));d(this,"calloutManager",new hs);d(this,"calloutAnchors",[]);d(this,"ctvBoats",[[0,0,0,0]]);d(this,"isDisposed",!1);this.runtime=e,this.scene=e.scene,this.camera=e.camera;const t=e.registry;this.scene.background=new W("#020611"),this.offshoreFog=new Vt("#1c2a48",.0014),this.diurnalPmrem=new No(e.renderer,"vernal"),t.track(this.diurnalPmrem);const o=e.tierProfile.shadowMapSize;this.sunLight=new Ct("#ffb464",2.95),this.sunLight.position.set(-48,34,52),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(o,o),this.sunLight.shadow.camera.near=4,this.sunLight.shadow.camera.far=210,this.sunLight.shadow.camera.left=-52,this.sunLight.shadow.camera.right=52,this.sunLight.shadow.camera.top=52,this.sunLight.shadow.camera.bottom=-52,this.sunLight.shadow.bias=-5e-4,this.scene.add(this.sunLight),this.moonLight=new Ct("#9bb8eb",.25),this.moonLight.position.set(42,36,-32),this.scene.add(this.moonLight),this.hemiLight=new ko("#8db4e2","#172338",.85),this.scene.add(this.hemiLight);const i=kt({size:256,preset:"brushed-titanium",normalStrength:.45,registry:t}),a=kt({size:256,preset:"champagne-gold",normalStrength:.5,registry:t}),r=Bo({size:256,cols:6,rows:3,normalStrength:.55,includeEmissive:!0,registry:t}),n=Vo({size:256,normalStrength:.52,registry:t});this.scene.add(this.orbitalGroup),this.earthPivot.position.copy(je),this.earthPivot.rotation.y=it,this.orbitalGroup.add(this.earthPivot);const l=e.renderTier==="balanced-swiftshader"?256:512,c=us(l,t);this.earthMat=ms(c),t.track(this.earthMat);const u=new be(ne,112,72);t.track(u);const h=new R(u,this.earthMat);h.receiveShadow=!0,this.earthPivot.add(h),this.cloudDeckMat=ps(.54);const v=new be(ne*1.012,80,52);t.trackMany([this.cloudDeckMat,v]);const m=new R(v,this.cloudDeckMat);this.earthPivot.add(m),this.innerLimbMat=Et({dayColorHex:"#38bdf8",terminatorColorHex:"#fb923c",intensity:.68,power:3.9,side:Qt}),this.outerLimbMat=Et({dayColorHex:"#0ea5e9",terminatorColorHex:"#f59e0b",intensity:1.04,power:3.5,side:Xe}),t.trackMany([this.innerLimbMat,this.outerLimbMat]);const f=new be(ne*1.008,72,48),p=new be(ne*1.032,72,48);t.trackMany([f,p]),this.earthPivot.add(new R(f,this.innerLimbMat)),this.earthPivot.add(new R(p,this.outerLimbMat)),this.rossbyMat=Rt({mode:"streamline-ribbon",primaryColorHex:"#06b6d4",accentColorHex:"#fbbf24",opacity:.66,additive:!1}),this.rossbyPillarMat=new rt({color:"#38bdf8",transparent:!0,opacity:.32,depthWrite:!1}),t.trackMany([this.rossbyMat,this.rossbyPillarMat]),this.earthPivot.add(this.rossbyGroup),this.cycloneMat=bs(),t.track(this.cycloneMat);const w=Wt(ne+.22,.175,12,28);t.track(w),this.cycloneCapMesh=new R(w,this.cycloneMat),this.earthPivot.add(this.cycloneCapMesh);const b=new be(4.2,12,10),S=new rt({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1});t.trackMany([b,S]),this.cycloneHitMesh=new R(b,S),this.cycloneHitMesh.userData.pickHit={kind:"cyclone",id:"CYCLONE-EYE"},this.earthPivot.add(this.cycloneHitMesh),this.hvdcRibbonMat=Rt({mode:"streamline-ribbon",primaryColorHex:"#2dd4bf",accentColorHex:"#99f6e4",opacity:.76,additive:!1}),this.hubRingMat=ws();const M=Wt(ne+.16,.072,10,36);t.trackMany([this.hvdcRibbonMat,this.hubRingMat,M]),this.northSeaHubBeaconMesh=new R(M,this.hubRingMat);const x=De(at,nt,new O);this.tmpVecB.set(0,0,1),this.northSeaHubBeaconMesh.quaternion.setFromUnitVectors(this.tmpVecB,x),this.earthPivot.add(this.northSeaHubBeaconMesh);const C=new be(3.2,12,10);t.track(C),this.northSeaHubHitMesh=new R(C,S),this.positionOnEarthSurface(this.northSeaHubHitMesh,at,nt,ne+.5),this.northSeaHubHitMesh.userData.pickHit={kind:"north-sea-hub",id:"DOGGER-BANK-HUB"},this.earthPivot.add(this.northSeaHubHitMesh),this.buildOrbitalSatellite(i,a,r),this.satelliteGroup.scale.setScalar(.68),this.satelliteGroup.position.set(8.3,7.5,3.8),this.satelliteGroup.rotation.set(.28,-.58,-.18),this.orbitalGroup.add(this.satelliteGroup),this.buildOrbitalStarfield(),this.offshoreGroup.visible=!1,this.scene.add(this.offshoreGroup),this.offshoreSkyMat=Zo(.56),t.track(this.offshoreSkyMat);const H=new be(420,32,20);t.track(H),this.offshoreGroup.add(new R(H,this.offshoreSkyMat));const D=[{x:-24,z:-22,width:5.5,heightWeight:1.25,colorHex:"#2dd4bf"},{x:-16,z:-12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:0,z:-12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:16,z:-12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:-16,z:0,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:0,z:0,width:2.2,heightWeight:.95,colorHex:"#f59e0b"},{x:16,z:0,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:-16,z:12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:0,z:12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"},{x:16,z:12,width:2.2,heightWeight:.95,colorHex:"#e2e8f0"}];this.waterMat=jo({waveScale:.16,waveSpeed:1.05,shorelineZ:-380,shorelineWidth:2,reflectors:D}),t.track(this.waterMat);const $=new _t(760,760,64,64);$.rotateX(-Math.PI/2),t.track($);const U=new R($,this.waterMat);U.receiveShadow=!0,this.offshoreGroup.add(U);const g=Ds(),F=Ts(),E=Ps(),V=ks(),B=new be(.16,10,8),Y=new he(2.6,2.2,11.5,10);Y.translate(0,5.75,0),t.trackMany([g,F,E,V,B,Y]);const K=new oe({color:"#eab308",map:a.map,normalMap:a.normalMap,normalScale:new I(.18,.18),roughnessMap:a.roughnessMap,roughness:.44,metalness:.24}),J=new oe({color:"#eef4fa",map:i.map,normalMap:i.normalMap,normalScale:new I(.16,.16),roughnessMap:i.roughnessMap,roughness:.36,metalness:.26}),Q=new oe({color:"#f1f5f9",map:i.map,normalMap:i.normalMap,normalScale:new I(.15,.15),roughnessMap:i.roughnessMap,roughness:.34,metalness:.34}),j=new oe({color:"#f8fafc",roughness:.28,metalness:.12}),T=new oe({color:"#ff4d6d",emissive:"#f43f5e",emissiveIntensity:2.2,roughness:.2,metalness:.1});t.trackMany([K,J,Q,j,T]),this.monopileInst=new Te(g,K,this.maxTurbines),this.towerInst=new Te(F,J,this.maxTurbines),this.nacelleInst=new Te(E,Q,this.maxTurbines),this.rotorInst=new Te(V,j,this.maxTurbines),this.beaconInst=new Te(B,T,this.maxTurbines),this.turbineHitMesh=new Te(Y,S,this.maxTurbines),this.monopileInst.castShadow=!0,this.monopileInst.receiveShadow=!0,this.towerInst.castShadow=!0,this.towerInst.receiveShadow=!0,this.nacelleInst.castShadow=!0,this.rotorInst.castShadow=!0,this.turbineHitMesh.userData.isTurbineHit=!0,this.offshoreGroup.add(this.monopileInst,this.towerInst,this.nacelleInst,this.rotorInst,this.beaconInst,this.turbineHitMesh);const L=new Ro(1.55,2.05,36);L.rotateX(-Math.PI/2);const k=new rt({color:"#2dd4bf",side:Fe,transparent:!0,opacity:.88,depthWrite:!1});t.trackMany([L,k]),this.selectedRingMesh=new R(L,k),this.selectedRingMesh.position.y=.25,this.selectedRingMesh.visible=!1,this.offshoreGroup.add(this.selectedRingMesh),this.wakePlumeMat=Nt({cleanColorHex:"#2dd4bf",deficitColorHex:"#38bdf8",opacity:.42,isGhost:!1}),this.wakeGhostMat=Nt({cleanColorHex:"#fb7185",deficitColorHex:"#f43f5e",opacity:.34,isGhost:!0}),t.trackMany([this.wakePlumeMat,this.wakeGhostMat]);const G=new Ye;this.wakePlumeMesh=new R(G,this.wakePlumeMat),this.wakeGhostMesh=new R(G,this.wakeGhostMat),this.wakeGhostMesh.visible=!1,this.offshoreGroup.add(this.wakePlumeMesh,this.wakeGhostMesh),this.bessSocMat=new oe({color:"#14b8a6",emissive:"#2dd4bf",emissiveIntensity:1.5,roughness:.25,metalness:.4}),t.track(this.bessSocMat);const{hitMesh:A,socBarMesh:N}=this.buildHvdcSubstation(K,i,n,S);this.hvdcHitMesh=A,this.bessSocBarMesh=N,this.buildCrewTransferVessel(Q,K),this.offshoreGroup.add(this.ctvVesselGroup),this.applyCameraTargetImmediate("horizon",!1),this.camera.position.copy(this.camTargetPos),this.camCurrentLook.copy(this.camTargetLook),this.camera.lookAt(this.camCurrentLook)}positionOnEarthSurface(e,t,o,i){const a=De(t,o,this.tmpVecA);e.position.copy(a).multiplyScalar(i),this.tmpVecB.set(0,1,0),e.quaternion.setFromUnitVectors(this.tmpVecB,a)}buildOrbitalSatellite(e,t,o){const i=this.runtime.registry,a=new oe({color:"#f5d27a",map:t.map,normalMap:t.normalMap,normalScale:new I(.42,.42),roughnessMap:t.roughnessMap,metalnessMap:t.metalnessMap,emissive:"#6b4c12",emissiveIntensity:.2,roughness:.26,metalness:.92}),r=new oe({color:"#334155",map:e.map,normalMap:e.normalMap,normalScale:new I(.22,.22),roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,emissive:"#0f172a",emissiveIntensity:.22,roughness:.3,metalness:.86}),n=new oe({color:"#e2e8f0",map:e.map,normalMap:e.normalMap,normalScale:new I(.16,.16),roughness:.18,metalness:.9,emissive:"#475569",emissiveIntensity:.18}),l=new oe({color:"#17386e",map:o.map,normalMap:o.normalMap,normalScale:new I(.24,.24),roughnessMap:o.roughnessMap,metalnessMap:o.metalnessMap,emissiveMap:o.emissiveMap,emissive:"#0ea5e9",emissiveIntensity:.34,roughness:.2,metalness:.68}),c=new oe({color:"#0284c7",emissive:"#38bdf8",emissiveIntensity:1.35,roughness:.08,metalness:.85});i.trackMany([a,r,n,l,c]);const u=new he(.58,.64,1.38,8),h=new R(u,a);h.castShadow=!0,h.receiveShadow=!0,this.satelliteGroup.add(h);const v=new he(.66,.66,.085,8);for(const Q of[-.66,0,.66]){const j=new R(v,r);j.position.y=Q,this.satelliteGroup.add(j)}const m=new fe(.46,.78,.06),f=new R(m,n);f.position.set(0,.04,.61);const p=new R(m,n);p.position.set(0,.04,-.61),this.satelliteGroup.add(f,p);const w=new he(.25,.31,.62,16),b=new R(w,r);b.position.set(0,-.92,-.1);const S=new he(.21,.21,.05,16),M=new R(S,c);M.position.set(0,-1.23,-.1),this.satelliteGroup.add(b,M);const x=new he(.065,.075,.28,10),C=[[-.22,.24],[.22,.24],[-.22,.42],[.22,.42]];for(const[Q,j]of C){const T=new R(x,n);T.position.set(Q,-.8,j),this.satelliteGroup.add(T)}const H=[new I(.02,0),new I(.26,.05),new I(.48,.17),new I(.6,.32)],D=new ht(H,20),$=new ye;$.position.set(.36,.84,.22),$.rotation.set(-.42,.25,-.18);const U=new R(D,n),g=new he(.035,.06,.38,8),F=new R(g,a);F.position.set(0,.22,0),$.add(U,F),this.satelliteGroup.add($);const E=new he(.028,.038,.65,8),V=new R(E,r);V.position.set(-.28,1.02,-.16),this.satelliteGroup.add(V);const B=new he(.042,.042,5.8,8);B.rotateZ(Math.PI/2);const Y=new R(B,r);this.satelliteGroup.add(Y);const K=new fe(.7,.045,.88),J=new fe(.72,.055,.045);for(const Q of[-1,1]){const j=new ye;j.position.set(Q*.92,0,0),j.rotation.x=.34;for(let T=0;T<3;T++){const L=Q*(.42+T*.76),k=new R(K,l);k.position.set(L,0,0),k.castShadow=!0,k.receiveShadow=!0;const G=new R(J,a);G.position.set(L,0,.44);const A=new R(J,a);A.position.set(L,0,-.44),j.add(k,G,A)}this.satelliteGroup.add(j)}i.trackMany([u,v,m,w,S,x,D,g,E,B,K,J])}buildOrbitalStarfield(){const e=this.runtime.registry,t=1800,o=new Float32Array(t*3),i=new Float32Array(t*3);let a=133791;const r=()=>(a=a*1664525+1013904223>>>0,a/4294967295);for(let c=0;c<t;c++){const u=r(),h=r(),v=u*Math.PI*2,m=Math.acos(2*h-1),f=135+r()*85;o[c*3]=f*Math.sin(m)*Math.cos(v),o[c*3+1]=f*Math.cos(m),o[c*3+2]=f*Math.sin(m)*Math.sin(v);const p=r(),w=.45+Math.pow(r(),2.2)*.55;p<.35?(i[c*3]=.72*w,i[c*3+1]=.86*w,i[c*3+2]=1*w):p<.75?(i[c*3]=.94*w,i[c*3+1]=.96*w,i[c*3+2]=1*w):(i[c*3]=1*w,i[c*3+1]=.86*w,i[c*3+2]=.68*w)}const n=new Ye;n.setAttribute("position",new Dt(o,3)),n.setAttribute("color",new Dt(i,3));const l=new Ao({size:.72,vertexColors:!0,transparent:!0,opacity:.92,sizeAttenuation:!0,depthWrite:!1});e.trackMany([n,l]),this.orbitalGroup.add(new Kt(n,l))}buildHvdcSubstation(e,t,o,i){const a=this.runtime.registry,r=new ye;r.position.set(-25.5,0,-21),this.offshoreGroup.add(r);const n=new oe({color:"#475569",map:o.map,normalMap:o.normalMap,normalScale:new I(.22,.22),roughnessMap:o.roughnessMap,roughness:.56,metalness:.45}),l=new oe({color:"#cbd5e1",map:t.map,normalMap:t.normalMap,normalScale:new I(.18,.18),roughnessMap:t.roughnessMap,roughness:.38,metalness:.64}),c=new oe({color:"#15803d",roughness:.62,metalness:.12});a.trackMany([n,l,c]);const u=new he(.42,.52,4.6,12),h=[[-3.1,-2.4],[3.1,-2.4],[-3.1,2.4],[3.1,2.4]];for(const[F,E]of h){const V=new R(u,e);V.position.set(F,1.2,E),V.castShadow=!0,r.add(V)}const v=new fe(8.2,.65,6.4),m=new R(v,n);m.position.set(0,3.6,0),m.castShadow=!0,m.receiveShadow=!0;const f=new fe(5.6,2.5,4.4),p=new R(f,l);p.position.set(-.7,5.15,0),p.castShadow=!0;const w=new he(1.9,1.9,.22,20),b=new R(w,c);b.position.set(3.4,6.5,.8);const S=new fe(.95,2.4,.95),M=new R(S,n);M.position.set(2.9,5.1,-1.5);const x=new fe(.72,2.1,.72);x.translate(0,1.05,0);const C=new R(x,this.bessSocMat);C.position.set(2.9,4.05,-1.5);const H=new Io(new O(-4,3.5,0),new O(-12,2.2,-5),new O(-24,.3,-14)),D=new ut(H,24,.22,8,!1),$=new R(D,this.hvdcRibbonMat),U=new fe(9.5,7.2,7.6),g=new R(U,i);return g.position.set(0,4,0),g.userData.pickHit={kind:"hvdc-substation",id:"HVDC-BESS-HUB-01"},a.trackMany([u,v,f,w,S,x,D,U]),r.add(m,p,b,M,C,$,g),{hitMesh:g,socBarMesh:C}}buildCrewTransferVessel(e,t){const o=this.runtime.registry,i=new oe({color:"#0f172a",roughness:.42,metalness:.48});o.track(i);const a=new eo;a.moveTo(-1.45,-.35),a.lineTo(1.1,-.35),a.lineTo(1.75,0),a.lineTo(1.1,.35),a.lineTo(-1.45,.35),a.closePath();const r=new to(a,{depth:.48,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});r.rotateX(Math.PI/2),lo(r,.4);const n=new R(r,i);n.position.y=.52;const l=new fe(2.3,.14,.72),c=new R(l,t);c.position.set(-.1,.58,0);const u=new fe(1.15,.54,.58),h=new R(u,e);h.position.set(-.25,.88,0),o.trackMany([r,l,u]),this.ctvVesselGroup.add(n,c,h),this.ctvVesselGroup.scale.setScalar(1.35)}rebuildRossbyRibbons(e,t){for(;this.rossbyGroup.children.length>0;){const n=this.rossbyGroup.children[0];n.geometry.dispose(),this.rossbyGroup.remove(n)}const o=e.rossbyWavenumber,i=Math.max(-62,Math.min(62,e.latitudeDeg)),a=9.5*Math.pow(5/o,.58)*(1+.002*t.cyclonePressureDeficitHpa),r=[{latOff:-4.2,altOff:.64,radius:.11},{latOff:0,altOff:.92,radius:.16},{latOff:4.5,altOff:1.18,radius:.1}];for(let n=0;n<r.length;n++){const l=r[n],c=[],u=96;for(let f=0;f<=u;f++){const p=-180+f/u*360,w=(p*o+n*18)*Math.PI/180,b=Math.sin(w),S=.22*Math.cos(w),M=Math.max(-75,Math.min(75,i+l.latOff+a*b)),x=De(M,p,new O).multiplyScalar(ne+l.altOff+S);if(c.push(x),n===1&&f<u&&f%8===0){const C=x.clone().normalize().multiplyScalar(ne+.36),H=new Ho(C,x),D=new ut(H,1,.022,5,!1);this.rossbyGroup.add(new R(D,this.rossbyPillarMat))}}const h=new Go(c,!0),v=new ut(h,112,l.radius,7,!0),m=new R(v,this.rossbyMat);this.rossbyGroup.add(m)}}rebuildOffshoreArray(e,t){const i=(e.rows-1)*e.streamwiseSpacingD*e.rotorDiameterM*.5,a=(e.cols-1)*e.crosswindSpacingD*e.rotorDiameterM*.5,r=e.windDirectionDeg*Math.PI/180;this.activeTurbineCount=Math.min(this.maxTurbines,t.turbines.length),this.monopileInst.count=this.activeTurbineCount,this.towerInst.count=this.activeTurbineCount,this.nacelleInst.count=this.activeTurbineCount,this.rotorInst.count=this.activeTurbineCount,this.beaconInst.count=this.activeTurbineCount,this.turbineHitMesh.count=this.activeTurbineCount,this.turbineIds.length=this.activeTurbineCount;for(let n=0;n<this.activeTurbineCount;n++){const l=t.turbines[n],c=(l.xM-i)*.0145,u=(l.yM-a)*.0145,h=-r+l.yawDeg*Math.PI/180;this.turbineIds[n]=l.turbineId,this.turbineWorldX[n]=c,this.turbineWorldZ[n]=u,this.turbineYawRad[n]=h,this.turbinePowerMw[n]=l.powerMw,this.turbineDeficitPct[n]=l.wakeDeficitPct,this.turbineSpinSpeed[n]=l.powerMw>.01?.55+l.inflowMs*.17:.04,this.turbineRotorSpin[n]===0&&(this.turbineRotorSpin[n]=n*1.17%(Math.PI*2)),this.dummyObj.position.set(c,0,u),this.dummyObj.rotation.set(0,0,0),this.dummyObj.scale.set(1,1,1),this.dummyObj.updateMatrix(),this.monopileInst.setMatrixAt(n,this.dummyObj.matrix),this.towerInst.setMatrixAt(n,this.dummyObj.matrix),this.turbineHitMesh.setMatrixAt(n,this.dummyObj.matrix),this.dummyObj.position.set(c,7.45,u),this.dummyObj.rotation.set(0,h,0),this.dummyObj.updateMatrix(),this.nacelleInst.setMatrixAt(n,this.dummyObj.matrix);const v=c-Math.cos(h)*.72,m=u+Math.sin(h)*.72;this.dummyObj.position.set(v,8.08,m),this.dummyObj.rotation.set(0,0,0),this.dummyObj.updateMatrix(),this.beaconInst.setMatrixAt(n,this.dummyObj.matrix);const f=Math.min(1,l.powerMw/Math.max(1,e.ratedPowerMw));this.tmpColor.setRGB(1-f*.55,.35+f*.55,.48+f*.32),this.beaconInst.setColorAt(n,this.tmpColor)}this.monopileInst.instanceMatrix.needsUpdate=!0,this.towerInst.instanceMatrix.needsUpdate=!0,this.nacelleInst.instanceMatrix.needsUpdate=!0,this.beaconInst.instanceMatrix.needsUpdate=!0,this.beaconInst.instanceColor&&(this.beaconInst.instanceColor.needsUpdate=!0),this.turbineHitMesh.instanceMatrix.needsUpdate=!0,this.wakePlumeMesh.geometry.dispose(),this.wakePlumeMesh.geometry=Ot(e,t,!1),this.wakeGhostMesh.geometry.dispose(),this.wakeGhostMesh.geometry=Ot(e,t,!0),this.updateRotorMatrices(0),this.runtime.invalidateShadows()}updateRotorMatrices(e){for(let t=0;t<this.activeTurbineCount;t++){this.turbineRotorSpin[t]=(this.turbineRotorSpin[t]+this.turbineSpinSpeed[t]*e)%(Math.PI*2);const o=this.turbineYawRad[t],i=this.turbineWorldX[t]-Math.cos(o)*1.12,a=this.turbineWorldZ[t]+Math.sin(o)*1.12;this.tmpEuler.set(this.turbineRotorSpin[t],o+Math.PI,0,"YXZ"),this.tmpQuat.setFromEuler(this.tmpEuler),this.dummyObj.position.set(i,7.48,a),this.dummyObj.quaternion.copy(this.tmpQuat),this.dummyObj.scale.set(1,1,1),this.dummyObj.updateMatrix(),this.rotorInst.setMatrixAt(t,this.dummyObj.matrix)}this.rotorInst.instanceMatrix.needsUpdate=!0}applyCameraTargetImmediate(e,t){const o=t?2.4:0;if(e==="horizon")this.camTargetPos.set(12.2+o*.45,11.2,23),this.camTargetLook.set(-2.8+o*.35,-3.5,-6.5);else if(e==="cyclone"){const i=this.getCycloneWorldPosition(this.tmpVecC),a=this.tmpVecB.copy(i).sub(je).normalize();this.camTargetPos.copy(i).addScaledVector(a,11.4),this.camTargetPos.x+=2.2+o*.25,this.camTargetPos.y+=2,this.camTargetLook.copy(i).addScaledVector(a,-1.2)}else e==="offshore"?(this.camTargetPos.set(-37,20,35.5),this.camTargetLook.set(2.5+o*1.1,4.8,-3.5)):(this.camTargetPos.set(-44,26.5,16),this.camTargetLook.set(-4+o*1.1,4.8,-8.5))}getCycloneWorldPosition(e){const t=this.currentState?Math.max(-42,Math.min(48,this.currentState.atmosphereParams.latitudeDeg*.94)):42.3,i=-22.5+(this.currentState?(this.currentState.forecastDay-1)*1.4:0);return De(t,i,e).multiplyScalar(ne+.24),e.applyAxisAngle(this.tmpVecA.set(0,1,0),it),e.add(je),e}syncState(e){this.currentState=e;const t=e.cameraPreset==="offshore"||e.cameraPreset==="gridflow"?"offshore":"orbital",o=t!==this.lastScaleMode,i=e.cameraPreset!==this.lastCameraPreset;o&&(this.lastScaleMode=t,this.orbitalGroup.visible=t==="orbital",this.offshoreGroup.visible=t==="offshore",this.scene.fog=t==="offshore"?this.offshoreFog:null,this.scene.background=t==="orbital"?this.spaceBgColor:null,this.orbitYawOffset=0,this.orbitPitchOffset=0,this.orbitZoomFactor=1),i&&(this.lastCameraPreset=e.cameraPreset,this.orbitYawOffset=0,this.orbitPitchOffset=0,this.orbitZoomFactor=1);const a=Cs[e.lightingPreset],r=e.cameraPreset==="gridflow"?Math.max(4.5,Math.min(23.5,e.dispatchHour+.25)):a,n=`${e.lightingPreset}|${r.toFixed(2)}|${t}`,l=this.diurnalPmrem.applyToScene(this.scene,this.runtime.renderer,r,"vernal",{sunLight:this.sunLight,moonLight:this.moonLight,hemiLight:this.hemiLight,fog:t==="offshore"?this.offshoreFog:void 0,sunDistance:120});n!==this.lastLightingKey&&(this.lastLightingKey=n,this.runtime.invalidateShadows());const c=this.earthMat.uniforms.uSunDirection.value;if(e.lightingPreset==="noon")c.set(.32,.56,.76).normalize(),this.earthMat.uniforms.uCityLightsStrength.value=.5;else if(e.lightingPreset==="night")c.set(-.78,.14,-.61).normalize(),this.earthMat.uniforms.uCityLightsStrength.value=1.75;else{const S=(e.dispatchHour-17)/24*.55;c.set(-.46+S,.34,.82).normalize(),this.earthMat.uniforms.uCityLightsStrength.value=1.25}this.cloudDeckMat.uniforms.uSunDirection.value.copy(c),this.innerLimbMat.uniforms.uSunDirection.value.copy(c),this.outerLimbMat.uniforms.uSunDirection.value.copy(c),this.hubRingMat.uniforms.uSelected.value=e.selectedOrbitalTarget==="north-sea-hub"?1:0;const u=Math.max(-42,Math.min(48,e.atmosphereParams.latitudeDeg*.94)),h=-22.5+(e.forecastDay-1)*1.4,v=De(u,h,this.tmpVecA);this.earthMat.uniforms.uCycloneDir.value.copy(v);const m=Math.min(1,Math.max(.18,e.atmosphereResult.cyclonePressureDeficitHpa/95));this.earthMat.uniforms.uCycloneIntensity.value=m,this.earthMat.uniforms.uCycloneRadius.value=.155+e.atmosphereResult.cycloneRmwKm/58*.055;const f=e.atmosphereParams.latitudeDeg>=0?1:-1;this.earthMat.uniforms.uHemisphereSign.value=f,this.tmpVecB.set(0,0,1),this.cycloneCapMesh.quaternion.setFromUnitVectors(this.tmpVecB,v),this.cycloneHitMesh.position.copy(v).multiplyScalar(ne+.5),this.cycloneMat.uniforms.uIntensity.value=m,this.cycloneMat.uniforms.uHemisphereSign.value=f,this.cycloneMat.uniforms.uSelected.value=e.selectedOrbitalTarget==="cyclone"?1:0;const p=`${e.atmosphereParams.rossbyWavenumber}|${e.atmosphereParams.latitudeDeg.toFixed(1)}|${e.atmosphereResult.cyclonePressureDeficitHpa.toFixed(1)}|${e.atmosphereResult.synopticRegime}`;p!==this.lastRossbySig&&(this.lastRossbySig=p,this.rebuildRossbyRibbons(e.atmosphereParams,e.atmosphereResult),e.atmosphereResult.synopticRegime==="RETROGRADING_TROUGH"?(this.rossbyMat.uniforms.uPrimaryColor.value.set("#818cf8"),this.rossbyMat.uniforms.uAccentColor.value.set("#38bdf8")):e.atmosphereResult.synopticRegime==="ZONAL_JET_SURGE"?(this.rossbyMat.uniforms.uPrimaryColor.value.set("#f59e0b"),this.rossbyMat.uniforms.uAccentColor.value.set("#fef08a")):(this.rossbyMat.uniforms.uPrimaryColor.value.set("#06b6d4"),this.rossbyMat.uniforms.uAccentColor.value.set("#fbbf24")));const w=`${e.wakeParams.rows}|${e.wakeParams.cols}|${e.wakeParams.layout}|${e.wakeParams.yawSteeringEnabled}|${e.wakeParams.yawAngleDeg.toFixed(1)}|${e.wakeParams.windDirectionDeg.toFixed(1)}|${e.wakeParams.freestreamWindMs.toFixed(1)}|${e.wakeParams.streamwiseSpacingD.toFixed(1)}|${e.wakeParams.wakeDecayK.toFixed(3)}|${e.wakeResult.totalPowerMw.toFixed(2)}`;w!==this.lastWakeSig&&(this.lastWakeSig=w,this.rebuildOffshoreArray(e.wakeParams,e.wakeResult)),this.wakeGhostMesh.visible=e.showWakeDiff,this.wakePlumeMat.uniforms.uWindSpeed.value=e.wakeParams.freestreamWindMs,this.wakeGhostMat.uniforms.uWindSpeed.value=e.wakeParams.freestreamWindMs,this.waterMat.uniforms.uWaveSpeed.value=.72+e.wakeParams.freestreamWindMs*.048;const b=e.gridResult.hourly[Math.max(0,Math.min(23,e.dispatchHour))];if(b){const S=Math.max(.08,Math.min(1,b.socPct/100));this.bessSocBarMesh.scale.y=S,b.bessDischargeGw>.01?(this.bessSocMat.color.set("#f59e0b"),this.bessSocMat.emissive.set("#fb923c")):b.bessChargeGw>.01?(this.bessSocMat.color.set("#14b8a6"),this.bessSocMat.emissive.set("#2dd4bf")):(this.bessSocMat.color.set("#38bdf8"),this.bessSocMat.emissive.set("#0ea5e9"))}if(e.selectedTurbineId&&t==="offshore"){const S=this.turbineIds.indexOf(e.selectedTurbineId);S>=0?(this.selectedRingMesh.position.set(this.turbineWorldX[S],.28,this.turbineWorldZ[S]),this.selectedRingMesh.visible=!0):this.selectedRingMesh.visible=!1}else this.selectedRingMesh.visible=!1;if(Ko(this.offshoreSkyMat,l,0),$o(this.waterMat,l,0,this.ctvBoats),this.waterMat.uniforms.uFogDensity.value=2e-4,e.lightingPreset==="night"?(this.waterMat.uniforms.uWaterDeepColor.value.set("#030d1a"),this.waterMat.uniforms.uWaterShallowColor.value.set("#0b243b")):e.lightingPreset==="noon"?(this.waterMat.uniforms.uWaterDeepColor.value.set("#072442"),this.waterMat.uniforms.uWaterShallowColor.value.set("#124d6e")):(this.waterMat.uniforms.uWaterDeepColor.value.set("#071d34"),this.waterMat.uniforms.uWaterShallowColor.value.set("#10405c")),this.offshoreFog.density=75e-5,this.applyCameraTargetImmediate(e.cameraPreset,e.drawerOpen),t==="orbital"){const S=De(at,nt,this.tmpVecB).multiplyScalar(ne).applyAxisAngle(this.tmpVecA.set(0,1,0),it).add(je);this.runtime.setHeroTarget(S,5.5)}else this.runtime.setHeroTarget(this.tmpVecB.set(0,5.5,0),8);o&&(this.camera.position.copy(this.camTargetPos),this.camCurrentLook.copy(this.camTargetLook),this.camera.lookAt(this.camCurrentLook)),this.rebuildCalloutAnchors(e)}rebuildCalloutAnchors(e){if(this.calloutAnchors.length=0,this.lastScaleMode==="orbital"){const t=this.getCycloneWorldPosition(this.tmpVecC);this.calloutAnchors.push({id:"CYCLONE-EYE",worldPos:[t.x,t.y,t.z],title:`${e.atmosphereResult.cycloneCategory.replace(/_/g," ")}`,subtitle:`${e.atmosphereParams.cycloneCentralPressureHpa.toFixed(0)} hPa · Vmax ${e.atmosphereResult.hollandPeakWindMs.toFixed(1)} m/s`,badge:`RMW ${e.atmosphereResult.cycloneRmwKm.toFixed(0)} km`,widthPx:214,heightPx:50});const o=De(at,nt,this.tmpVecB).multiplyScalar(ne+.16).applyAxisAngle(this.tmpVecA.set(0,1,0),it).add(je);this.calloutAnchors.push({id:"DOGGER-BANK-HUB",worldPos:[o.x,o.y,o.z],title:"North Sea 20-WTG Park",subtitle:`${e.wakeResult.totalPowerMw.toFixed(1)} MW · Yaw +${e.wakeResult.yawSteeringAepGainPct.toFixed(2)}%`,badge:"CLICK TO ZOOM",widthPx:210,heightPx:50})}else{for(let o=0;o<this.activeTurbineCount;o++){const i=e.wakeResult.turbines[o];i&&this.calloutAnchors.push({id:i.turbineId,worldPos:[this.turbineWorldX[o],9.4,this.turbineWorldZ[o]],title:`${i.turbineId} · ${i.powerMw.toFixed(2)} MW`,subtitle:`Yaw ${i.yawDeg.toFixed(1)} deg · Inflow ${i.inflowMs.toFixed(2)} m/s`,badge:`-${i.wakeDeficitPct.toFixed(1)}% wake`,widthPx:218,heightPx:50})}const t=e.gridResult.hourly[Math.max(0,Math.min(23,e.dispatchHour))];this.calloutAnchors.push({id:"HVDC-BESS-HUB-01",worldPos:[-25.5,8.2,-21],title:"Dogger Bank HVDC & BESS",subtitle:`SoC ${t?t.socPct.toFixed(1):"45.0"}% · ${e.gridResult.renewablePenetrationPct.toFixed(1)}% Clean`,badge:`${t?t.gridFrequencyHz.toFixed(2):"50.00"} Hz`,widthPx:218,heightPx:50})}}applyOrbitDrag(e,t){this.orbitYawOffset=Math.max(-.85,Math.min(.85,this.orbitYawOffset-e*.0055)),this.orbitPitchOffset=Math.max(-.42,Math.min(.45,this.orbitPitchOffset+t*.0045))}applyZoom(e){this.orbitZoomFactor=Math.max(.62,Math.min(1.42,this.orbitZoomFactor+e*7e-4))}resetOrbit(){this.orbitYawOffset=0,this.orbitPitchOffset=0,this.orbitZoomFactor=1}pickAtNdc(e,t,o){if(o.vec2A.set(e,t),o.raycaster.setFromCamera(o.vec2A,this.camera),this.lastScaleMode==="orbital"){const a=o.raycaster.intersectObjects([this.cycloneHitMesh,this.northSeaHubHitMesh],!1);return a.length>0&&a[0].object.userData.pickHit?a[0].object.userData.pickHit:null}const i=o.raycaster.intersectObjects([this.turbineHitMesh,this.hvdcHitMesh],!1);if(i.length>0){const a=i[0];if(a.object===this.turbineHitMesh&&typeof a.instanceId=="number"){const r=this.turbineIds[a.instanceId];if(r)return{kind:"turbine",id:r}}if(a.object.userData.pickHit)return a.object.userData.pickHit}return null}projectCallouts(e,t){if(!this.currentState)return[];const o=this.lastScaleMode==="orbital"?this.currentState.selectedOrbitalTarget==="cyclone"?"CYCLONE-EYE":this.currentState.selectedOrbitalTarget==="north-sea-hub"?"DOGGER-BANK-HUB":null:this.currentState.selectedTurbineId;return this.calloutManager.projectVisiblePins(this.calloutAnchors,{hoveredId:this.currentState.hoveredTargetId,selectedId:o},this.camera,e,t)}updateFrame(e,t,o){if(this.isDisposed)return;const i=this.currentState?this.currentState.isPlaying:!0,a=i?t:t*0,r=i?e:0;o.vec3A.copy(this.camTargetPos).sub(this.camTargetLook);const n=o.vec3A.length()*this.orbitZoomFactor,l=Math.atan2(o.vec3A.x,o.vec3A.z)+this.orbitYawOffset,c=Math.max(-.35,Math.min(1.22,Math.asin(Math.max(-.98,Math.min(.98,o.vec3A.y/Math.max(.01,o.vec3A.length()))))+this.orbitPitchOffset));if(o.vec3B.set(this.camTargetLook.x+Math.cos(c)*Math.sin(l)*n,this.camTargetLook.y+Math.sin(c)*n,this.camTargetLook.z+Math.cos(c)*Math.cos(l)*n),Gt(this.camera.position,o.vec3B,7.5,e),Gt(this.camCurrentLook,this.camTargetLook,8.5,e),this.camera.lookAt(this.camCurrentLook),this.lastScaleMode==="orbital")this.earthMat.uniforms.uTime.value=a,this.cloudDeckMat.uniforms.uTime.value=a,this.hubRingMat.uniforms.uTime.value=a,this.cycloneMat.uniforms.uTime.value=a,ft(this.rossbyMat,a),ft(this.hvdcRibbonMat,a*1.15),this.satelliteGroup.position.y=7.5+Math.sin(a*.75)*.12,this.satelliteGroup.rotation.z=-.18+Math.sin(a*.45)*.035;else{r>0&&this.updateRotorMatrices(r);const u=a*.16,h=-10+Math.cos(u)*14.5,v=20.5+Math.sin(u)*5.2,m=-Math.sin(u)*14.5,f=Math.cos(u)*5.2,p=Math.atan2(f,m);if(this.ctvVesselGroup.position.set(h,Math.sin(a*2.2)*.08,v),this.ctvVesselGroup.rotation.set(Math.sin(a*1.8)*.04,-p,Math.cos(a*2.1)*.03),this.ctvBoats[0]=[h,v,p,.92],this.waterMat.uniforms.uTime.value=a,this.waterMat.uniforms.uBoatPos.value[0].set(h,v,p,.92),this.offshoreSkyMat.uniforms.uTime.value=a,this.wakePlumeMat.uniforms.uTime.value=a,this.wakeGhostMat.uniforms.uTime.value=a,ft(this.hvdcRibbonMat,a*1.25),this.selectedRingMesh.visible){const b=1+Math.sin(t*3.2)*.08;this.selectedRingMesh.scale.set(b,1,b)}}}dispose(){if(!this.isDisposed){for(this.isDisposed=!0;this.rossbyGroup.children.length>0;){const e=this.rossbyGroup.children[0];e.geometry.dispose(),this.rossbyGroup.remove(e)}this.wakePlumeMesh.geometry.dispose(),this.wakeGhostMesh.geometry.dispose()}}}function Gs(s){const{cameraPreset:e,lightingPreset:t,dispatchHour:o,forecastDay:i,showWakeDiff:a,isPlaying:r,resetToken:n,selectedTurbineId:l,selectedOrbitalTarget:c,drawerOpen:u,atmosphereParams:h,atmosphereResult:v,wakeParams:m,wakeResult:f,gridResult:p,copy:w,onPickHit:b,onHoverChange:S}=s,M=ie.useRef(null),x=ie.useRef(null),C=ie.useRef(null),H=ie.useRef(null),D=ie.useRef(null),$=ie.useRef(""),U=ie.useRef(b),g=ie.useRef(S);U.current=b,g.current=S;const[F,E]=ie.useState(!1),[V,B]=ie.useState([]),Y=ie.useRef({cameraPreset:e,lightingPreset:t,dispatchHour:o,forecastDay:i,showWakeDiff:a,isPlaying:r,selectedTurbineId:l,hoveredTargetId:null,selectedOrbitalTarget:c,drawerOpen:u,atmosphereParams:h,atmosphereResult:v,wakeParams:m,wakeResult:f,gridResult:p});Y.current={cameraPreset:e,lightingPreset:t,dispatchHour:o,forecastDay:i,showWakeDiff:a,isPlaying:r,selectedTurbineId:l,hoveredTargetId:D.current,selectedOrbitalTarget:c,drawerOpen:u,atmosphereParams:h,atmosphereResult:v,wakeParams:m,wakeResult:f,gridResult:p},ie.useEffect(()=>{const T=M.current;if(!T)return;let L=null,k=null,G=0,A=0,N=0,Z=0,q=1180,X=720;const le=()=>{const z=T.getBoundingClientRect();z.width>=4&&z.height>=4&&(N=z.left,Z=z.top,q=z.width,X=z.height)};try{le();const z=new Bt,ge=Math.max(.5,q/Math.max(1,X)),ae=new Zt(40,ge,.25,1100);if(L=new ls({container:T,scene:z,camera:ae,hasRaycast:!0,enablePostBloomOnHighGpu:!1,swiftshaderMinFrameIntervalMs:100,swiftshaderMaxDpr:1,antialias:!0,onResize:(te,se)=>{q=te,X=se;const de=T.getBoundingClientRect();N=de.left,Z=de.top}}),k=new Rs(L),k.syncState(Y.current),H.current=L,C.current=k,L.renderSingleFrame(.016),x.current){const te=L.getUnifiedHudTelemetry();x.current.textContent=`${te.displayedFps} FPS · ${te.displayedMs.toFixed(1)}ms | ${te.tierLabel}`}L.start((te,se,de)=>{if(!k||!L)return;k.updateFrame(te,se,de);const Se=performance.now();if(Se-G>=500){if(G=Se,x.current){const me=L.getUnifiedHudTelemetry();x.current.textContent=me.paused?`0 FPS · PAUSED | ${me.tierLabel}`:`${me.displayedFps} FPS · ${me.displayedMs.toFixed(1)}ms | ${me.tierLabel}`}const bt=k.projectCallouts(q||960,X||640),xt=bt.map(me=>`${me.id}:${Math.round(me.cardX)}:${Math.round(me.cardY)}:${me.title}`).join("|");xt!==$.current&&($.current=xt,B(bt))}})}catch{E(!0);return}let ce=!1,Re=0,Ae=0,ze=0,Ee=0,Ne=0;const Ke=z=>{if(q<4||X<4)return null;const ge=(z.clientX-N)/q*2-1,ae=-((z.clientY-Z)/X)*2+1;return[ge,ae]},qe=z=>{z.button===0&&(le(),ce=!0,Re=z.clientX,Ae=z.clientY,ze=z.clientX,Ee=z.clientY,Ne=0,T.setPointerCapture?.(z.pointerId))},Je=z=>{if(!k||!L)return;if(ce){const de=z.clientX-ze,Se=z.clientY-Ee;Ne+=Math.hypot(de,Se),ze=z.clientX,Ee=z.clientY,k.applyOrbitDrag(de,Se),L.requestImmediateFrame();return}const ge=performance.now();if(ge-A<55)return;A=ge;const ae=Ke(z);if(!ae)return;const te=k.pickAtNdc(ae[0],ae[1],L.scratch),se=te?te.id:null;se!==D.current&&(D.current=se,T.style.cursor=se?"pointer":"grab",g.current?.(se),Y.current.hoveredTargetId=se,B(k.projectCallouts(q||960,X||640)))},Ie=z=>{if(!ce)return;if(ce=!1,T.releasePointerCapture?.(z.pointerId),Math.max(Ne,Math.hypot(z.clientX-Re,z.clientY-Ae))<6&&k&&L){const ae=Ke(z);if(ae){const te=k.pickAtNdc(ae[0],ae[1],L.scratch);te&&U.current(te)}}},Qe=z=>{!k||!L||(z.ctrlKey||z.metaKey||z.altKey)&&(z.preventDefault(),k.applyZoom(z.deltaY),L.requestImmediateFrame())};return T.addEventListener("pointerdown",qe),T.addEventListener("pointermove",Je),T.addEventListener("pointerup",Ie),T.addEventListener("pointercancel",Ie),T.addEventListener("wheel",Qe,{passive:!1}),()=>{T.removeEventListener("pointerdown",qe),T.removeEventListener("pointermove",Je),T.removeEventListener("pointerup",Ie),T.removeEventListener("pointercancel",Ie),T.removeEventListener("wheel",Qe),k?.dispose(),L?.dispose(),C.current=null,H.current=null}},[]),ie.useEffect(()=>{const T=C.current,L=H.current;if(!T||!L)return;T.syncState(Y.current),L.requestImmediateFrame();const{width:k,height:G}=L.getContainerSize(),A=T.projectCallouts(k||960,G||640),N=A.map(Z=>`${Z.id}:${Math.round(Z.cardX)}:${Math.round(Z.cardY)}:${Z.title}`).join("|");N!==$.current&&($.current=N,B(A))},[e,t,o,i,a,r,l,c,u,h,v,m,f,p]),ie.useEffect(()=>{n>0&&(C.current?.resetOrbit(),H.current?.renderSingleFrame(.016))},[n]);const K=e==="horizon"||e==="cyclone",J=w.camera[e],Q=w.lighting[t],j=p.hourly[Math.max(0,Math.min(23,o))];return P.jsxs("div",{className:"stage-theater-wrap","data-testid":"helios-3d-theater",children:[F?P.jsxs("div",{className:"webgl-fallback-box",children:[P.jsx("h3",{children:w.status.webglFallbackTitle}),P.jsx("p",{children:w.status.webglFallbackDesc})]}):P.jsx("div",{ref:M,className:"stage-canvas-host","aria-label":"Helios 3D Climate & Wind Theater"}),P.jsxs("div",{className:"stage-hud-top-left","data-testid":"stage-context-pill",children:[P.jsx("span",{className:"hud-live-dot","aria-hidden":"true"}),P.jsx("span",{className:"hud-context-camera",children:J}),P.jsx("span",{className:"hud-sep",children:"|"}),P.jsx("span",{className:"hud-context-light",children:Q}),a&&!K&&P.jsxs(P.Fragment,{children:[P.jsx("span",{className:"hud-sep",children:"|"}),P.jsx("span",{className:"hud-context-diff",children:w.dock.wakeDiffActive})]})]}),P.jsx("div",{className:"stage-hud-top-right","data-testid":"stage-fps-pill",children:P.jsx("span",{ref:x,className:"hud-mono-readout",children:"60 FPS · 1.8ms | SW"})}),V.length>0&&P.jsx("div",{className:"stage-callouts-layer","aria-hidden":"true",children:V.map(T=>P.jsxs("div",{className:`stage-callout-card stage-callout-${T.role}`,style:{transform:`translate3d(${Math.round(T.cardX)}px, ${Math.round(T.cardY)}px, 0)`,width:`${T.widthPx}px`},children:[P.jsxs("div",{className:"callout-head",children:[P.jsx("span",{className:"callout-title",children:T.title}),T.badge&&P.jsx("span",{className:"callout-badge",children:T.badge})]}),T.subtitle&&P.jsx("div",{className:"callout-sub",children:T.subtitle})]},T.id))}),P.jsx("div",{className:"stage-hud-bottom-left","data-testid":"stage-telemetry-strip",children:K?P.jsxs(P.Fragment,{children:[P.jsxs("span",{className:"hud-chip",children:[P.jsx("i",{className:"hud-dot hud-dot-cyan"}),w.hud.jetCore,": ",P.jsxs("strong",{children:[v.geostrophicWindMs.toFixed(1)," m/s"]})]}),P.jsxs("span",{className:"hud-chip",children:[P.jsx("i",{className:"hud-dot hud-dot-coral"}),w.hud.cycloneVmax,": ",P.jsxs("strong",{children:[v.hollandPeakWindMs.toFixed(1)," m/s"]})]}),P.jsxs("span",{className:"hud-chip",children:[P.jsx("i",{className:"hud-dot hud-dot-gold"}),w.hud.rossbyPhase,": ",P.jsxs("strong",{children:[v.rossbyPhaseSpeedMs.toFixed(1)," m/s"]})]}),P.jsx("span",{className:"hud-chip hud-hint-chip",children:w.hud.orbitalPickHint})]}):P.jsxs(P.Fragment,{children:[P.jsxs("span",{className:"hud-chip",children:[P.jsx("i",{className:"hud-dot hud-dot-teal"}),w.hud.parkOutput,": ",P.jsxs("strong",{children:[f.totalPowerMw.toFixed(1)," MW"]})]}),P.jsxs("span",{className:"hud-chip",children:[P.jsx("i",{className:"hud-dot hud-dot-gold"}),w.hud.yawGain,": ",P.jsxs("strong",{children:["+",f.yawSteeringAepGainPct.toFixed(2),"%"]})]}),P.jsxs("span",{className:"hud-chip",children:[P.jsx("i",{className:"hud-dot hud-dot-cyan"}),w.hud.bessSoc,": ",P.jsxs("strong",{children:[j?j.socPct.toFixed(1):"45.0","%"]})]}),P.jsx("span",{className:"hud-chip hud-hint-chip",children:w.hud.offshorePickHint})]})})]})}export{Gs as default};
